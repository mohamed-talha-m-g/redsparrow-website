# Red Sparrow website platform (cost-optimised)

This is the company website for Red Sparrow Cloud Computing. It runs as a secure three-tier application on AWS, built to stay online all the time at about **$70–80 a month (roughly ₹6,000–7,000)** instead of about $320.

- **Web tier:** nginx serves the website.
- **App tier:** a Node.js API saves the "Request your assessment" form to the database and **emails you each request** through Amazon SES.
- **Data tier:** PostgreSQL on Amazon RDS, encrypted, with daily backups and point-in-time restore.

Both containers run together on **ECS Fargate**, one copy in each of two Availability Zones. There are no servers or Kubernetes cluster to pay for or patch. Every change goes through the CI pipeline (tests, SonarQube, Trivy image scan), and it is deployed only when **you run the Deploy workflow yourself** in GitHub (that click is your approval, and it works on the free plan with a private repo).

```
                         Internet
                            │
             www.redsparrowenterprise.in  (Route 53, free ACM TLS certificate)
                            │
                    ┌───────▼────────┐
                    │    AWS WAF     │  rate limit · IP reputation · OWASP · SQLi · Linux rules
                    └───────┬────────┘
┌───────────────────────────┼─────────────── VPC (2 AZs), no NAT gateway ──────────────┐
│ public subnets   ┌────────▼─────────┐                                                │
│                  │ Application LB   │  HTTPS only, TLS 1.2+, HTTP→HTTPS, own domain only
│                  └───┬──────────┬───┘                                                │
│                      │ /        │ /api/*                                             │
│   ┌──────────────────▼──────────▼───────┐  ┌──────────────────────────────────────┐  │
│   │ Fargate task, AZ-a                  │  │ Fargate task, AZ-b (same)            │  │
│   │  web: nginx :8080  api: Node :3000  │  │                                      │  │
│   └─────────────────────────┬───────────┘  └──────────────────────────────────────┘  │
│   inbound only from the LB  │ TLS          api ──► Secrets Manager (DB password)     │
│ data subnets (no internet)  │              api ──► SES ──► email to you             │
│                       ┌─────▼──────────────┐                                         │
│                       │ RDS PostgreSQL     │  encrypted, 7-day backups               │
│                       └────────────────────┘                                         │
└──────────────────────────────────────────────────────────────────────────────────────┘

 git push ─► GitHub Actions: tests ─► SonarQube ─► build ─► Trivy ─► ECR
                                                                      │
            You click Actions → Deploy to AWS → Run workflow ◄──┘
                                      │
                     ECS rolling update, zero downtime, automatic rollback
```

## What changed from the EKS version, and why

| Before | Now | Saving per month |
|---|---|---|
| EKS control plane | ECS cluster (free) | about $73 |
| 2 × t3.medium nodes | 2 small Fargate tasks (0.25 vCPU, 0.5 GB each) | about $45 |
| 2 NAT gateways | No NAT gateway: tasks use public IPs for outbound calls only | about $80 |
| RDS Multi-AZ | RDS single-AZ with daily backups | about $25 |
| Argo CD Sync button | A manual **Deploy to AWS** workflow you run in GitHub | — |
| Form saved only to the database | Saved to the database **and** emailed to you | — |

**Security that stays the same:** WAF with the same six rules, HTTPS only with TLS 1.2/1.3 and HSTS, a private database with TLS forced, no passwords in Git, GitHub-to-AWS access through OIDC, non-root read-only containers, the SonarQube quality gate, and the Trivy scan.

**Security that is new:**
- The load balancer answers only for your domain. Bots scanning by IP address get a 404.
- The database sits in subnets with no internet route, behind a network ACL that allows only PostgreSQL.
- Alarms and a budget warning are emailed to you.

## What is in this repository

| Folder | What it is |
|---|---|
| `frontend/` | The website, built with **React + Vite** (`src/`), the nginx config with security headers, and a two-stage Dockerfile (build, then serve). The old `frontend/public/` folder is no longer used and can be deleted. |
| `backend/` | The Node.js API, PostgreSQL schema, 20 unit tests and Dockerfile. New: `src/notify.js` sends the email. |
| `infra/terraform/` | All AWS infrastructure (see the table below) |
| `.github/workflows/` | `ci-cd.yml` (test, scan, build, push), `deploy.yml` (your manual deploy) and a scheduled live-site check |

| Terraform file | Creates |
|---|---|
| `vpc.tf` | The VPC, public and data subnets in 2 AZs, the data-subnet network ACL, and flow logs (rejected traffic only) |
| `alb.tf` | The load balancer, HTTPS listener, HTTP redirect and routing rules |
| `ecs.tf` | The Fargate cluster, task definition, service, IAM roles and container security group |
| `rds.tf` | The PostgreSQL database |
| `waf.tf` | The WAF rules and their attachment to the load balancer |
| `dns.tf` | The Route 53 zone, TLS certificate, CAA record and the site's A records |
| `ses.tf` | Email sending: domain verification (DKIM), DMARC, and your notification inbox |
| `monitoring.tf` | Email alarms for the site being down, errors and the database, plus a monthly budget |
| `ecr.tf`, `github.tf` | The image registries, and GitHub's access to AWS |

