// Single source of truth for the professional content of the site.
// The Home, Projects, Expertise and Experience pages all read from here,
// so updating the CV means editing this one file.

export const profile = {
  name: 'Petar Gadzhev',
  title: 'Software Architect',
  focus: 'Agentic AI, cloud-native, observability and data solutions',
  location: 'Sofia, Bulgaria',
  // Stored reversed and split so the address never appears as plain text in
  // the repository or the built HTML; EmailButton.astro rebuilds it on click.
  emailParts: { user: 'vejdag.ratep', domain: 'moc.liamg' },
  linkedin: 'https://www.linkedin.com/in/petargadzhev',
  github: 'https://github.com/petargadjev',
  cv: '/petar-gadzhev-cv.pdf',
  summary:
    'Software architect with 20+ years of experience designing and delivering enterprise applications across diverse technology stacks and business domains. I turn complex requirements into practical, scalable solutions and adapt quickly to new technologies. As a team leader, I build autonomous, proactive teams by giving people ownership and trust.',
  intro:
    'Most recently, I single-handedly architected, implemented and tested a multi-agent AI workspace where employees and AI agents collaborate. Before that, I was lead architect of valantic’s CX Monitoring, a real-time e-commerce monitoring product that turns storefront, audit, order and catalog data into business KPIs and alerts.',
  languages: [
    { name: 'Bulgarian', level: 'Native' },
    { name: 'English', level: 'Advanced' },
  ],
};

export const stats = [
  { amount: '20+', title: 'Years building software' },
  { amount: '8+', title: 'CX Monitoring client setups' },
  { amount: '14', title: 'PSA and work-management integrations' },
  { amount: '12', title: 'Teams on the cloud-native reference architecture' },
];

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  url: string;
  urlLabel: string;
  context: string;
  problem: string;
  role: string;
  highlights: string[];
  stack: string[];
  icon: string;
}

