export const personalInfo = {
  name: "Praveen Bomma",
  title: "Salesforce Developer",
  email: "bommap2022@gmail.com",
  phone: "+1 (945) 241-3774",
  location: "Plano, TX(Open To Relocate)",
  linkedin: "https://www.linkedin.com/in/gupta-b-80552538a",
  github: "https://github.com",
  portfolio: "https://portfolio.com",
  resume: "/resume.pdf",
  image: "/images/image.png",
};

export const about = {
  summary: "Salesforce Developer with 3+ years of experience building and supporting CRM solutions across Financial Services Cloud, Service Cloud, Sales Cloud, and Experience Cloud. Skilled in Apex, Lightning Web Components, Salesforce Flows, REST APIs, MuleSoft, Platform Events, Agentforce, Einstein Bots, data migration, security configuration, reporting, and CI/CD deployments. Experienced in delivering scalable Salesforce automations, integrations, dashboards, and secure CRM workflows that improve case handling, data quality, user productivity, and customer support efficiency.",
};

export const experience = [
  {
    title: "Salesforce Developer",
    company: "USAA",
    location: "USA",
    period: "Apr 2025 - Present",
    description: [
      "Built regulated member-servicing workflows in Financial Services Cloud using Apex, LWC, SOQL, and Lightning App Builder, reducing manual case handling by 35% across banking, claims, and insurance support teams.",
      "Automated claim follow-ups, approval routing, and advisor task creation with record-triggered Flows, screen Flows, assignment rules, and approval processes, cutting repetitive administrative work by 30%.",
      "Designed reusable Lightning Web Components with JavaScript, Apex controllers, SLDS, and Lightning Data Service, improving advisor access to member, account, policy, and case details by 25%.",
      "Integrated Salesforce with banking and claims platforms through REST APIs, Apex callouts, JSON handling, OAuth 2.0, Named Credentials, and Postman validation, reducing duplicate record lookups by 32%.",
      "Strengthened CRM security for sensitive member data by configuring field-level security, role hierarchy, sharing rules, profiles, and permission sets with compliance teams to support regulated access and audit readiness.",
      "Migrated legacy FileMaker and MS Access workflows into Salesforce using Data Loader, data mapping, cleansing rules, duplicate checks, and validation logic to improve CRM reliability and reduce spreadsheet dependency.",
      "Applied Agentforce and Einstein Bots with Salesforce Flows, prompts, case-routing logic, and knowledge paths to automate routine member inquiries and improve support consistency across service channels.",
      "Delivered Salesforce releases through Azure DevOps, Git, Salesforce DX, sandbox validation, Apex test execution, and CI/CD steps to support controlled production deployments during Agile release cycles."
    ],
  },
  {
    title: "Associate Salesforce Developer",
    company: "Aguar Talent Care | Client: Persistent Systems",
    location: "India",
    period: "Aug 2020 - Nov 2022",
    description: [
      "Developed Salesforce automation for Service Cloud and Sales Cloud using Apex, SOQL, Flows, validation rules, and workflow logic, reducing manual CRM updates by 30% across client support processes.",
      "Built reusable Visualforce pages and Lightning Web Components with Apex controllers, JavaScript, HTML, CSS, and SLDS to improve user navigation and speed up multi-step record updates by 25%.",
      "Configured custom objects, record types, page layouts, profiles, permission sets, and role-based access controls to strengthen CRM usability, data security, and user-specific workflow accuracy.",
      "Created Apex Classes, Apex Triggers, controller extensions, and SOQL queries to automate case, lead, account, and service record updates across enterprise Salesforce applications.",
      "Prepared structured case data, knowledge fields, routing rules, and chatbot-ready workflows to support AI-assisted service use cases and improve self-service readiness for customer support teams.",
      "Improved Salesforce data quality through Data Loader, duplicate management, field mapping, validation rules, and cleansing checks, reducing incomplete or inconsistent CRM records by 28%.",
      "Designed reports, dashboards, custom report types, and KPI views for service activity, case trends, pipeline movement, and operational metrics, improving leadership visibility by 32%.",
      "Resolved Salesforce production issues by analyzing access defects, automation failures, report errors, and integration-related data gaps, improving CRM stability for business and technical users."
    ],
  }
];

