export const projects = [
  {
    slug: 'gwg-platform', name: 'GWG Platform', category: 'Compliance & multi-tenancy',
    subtitle: 'Complex compliance. Clear boundaries.',
    summary: 'A multi-tenant anti-money-laundering platform with configurable onboarding and auditable screening workflows.',
    tags: ['Django', 'PostgreSQL', 'django-tenants', 'Scrapy'],
    context: 'Compliance teams need configurable client onboarding, firm-specific access, and a clear record of screening decisions. The platform combines these requirements within a multi-tenant application.',
    role: 'Implemented tenant-aware backend architecture, configurable questionnaire logic, sanctions-list scrapers, and screening workflows.',
    contributions: [
      ['Separate the data', 'Implemented django-tenants with separate database schemas, tenant-aware request handling, and firm-specific permissions.'],
      ['Make onboarding configurable', 'Built a versioned questionnaire catalogue and a rules engine that shows, hides, or requires questions based on previous answers.'],
      ['Keep decisions traceable', 'Developed SECO and FINMA sanctions-list scrapers, potential-match assessments, and audit records documenting review decisions and their rationale.']
    ],
    flow: ['Firm context', 'Tenant-aware request', 'Permissions & rules', 'Screening & audit'],
    result: 'Firm-specific data isolation, configurable onboarding, and traceable review decisions within one platform.',
    considerations: 'Schema isolation and explicit firm permissions address different boundaries: where data lives and who can access it. Versioned questionnaire content supports changes without treating every onboarding flow as hard-coded application logic.',
    note: 'Conceptual architecture based on my implementation responsibilities; proprietary code and customer data are not included.'
  },
  {
    slug: 'spex-bot', name: 'Spex Bot', category: 'Insurance & automation',
    subtitle: 'Less repetitive work. More reliable claims.',
    summary: 'A configurable rules engine and browser automation workflows for vision insurance claim processing.',
    tags: ['Python', 'Browser automation', 'Rules engines', 'Data normalization'],
    context: 'Vision-care claim processing involves repetitive pre-processing and differences between payer integrations. Shared workflows need to accommodate those differences without multiplying duplicate code.',
    role: 'Built configurable claim pre-processing rules and refactored payer scraping workflows.',
    contributions: [
      ['Configure the workflow', 'Built a rules engine that allowed vision-care companies to automate claim pre-processing, reducing manual effort and improving data accuracy.'],
      ['Normalize payer data', 'Refactored scraping workflows to standardize claim data across multiple payer integrations.'],
      ['Simplify maintenance', 'Reduced duplicate integration code and made the workflow easier to extend to future requirements.']
    ],
    flow: ['Claim input', 'Configurable rules', 'Payer integration', 'Normalized claim data'],
    result: 'Less manual pre-processing and a more consistent integration structure across payers.',
    considerations: 'Configurable rules separate business decisions from integration mechanics. A consistent claim-data shape makes downstream workflows easier to maintain even when payer interfaces differ.',
    note: 'Conceptual workflow; insurance records, customer data, and proprietary implementation details are omitted.'
  },
  {
    slug: 'searchatlas', name: 'SearchAtlas', category: 'SEO & SaaS',
    subtitle: 'From campaign data to publishing workflows.',
    summary: 'Analytics APIs, AI-assisted publishing workflows, and CRM integrations for an SEO platform.',
    tags: ['Django REST Framework', 'REST APIs', 'LLM integration', 'CRM integration'],
    context: 'SEO teams need visibility into campaign performance and coordinated content and customer workflows. The platform brings together keyword analytics, publishing operations, and customer lifecycle data.',
    role: 'Built campaign analytics APIs, a centralized article-generation and publishing dashboard, and GoHighLevel CRM integrations.',
    contributions: [
      ['Make campaign performance visible', 'Built Django REST Framework APIs for a dashboard tracking keyword rankings and position trends over time.'],
      ['Connect content generation and publishing', 'Built a centralized dashboard for AI article generation and publishing with targeted keywords and backlinks across 30k+ high-traffic publications.'],
      ['Keep customer records synchronized', 'Integrated GoHighLevel CRM to automate customer record management throughout the user lifecycle and eliminate manual data entry.']
    ],
    flow: ['Campaign data', 'Analytics APIs', 'Publishing dashboard', 'CRM workflows'],
    result: 'The publishing workflow described in my resume generated approximately $25,000 in monthly revenue; my contribution was building the supporting dashboard and backend workflows.',
    considerations: 'Analytics, publishing, and CRM updates serve different parts of the product. Well-defined APIs and integration boundaries help those workflows evolve while keeping customer records aligned.',
    note: 'Scale and revenue figures are reported in my resume. They describe the supported business workflow, rather than a claim of sole ownership of the product.'
  },
  {
    slug: 'grab-jobs', name: 'Grab Jobs', category: 'Data pipelines & serverless',
    subtitle: 'Dynamic forms. Resilient processing.',
    summary: 'An event-driven job application engine with data ingestion, normalization, and AWS-backed storage.',
    tags: ['Scrapy', 'AWS Lambda', 'AWS SAM', 'DynamoDB', 'S3'],
    context: 'Job application platforms expose different form structures and dynamic requirements. Automated processing needs to normalize those differences and recover from inconsistent form behavior.',
    role: 'Engineered extraction and normalization pipelines, a Lambda-based ingestion service, and application-data storage.',
    contributions: [
      ['Normalize across platforms', 'Engineered ETL pipelines to scrape and normalize dynamic form logic from 8+ platforms, loading application data into DynamoDB.'],
      ['Handle inconsistent forms', 'Built an event-driven ingestion service on AWS Lambda, deployed with SAM, with automated CAPTCHA handling and form-inconsistency recovery.'],
      ['Retain processing records', 'Implemented storage in DynamoDB and S3 to support audit requirements and achieved 90%+ application submission reliability.']
    ],
    flow: ['8+ platforms', 'Scrape & normalize', 'Lambda processing', 'DynamoDB & S3'],
    result: '90%+ application submission reliability across workflows ingesting data from 8+ platforms.',
    considerations: 'Normalizing form logic creates a common model over platform-specific interfaces. Event-driven ingestion and explicit recovery paths help accommodate irregular inputs and processing behavior.',
    note: 'Reliability and platform coverage are resume-reported figures. This case study does not expose application records or proprietary automation code.'
  },
  {
    slug: 'bulk-product-editor', name: 'Bulk Product Editor', category: 'Shopify & commerce',
    subtitle: 'Large catalogues. Fewer manual edits.',
    summary: 'Bulk Shopify product management with GraphQL, spreadsheet uploads, configurable rules, and scheduled synchronization.',
    tags: ['GraphQL', 'Shopify', 'Celery', 'React'],
    context: 'Merchants managing large catalogues need to update product fields consistently, target the right products, and recover from changes without repeating manual editing work.',
    role: 'Developed bulk-editing backend workflows, rule-based metafield updates, periodic synchronization, and frontend migrations.',
    contributions: [
      ['Edit products in bulk', 'Built GraphQL-backed editing for Shopify markets, catalogues, and metafields through spreadsheet uploads and custom filters, reducing manual effort by 50%.'],
      ['Make updates manageable', 'Implemented rule-based metafield changes, change-revert functionality, and CSV exports across filtered product sets.'],
      ['Keep catalogues current', 'Added Celery periodic tasks for scheduled product-data refreshes and migrated key frontend components from Vue.js to React.']
    ],
    flow: ['Upload & filters', 'Editing rules', 'Shopify GraphQL', 'Scheduled refresh'],
    result: '50% less manual effort for bulk product editing, with scheduled synchronization and reversible changes.',
    considerations: 'Filtering and rule evaluation establish which products change and how. Revert and export support give merchants practical control over bulk operations, while background jobs keep synchronization out of the manual workflow.',
    note: 'The effort-reduction figure is reported in my resume. Merchant data and proprietary source code are not included.'
  },
  {
    slug: 'link-manager', name: 'Link Manager', category: 'Shopify & SEO',
    subtitle: 'Broken links. Better paths.',
    summary: 'A Shopify redirect tool with broken-link analytics, wildcard rules, and merchant reporting.',
    tags: ['Flask', 'Shopify', 'REST APIs', 'Analytics'],
    context: 'Broken product and store links disrupt navigation and create ongoing maintenance work. Merchants need visibility into recurring broken URLs and a way to manage groups of redirects efficiently.',
    role: 'Built Flask APIs for broken-link detection, wildcard redirect logic, and reporting.',
    contributions: [
      ['Understand broken-link traffic', 'Built APIs that surfaced source URLs, visit frequency, and redirect status for broken-link visits across Shopify stores.'],
      ['Resolve patterns, not just URLs', 'Implemented wildcard redirect logic that reduced 404 errors by approximately 50%.'],
      ['Make the results visible', 'Integrated report generation so merchants could monitor and improve broken-link handling.']
    ],
    flow: ['Broken-link visit', 'URL analytics', 'Wildcard rules', 'Redirect & report'],
    result: 'Approximately 50% fewer 404 errors, supporting better store navigation and SEO performance.',
    considerations: 'Wildcard rules handle repeated URL patterns without requiring a separate rule for every address. Traffic analytics and reporting make it possible to see which broken paths need attention.',
    note: 'The 404 reduction is reported in my resume. Store analytics and customer records are not included.'
  },
  {
    slug: 'power-grid-analytics', name: 'Power Grid Analytics', category: 'Analytics & modernization',
    subtitle: 'From spreadsheets to a working application.',
    summary: 'Modernizing Excel-based workflows into a Django and React application with automated testing.',
    tags: ['Django', 'React', 'Automated testing'],
    context: 'Existing analytics workflows relied on Excel. The project brought those workflows into a scalable web application.',
    role: 'Modernized spreadsheet-based workflows using Django and React, with comprehensive automated testing.',
    contributions: [
      ['Move beyond spreadsheets', 'Modernized Excel-based workflows into a Django and React application.'],
      ['Support reliability with testing', 'Added comprehensive automated testing for the application workflows.']
    ],
    flow: ['Excel workflows', 'Django application', 'React interface', 'Automated verification'],
    result: 'A web application replacing Excel-based workflows, with automated testing supporting reliability.',
    considerations: 'Moving a spreadsheet workflow into a web application calls for explicit backend logic and a usable interface. Automated verification helps preserve expected behavior as the application evolves.',
    note: 'This project is described in my public GitHub profile. No quantitative results or additional implementation details have been supplied.'
  }
];