export const projects: Project[] = [
  {
    slug: 'predikt-ai',
    name: 'Predikt AI',
    tagline: 'Business automation platform where people and AI agents work together',
    url: 'https://prediktai.com',
    urlLabel: 'prediktai.com',
    context: 'Software Architect, part-time · 2023 – now',
    problem:
      'Turns a company’s fragmented knowledge, data and workflows into a living operational model. It covers account, resource, delivery and finance management, simulates the impact of business decisions and carries out approved actions across the systems a company already runs.',
    role: 'Owns the end-to-end architecture: application, data and AI layers, cloud infrastructure and third-party integrations. Hands-on from design to release, working directly with the CEO and a team of two engineers.',
    highlights: [
      'AI Workspace: single-handedly architected, implemented and tested a multi-agent environment where employees and AI agents automate mission-critical business workflows. Built on LangGraph and Deep Agents, with MCP giving agents access to platform data and external systems, and GraphRAG over a Neo4j knowledge graph for grounded answers.',
      'Platform: Next.js/TypeScript on Vercel, backed by Supabase (PostgreSQL, pgvector), with an analytics layer on BigQuery, dbt and Cube.dev delivering real-time capacity, utilisation and margin KPIs.',
      'Integrations with 14 PSA and work-management systems, including ClickUp, HubSpot, Monday and Atlassian. Customers import clients, projects and timesheets within hours of signing up.',
    ],
    stack: [
      'LangGraph',
      'Deep Agents',
      'MCP',
      'Neo4j',
      'GraphRAG',
      'Next.js',
      'Supabase',
      'BigQuery',
      'dbt',
      'Cube.dev',
    ],
    icon: 'tabler:brain',
  },
  {
    slug: 'invoicee',
    name: 'Invoicee',
    tagline: 'Automated billing and invoicing for Jira',
    url: 'https://marketplace.atlassian.com/apps/1234960/invoicee-automated-billing-and-invoicing-solution?hosting=cloud&tab=overview',
    urlLabel: 'Atlassian Marketplace',
    context: 'Part of the Predikt AI ecosystem',
    problem:
      'Teams that track their work in Jira still bill clients from spreadsheets. Invoicee turns tracked work into invoices without leaving Jira.',
    role: 'Designed and built the app as one of two Jira plugins that extend Predikt AI to teams already working in Jira.',
    highlights: [
      'Billing and invoicing generated from Jira work data.',
      'Brings Predikt AI’s finance capabilities into the Atlassian ecosystem.',
    ],
    stack: ['Jira Cloud', 'Atlassian Marketplace'],
    icon: 'tabler:file-invoice',
  },
  {
    slug: 'uat-ninja',
    name: 'UAT Ninja',
    tagline: 'User acceptance test management for Jira',
    url: 'https://marketplace.atlassian.com/apps/1235310/uat-ninja-user-acceptance-test-management-for-jira?hosting=cloud&tab=overview',
    urlLabel: 'Atlassian Marketplace',
    context: 'Part of the Predikt AI ecosystem',
    problem:
      'User acceptance testing usually lives outside the tracker, so sign-off is hard to follow. UAT Ninja plans, runs and tracks acceptance tests inside Jira.',
    role: 'Designed and built the app as the second Jira plugin complementing Predikt AI.',
    highlights: [
      'Acceptance test planning, execution and sign-off next to the Jira issues they cover.',
      'Extends the product’s reach to delivery teams already working in Jira.',
    ],
    stack: ['Jira Cloud', 'Atlassian Marketplace'],
    icon: 'tabler:checklist',
  },
  {
    slug: 'cx-monitoring',
    name: 'CX Monitoring',
    tagline: 'Real-time e-commerce monitoring for retail operations teams',
    url: 'https://www.valantic.com/en/cx/services/cx-monitoring/',
    urlLabel: 'valantic.com',
    context: 'Lead architect at valantic · 2019 – 2026',
    problem:
      'Storefront teams need to know about revenue-impacting problems before customers do. CX Monitoring turns Salesforce B2C Commerce Cloud storefront, audit, order and catalog data into business and application KPIs with alerting.',
    role: 'Architected, implemented and tested the product from concept to client showcases.',
    highlights: [
      'Root-cause analysis dashboards, operational reporting and an executive summary of storefront business and operational performance.',
      'Grew to 8+ client setups, including a variant for L1 technical support in omni-channel retail integrated with MS Dynamics and Azure.',
    ],
    stack: ['Salesforce B2C Commerce Cloud', 'Splunk', 'Azure Monitor', 'OpenTelemetry', 'Python'],
    icon: 'tabler:activity-heartbeat',
  },
];

export const expertise = [
  {
    title: 'Microservices architecture',
    description: 'Service boundaries, event-driven integration and contracts with OpenAPI and AsyncAPI.',
    icon: 'tabler:hierarchy-3',
  },
  {
    title: 'Cloud-native architecture',
    description: 'Reference architectures, templates and paved roads that a dozen teams adopted.',
    icon: 'tabler:cloud-computing',
  },
  {
    title: 'Cloud services on GCP, AWS and Azure',
    description: 'GKE, Cloud Run, BigQuery, Pub/Sub, Lambda, ECS, DynamoDB, Azure Service Bus and Functions.',
    icon: 'tabler:cloud',
  },
  {
    title: 'Container orchestration with Kubernetes',
    description: 'Helm-based deployments, cluster policies and CI/CD for JVM microservices.',
    icon: 'tabler:brand-docker',
  },
  {
    title: 'Infrastructure as code',
    description: 'Terraform modules and GitHub Actions workflows that make environments reviewable.',
    icon: 'tabler:code',
  },
  {
    title: 'Observability and SRE',
    description: 'SLIs, SLOs, alerts and dashboards as code, governed by organisational policies.',
    icon: 'tabler:chart-dots-3',
  },
  {
    title: 'OpenTelemetry and OpenSLO',
    description: 'Logs, traces and metrics tagged with business domain and application from day one.',
    icon: 'tabler:telescope',
  },
  {
    title: 'Data engineering and analytics',
    description: 'BigQuery, dbt and Cube.dev semantic layers for real-time business KPIs.',
    icon: 'tabler:database',
  },
  {
    title: 'Agentic AI and machine learning',
    description: 'Multi-agent systems with LangGraph and Deep Agents, MCP tools and GraphRAG.',
    icon: 'tabler:robot',
  },
];