## Before you start

Install these on your Ubuntu WSL machine: `terraform` (1.6 or later), the `aws` CLI v2 (already configured) and `git`.

You also need:
- A **private** GitHub repository, for example `redsparrow-platform`.
- A free **SonarQube Cloud** account (sonarcloud.io), signed in with GitHub.
- Access to the inbox you'll use for notifications, for example `redsparrowcloudcomputing@gmail.com`.

## Step-by-step deployment

Follow the steps in order. Steps 3 to 6 split the build in two, because the website can't start until the pipeline has pushed its first images.

### 1. Push the code to your private GitHub repo

```bash
cd redsparrow-platform
git init -b main          # skip if it is already a git repo
git add . && git commit -m "Cost-optimised ECS version"
git remote add origin git@github.com:<you>/redsparrow-platform.git
git push -u origin main
```

The first pipeline run fails at the AWS login step. That's expected until step 4 is done.

### 2. Create the DNS zone, then point GoDaddy at it

```bash
cd infra/terraform
cp terraform.tfvars.example terraform.tfvars
nano terraform.tfvars        # set github_owner and notify_email; leave image_tag as "set-me" for now
terraform init
terraform apply -target=aws_route53_zone.main
terraform output name_servers
```

In GoDaddy, go to **My Products → redsparrowenterprise.in → DNS → Nameservers → Change → "I'll use my own nameservers"**. Paste the four Route 53 name servers and save.

The change usually takes effect within an hour, but it can take up to 48 hours. Check it with:

```bash
dig NS redsparrowenterprise.in +short
```

Once it shows the `awsdns` servers, carry on. You can do steps 3 to 5 while you wait.

### 3. Create the image registries and GitHub's access to AWS

```bash
terraform apply -target=aws_iam_role_policy.github_actions
terraform output -raw github_actions_role_arn ; echo
```

This creates only the two ECR repositories, the GitHub OIDC provider and the role GitHub uses. Copy the role ARN.

### 4. Connect GitHub and SonarQube

1. **SonarQube Cloud:**
   1. Choose **Analyze new project** and import the repo.
   2. Under **Administration → Analysis Method**, turn **off Automatic Analysis**, because the pipeline runs the analysis.
   3. Put your organization key and project key into `sonar-project.properties`.
2. **GitHub secrets and variables:** open your repo and go to **Settings → Secrets and variables → Actions**.
   - **Secrets** tab:
     - `AWS_ROLE_ARN`: the ARN from step 3
     - `SONAR_TOKEN`: from SonarQube Cloud, under **My Account → Security**
   - **Variables** tab:
     - `AWS_REGION` = `ap-south-1`
     - `ECS_CLUSTER` = `redsparrow`
     - `ECS_SERVICE` = `redsparrow-site`
     - `SITE_URL` = `https://www.redsparrowenterprise.in`
3. Nothing reaches AWS until you run the **Deploy to AWS** workflow yourself. GitHub's "required reviewers" approval button only works on public repositories on the Free, Pro and Team plans, so this repo uses a manual deploy instead. Only people with write access to your private repo can run it.

Commit the `sonar-project.properties` change and push it:

```bash
cd ../..
git add sonar-project.properties && git commit -m "SonarQube keys" && git push
```

### 5. Let the pipeline push the first images

Open the repo's **Actions** tab. The **CI/CD** run goes through the tests, SonarQube, the build and Trivy, then pushes both images to ECR. Wait until it's green. Don't run **Deploy to AWS** yet: the website doesn't exist on AWS yet.

Note the 7-character commit id the images were tagged with. It's the start of the commit hash in the run's title, or run:

```bash
git rev-parse --short=7 HEAD
```

### 6. Build everything else

In `infra/terraform/terraform.tfvars`, set `image_tag` to that commit id, for example `image_tag = "a1b2c3d"`. Then:

```bash
cd infra/terraform
terraform apply
```

This takes about 15 to 20 minutes; the database takes the longest. It creates the VPC, load balancer, WAF, database, Fargate service, email setup and alarms. The certificate step waits until the GoDaddy change from step 2 has taken effect.

### 7. Click three confirmation emails

AWS sends these to your inbox during step 6:
1. **Amazon Web Services – Email Address Verification Request**: click the link. Without it, no notification emails can be sent.
2. **AWS Notification – Subscription Confirmation**: click **Confirm subscription**. This turns on the alarm emails.
3. The SES domain verifies itself through DNS within about 15 minutes. Check it with:

   ```bash
   aws sesv2 get-email-identity --email-identity redsparrowenterprise.in --query VerifiedForSendingStatus
   ```

   It should print `true`.

### 8. Run the first deploy

In GitHub, go to **Actions → Deploy to AWS → Run workflow**. Leave the branch as `main` and the tag empty, then click **Run workflow**.

It checks the images exist, registers the task definition and waits until both copies are healthy (2 to 5 minutes). Then https://www.redsparrowenterprise.in is live.

### 9. Test it

