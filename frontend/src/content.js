// All the words on the website live here, so they can be changed without touching the layout.

export const CONTACT = {
  email: 'redsparrowcloudcomputing@gmail.com',
  phone: '+91 95249 25730',
  phoneHref: 'tel:+919524925730',
  office: 'Vaniyambadi, Tamil Nadu, India',
};

export const NAV = [
  { href: '#services', label: 'Services' },
  { href: '#security', label: 'Security' },
  { href: '#leather', label: 'For manufacturers' },
  { href: '#process', label: 'How we work' },
  { href: '#faq', label: 'FAQ' },
];

export const PROOF = [
  { title: 'Your choice of cloud', text: 'AWS, Microsoft Azure or Google Cloud' },
  { title: 'Encrypted', text: 'Protected when stored and when sent' },
  { title: 'Kept in India', text: 'Data stored in Indian cloud regions' },
  { title: 'Always yours', text: 'Your account and keys stay in your name' },
];

// featured: shown as a large dark card
export const SERVICES = [
  {
    icon: 'vault', featured: true,
    title: 'Secure file storage and backup',
    text: 'Your files are stored safely and backed up automatically every day, so one bad day never costs you your records.',
    points: ['Every saved version is kept, so an overwritten file can be recovered', 'Backups that ransomware or a mistake cannot wipe out', 'Shared folders, with access set per person and per unit'],
  },
  {
    icon: 'move', featured: true,
    title: 'Cloud migration',
    text: 'We move your files, servers, Tally or ERP, and email from office PCs and local servers to the cloud, without interrupting production.',
    points: ['A full inventory before anything moves', 'Moves planned in stages, often overnight', 'Old and new run side by side until you approve'],
  },
  {
    icon: 'dr', title: 'Disaster recovery',
    text: 'If a PC dies, a server fails or a unit floods, we bring your systems back online from the cloud.',
    points: ['Copies kept safely away from the original', 'Recovery time agreed in writing', 'Recovery rehearsed, with a report each time'],
  },
  {
    icon: 'eye', title: '24/7 monitoring and alerts',
    text: 'We watch your systems’ health, costs and security around the clock, and you hear from us first.',
    points: ['Alerts before problems become downtime', 'Suspicious activity acted on quickly', 'A monthly health and cost report'],
  },
  {
    icon: 'code', title: 'Automated, documented setup',
    text: 'Your cloud is set up in a consistent, documented way, so nothing depends on one person’s memory.',
    points: ['Every change reviewed and recorded', 'Rebuilt quickly if ever needed', 'The same approach on any cloud'],
  },
  {
    icon: 'pipe', title: 'Faster, safer software releases',
    text: 'If you build software, we automate testing and releases so updates reach your users safely and quickly.',
    points: ['Every change checked before release', 'Quick rollback if something goes wrong', 'Security checks in every release'],
  },
  {
    icon: 'box', wide: true, title: 'Modern, scalable applications',
    text: 'Your applications stay fast and available, from quiet months to peak export season.',
    points: ['Runs the same way everywhere', 'Grows in busy seasons, shrinks after', 'Recovers automatically from failures'],
  },
  {
    icon: 'rupee', wide: true, title: 'Cost control',
    text: 'You only pay for what you actually use, and you always know what you are paying for.',
    points: ['Capacity sized to your real workload', 'Older files moved to lower-cost storage', 'Budget alerts before any surprise'],
  },
];

export const LAYERS = [
  { color: '#ff3b47', title: 'Encryption', text: 'Your files are encrypted when stored and when sent, and you control the keys.' },
  { color: '#ff5a3f', title: 'Identity', text: 'Each person has their own protected login and sees only what their job needs.' },
  { color: '#ff7a45', title: 'Network', text: 'Your systems sit in a private network that is closed to the public internet. Only the traffic your business needs gets through.' },
  { color: '#ff9a5c', title: 'Detection', text: 'Activity is recorded and watched around the clock, so anything unusual is spotted and acted on quickly.' },
  { color: '#ffb98a', title: 'Recovery', text: 'If something goes wrong, your files come back. Backups are kept in more than one place, and restores are tested regularly.' },
];