export const skillGroups = [
  {
    title: 'Programming',
    icon: 'tabler:terminal-2',
    items: ['JVM (Java and Kotlin)', 'Node.js (JavaScript and TypeScript)', 'Python', 'SQL and PL/SQL'],
  },
  {
    title: 'Frameworks',
    icon: 'tabler:stack-2',
    items: ['LangGraph and Deep Agents', 'Quarkus and Spring Boot', 'Next.js and React', 'Flask and FastAPI'],
  },
  {
    title: 'AI and data',
    icon: 'tabler:sparkles',
    items: ['MCP', 'Neo4j and GraphRAG', 'LlamaIndex', 'LangSmith', 'pgvector', 'BigQuery', 'dbt', 'Cube.dev'],
  },
  {
    title: 'Cloud and platform',
    icon: 'tabler:server-2',
    items: ['Google Cloud', 'AWS', 'Azure', 'Kubernetes', 'Helm', 'Terraform', 'GitHub Actions', 'Vercel', 'Supabase'],
  },
  {
    title: 'Observability',
    icon: 'tabler:eye',
    items: ['OpenTelemetry', 'OpenSLO', 'Splunk Cloud and Observability', 'Azure Monitor', 'New Relic'],
  },
  {
    title: 'Messaging and integration',
    icon: 'tabler:arrows-exchange',
    items: ['Apache Kafka', 'Google Pub/Sub', 'Azure Service Bus', 'OpenAPI', 'AsyncAPI'],
  },
];

export const domains = [
  'Professional services automation',
  'E-commerce in retail',
  'Inventory and logistics',
  'Payments',
  'Retail banking',
];

export interface Job {
  role: string;
  company: string;
  url?: string;
  period: string;
  description: string;
  responsibilities?: string[];
  achievements: { title: string; text: string }[];
  stack: string[];
  tags: string[];
}