export const projects = [
  {
    title: "AI Customer Support Automation System",
    description: "Built an AI-assisted service workflow using Agentforce, Einstein Bots, Salesforce Flows, and Apex to classify customer requests, create cases, and route repeat inquiries through guided support paths.",
    achievements: [
      "Connected REST API responses with knowledge suggestions, escalation rules, and bot-to-agent handoff logic so service teams could handle common requests with fewer manual lookup steps.",
      "Refined prompts, fallback routing, and Apex control logic to improve answer consistency, reduce incorrect handoffs, and create a reusable automation pattern for future CRM service use cases."
    ],
    technologies: ["Agentforce", "Einstein Bots", "Salesforce Flows", "Apex", "REST APIs"],
    image: "project-support",
  },
  {
    title: "Financial Services Cloud Member 360 CRM Platform",
    description: "Created a Member 360 workspace in Financial Services Cloud using custom objects, relationship groups, LWC, and Apex to organize member, account, policy, and interaction data in one advisor view.",
    achievements: [
      "Improved onboarding and service follow-up workflows with record-triggered Flows, validation rules, and task automation to help advisors complete member servicing steps with better process consistency.",
      "Built custom report types and dashboards for member activity, case aging, SLA status, and advisor workload so managers could track service performance without manual status reporting."
    ],
    technologies: ["Financial Services Cloud", "LWC", "Apex", "Flows", "Reports & Dashboards"],
    image: "project-finance",
  },
  {
    title: "Salesforce Integration and API Automation Framework",
    description: "Designed a Salesforce integration framework using MuleSoft, REST APIs, Apex callouts, OAuth 2.0, JSON payloads, and Platform Events to synchronize CRM records with external finance and service systems.",
    achievements: [
      "Added request-response handling, retry logic, error logging, and event-based notifications so failed transactions could be identified, reviewed, and corrected faster by support and development teams.",
      "Prepared endpoint mappings, payload rules, authentication notes, and testing scenarios to help developers and QA teams maintain API changes across future Salesforce release cycles."
    ],
    technologies: ["MuleSoft", "REST APIs", "Apex Callouts", "OAuth 2.0", "Platform Events"],
    image: "project-api",
  },
  {
    title: "Experience Cloud Partner Service Portal",
    description: "Built a secure Experience Cloud portal using LWC, Salesforce Flows, page variations, and role-based access so partners could submit service requests and track case progress through self-service access.",
    achievements: [
      "Configured profiles, permission sets, sharing rules, object access, and field-level security to protect customer data while giving external users controlled access to portal features.",
      "Developed portal reports and case tracking dashboards for request trends, user activity, and support volume so internal teams could monitor partner engagement and service workload."
    ],
    technologies: ["Experience Cloud", "LWC", "Salesforce Flows", "Security Configuration"],
    image: "project-portal",
  }
];

export const skills = {
  "Salesforce Development": [
    "Apex",
    "Apex Triggers",
    "Apex Classes",
    "Lightning Web Components",
    "Visualforce",
    "Lightning App Builder",
    "SLDS",
    "Lightning Data Service",
    "SOQL",
    "Apex Test Classes"
  ],
  "Salesforce Administration & Automation": [
    "Salesforce Flows",
    "Screen Flows",
    "Record-Triggered Flows",
    "Approval Processes",
    "Validation Rules",
    "Workflow Rules",
    "Assignment Rules",
    "Record Types",
    "Page Layouts",
    "Dynamic Forms",
    "Profiles",
    "Roles",
    "Permission Sets",
    "Custom Metadata Types"
  ],
  "Salesforce Clouds & CRM Platforms": [
    "Service Cloud",
    "Financial Services Cloud",
    "Experience Cloud",
    "Agentforce",
    "Einstein Bots",
    "OmniStudio"
  ],
  "Integration & API Development": [
    "REST APIs",
    "Apex Callouts",
    "JSON",
    "XML",
    "OAuth 2.0",
    "Named Credentials",
    "MuleSoft",
    "Platform Events",
    "API Integration",
    "Postman",
    "Retry Logic",
    "Error Logging"
  ],
  "Data Management & Security": [
    "Data Loader",
    "Data Migration",
    "Data Mapping",
    "Duplicate Management",
    "Field-Level Security",
    "Sharing Rules",
    "Role Hierarchy",
    "User Access Management",
    "Data Quality"
  ],
  "DevOps & Deployment": [
    "Git",
    "Azure DevOps",
    "Salesforce DX",
    "SFDX CLI",
    "CI/CD Pipelines",
    "Change Sets",
    "Metadata API",
    "Sandbox Management",
    "Deployment Validation",
    "Release Management"
  ],
  "Reporting & Analytics": [
    "Salesforce Reports",
    "Dashboards",
    "Joined Reports",
    "Custom Report Types",
    "KPI Tracking",
    "Service Metrics"
  ],
  "CRM Delivery & Business Analysis": [
    "Requirement Gathering",
    "User Stories",
    "Functional Design",
    "Gap Analysis",
    "Process Mapping",
    "UAT Support",
    "Stakeholder Management",
    "Agile Scrum",
    "Salesforce Support",
    "Production Support",
    "Case Management"
  ],
  "Programming & Tools": [
    "JavaScript",
    "HTML",
    "CSS",
    "jQuery",
    "VS Code"
  ]
};

export const certifications = [
  {
    name: "Certified Salesforce Administrator",
    organization: "Salesforce",
    credential: "Admin",
  },
  {
    name: "Certified Salesforce AI Associate",
    organization: "Salesforce",
    credential: "AI Associate",
  },
  {
    name: "Certified Salesforce Platform Developer I",
    organization: "Salesforce",
    credential: "PD I",
  },
  {
    name: "Certified Salesforce Agentforce Specialist",
    organization: "Salesforce",
    credential: "Agentforce Specialist",
  },
  {
    name: "Salesforce Essential Training",
    organization: "LinkedIn Learning",
    credential: "LinkedIn",
  },
  {
    name: "Salesforce Development with Apex and Visualforce",
    organization: "LinkedIn Learning",
    credential: "LinkedIn",
  },
];

export const education = [
  {
    degree: "Master’s in Computer Science",
    university: "University of Bridgeport",
    location: "Bridgeport, CT",
    year: "Graduated",
  },
  {
    degree: "Bachelor of Technology in Computer Science",
    university: "Nova Group of Colleges",
    location: "Hyderabad, India",
    year: "Graduated",
  },
];