export const USES = [
  { icon: 'pattern', title: 'Design and pattern files', text: 'Product designs, patterns and sample photos are kept in one shared library across every unit, and earlier versions are never lost.' },
  { icon: 'doc', title: 'Buyer orders and export documents', text: 'Invoices, shipping bills, packing lists and certificates are filed by buyer and season, searchable and backed up.' },
  { icon: 'restore', title: 'Tally and ERP backup', text: 'Accounts and production data are copied off-site every night, encrypted, so a failed office PC no longer means lost books.' },
  { icon: 'shield', title: 'Buyer audits and compliance', text: 'Access records show exactly who opened or changed a file. That evidence helps during buyer audits and with India’s DPDP Act obligations.' },
  { icon: 'factory', title: 'Multiple units, one system', text: 'The head office, tannery and stitching units all work from the same secure files, with access set for each team.' },
  { icon: 'lock', title: 'Ransomware protection', text: 'Protected backups mean that even if a PC gets infected, your files can be restored to the day before.' },
];

export const STEPS = [
  { icon: 'search', title: 'Assess', text: 'We review your files, systems, internet connection and risks.', tag: 'Free, on site' },
  { icon: 'plan', title: 'Plan', text: 'A written design with security controls and a monthly cost estimate.', tag: 'You approve it first' },
  { icon: 'arrow', title: 'Migrate', text: 'We set everything up, move the data, and test it alongside your current setup.', tag: 'No production downtime' },
  { icon: 'shieldCheck', title: 'Run and protect', text: 'Monitoring, backups, updates and a monthly report on your system’s health and cost.', tag: 'Ongoing support' },
];

export const TRUST = [
  { title: 'Your data stays yours', text: 'Everything runs in a cloud account registered in your company’s name, on whichever platform you choose. You hold the encryption keys, and you can leave us at any time without losing anything.' },
  { title: 'Kept in India', text: 'By default we store your data in Indian cloud regions, so it stays close to you and under Indian law.' },
  { title: 'Nothing hidden', text: 'Your whole setup is documented. You can see every rule, every user and every rupee spent.' },
  { title: 'Proven recovery', text: 'We don’t just take backups. We restore them on a schedule and give you a report showing that they work.' },
  { title: 'Clear monthly cost', text: 'You get an estimate before we start and a bill breakdown every month. Budget alerts stop any surprises.' },
  { title: 'People you can meet', text: 'A local team that visits your unit and explains things in plain language, without the jargon.' },
];

export const FAQ = [
  { q: 'Is the cloud really safer than our office server?', a: 'Usually it is. An office server can be stolen, damaged by power surges, flooded or hit by ransomware, and it often has no tested backup. On any of the three major clouds, your files are encrypted, copied across several data centres and can be protected against deletion.' },
  { q: 'Who can see our files?', a: 'Only the people you approve. The cloud provider’s staff cannot read your encrypted data, and our engineers’ access is logged and can be removed by you at any time.' },
  { q: 'What happens if our internet goes down?', a: 'Your data stays safe in the cloud. For teams that need to keep working offline, we can set up a local copy that syncs back automatically when the connection returns.' },
  { q: 'How much will it cost?', a: 'Cloud providers charge for what you use. A small exporter’s backup and file storage often costs less than a single office server’s upkeep. You get an exact estimate after the free assessment.' },
  { q: 'Which cloud should we choose: AWS, Azure or Google Cloud?', a: 'That is your decision, and we help you make it. During the assessment we compare the three for your software, buyer requirements and costs, and recommend a fit. We can also combine more than one cloud.' },
  { q: 'How long does a move take?', a: 'A backup and file-storage setup can be live in days. Moving full systems such as ERP takes longer and is planned in stages so production never stops.' },
];

// Must match ALLOWED_INTERESTS in backend/src/validate.js
export const INTERESTS = [
  { value: 'Secure backup and file storage', hint: 'Daily backups, every version kept', icon: 'vault' },
  { value: 'Moving our systems to the cloud', hint: 'Files, Tally or ERP, servers, email', icon: 'move' },
  { value: 'Managed cloud and monitoring', hint: 'We run it and watch it 24/7', icon: 'eye' },
  { value: 'Disaster recovery', hint: 'Back online fast after a failure', icon: 'dr' },
  { value: 'Website and application hosting', hint: 'Fast, secure and always available', icon: 'browser' },
  { value: 'Security review', hint: 'Find and fix weak spots', icon: 'shieldCheck' },
  { value: 'Cloud cost review', hint: 'Cut waste from your current bill', icon: 'rupee' },
  { value: 'Not sure yet', hint: 'We will help you decide', icon: 'question' },
];