export const experience: Job[] = [
  {
    role: 'Software Architect',
    company: 'Predikt AI (part-time)',
    url: 'https://prediktai.com',
    period: '10/2023 – now',
    description:
      'A business automation platform that turns a company’s fragmented knowledge, data and workflows into a living operational model where people and AI agents work together.',
    responsibilities: [
      'Owns the end-to-end architecture of the platform: application, data and AI layers, cloud infrastructure and third-party integrations.',
      'Hands-on across the full lifecycle, from design and implementation to testing and release, working directly with the CEO and a team of 2 engineers.',
      'Sets the technical direction and standards for the product, including how AI capabilities are built into core business workflows.',
    ],
    achievements: [
      {
        title: 'Platform architecture',
        text: 'Designed the core architecture: a Next.js/TypeScript application on Vercel, backed by Supabase (PostgreSQL, pgvector), with an analytics layer on BigQuery, dbt and Cube.dev delivering real-time capacity, utilisation and margin KPIs.',
      },
      {
        title: 'AI Workspace',
        text: 'Single-handedly architected, implemented and tested a multi-agent environment where employees and AI agents automate mission-critical business workflows. Built on LangGraph and Deep Agents, with MCP giving agents access to platform data and external systems, and GraphRAG over a Neo4j knowledge graph for grounded, context-aware answers.',
      },
      {
        title: 'Integrations',
        text: 'Built integrations with 14 PSA and work-management systems, including ClickUp, HubSpot, Monday and Atlassian, letting customers import existing clients, projects and timesheets within hours of signing up.',
      },
      {
        title: 'Atlassian ecosystem',
        text: 'Designed and built two Jira plugins complementing the platform, Invoicee for invoicing and UAT Ninja for user acceptance testing.',
      },
    ],
    stack: [
      'TypeScript',
      'Python',
      'LangGraph',
      'Deep Agents',
      'MCP',
      'Neo4j',
      'LlamaIndex',
      'Next.js',
      'React',
      'Supabase',
      'pgvector',
      'LangSmith',
      'Google Cloud',
      'Vercel',
      'Cube.dev',
      'dbt',
    ],
    tags: ['Agentic AI', 'Cloud-native', 'Data engineering', 'GraphRAG', 'Workflow automation'],
  },
  {
    role: 'Software Architect',
    company: 'valantic CME (formerly AIOPSGroup)',
    url: 'https://www.valantic.com',
    period: '12/2019 – 03/2026',
    description:
      'Part of valantic, a European digital consultancy delivering e-commerce, monitoring and cloud engineering services for retail and consumer brands.',
    responsibilities: [
      'Architect of the company’s CX Monitoring product, from concept through implementation, testing and client showcases.',
      'Worked with IKEA Digital’s Inventory & Logistics department in a contractor team acting as the experts for observability and cloud-native architecture.',
      'Aligned IKEA’s Platform Engineering, Observability Engineering and Architecture teams on CI/CD, observability, Kubernetes policies and cloud deployments, and mentored IKEA engineers on these practices.',
    ],
    achievements: [
      {
        title: 'CX Monitoring product',
        text: 'Architected, implemented and tested a real-time e-commerce monitoring product that turns Salesforce B2C Commerce Cloud data into business and application KPIs with alerting, root-cause analysis dashboards and executive summaries. Grew it to 8+ client setups.',
      },
      {
        title: 'Cloud-native reference architecture',
        text: 'Co-delivered a new architecture for IKEA’s Inventory & Logistics teams: Quarkus, Helm, Terraform and GitHub Actions. Adopted by a dozen teams and applied to each JVM-based microservice.',
      },
      {
        title: 'Observability as code',
        text: 'Built shared Terraform modules that provision OpenSLO-based alerts, SLIs and dashboards as code, giving every team consistent, reviewable observability from day one.',
      },
      {
        title: 'Microservice templates',
        text: 'Created templates that bootstrap new microservices with Helm chart values, CI/CD pipelines and OpenTelemetry configuration that tags telemetry with business domain and application.',
      },
      {
        title: 'Delivery order management',
        text: 'Contributed to IKEA’s delivery order application, which runs the delivery lifecycle within pick-and-pack and shipping for all EMEA and North America markets.',
      },
    ],
    stack: [
      'Quarkus',
      'Java',
      'Kotlin',
      'OpenAPI',
      'AsyncAPI',
      'Kubernetes',
      'GKE',
      'Pub/Sub',
      'Helm',
      'Terraform',
      'GitHub Actions',
      'Splunk',
      'Azure Monitor',
      'OpenTelemetry',
      'OpenSLO',
    ],
    tags: ['Microservices', 'Cloud-native', 'SRE', 'Observability as code', 'Inventory and logistics', 'E-commerce'],
  },
  {
    role: 'Software Architect',
    company: 'Westum',
    period: '02/2017 – 12/2019',
    description: 'IT services company delivering e-commerce engineering for international fashion and retail brands.',
    responsibilities: [
      'Designed and built integration and data solutions for two global fashion retailers, Bestseller and PUMA, from architecture through implementation and maintenance.',
      'Connected e-commerce storefronts with order management, warehouse and inventory systems, keeping data reliable and consistent across the order lifecycle.',
    ],
    achievements: [
      {
        title: 'Bestseller, event-driven order integration',
        text: 'Designed and implemented microservices on Apache Kafka, integrating omni-channel e-commerce with warehouse and inventory systems and managing order and shipment status. Built with Spring Boot on AWS RDS and DynamoDB.',
      },
      {
        title: 'PUMA, data-quality monitoring',
        text: 'Designed a serverless workflow on AWS Lambda that detects semantic issues in product and order data flowing to the Salesforce B2C Commerce Cloud storefront, stopping corrupt data before it reached customers.',
      },
      {
        title: 'PUMA, root-cause analysis',
        text: 'Correlated application logs with data-file analysis in Splunk, letting support teams trace data issues back to their source.',
      },
    ],
    stack: [
      'Spring Boot',
      'Java',
      'Python',
      'AWS Lambda',
      'ECS',
      'DynamoDB',
      'Azure Service Bus',
      'Apache Kafka',
      'Splunk',
    ],
    tags: ['Event-driven', 'Serverless', 'Data engineering', 'E-commerce'],
  },
  {
    role: 'Senior Software Engineer',
    company: 'EPAM Systems Bulgaria',
    url: 'https://www.epam.com',
    period: '04/2015 – 02/2017',
    description: 'Global software engineering company. Delivered client projects for Tesco Bank and Adidas.',
    achievements: [
      {
        title: 'Tesco Bank, Current Accounts journey',
        text: 'Worked with Tesco Bank’s teams in Scotland to redesign the Current Accounts customer journey, making it simpler while keeping the business logic intact. Built with Spring Web, JSP and Vert.x.',
      },
      {
        title: 'Adidas, real-time business intelligence',
        text: 'Helped build an application that processes the order event stream and produces real-time analytics on key e-commerce metrics, with Apache Storm, Kafka and Docker.',
      },
      {
        title: 'Office management tool',
        text: 'Built a workplace and inventory application with a Spring MVC backend on MongoDB and an AngularJS frontend, including an interactive office map.',
      },
    ],
    stack: ['Spring', 'Vert.x', 'Java', 'Apache Kafka', 'Angular', 'Docker', 'Rancher'],
    tags: ['Event-driven', 'Retail banking', 'E-commerce'],
  },
  {
    role: 'Senior Software Engineer',
    company: 'TechHuddle (now part of Ascent)',
    period: '11/2014 – 04/2015',
    description: 'Built e-commerce sites for retail clients on Salesforce B2C Commerce Cloud.',
    achievements: [
      {
        title: 'E-commerce development',
        text: 'Back-end and front-end features, scheduled data-feed jobs and Google Analytics Enhanced Ecommerce tracking.',
      },
      {
        title: 'Payment processing',
        text: 'Online payment authorisation and post-processing (capture, void and refund) for credit cards and PayPal.',
      },
    ],
    stack: ['Salesforce B2C Commerce Cloud', 'JavaScript'],
    tags: ['E-commerce', 'Payments'],
  },
  {
    role: 'Software Engineer → Senior Software Engineer and Team Lead',
    company: 'Paysafe (formerly Moneybookers, Skrill)',
    url: 'https://www.paysafe.com',
    period: '10/2004 – 10/2014',
    description:
      'Global payments company, home of the Skrill digital wallet. Grew from software engineer to team lead in the IT Finance and Banking department over ten years.',
    achievements: [
      {
        title: 'Payments reconciliation system',
        text: 'Designed a modular, pluggable reconciliation system that processed tens of thousands of customer bank payments per day and became the core tool of the Accounting and Reconciliation teams.',
      },
      {
        title: 'Finance and banking platform',
        text: 'Rebuilt the accounting system to be modular and configurable, and contributed to bulk payments for corporate online banking, ETL feeds into Oracle E-Business Suite and transaction reporting.',
      },
      {
        title: 'Team leadership',
        text: 'Mentored developers, balanced workload and tracked delivery while staying hands-on in Java, PL/SQL and Perl. Received the Leadership Award in May 2011, nominated by the team.',
      },
    ],
    stack: ['Java', 'JBoss', 'Tomcat', 'JPA', 'PL/SQL', 'Perl', 'Red Hat Linux'],
    tags: ['Distributed systems', 'Payments'],
  },
];
