// Everything the site says lives here. Edit this file; the page follows.
// Content follows Vitalis_Ogbonna_CV.pdf (December 2026).

export const profile = {
  name: 'Vitalis Ogbonna',
  handle: 'agavitalis',
  role: 'Senior Backend & DevOps Engineer Lead',
  summary:
    'Ten years building, deploying and running cloud-native systems on AWS and Azure, from sportsbook bet placement to core banking. I design event-driven microservices and own the whole path to production: containers, infrastructure as code, CI/CD, and the security checks built into it.',
  now: 'Leading backend and platform work at DraftKings, building high-throughput sportsbook services on Kubernetes in AWS. MSc in Cyber Security, First Class Honours.',
  email: 'agavitalisogbonna@gmail.com',
  links: [
    { label: 'GitHub', href: 'https://github.com/agavitalis' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/agavitalis' },
    { label: 'Medium', href: 'https://medium.com/@agavitalis' },
  ],
};

// The career line under the hero. Order matters; the last stage is "now".
export const path = [
  { stage: 'Foundations', detail: 'B.Eng Electronic Engineering, UNN' },
  { stage: 'Backend', detail: 'C# microservices and Azure releases at Tenece, 2016' },
  { stage: 'Cloud', detail: 'Banking services at Access Bank, Kubernetes on AWS at Slide' },
  { stage: 'DevSecOps', detail: 'Slide, United Capital, and an MSc in Cyber Security' },
  { stage: 'Platform lead', detail: 'Sportsbook services at DraftKings' },
];

// Products where Vitalis formed the engineering team and led it. Shown first, as "Teams I built".
export const ventures: { name: string; domain: string; summary: string; reach?: string; href?: string; linkLabel?: string }[] = [
  {
    name: 'DigitPay',
    domain: 'Cross-border wallet',
    summary:
      'A multi-currency wallet for spending across Africa: hold stablecoins or local money, convert when needed, and pay bank accounts, mobile money and merchants by QR code.',
    reach: 'Live in Nigeria, Ghana, Kenya, Rwanda and Uganda, on Stellar, Solana, BSC and Base.',
    href: 'https://digitpay.finance/',
    linkLabel: 'digitpay.finance',
  },
  {
    name: 'Oneway',
    domain: 'Wallet payments & retail',
    summary:
      'Shoppers scan items as they go and pay instantly from their Oneway wallet, skipping the checkout queue. Retailers get AI-powered inventory, POS tools and self-checkout in one suite.',
    reach: 'Launched in Abuja, for supermarkets and local retailers.',
    href: 'https://www.tryoneway.com/',
    linkLabel: 'tryoneway.com',
  },
  {
    name: 'Ibx',
    domain: 'Peer-to-peer exchange',
    summary:
      'A Nigerian platform for peer-to-peer currency trading, with USD/NGN and other pairs, plus peer-to-peer loans, spot and leverage trading, and fast withdrawals to local banks.',
    reach: '235,000+ app downloads and 10,000+ daily active users, with zero fees on peer-to-peer fiat trades.',
    href: 'https://www.ibxp2p.com/',
    linkLabel: 'ibxp2p.com',
  },
  {
    name: 'Ebeaku',
    domain: 'Deployment platform',
    summary:
      'Deploy apps in a few clicks: point it at a GitHub repo, a Git URL or a Docker image and get a running service with its own URL. Zero-downtime releases, one-click rollback, live logs and encrypted secrets, on a server you own.',
    reach: 'Deploying in Lagos first, with sign-ups opening shortly.',
    href: 'https://ebeaku.com/',
    linkLabel: 'ebeaku.com',
  },
  {
    name: 'CribMD',
    domain: 'Digital health',
    summary:
      'Affordable healthcare on demand: consult a licensed doctor by chat, audio or video, book a doctor home visit, order medicine from the online pharmacy, or join an individual or corporate health plan.',
    reach: 'Consultations from ₦1,000, with no subscription. Backed by the Google for Startups Accelerator and Norrsken.',
    href: 'https://www.cribmd.com/',
    linkLabel: 'cribmd.com',
  },
];

// Pioneered projects. `art` picks the drawing beside each one (src/components/ProjectArt.astro).
export type Art = 'stream' | 'ledger' | 'chat' | 'cdn' | 'route' | 'payroll' | 'core' | 'loan' | 'gateway';
export const recent: { title: string; org: string; domain: string; art: Art; summary: string; period?: string }[] = [
  {
    title: 'Sportsbook bet placement',
    org: 'DraftKings',
    domain: 'Sports betting',
    art: 'stream',
    summary:
      'High-throughput bet-placement APIs and sportsbook microservices on Kubernetes in AWS, with Kafka event flows designed for idempotency, consistency and fault tolerance.',
  },
  {
    title: 'Digital banking platform',
    org: 'United Capital PLC',
    domain: 'Fintech',
    art: 'ledger',
    summary:
      'Core banking microservices for transfers, bill payments, cards and reconciliation, shipped through DevSecOps pipelines with code analysis, image scanning and secrets management.',
  },
  {
    title: 'Social commerce chatbot',
    org: 'Slide',
    domain: 'Commerce',
    art: 'chat',
    summary:
      'Re-architected a chatbot serving thousands of vendors into a modular engine across retail verticals. NLP dialogue flows lifted customer interaction by 40%.',
  },
  {
    title: 'Stablecoin payment gateway',
    org: 'Ivorypay (consulting)',
    domain: 'Stablecoin payments',
    art: 'gateway',
    summary:
      'Payment infrastructure that lets African businesses collect by bank transfer, mobile money, USDC and USDT, with on and off-ramps, treasury and developer APIs. Live in 16 African countries.',
  },
  {
    title: 'Core banking services',
    org: 'Access Bank',
    domain: 'Banking',
    art: 'core',
    summary:
      'Backend services for accounts and transactions in the core banking platform, with balanced double-entry postings, and containerised releases through CI/CD so changes ship without downtime.',
  },
  {
    title: 'Loan platform',
    org: 'Access Bank',
    domain: 'Lending',
    art: 'loan',
    summary:
      'Services behind digital lending, from loan application and approval through disbursement to repayment tracking, with monitoring and logging for production support.',
  },
  {
    title: 'International Energy Agency platform',
    org: 'Area17 (consulting)',
    domain: 'Web platforms',
    art: 'cdn',
    summary:
      'Cut average page load by over 50% with responsive media on Imgix and CloudFront, plus autoscaling and CDN work for Accor and Fondation Louis Vuitton.',
  },
  {
    title: 'Results, hospital & payroll systems',
    org: 'Tenece Professional Services',
    domain: 'Public sector',
    art: 'payroll',
    summary:
      'C# microservices with RabbitMQ for university results management, plus hospital management and payroll systems, released to Azure through Azure DevOps.',
  },
];

// Career breakdown, newest first.
export const earlier = [
  {
    period: '2025 – now',
    role: 'Senior Software Engineer Lead (Backend & Platform)',
    org: 'DraftKings, Ireland (remote)',
    summary:
      'Sportsbook microservices and bet-placement APIs on Kafka, Kubernetes and AWS. Owns observability with Datadog and OpenTelemetry, and leads incident response and architecture reviews.',
  },
  {
    period: '2023 – 2025',
    role: 'Senior Engineering Lead (Backend, DevOps & Cloud)',
    org: 'United Capital PLC, London',
    summary:
      'Led backend, DevOps and cloud architecture for the digital banking platform. Built DevSecOps pipelines, ran Azure infrastructure and set engineering standards.',
  },
  {
    period: '2021 – 2023',
    role: 'Senior Software Engineer (Backend & DevOps)',
    org: 'Slide, Saudi Arabia',
    summary:
      'Moved monolith components to event-driven microservices on Kafka, containerised them on AWS, and added tracing and Prometheus and Grafana dashboards.',
  },
  {
    period: '2019 – 2021',
    role: 'Senior Software Engineer',
    org: 'Access Bank, Lagos',
    summary:
      'Built backend services for the core banking platform and the loan platform. Set up CI/CD pipelines, moved services into containers for zero-downtime releases, and added centralised logging and monitoring.',
  },
  {
    period: '2016 – 2019',
    role: 'Software Engineer (Backend)',
    org: 'Tenece Professional Services, Lagos',
    summary:
      'C# microservices with RabbitMQ, hospital and payroll systems, and the Nigeria Broadcasting Commission portal, released through Azure DevOps.',
  },
];

export const skills = [
  { area: 'Languages', items: 'C# (.NET), Java (Spring Boot), TypeScript (Node.js), Python (Flask & Django)' },
  { area: 'Architecture', items: 'Microservices, Event-Driven Architecture, Domain-Driven Design (DDD), Clean Architecture, REST, gRPC' },
  { area: 'Data', items: 'PostgreSQL, MySQL, SQL Server, Oracle, MongoDB, Redis, Elasticsearch' },
  { area: 'Messaging', items: 'Kafka, RabbitMQ' },
  { area: 'Cloud', items: 'AWS (EC2, ECS, Lambda, S3, CloudFront), Azure (Monitor, Application Insights), GCP' },
  { area: 'Containers', items: 'Docker, Kubernetes, Helm' },
  { area: 'Infrastructure', items: 'Terraform, Ansible, Packer' },
  { area: 'CI/CD', items: 'GitHub Actions, Azure DevOps, GitLab CI/CD, Jenkins, CircleCI, Argo CD' },
  { area: 'Security', items: 'DevSecOps, SonarQube, Container Image Scanning, Secrets Management' },
  { area: 'Observability', items: 'Datadog, OpenTelemetry, Prometheus, Grafana, ELK Stack, Sentry, Seq' },
];

export const recognition = [
  'MSc Cyber Security, Technological University of the Shannon, First Class Honours',
  'B.Eng Electronic Engineering, University of Nigeria, Nsukka, Second Class Upper',
  'CKAD: Certified Kubernetes Application Developer',
  'AWS Certified Cloud Practitioner',
  'Microsoft Azure Fundamentals (AZ-900)',
  'Palo Alto Networks cloud security certifications',
  'Huawei HCNA and HCNA trainer',
  'Huawei Seeds for the Future award, 2018',
  'Learnable best developer, 2017',
  'Mentor, Andela Learning Community',
];
