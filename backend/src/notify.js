'use strict';

const { SESv2Client, SendEmailCommand } = require('@aws-sdk/client-sesv2');

/**
 * Sends you an email when someone books a demo on the website.
 *
 * Uses Amazon SES. Configure with:
 *   NOTIFY_FROM  sender, e.g. no-reply@redsparrowenterprise.in (a verified SES domain)
 *   NOTIFY_TO    where requests go, e.g. redsparrowcloudcomputing@gmail.com
 * If either is missing, notifications are switched off and nothing is sent.
 */
function createNotifier(env = process.env, { client, logger = console } = {}) {
  const from = env.NOTIFY_FROM;
  const to = env.NOTIFY_TO;
  if (!from || !to) {
    return { enabled: false, send: async () => {} };
  }
  const ses = client || new SESv2Client({ region: env.AWS_REGION });

  return {
    enabled: true,
    async send(request, id) {
      const lines = [
        `New demo request #${id}`,
        '',
        `Name:      ${request.name}`,
        `Phone:     ${request.phone || '-'}`,
        `Email:     ${request.email || '-'}`,
        `Wants:     ${request.interests.length ? request.interests.join(', ') : '-'}`,
      ];
      // The website form no longer asks for these two, but the API still accepts them.
      if (request.company) lines.push(`Company:   ${request.company}`);
      if (request.message) lines.push('', 'Message:', request.message);
      const subjectWho = request.company ? `${request.name} (${request.company})` : request.name;
      try {
        await ses.send(new SendEmailCommand({
          FromEmailAddress: from,
          Destination: { ToAddresses: [to] },
          ReplyToAddresses: request.email ? [request.email] : undefined,
          Content: {
            Simple: {
              Subject: { Data: `New demo request: ${subjectWho}`.slice(0, 200), Charset: 'UTF-8' },
              Body: { Text: { Data: lines.join('\n'), Charset: 'UTF-8' } },
            },
          },
        }));
      } catch (err) {
        // The request is already saved in the database, so a failed email never fails the form.
        logger.error('notification email failed:', err.message);
      }
    },
  };
}

module.exports = { createNotifier };