1. Open the site, fill in **Request your assessment** with your own details, and submit. The email should arrive within a minute. Its **Reply** goes straight to the visitor.
2. In GitHub, run **Actions → Live site smoke test**. It checks HTTPS, the redirect, the security headers, and that WAF blocks a SQL injection attempt.

## Every change after that

1. `git push` to `main`.
2. The pipeline runs the tests, SonarQube, the build, Trivy and the upload to ECR. If any step fails, nothing is deployed.
3. When the CI/CD run is green, go to **Actions → Deploy to AWS → Run workflow**.
4. ECS starts the new version alongside the old one and switches traffic only when it's healthy. If it never becomes healthy, ECS **rolls back automatically** and the pipeline goes red.
5. To roll back manually, run **Deploy to AWS** and type an older commit id (7 characters) in the **tag** box.

Only change `image_tag` in `terraform.tfvars` for the very first deploy. After that, the pipeline owns the version, and `terraform apply` leaves the running version alone.

## Working on the website (React)

```bash
cd frontend
npm install          # first time only
npm run dev          # live preview at http://localhost:5173 (calls to /api go to the API on :8080)
npm run build        # production files in frontend/dist/
```

- All the wording, services, FAQ and contact details are in `src/content.js`.
- Each section is a component in `src/components/`. Styles are in `src/styles.css` (mobile first; sizes in rem so the page scales up on large monitors).
- The Docker image builds the site itself, so the pipeline needs no changes.
- Quick test on a plain EC2 + nginx server: copy the **contents** of `frontend/dist/` into nginx's web folder (`/var/www/html` on Ubuntu).

## Reading the form submissions

Every request is emailed to you, with all fields included. The database keeps the permanent record. It deliberately can't be reached from the internet. To look at it, use the **RDS Query Editor** in the AWS console, or add a small admin page later (see Future upgrades).

## Monthly cost (rough estimate, Mumbai, running all month)

| Item | Approx. USD / month |
|---|---|
| 2 Fargate tasks (0.25 vCPU, 0.5 GB each, x86) | 18–20 |
| 2 public IPv4 addresses for the tasks | 7 |
| Application Load Balancer | 18–22 |
| WAF (web ACL + 6 rules + requests) | 11–12 |
| RDS PostgreSQL db.t4g.micro, single-AZ, 20 GB gp3 | 15–18 |
| CloudWatch logs and alarms, Secrets Manager, Route 53, ECR, SES | 3–6 |
| **Total** | **about 72–85 (roughly ₹6,000–7,500)** |

These are estimates. Check current prices in the AWS Pricing Calculator. The budget in `monitoring.tf` emails you if a month is heading past `monthly_budget_usd` (default $90).

Ways to go lower:
- `desired_count = 1` saves about $13. The site is then down for a few minutes if that one copy fails.
- Remove the `AWSManagedRulesLinuxRuleSet` rule group from `waf.tf` (the site doesn't run PHP or shell scripts) to save $1.
- New AWS accounts get free-tier credits that cover some of this at first.

## Future upgrades (turn on as the business grows)

| When | Change | How | Extra cost |
|---|---|---|---|
| Clients depend on the site daily | Database standby in a second zone, with automatic failover | `db_multi_az = true`, then `terraform apply` (no downtime) | about +$15–18 |
| You want a read copy or a disaster-recovery database | Read replica in another AZ or region | Add an `aws_db_instance` with `replicate_source_db` | about +$15–18 |
| More traffic | More copies, or auto scaling | Raise `desired_count`, or add `aws_appautoscaling_target` + policy on CPU | per task about $9.5 |
| You'd rather not have public IPs on the tasks | Private subnets + VPC endpoints (ECR, Logs, Secrets Manager, SES) or one NAT gateway | Add the subnets and endpoints, then set `assign_public_ip = false` | about +$35–45 |
| You want to read requests in a browser | Small admin page behind Cognito login | A new `/api/admin` route + Cognito user pool + ALB authenticate action | about $0–5 |
| Showcase Kubernetes and GitOps for clients | Back to EKS + Argo CD | The original `redsparrow-platform` folder has the full setup | about +$200 |
| Stricter database access | Dedicated least-privilege DB user for the API | Create it with SQL, store it in Secrets Manager, point `DB_SECRET_ARN` at it | $0.40 |

## Known limits

- The backend tests pass (20 of 20), `npm audit` is clean, and every Terraform file parses and the workflow YAML is valid. But this version **hasn't yet been run with `terraform plan`, built with Docker or deployed to a real AWS account.** Expect to fix small things on the first apply, and run `terraform plan` before `apply`.
- The containers have public IPs for outbound traffic only. Their security group accepts nothing except the load balancer. This is the trade for not paying for a NAT gateway.
- SES starts in sandbox mode, which can send only to verified addresses. That's all this site needs, because it only emails you. Request production access only if you later want to email visitors.
- If you protect `main` with required pull requests, the pipeline still works, because it no longer commits to the repo.
- If you later move to GitHub Enterprise, or make the repo public, you can switch back to an approval button: add `environment: production` to the deploy job and set required reviewers on that environment.
