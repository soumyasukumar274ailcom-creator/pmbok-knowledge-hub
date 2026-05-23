/* ==========================================================================
   PMBOK Interactive Knowledge Hub - Core Application Logic
   ========================================================================== */

// ==========================================
// 1. DATA DICTIONARIES & DATASETS
// ==========================================

// PMBOK 7th Edition: 12 Principles of Project Management
const pmbokPrinciples = [
  {
    id: "p1",
    title: "Stewardship",
    summary: "Be a diligent, respectful, and caring steward.",
    description: "Stewards act responsibly to carry out activities with integrity, care, and trustworthiness while maintaining compliance with internal and external guidelines. They commit to financial, social, and environmental impacts of the projects they lead.",
    icon: "🤝",
    tags: ["Integrity", "Care", "Trust", "Compliance"]
  },
  {
    id: "p2",
    title: "Team",
    summary: "Create a collaborative project team environment.",
    description: "Project teams are made up of individuals who bring diverse skills, knowledge, and experience. Collaborative environments foster team agreement, structures, and processes that facilitate alignment and high performance.",
    icon: "👥",
    tags: ["Collaboration", "Agreements", "Synergy", "Culture"]
  },
  {
    id: "p3",
    title: "Stakeholders",
    summary: "Effectively engage with stakeholders.",
    description: "Engage stakeholders proactively and to the degree necessary to contribute to project success and customer satisfaction. Stakeholders can be internal, external, positive, or negative, and they influence project value.",
    icon: "🗣️",
    tags: ["Engagement", "Influence", "Communication", "Alignment"]
  },
  {
    id: "p4",
    title: "Value",
    summary: "Focus on value.",
    description: "Value is the ultimate indicator of project success. Focus on outcomes rather than just deliverables. Align project benefits with the strategic objectives of the organization and customer requirements.",
    icon: "💎",
    tags: ["Outcomes", "Benefits", "Strategy", "ROI"]
  },
  {
    id: "p5",
    title: "Systems Thinking",
    summary: "Recognize, evaluate, and respond to system interactions.",
    description: "A project is a system of interdependent and interacting activities. Project managers must analyze how different parts of the project, organization, and external environment interact with each other to avoid blind spots.",
    icon: "🌐",
    tags: ["Systems", "Interdependence", "Big Picture", "Feedback"]
  },
  {
    id: "p6",
    title: "Leadership",
    summary: "Demonstrate leadership behaviors.",
    description: "Leadership is distinct from authority, and anyone on the team can demonstrate it. Effective leadership inspires, motivates, and guides team members, fostering personal growth, emotional intelligence, and shared goals.",
    icon: "👑",
    tags: ["Influence", "Motivation", "Emotional IQ", "Servant Leadership"]
  },
  {
    id: "p7",
    title: "Tailoring",
    summary: "Tailor based on context.",
    description: "Design the project management approach based on the context of the project, its objectives, stakeholders, governance, and environment. Use 'just enough' process to deliver value without unnecessary overhead.",
    icon: "✂️",
    tags: ["Customization", "Fit-for-purpose", "Agile/Predictive", "Efficiency"]
  },
  {
    id: "p8",
    title: "Quality",
    summary: "Build quality into processes and deliverables.",
    description: "Maintain a focus on quality that produces deliverables meeting project objectives and aligning with stakeholder requirements, expectations, and acceptance criteria.",
    icon: "🎯",
    tags: ["Acceptance", "Verification", "Continuous Improvement", "Standards"]
  },
  {
    id: "p9",
    title: "Complexity",
    summary: "Navigate complexity.",
    description: "Continually evaluate and navigate project complexity, which is introduced by human behavior, system behavior, uncertainty, and technological changes. Keep structures simple and adapt continuously.",
    icon: "🌀",
    tags: ["Systems", "Human Behavior", "Ambiguity", "Technological Change"]
  },
  {
    id: "p10",
    title: "Risk",
    summary: "Optimize risk responses.",
    description: "Continually identify, analyze, and optimize responses to both threats (negative risks) and opportunities (positive risks). Maintain a risk-aware culture across the team.",
    icon: "⚡",
    tags: ["Threats", "Opportunities", "Analysis", "Mitigation"]
  },
  {
    id: "p11",
    title: "Adaptability & Resilience",
    summary: "Embrace adaptability and resiliency.",
    description: "Build adaptability and resilience into the team's way of working to recover from setbacks, adjust to changing requirements, and maintain focus on the delivery of value under pressure.",
    icon: "🧗",
    tags: ["Flexibility", "Recovery", "Feedback Loops", "Change Control"]
  },
  {
    id: "p12",
    title: "Change",
    summary: "Enable the future state change.",
    description: "Prepare those affected by the project for the transition from the current state to the future state created by project deliverables. Focus on the human side of change to ensure adoption.",
    icon: "🔄",
    tags: ["Transition", "Adoption", "Change Management", "Training"]
  }
];

// PMBOK 7th Edition: 8 Performance Domains
const pmbokDomains = [
  {
    id: "d1",
    title: "Stakeholders Performance Domain",
    summary: "Addresses activities associated with stakeholder engagement, communication, and relationship building.",
    description: "Focuses on identifying stakeholders, understanding their expectations, managing communications, and maintaining productive relationships to ensure stakeholder satisfaction and project support.",
    icon: "🤝",
    tags: ["Engagement", "Communications", "Expectation Alignment", "Feedback"]
  },
  {
    id: "d2",
    title: "Team Performance Domain",
    summary: "Covers project team management, leadership development, and fostering collaborative high-performing cultures.",
    description: "Guides team creation, defining shared agreements, nurturing emotional intelligence, managing conflict, coaching team members, and empowering decentralized decision-making.",
    icon: "👥",
    tags: ["Team Culture", "Shared Agreements", "Leadership Styles", "Conflict Resolution"]
  },
  {
    id: "d3",
    title: "Development Approach & Life Cycle",
    summary: "Deals with defining the project delivery method (Predictive, Hybrid, or Adaptive) and life cycle phases.",
    description: "Provides criteria to evaluate whether a predictive (waterfall), adaptive (agile), or hybrid approach fits the project best. Guides how to sequence phases and schedule increments of value.",
    icon: "📐",
    tags: ["Predictive", "Adaptive/Agile", "Hybrid", "Milestones", "Increments"]
  },
  {
    id: "d4",
    title: "Planning Performance Domain",
    summary: "Addresses initial and ongoing coordination, estimating, scheduling, budgeting, and scoping.",
    description: "Emphasizes that planning is a continuous activity. Focuses on estimating techniques (analogous, parametric, bottom-up), schedule compression, budgeting, and procurement alignment.",
    icon: "📅",
    tags: ["Estimating", "Critical Path", "Budgeting", "WBS", "Resource Allocation"]
  },
  {
    id: "d5",
    title: "Project Work Performance Domain",
    summary: "Deals with managing physical resources, procurement, optimizing processes, and overall daily operations.",
    description: "Deals with managing project operations, setting up efficient workflows, acquiring equipment/materials, monitoring subcontract performance, and establishing a continuous learning environment.",
    icon: "⚙️",
    tags: ["Operations", "Procurements", "Logistics", "Process Optimization"]
  },
  {
    id: "d6",
    title: "Delivery Performance Domain",
    summary: "Addresses delivering the scope, quality, and business benefits that fulfill customer expectations.",
    description: "Focuses on defining clear quality standards, validating scope, writing detailed specifications, and ensuring that deliverables transfer business benefits directly to the customer.",
    icon: "📦",
    tags: ["Deliverables", "Benefits", "Scope Validation", "Quality Audits"]
  },
  {
    id: "d7",
    title: "Measurement Performance Domain",
    summary: "Deals with assessing project performance against benchmarks and metrics to implement corrective actions.",
    description: "Guides setting Key Performance Indicators (KPIs), using Earned Value Management (EVM) metrics, monitoring budget/schedule variances, and leveraging visual dashboard tools.",
    icon: "📈",
    tags: ["EVM", "KPIs", "Variance Analysis", "Earned Value", "Dashboards"]
  },
  {
    id: "d8",
    title: "Uncertainty Performance Domain",
    summary: "Deals with navigating risk, ambiguity, volatility, and unexpected obstacles.",
    description: "Includes methods to identify threats, leverage positive risks (opportunities), execute reserve analyses (contingency vs management reserves), and build responsive action thresholds.",
    icon: "🌩️",
    tags: ["Risk Analysis", "Ambiguity", "Contingency Reserves", "Threats vs Opportunities"]
  }
];

// PMBOK 6th Edition: 10 Knowledge Areas
const pmbokKnowledgeAreas = {
  integration: "Project Integration Management",
  scope: "Project Scope Management",
  schedule: "Project Schedule Management",
  cost: "Project Cost Management",
  quality: "Project Quality Management",
  resource: "Project Resource Management",
  communications: "Project Communications Management",
  risk: "Project Risk Management",
  procurement: "Project Procurement Management",
  stakeholder: "Project Stakeholder Management"
};

// PMBOK 6th Edition: 5 Process Groups
const pmbokProcessGroups = {
  initiating: { title: "Initiating", num: "1", desc: "Define a new project or phase by obtaining authorization." },
  planning: { title: "Planning", num: "2", desc: "Establish the project scope, objectives, and course of action." },
  executing: { title: "Executing", num: "3", desc: "Complete the work defined in the project management plan." },
  monitoring: { title: "Monitoring & Controlling", num: "4", desc: "Track, review, and regulate project progress and change." },
  closing: { title: "Closing", num: "5", desc: "Formally finalize all activities across all process groups." }
};

// PMBOK 6th Edition: 49 Processes mapped by Knowledge Area & Process Group
const pmbokProcesses = [
  // Integration
  { id: "pr1", name: "Develop Project Charter", ka: "integration", pg: "initiating" },
  { id: "pr2", name: "Develop Project Management Plan", ka: "integration", pg: "planning" },
  { id: "pr3", name: "Direct and Manage Project Work", ka: "integration", pg: "executing" },
  { id: "pr4", name: "Manage Project Knowledge", ka: "integration", pg: "executing" },
  { id: "pr5", name: "Monitor and Control Project Work", ka: "integration", pg: "monitoring" },
  { id: "pr6", name: "Perform Integrated Change Control", ka: "integration", pg: "monitoring" },
  { id: "pr7", name: "Close Project or Phase", ka: "integration", pg: "closing" },

  // Scope
  { id: "pr8", name: "Plan Scope Management", ka: "scope", pg: "planning" },
  { id: "pr9", name: "Collect Requirements", ka: "scope", pg: "planning" },
  { id: "pr10", name: "Define Scope", ka: "scope", pg: "planning" },
  { id: "pr11", name: "Create WBS", ka: "scope", pg: "planning" },
  { id: "pr12", name: "Validate Scope", ka: "scope", pg: "monitoring" },
  { id: "pr13", name: "Control Scope", ka: "scope", pg: "monitoring" },

  // Schedule
  { id: "pr14", name: "Plan Schedule Management", ka: "schedule", pg: "planning" },
  { id: "pr15", name: "Define Activities", ka: "schedule", pg: "planning" },
  { id: "pr16", name: "Sequence Activities", ka: "schedule", pg: "planning" },
  { id: "pr17", name: "Estimate Activity Durations", ka: "schedule", pg: "planning" },
  { id: "pr18", name: "Develop Schedule", ka: "schedule", pg: "planning" },
  { id: "pr19", name: "Control Schedule", ka: "schedule", pg: "monitoring" },

  // Cost
  { id: "pr20", name: "Plan Cost Management", ka: "cost", pg: "planning" },
  { id: "pr21", name: "Estimate Costs", ka: "cost", pg: "planning" },
  { id: "pr22", name: "Determine Budget", ka: "cost", pg: "planning" },
  { id: "pr23", name: "Control Costs", ka: "cost", pg: "monitoring" },

  // Quality
  { id: "pr24", name: "Plan Quality Management", ka: "quality", pg: "planning" },
  { id: "pr25", name: "Manage Quality", ka: "quality", pg: "executing" },
  { id: "pr26", name: "Control Quality", ka: "quality", pg: "monitoring" },

  // Resource
  { id: "pr27", name: "Plan Resource Management", ka: "resource", pg: "planning" },
  { id: "pr28", name: "Estimate Activity Resources", ka: "resource", pg: "planning" },
  { id: "pr29", name: "Acquire Resources", ka: "resource", pg: "executing" },
  { id: "pr30", name: "Develop Team", ka: "resource", pg: "executing" },
  { id: "pr31", name: "Manage Team", ka: "resource", pg: "executing" },
  { id: "pr32", name: "Control Resources", ka: "resource", pg: "monitoring" },

  // Communications
  { id: "pr33", name: "Plan Communications Management", ka: "communications", pg: "planning" },
  { id: "pr34", name: "Manage Communications", ka: "communications", pg: "executing" },
  { id: "pr35", name: "Monitor Communications", ka: "communications", pg: "monitoring" },

  // Risk
  { id: "pr36", name: "Plan Risk Management", ka: "risk", pg: "planning" },
  { id: "pr37", name: "Identify Risks", ka: "risk", pg: "planning" },
  { id: "pr38", name: "Perform Qualitative Risk Analysis", ka: "risk", pg: "planning" },
  { id: "pr39", name: "Perform Quantitative Risk Analysis", ka: "risk", pg: "planning" },
  { id: "pr40", name: "Plan Risk Responses", ka: "risk", pg: "planning" },
  { id: "pr41", name: "Implement Risk Responses", ka: "risk", pg: "executing" },
  { id: "pr42", name: "Monitor Risks", ka: "risk", pg: "monitoring" },

  // Procurement
  { id: "pr43", name: "Plan Procurement Management", ka: "procurement", pg: "planning" },
  { id: "pr44", name: "Conduct Procurements", ka: "procurement", pg: "executing" },
  { id: "pr45", name: "Control Procurements", ka: "procurement", pg: "monitoring" },

  // Stakeholder
  { id: "pr46", name: "Identify Stakeholders", ka: "stakeholder", pg: "initiating" },
  { id: "pr47", name: "Plan Stakeholder Engagement", ka: "stakeholder", pg: "planning" },
  { id: "pr48", name: "Manage Stakeholder Engagement", ka: "stakeholder", pg: "executing" },
  { id: "pr49", name: "Monitor Stakeholder Engagement", ka: "stakeholder", pg: "monitoring" }
];

// Rich ITTO Detail Database for High-Yield Core Processes
const ittoDatabase = {
  "pr1": {
    desc: "Develop Project Charter: The process of developing a document that formally authorizes the existence of a project and provides the project manager with the authority to apply organizational resources to project activities.",
    inputs: ["Project Statement of Work (SOW)", "Business Case", "Agreements/Contracts", "Enterprise Environmental Factors (EEFs)", "Organizational Process Assets (OPAs)"],
    tools: ["Expert Judgment", "Data Gathering (Brainstorming, Focus groups)", "Interpersonal Skills (Conflict resolution, Facilitation)", "Meetings"],
    outputs: ["Project Charter", "Assumption Log"]
  },
  "pr2": {
    desc: "Develop Project Management Plan: The process of defining, preparing, and coordinating all plan components and consolidating them into an integrated project management plan.",
    inputs: ["Project Charter", "Outputs from other planning processes", "Enterprise Environmental Factors (EEFs)", "Organizational Process Assets (OPAs)"],
    tools: ["Expert Judgment", "Data Gathering (Checklists, Brainstorming)", "Interpersonal Skills (Conflict resolution, Meetings)", "Checklists"],
    outputs: ["Project Management Plan (Consolidated Scope, Schedule, and Cost baselines)"]
  },
  "pr10": {
    desc: "Define Scope: The process of developing a detailed description of the project and product, ensuring boundary limits are explicitly outlined.",
    inputs: ["Project Charter", "Project Management Plan (Scope Plan)", "Project Documents (Assumption log, Requirements documentation)", "EEFs", "OPAs"],
    tools: ["Expert Judgment", "Data Analysis (Alternative generation)", "Decision Making (Multi-criteria decision analysis)", "Interpersonal Skills (Facilitation)", "Product Analysis"],
    outputs: ["Project Scope Statement", "Project Documents Updates (Assumption log, Requirements documentation)"]
  },
  "pr11": {
    desc: "Create WBS: The process of subdividing project deliverables and project work into smaller, more manageable components (Work Packages). Uses the 100% rule.",
    inputs: ["Project Management Plan (Scope baseline plan)", "Project Documents (Scope statement, Requirements documentation)", "EEFs", "OPAs"],
    tools: ["Decomposition", "Expert Judgment"],
    outputs: ["Scope Baseline (consisting of WBS, WBS Dictionary, and Project Scope Statement)", "Project Documents Updates"]
  },
  "pr18": {
    desc: "Develop Schedule: The process of analyzing activity sequences, durations, resource requirements, and schedule constraints to create the project schedule model for execution and monitoring.",
    inputs: ["Project Management Plan (Schedule plan)", "Project Documents (Activity list, Activity attributes, Milestone list, Project schedule network diagram, Duration estimates)", "EEFs", "OPAs"],
    tools: ["Schedule Network Analysis", "Critical Path Method (CPM)", "Resource Optimization (Resource leveling/smoothing)", "Data Analysis (What-if scenario, Monte Carlo)", "Leads and Lags", "Schedule Compression (Crashing, Fast-tracking)"],
    outputs: ["Schedule Baseline", "Project Schedule", "Schedule Data", "Project Calendars", "Change Requests"]
  },
  "pr22": {
    desc: "Determine Budget: The process of aggregating the estimated costs of individual activities or work packages to establish an authorized cost baseline.",
    inputs: ["Project Management Plan (Cost plan)", "Project Documents (Cost estimates, Basis of estimates)", "Business Documents (Business case, Benefits management plan)", "Agreements", "EEFs", "OPAs"],
    tools: ["Cost Aggregation", "Expert Judgment", "Data Analysis (Reserve analysis - Contingency reserve)", "Historical Information Review", "Funding Limit Reconciliation"],
    outputs: ["Cost Baseline", "Project Funding Requirements", "Project Documents Updates (Cost estimates, Schedule updates)"]
  },
  "pr6": {
    desc: "Perform Integrated Change Control: The process of reviewing all change requests; approving changes and managing changes to deliverables, organizational process assets, project documents, and the project management plan.",
    inputs: ["Project Management Plan (Change, Configuration, and Baseline plans)", "Project Documents (Basis of estimates, Requirements traceability matrix)", "Work Performance Reports", "Change Requests", "EEFs", "OPAs"],
    tools: ["Expert Judgment", "Change Control Tools", "Data Analysis (Alternative analysis, Cost-benefit analysis)", "Decision Making (Voting, Autocratic, Multicriteria decision analysis)", "Meetings"],
    outputs: ["Approved Change Requests", "Project Management Plan Updates (Baselines)", "Project Documents Updates (Change log)"]
  },
  "pr37": {
    desc: "Identify Risks: The process of identifying individual project risks as well as sources of overall project risk, and documenting their characteristics in the Risk Register.",
    inputs: ["Project Management Plan (All baselines and subsidiary plans)", "Project Documents (Assumption log, Issue log, Requirements documentation)", "Agreements", "Procurement Documentation", "EEFs", "OPAs"],
    tools: ["Expert Judgment", "Data Gathering (Brainstorming, Checklists, Interviews)", "Data Analysis (SWOT analysis, Root cause, Assumption/Constraint analysis)", "Prompt Lists", "Meetings"],
    outputs: ["Risk Register", "Risk Report", "Project Documents Updates (Issue log, Assumption log)"]
  },
  "pr44": {
    desc: "Conduct Procurements: The process of obtaining seller responses, selecting a seller, and awarding a contract.",
    inputs: ["Project Management Plan", "Project Documents (Requirements, Risk register)", "Procurement Documentation (Bid documents, Statement of work)", "Seller Proposals", "EEFs", "OPAs"],
    tools: ["Expert Judgment", "Advertising", "Bidder Conferences", "Data Analysis (Proposal evaluation)", "Interpersonal Skills (Negotiation)"],
    outputs: ["Selected Sellers", "Agreements/Contracts", "Change Requests", "Project Management Plan Updates", "Organizational Process Assets Updates"]
  },
  "pr46": {
    desc: "Identify Stakeholders: The process of identifying project stakeholders regularly and analyzing and documenting relevant information regarding their interests, involvement, interdependencies, influence, and potential impact on project success.",
    inputs: ["Project Charter", "Business Documents (Business case)", "Project Management Plan", "Agreements", "EEFs", "OPAs"],
    tools: ["Expert Judgment", "Data Gathering (Questionnaires, Brainstorming)", "Data Analysis (Stakeholder analysis, Power/Interest grid)", "Data Representation (Stakeholder cube)", "Meetings"],
    outputs: ["Stakeholder Register", "Change Requests", "Project Management Plan Updates", "Project Documents Updates"]
  },
  "pr7": {
    desc: "Close Project or Phase: The process of finalizing all activities across all of the Project Management Process Groups to formally complete the project, phase, or contract.",
    inputs: ["Project Charter", "Project Management Plan (All components)", "Project Documents (Assumption log, Milestone list, Risk register)", "Accepted Deliverables", "Business Documents (Business case)", "Agreements", "OPAs"],
    tools: ["Expert Judgment", "Data Analysis (Document analysis, Regression, Variance)", "Meetings"],
    outputs: ["Project Documents Updates (Lessons learned register)", "Final Product, Service, or Result Transition", "Final Report", "Organizational Process Assets Updates (Archived files)"]
  }
};

// Default pre-populated Case Studies
const defaultCaseStudies = [
  {
    title: "RetailCorp Hybrid E-Commerce Pivot",
    mapping: "Tailoring",
    author: "Ricardo Vargas, PMP",
    problem: "RetailCorp faced a sudden loss of brick-and-mortar sales, needing an immediate digital store launch within 4 months. Traditional predictive project models would take 9 months, while pure agile frameworks lacked executive control, budgeting structures, and stakeholder clarity.",
    applied: "The project manager executed a 'Tailoring' strategy to implement a Hybrid Life Cycle. Predictive management was applied to contract governance, procurement of warehousing hardware, and structural launch timelines. In parallel, Agile Scrum was tailored for web interface development, product cataloging, and automated payment gateways with bi-weekly sprint reviews.",
    outcomes: "The e-commerce platform successfully launched in 14 weeks, beating the market constraint. Tailoring cost controls saved 15% in administrative overhead, while the high-performing agile sprint schedule reduced UI bug density by 40% before deployment. Key Lesson: Never force a rigid methodology; adapt the governance layer to match delivery speed."
  },
  {
    title: "FinTech Pay Agile Launch under Volatility",
    mapping: "Risk",
    author: "Soumya Sen, PMP",
    problem: "The team at FinTech Pay had to launch an international money transfer utility amidst rapidly changing European financial licensing constraints and unpredictable technical integrations with traditional legacy bank systems.",
    applied: "The team aligned with the 'Uncertainty' Performance Domain and Risk management principles. Rather than performing a single initial risk assessment, they implemented continuous risk identification sessions using a collaborative Risk Register. They established contingency reserves ($50,000) for API integration delays and set clear action thresholds (escalation triggers) for licensing issues.",
    outcomes: "Three bank integration delays occurred, but were mitigated immediately by pulling from the established Contingency Reserve. Agile pivoting allowed the code base to shift dynamically when a new regulatory standard was passed. The product launched on time, obtaining 10,000 active users in the first week. Lesson: Active risk monitoring keeps volatile projects resilient."
  },
  {
    title: "Critical Path Recovery of Metro-Line",
    mapping: "Planning",
    author: "Clara Hughes, PgMP",
    problem: "The Metro-Line expansion project fell 45 days behind schedule due to steel supply chain bottlenecks and labor strikes, threatening severe contract penalties ($10,000/day delay fee) and stakeholder PR fallout.",
    applied: "Applying Planning Performance Domain standards and Schedule baseline optimization, the PM reconstructed the schedule network diagram. They identified that non-critical activities had enough total float to shift resources. They executed a Crashing strategy, adding overtime shifts on critical concrete pouring tasks, and Fast-tracked the signaling design phase by running it in parallel with line preparation.",
    outcomes: "The critical path schedule recovered 41 days of the variance. The expansion opened with a minor 4-day delay, saving over $400,000 in regulatory damages and showing stakeholders proactive control. Lesson: Real schedule compression requires deep visual modeling of the project network diagram."
  }
];

// Default pre-populated High-Yield Videos
const defaultVideos = [
  {
    title: "The Complete Project Management Body of Knowledge in One Video (PMBOK 7th Edition)",
    author: "David McLachlan",
    duration: "1:01:40",
    url: "https://www.youtube.com/watch?v=2gmCr40uT4U",
    youtubeId: "2gmCr40uT4U",
    watched: false
  },
  {
    title: "Complete Agile Course in 15 Minutes",
    author: "David McLachlan",
    duration: "15:40",
    url: "https://www.youtube.com/watch?v=vxpKA9UuM1w",
    youtubeId: "vxpKA9UuM1w",
    watched: false
  },
  {
    title: "150 PMBOK 7 Scenario-Based PMP Exam Questions and Answers",
    author: "David McLachlan",
    duration: "5:12:12",
    url: "https://www.youtube.com/watch?v=Zht0-j03NfQ",
    youtubeId: "Zht0-j03NfQ",
    watched: false
  }
];

// Academic Case Studies & Articles from MIT, Stanford, and Oxford
const pmbokArticles = [
  {
    id: "ar1",
    title: "Boston Big Dig: Project Complexity & Cost Estimating",
    university: "MIT",
    source: "MIT Sloan & PMI Case Series",
    pmbokMapping: "Complexity Principle",
    realLifeExample: "The Central Artery/Tunnel Project (Big Dig) in Boston, showcasing challenges in structural, cost, and complexity baseline management.",
    summary: "Reviews major public infrastructure overruns, analyzing megaproject cost estimating practices, systems integration, and lessons learned from the Boston Big Dig's execution.",
    redirectUrls: [
      { label: "PMI Megaproject Costing Study", url: "https://www.pmi.org/learning/library/practices-mega-project-cost-estimating-6668" },
      { label: "Taylor & Francis Academic Review", url: "https://www.tandfonline.com/doi/full/10.1080/24724718.2020.1742624" },
      { label: "Commonwealth Beacon Political Analysis", url: "https://commonwealthbeacon.org/politics/learning-from-the-big-dig/" },
      { label: "The PM Pro Case Project Summary", url: "https://www.thepmpro.net/the-boston-big-dig-project" }
    ]
  },
  {
    id: "ar2",
    title: "MIT Managing the Innovation Process",
    university: "MIT",
    source: "MIT OpenCourseWare (15.351)",
    pmbokMapping: "Development Approach & Life Cycle",
    realLifeExample: "Dynamic software engineering, product innovation, and technology lifecycle tailoring.",
    summary: "Provides structural frameworks for managing technological innovation and integrating flexible product development pipelines within strict strategic baselines.",
    redirectUrls: [
      { label: "MIT OpenCourseWare Syllabus & Materials", url: "https://ocw.mit.edu/courses/15-351-managing-the-innovation-process-fall-2002/" },
      { label: "The Case Centre MIT Collection", url: "https://www.thecasecentre.org/caseCollection/MITSloan" }
    ]
  },
  {
    id: "ar3",
    title: "MIT Sloan Case Studies Collection",
    university: "MIT",
    source: "MIT Sloan Management Review",
    pmbokMapping: "Stewardship & Value",
    realLifeExample: "Global enterprise management and strategic tech pivots across high-volatility ecosystems.",
    summary: "Aggregates real-world business cases mapping out continuous value management, adaptive project lifecycle design, and resilient supply chain logistics.",
    redirectUrls: [
      { label: "MIT Sloan Case Library Portal", url: "https://sloanreview.mit.edu/case-study/" }
    ]
  },
  {
    id: "ar4",
    title: "MIT Sloan Project Management Simulation",
    university: "MIT",
    source: "MIT Sloan Teaching Resources Library",
    pmbokMapping: "Planning & Variance Domain",
    realLifeExample: "Interactive multi-variable simulation exercises for planning schedule/cost compression.",
    summary: "Introduces project simulation frameworks designed to train managers on balancing scope additions, crashing schedules, and navigating team burnouts.",
    redirectUrls: [
      { label: "MIT Sloan Project Simulation Lab", url: "https://mitsloan.mit.edu/teaching-resources-library/project-management-simulation" }
    ]
  },
  {
    id: "ar5",
    title: "MIT Technology Management Case Registry",
    university: "MIT",
    source: "MIT Sloan Case Studies",
    pmbokMapping: "Risk / Uncertainty",
    realLifeExample: "Leading and scaling bleeding-edge technology products under high complexity.",
    summary: "Reviews organizational scaling challenges and risk response models implemented in major technological and product engineering initiatives.",
    redirectUrls: [
      { label: "MIT Sloan Case Library Portal", url: "https://sloanreview.mit.edu/case-study/" }
    ]
  },
  {
    id: "ar6",
    title: "MIT Strategic Technology & Innovation Cases",
    university: "MIT",
    source: "MIT Sloan School",
    pmbokMapping: "Systems Thinking",
    realLifeExample: "Transitioning legacy hardware firms into circular, cloud-native services.",
    summary: "Examines system interdependencies, digital transformation baselines, and sustainable stewardship rules in tech development portfolios.",
    redirectUrls: [
      { label: "MIT Sloan Case Library Portal", url: "https://sloanreview.mit.edu/case-study/" }
    ]
  },
  {
    id: "ar7",
    title: "Stanford Virtual Design and Construction (VDC)",
    university: "Stanford",
    source: "Stanford School of Engineering",
    pmbokMapping: "Planning & Technology",
    realLifeExample: "SFO Airport Boarding Area B and other highly coordinated spatial facility projects.",
    summary: "Details the VDC methodology, which utilizes Building Information Modeling (BIM), concurrent engineering, and matrix tracking to improve structural delivery rates.",
    redirectUrls: [
      { label: "Stanford PURL Document Archive", url: "https://purl.stanford.edu/gg301vb3551" },
      { label: "Stanford Online Course: CEE 341", url: "https://online.stanford.edu/courses/cee341-virtual-design-and-construction" },
      { label: "Stanford CIFE VDC Publications", url: "https://cife.stanford.edu/publications/virtual-design-and-construction" }
    ]
  },
  {
    id: "ar8",
    title: "San Francisco International Airport Terminal Case",
    university: "Stanford",
    source: "ENR & BIM Community Review",
    pmbokMapping: "Delivery Performance Domain",
    realLifeExample: "SFO International Airport Terminal 1 & Boarding Area B sustainable construction.",
    summary: "Analyses sustainable project delivery, progressive scoping, and extensive stakeholder alignment to deliver LEED-certified transport megastructures.",
    redirectUrls: [
      { label: "ENR Airport Sustainable Delivery Review", url: "https://www.enr.com/articles/55285-san-francisco-international-airport-reaches-new-heights-in-sustainable-project-delivery" },
      { label: "BIM Community SFO Terminal 1 Details", url: "https://bimcommunity.com/experiences/load/137/the-san-francisco-international-airport-terminal-1-boarding-area-b" }
    ]
  },
  {
    id: "ar9",
    title: "Stanford VDC Methodology and Program Advancement",
    university: "Stanford",
    source: "Stanford CIFE & PM World Journal",
    pmbokMapping: "Measurement & Quality Domain",
    realLifeExample: "Advancement of virtual design principles in corporate and civil infrastructure projects.",
    summary: "Documents the evolution of Virtual Design and Construction (VDC) from research labs to mainstream engineering programs, optimizing schedule metrics.",
    redirectUrls: [
      { label: "PM World Journal VDC Overview", url: "https://pmworldjournal.com/article/virtual-design-construction" },
      { label: "Stanford Enterprise VDC Program", url: "https://enterpriseeducation.stanford.edu/stanfords-virtual-design-and-construction-program-advances-knowledge-and-practice" }
    ]
  },
  {
    id: "ar10",
    title: "Stanford GSB Case Studies Library",
    university: "Stanford",
    source: "Stanford Graduate School of Business Help",
    pmbokMapping: "Team & Leadership Domains",
    realLifeExample: "Managerial design, strategic transformations, and collaborative conflict resolution.",
    summary: "A central portal detailing how Stanford GSB curates real-world cases on stakeholder alignment, strategic pivots, and corporate governance models.",
    redirectUrls: [
      { label: "Stanford GSB Case Studies Help Desk", url: "https://gsb-research-help.stanford.edu/library/faq/264040" }
    ]
  },
  {
    id: "ar11",
    title: "Stanford Strategic Venture Management",
    university: "Stanford",
    source: "Stanford GSB Case Registry",
    pmbokMapping: "Tailoring Principle",
    realLifeExample: "Tailoring hardware startup structures to enter high-consequence markets.",
    summary: "Examines corporate agility, resource leveling, and project management tailoring for highly volatile early-stage ventures.",
    redirectUrls: [
      { label: "Stanford GSB Case Registry Portal", url: "https://gsb-research-help.stanford.edu/library/faq/264040" }
    ]
  },
  {
    id: "ar12",
    title: "Stanford Corporate Leadership and Governance Case",
    university: "Stanford",
    source: "Stanford Graduate School of Business",
    pmbokMapping: "Stewardship Principle",
    realLifeExample: "Navigating ethical audits and supply chain risk thresholds.",
    summary: "Outlines best practices in stewardship, corporate responsibility, compliance management, and strategic team communication.",
    redirectUrls: [
      { label: "Stanford GSB Case Library Portal", url: "https://gsb-research-help.stanford.edu/library/faq/264040" }
    ]
  },
  {
    id: "ar13",
    title: "Stanford High-Growth Operations Strategy",
    university: "Stanford",
    source: "Stanford GSB Cases",
    pmbokMapping: "Focus on Value",
    realLifeExample: "Optimizing global logistics and material pipelines under supply shocks.",
    summary: "Details operational workflows, cost control baselines, and business value optimization systems utilized by leading tech firms.",
    redirectUrls: [
      { label: "Stanford GSB Case Library Portal", url: "https://gsb-research-help.stanford.edu/library/faq/264040" }
    ]
  },
  {
    id: "ar14",
    title: "What You Should Know About Megaprojects and Why",
    university: "Oxford",
    source: "Oxford Saïd Business School / Bent Flyvbjerg",
    pmbokMapping: "Complexity Principle",
    realLifeExample: "Channel Tunnel and other global high-consequence infrastructure programs.",
    summary: "A seminal academic study mapping out why megaprojects fail, the politics surrounding massive budgets, and the systemic complexities of multi-billion dollar builds.",
    redirectUrls: [
      { label: "Bent Flyvbjerg SSRN Academic Abstract", url: "https://ssrn.com/abstract=2424835" },
      { label: "Project Management Journal Publication", url: "https://journals.sagepub.com/doi/10.1002/pmj.21409" },
      { label: "Social Science Space Article Overview", url: "https://www.socialsciencespace.com/2023/09/what-you-should-know-about-megaprojects-and-why-an-overview/" }
    ]
  },
  {
    id: "ar15",
    title: "Bent Flyvbjerg Research & Megaproject Publications",
    university: "Oxford",
    source: "Oxford Saïd Business School Publications",
    pmbokMapping: "Stewardship & Ethics",
    realLifeExample: "Large-scale public bidding, optimistic forecasting, and strategic misrepresentation.",
    summary: "Aggregates publications by Professor Bent Flyvbjerg, highlighting Reference Class Forecasting (RCF), optimism bias, and professional ethics in megaproject delivery.",
    redirectUrls: [
      { label: "Oxford Saïd Bent Flyvbjerg Profile", url: "https://www.sbs.ox.ac.uk/about-us/people/bent-flyvbjerg" },
      { label: "Oxford SBS Publications Registry", url: "https://www.sbs.ox.ac.uk/publications/4206" },
      { label: "Bent Flyvbjerg Academia Page", url: "https://oxford.academia.edu/BentFlyvbjerg" }
    ]
  },
  {
    id: "ar16",
    title: "Oxford Handbook of Megaproject Management",
    university: "Oxford",
    source: "Oxford Saïd & IPMA World",
    pmbokMapping: "Uncertainty / Risk Domain",
    realLifeExample: "The Sydney Opera House and other classic over-budget case models.",
    summary: "Highlights the theoretical and practical foundations of megaproject management, cost estimation audits, and contingency planning.",
    redirectUrls: [
      { label: "IPMA Oxford Handbook Megaprojects Summary", url: "https://www.ipma.world/oxford-handbook-megaproject-management/" }
    ]
  },
  {
    id: "ar17",
    title: "Megaproject Research: Slashing Costs & Boosting Speed",
    university: "Oxford",
    source: "Oxford Saïd Business School News",
    pmbokMapping: "Focus on Value",
    realLifeExample: "Modular wind farm projects and solar infrastructure programs.",
    summary: "Reviews major empirical breakthroughs showing how modular design and standard delivery templates slash megaproject cost overruns by up to 50%.",
    redirectUrls: [
      { label: "Oxford SBS Cost Slashing Research Release", url: "https://www.sbs.ox.ac.uk/news/research-shows-how-slash-cost-megaprojects-while-boosting-delivery-speed" }
    ]
  },
  {
    id: "ar18",
    title: "London 2012 Olympics: Systems Integration & Sustainability",
    university: "Oxford",
    source: "ScienceDirect, GI Hub, and MI-GSO PCUBED",
    pmbokMapping: "Systems Integration & Value",
    realLifeExample: "The London 2012 Olympic Games park and infrastructure construction.",
    summary: "Examines system integration, sustainability governance (Commission for a Sustainable London), and mega-program delivery methods that made the 2012 games a landmark success.",
    redirectUrls: [
      { label: "ScienceDirect Project Complexity Abstract", url: "https://www.sciencedirect.com/science/article/abs/pii/S026378631300135X" },
      { label: "MI-GSO PCUBED Olympic Delivery Case", url: "https://www.migso-pcubed.com/case-studies/delivering-london-2012/" },
      { label: "MI-GSO PCUBED PM Case Study Analysis", url: "https://www.migso-pcubed.com/case-studies/london-olympics-case-study/" },
      { label: "GI Hub Sustainable Infrastructure Review", url: "https://infrastructuredeliverymodels.gihub.org/case-studies/london-2012-olympics-commission-for-a-sustainable-london/" },
      { label: "ResearchGate Olympic Complexity Publication", url: "https://www.researchgate.net/publication/259122483_Project_complexity_and_systems_integration_Constructing_the_London_2012_Olympics_and_Paralympics_Games" },
      { label: "DeskLib London Olympics Study Document", url: "https://desklib.com/study-documents/london-olympics-case/" }
    ]
  },
  {
    id: "ar19",
    title: "PMI Official Resources & Foundational PMBOK Standards",
    university: "Oxford",
    source: "Project Management Institute (PMI)",
    pmbokMapping: "Foundational Standards",
    realLifeExample: "Global project management standardization across aerospace, finance, and engineering.",
    summary: "Outlines PMI's global library of PMBOK standards, guidelines, and foundational documents for project, program, and portfolio managers.",
    redirectUrls: [
      { label: "PMI Foundational PMBOK Standards", url: "https://www.pmi.org/pmbok-guide-standards/foundational/pmbok" },
      { label: "PMI Official Global Portal", url: "https://www.pmi.org/" }
    ]
  },
  {
    id: "ar20",
    title: "PMBOK Guide and Global Project Standards",
    university: "Oxford",
    source: "Project Management Institute (PMI)",
    pmbokMapping: "Tailoring & Frameworks",
    realLifeExample: "Structuring standard project governance templates for industrial construction.",
    summary: "Details the core processes and value-driven principles of PMBOK, assisting practitioners to tailor execution frameworks.",
    redirectUrls: [
      { label: "PMI Foundational PMBOK Standards", url: "https://www.pmi.org/pmbok-guide-standards/foundational/pmbok" }
    ]
  }
];

// Smart Flashcards Database
const flashcardsList = [
  { term: "EVM (Earned Value Management)", definition: "A methodology that integrates scope, schedule, and cost metrics to objectively assess project performance and progress.", tag: "Measurement" },
  { term: "WBS (Work Breakdown Structure)", definition: "A deliverable-oriented hierarchical decomposition of the total scope of work to be executed by the project team.", tag: "Scope" },
  { term: "CPI (Cost Performance Index)", definition: "A measure of the cost efficiency of budgeted resources. Formula: CPI = EV / AC. Value < 1.0 means project is over budget.", tag: "Cost" },
  { term: "SPI (Schedule Performance Index)", definition: "A measure of schedule efficiency. Formula: SPI = EV / PV. Value < 1.0 means project is behind schedule.", tag: "Schedule" },
  { term: "Critical Path Method (CPM)", definition: "The sequence of activities that represents the longest path through a project, which determines the shortest possible project duration.", tag: "Schedule" },
  { term: "Float (or Slack)", definition: "The amount of time that a project schedule activity can be delayed or extended from its early start date without delaying the project finish date.", tag: "Schedule" },
  { term: "Progressive Elaboration", definition: "The iterative process of increasing the level of detail in a project management plan as more information and more accurate estimates become available.", tag: "Core Concepts" },
  { term: "Triple Constraint", definition: "The traditional framework representing the dynamic balance between Scope, Time (Schedule), and Cost (Budget) boundaries.", tag: "Core Concepts" },
  { term: "Stewardship", definition: "A core PMBOK 7 principle representing the responsible planning and management of resources, demonstrating integrity and compliance.", tag: "Principles" },
  { term: "Tailoring", definition: "The deliberate adaptation of the project management approach, governance, and processes to fit the unique characteristics of a project.", tag: "Principles" }
];

// Situational PMP Mock Quiz Questions
const quizQuestions = [
  {
    question: "A project manager is currently computing Earned Value (EV = $80,000), Actual Cost (AC = $90,000), and Planned Value (PV = $70,000). What is the project health status?",
    options: [
      "The project is under budget and ahead of schedule.",
      "The project is over budget and ahead of schedule.",
      "The project is over budget and behind schedule.",
      "The project is under budget and behind schedule."
    ],
    answerIndex: 1, // EV/AC = 0.88 (over budget), EV/PV = 1.14 (ahead of schedule)
    rationale: "CPI = EV / AC = 80,000 / 90,000 = 0.88 (Over Budget). SPI = EV / PV = 80,000 / 70,000 = 1.14 (Ahead of Schedule)."
  },
  {
    question: "A regulatory update occurs in the middle of a project, creating volatile, fluctuating security requirements. Which Development Approach is best suited to navigate this uncertainty?",
    options: [
      "A rigid Predictive (Waterfall) model to lock down specifications early.",
      "An Adaptive (Agile) approach using short incremental iterations to absorb change.",
      "Postponing the project until the regulatory landscape settles completely.",
      "A strict Fixed-Price procurement strategy to transfer risk entirely to the supplier."
    ],
    answerIndex: 1,
    rationale: "Adaptive/Agile methodologies are tailor-made for volatility, allowing requirements to change iteratively based on frequent stakeholder feedback and new regulation."
  },
  {
    question: "A core stakeholder requests a major enhancement in the software layout. What is the very first step the project manager should take under classic Integrated Change Control?",
    options: [
      "Immediately direct the software engineers to write code to test the layout change.",
      "Reject the request immediately as it violates the established baseline.",
      "Submit the change request to the Change Control Board (CCB) without evaluation.",
      "Document the request and assess the impact on cost, scope, timeline, quality, and resources."
    ],
    answerIndex: 3,
    rationale: "Always analyze and document the impact of a change before taking it to the CCB or executing. First step is always impact analysis!"
  },
  {
    question: "Which PMBOK 7 principle emphasizes acting with integrity, respect, care, and social-environmental accountability throughout the lifecycle of the project?",
    options: [
      "Stewardship",
      "Systems Thinking",
      "Complexity Navigation",
      "Adaptability & Resilience"
    ],
    answerIndex: 0,
    rationale: "Stewardship directs project leaders to act ethically, carry out duties with utmost integrity, and respect environmental/financial governance."
  },
  {
    question: "While sequencing project schedule networks, the project manager determines that a testing activity can start 3 days before the software coding task finishes. This scheduling relationship is a:",
    options: [
      "Constraint",
      "Lag",
      "Lead",
      "Slack"
    ],
    answerIndex: 2,
    rationale: "A Lead is the amount of time whereby a successor activity can be advanced or overlap with respect to a predecessor activity."
  },
  {
    question: "What does the 100% rule state regarding the creation of the Work Breakdown Structure (WBS)?",
    options: [
      "Every team member must be committed 100% to project completion.",
      "The WBS must capture 100% of the work defined by the project scope, including project management.",
      "The total budget spent must reach exactly 100% of the cost baseline.",
      "100% of WBS nodes must be broken down to at least 4 hierarchical levels."
    ],
    answerIndex: 1,
    rationale: "The WBS 100% rule dictates that the sum of the work at the child levels must equal 100% of the work represented by the parent, capturing all project and management tasks."
  },
  {
    question: "A project manager is analyzing stakeholders using a Power/Interest grid. A stakeholder with high power but low interest should be managed in which quadrant?",
    options: [
      "Monitor (Minimum Effort)",
      "Keep Satisfied",
      "Manage Closely",
      "Keep Informed"
    ],
    answerIndex: 1,
    rationale: "High Power / Low Interest stakeholders must be kept satisfied so they do not block project progress, but they do not require detailed daily coordination."
  },
  {
    question: "During cost planning, you notice that a specific contractor task is highly unpredictable. You set aside a specific sum of money managed by the project manager for these identified risks. This is a:",
    options: [
      "Management Reserve",
      "Sunk Cost",
      "Contingency Reserve",
      "Opportunity Baseline"
    ],
    answerIndex: 2,
    rationale: "Contingency Reserves are allocated for identified risks ('known-unknowns') and are included in the cost baseline. Management reserves are for unforeseen risks ('unknown-unknowns') and sit outside the baseline."
  }
];


// ==========================================
// 2. STATE MANAGEMENT & INITIALIZATION
// ==========================================

let state = {
  activePage: "dashboard",
  coreSubTab: "principles",
  masteredConcepts: [], // principles/domains marked as mastered
  masteredProcesses: [], // processes marked as mastered
  caseStudies: [],
  videos: [],
  studyStreak: 1,
  streakLastUpdated: null,
  quizHighScore: 0,
  
  // Flashcard state
  currentFlashcardIndex: 0,
  isFlashcardFlipped: false,
  
  // Quiz state
  quizActiveQuestions: [],
  currentQuizQuestionIndex: 0,
  quizCorrectCount: 0,
  quizAnswersRecorded: [] // stores results of each question
};

// Start application
window.addEventListener("DOMContentLoaded", () => {
  loadDataState();
  initApplicationDOM();
  updateProgressTracker();
});

// Load state from LocalStorage or pre-populates
function loadDataState() {
  // Mastery tracking
  const storedMasteryConcepts = localStorage.getItem("pmbok_mastered_concepts");
  state.masteredConcepts = storedMasteryConcepts ? JSON.parse(storedMasteryConcepts) : [];

  const storedMasteryProcesses = localStorage.getItem("pmbok_mastered_processes");
  state.masteredProcesses = storedMasteryProcesses ? JSON.parse(storedMasteryProcesses) : [];

  // Streak tracker
  const storedStreak = localStorage.getItem("pmbok_study_streak");
  state.studyStreak = storedStreak ? parseInt(storedStreak) : 1;
  state.streakLastUpdated = localStorage.getItem("pmbok_streak_date");

  // Quiz high score
  const storedHighScore = localStorage.getItem("pmbok_quiz_highscore");
  state.quizHighScore = storedHighScore ? parseInt(storedHighScore) : 0;

  // Case Studies loader
  const storedCases = localStorage.getItem("pmbok_case_studies");
  if (storedCases) {
    try {
      state.caseStudies = JSON.parse(storedCases);
      if (!Array.isArray(state.caseStudies) || state.caseStudies.length === 0) {
        state.caseStudies = [...defaultCaseStudies];
        localStorage.setItem("pmbok_case_studies", JSON.stringify(state.caseStudies));
      }
    } catch (e) {
      state.caseStudies = [...defaultCaseStudies];
      localStorage.setItem("pmbok_case_studies", JSON.stringify(state.caseStudies));
    }
  } else {
    state.caseStudies = [...defaultCaseStudies];
    localStorage.setItem("pmbok_case_studies", JSON.stringify(state.caseStudies));
  }

  // Videos loader
  const storedVideos = localStorage.getItem("pmbok_videos");
  if (storedVideos) {
    state.videos = JSON.parse(storedVideos);
    // Migration check: if we have old placeholder IDs or the previously configured set, overwrite with the user's specific links
    const obsoleteIds = ["GC7pN8Mj3Hg", "k1l1jZ1t0B0", "GC-0tZXBTng", "S0T-h5K6fD8", "aG3-62V2XmQ", "XFgo7s4O_Sg", "tNIHysh2ZW4"];
    if (state.videos.some(v => obsoleteIds.includes(v.youtubeId))) {
      state.videos = [...defaultVideos];
      localStorage.setItem("pmbok_videos", JSON.stringify(state.videos));
    }
  } else {
    state.videos = [...defaultVideos];
    localStorage.setItem("pmbok_videos", JSON.stringify(state.videos));
  }
}

// Save active states back to local storage
function saveDataState() {
  localStorage.setItem("pmbok_mastered_concepts", JSON.stringify(state.masteredConcepts));
  localStorage.setItem("pmbok_mastered_processes", JSON.stringify(state.masteredProcesses));
  localStorage.setItem("pmbok_study_streak", state.studyStreak);
  if (state.streakLastUpdated) {
    localStorage.setItem("pmbok_streak_date", state.streakLastUpdated);
  }
  localStorage.setItem("pmbok_quiz_highscore", state.quizHighScore);
  localStorage.setItem("pmbok_case_studies", JSON.stringify(state.caseStudies));
  localStorage.setItem("pmbok_videos", JSON.stringify(state.videos));
}


// ==========================================
// 3. UI RENDERING & INITS
// ==========================================

function initApplicationDOM() {
  // Render PMBOK 7th Principles & Domains
  renderPrinciples();
  renderDomains();

  // Render PMBOK 6th classical matrix
  renderProcessMatrix();

  // Render ITTO sidebar list & initial display
  renderIttoDirectory();
  loadIttoDetails("pr1"); // Default process: Develop Project Charter

  // Flashcards boot
  updateFlashcardUI();

  // Quiz boot
  resetQuizSession();

  // Render Case studies & load filter options
  loadCaseFilterDropdown();
  renderCaseStudies();

  // Render Videos & Articles inside Library
  renderVideos();
  renderArticles();

  // Setup initial streak indicator
  document.getElementById("streak-days-count").textContent = state.studyStreak;

  // Dashboard Highlights
  updateDashboardHighlights();
}

// Render dynamic metrics inside Sidebar & Dashboard
function updateProgressTracker() {
  // Calculations
  const totalConcepts = pmbokPrinciples.length + pmbokDomains.length; // 20
  const masteredCount = state.masteredConcepts.length;
  
  const percentage = Math.round((masteredCount / totalConcepts) * 100);
  
  // Update sidebar widgets
  document.getElementById("overall-progress-text").textContent = `${percentage}%`;
  document.getElementById("overall-progress-bar").style.width = `${percentage}%`;
  document.getElementById("metrics-mastered-count").textContent = `${masteredCount}/${totalConcepts}`;
  document.getElementById("metrics-quiz-score").textContent = `${state.quizHighScore}%`;

  // Update cases counter
  document.getElementById("metrics-cases-count").textContent = state.caseStudies.length;
}

// Increment user study streak
function incrementStudyStreak() {
  const todayStr = new Date().toDateString();
  if (state.streakLastUpdated !== todayStr) {
    if (state.streakLastUpdated) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      if (state.streakLastUpdated === yesterday.toDateString()) {
        state.studyStreak += 1;
      } else {
        state.studyStreak = 1; // broken streak
      }
    } else {
      state.studyStreak = 1;
    }
    state.streakLastUpdated = todayStr;
    document.getElementById("streak-days-count").textContent = state.studyStreak;
    saveDataState();
  }
}

// Router switcher for Single Page Application
function switchPage(pageId) {
  state.activePage = pageId;

  // Deactivate all navbar elements
  document.querySelectorAll(".nav-item-btn").forEach(btn => {
    btn.classList.remove("active");
  });

  // Deactivate all page segments
  document.querySelectorAll(".workspace-page").forEach(page => {
    page.classList.remove("active");
  });

  // Activate specific page and button
  const pageDom = document.getElementById(`${pageId}-page`);
  const navBtnDom = document.getElementById(`nav-btn-${pageId}`);
  
  if (pageDom) pageDom.classList.add("active");
  if (navBtnDom) navBtnDom.classList.add("active");

  // Scroll to top
  window.scrollTo({ top: 0, behavior: "smooth" });

  // Update study highlights if landing back on dashboard
  if (pageId === "dashboard") {
    updateDashboardHighlights();
    updateProgressTracker();
  }
}

// Render Dashboard Panel Highlighting
function updateDashboardHighlights() {
  const caseHighlightDom = document.getElementById("dashboard-case-highlight");
  if (state.caseStudies.length > 0) {
    // Pick the most recent case study
    const latestCase = state.caseStudies[state.caseStudies.length - 1];
    caseHighlightDom.innerHTML = `
      <div style="cursor: pointer;" onclick="openCaseStudyReader(${state.caseStudies.length - 1})">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
          <span style="font-weight: 700; font-size: 1.1rem; color: #fff;">${latestCase.title}</span>
          <span class="case-tag-pill">${latestCase.mapping}</span>
        </div>
        <p style="font-size: 0.85rem; line-height: 1.5; color: var(--color-text-secondary); margin-bottom: 12px; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;">
          ${latestCase.problem}
        </p>
        <span style="font-size: 0.8rem; color: var(--cyan-primary); font-weight: 600; display: flex; align-items: center; gap: 4px;">
          Read Full Case <i class="fa-solid fa-arrow-right-long" style="font-size: 0.75rem;"></i>
        </span>
      </div>
    `;
  } else {
    caseHighlightDom.innerHTML = `
      <div style="text-align: center; padding: 20px 0; color: var(--color-text-muted);">
        <p>No case studies uploaded yet.</p>
        <button class="btn-primary" style="margin-top: 10px; font-size: 0.8rem;" onclick="switchPage('cases')">Upload Scenario</button>
      </div>
    `;
  }

  const resourceHighlightDom = document.getElementById("dashboard-resource-highlight");
  if (state.videos.length > 0) {
    // Show top 2 unwatched videos or simply first 2 videos
    const displayVideos = state.videos.slice(0, 2);
    resourceHighlightDom.innerHTML = displayVideos.map((video, idx) => `
      <div style="display: flex; align-items: center; justify-content: space-between; background: rgba(255,255,255,0.02); border: 1px solid var(--glass-border); padding: 10px 14px; border-radius: var(--radius-md); cursor: pointer;" onclick="playYouTubeVideo('${video.youtubeId}', '${video.title}', '${video.author}', ${idx})">
        <div style="display: flex; align-items: center; gap: 12px;">
          <div style="width: 32px; height: 32px; border-radius: var(--radius-full); background: rgba(0, 242, 254, 0.1); color: var(--cyan-primary); display: flex; align-items: center; justify-content: center; font-size: 0.85rem;">
            <i class="fa-solid fa-play"></i>
          </div>
          <div>
            <h4 style="font-size: 0.85rem; font-weight: 600; color: #fff; display: -webkit-box; -webkit-line-clamp: 1; -webkit-box-orient: vertical; overflow: hidden;">${video.title}</h4>
            <p style="font-size: 0.75rem; color: var(--color-text-muted);">${video.author} • ${video.duration}</p>
          </div>
        </div>
        <i class="fa-solid fa-chevron-right" style="font-size: 0.8rem; color: var(--color-text-muted);"></i>
      </div>
    `).join("");
  } else {
    resourceHighlightDom.innerHTML = `<p style="color: var(--color-text-muted); font-size: 0.85rem;">No media guides currently added.</p>`;
  }
}


// ==========================================
// 4. CORE EXPLORER RENDERS (PMBOK 7th)
// ==========================================

function toggleCoreSubTab(tabName) {
  state.coreSubTab = tabName;

  document.getElementById("core-tab-principles").classList.toggle("active", tabName === "principles");
  document.getElementById("core-tab-domains").classList.toggle("active", tabName === "domains");

  document.getElementById("core-principles-panel").style.display = tabName === "principles" ? "block" : "none";
  document.getElementById("core-domains-panel").style.display = tabName === "domains" ? "block" : "none";
}

function renderPrinciples() {
  const container = document.getElementById("principles-card-grid");
  container.innerHTML = pmbokPrinciples.map(principle => {
    const isMastered = state.masteredConcepts.includes(principle.id);
    return `
      <div class="glass-card concept-card principle-type ${isMastered ? 'mastered' : ''}" id="card-concept-${principle.id}">
        <div class="concept-header">
          <div class="concept-icon">${principle.icon}</div>
          <button class="concept-mastery-btn" title="Toggle Mastered" onclick="toggleConceptMastery('${principle.id}')">
            <i class="fa-solid fa-check"></i>
          </button>
        </div>
        <h3 class="concept-title">${principle.title}</h3>
        <p class="concept-desc">${principle.description}</p>
        <div class="concept-tags">
          ${principle.tags.map(tag => `<span class="concept-tag">${tag}</span>`).join("")}
        </div>
      </div>
    `;
  }).join("");
}

function renderDomains() {
  const container = document.getElementById("domains-card-grid");
  container.innerHTML = pmbokDomains.map(domain => {
    const isMastered = state.masteredConcepts.includes(domain.id);
    return `
      <div class="glass-card concept-card domain-type ${isMastered ? 'mastered' : ''}" id="card-concept-${domain.id}">
        <div class="concept-header">
          <div class="concept-icon">${domain.icon}</div>
          <button class="concept-mastery-btn" title="Toggle Mastered" onclick="toggleConceptMastery('${domain.id}')">
            <i class="fa-solid fa-check"></i>
          </button>
        </div>
        <h3 class="concept-title">${domain.title}</h3>
        <p class="concept-desc">${domain.description}</p>
        <div class="concept-tags">
          ${domain.tags.map(tag => `<span class="concept-tag">${tag}</span>`).join("")}
        </div>
      </div>
    `;
  }).join("");
}

function toggleConceptMastery(conceptId) {
  const idx = state.masteredConcepts.indexOf(conceptId);
  if (idx > -1) {
    state.masteredConcepts.splice(idx, 1);
  } else {
    state.masteredConcepts.push(conceptId);
    incrementStudyStreak();
  }

  // Update layout and details
  const cardDom = document.getElementById(`card-concept-${conceptId}`);
  if (cardDom) {
    cardDom.classList.toggle("mastered", idx === -1);
  }
  
  saveDataState();
  updateProgressTracker();
}


// ==========================================
// 5. CLASSIC PROCESS MATRIX (PMBOK 6th)
// ==========================================

function renderProcessMatrix() {
  // Render Process Groups Headers Row in visual container
  const pgContainer = document.getElementById("matrix-process-groups");
  pgContainer.innerHTML = Object.entries(pmbokProcessGroups).map(([key, group]) => `
    <div class="glass-card process-group-card">
      <div class="pg-num">Group ${group.num}</div>
      <div class="pg-title">${group.title}</div>
      <div class="pg-desc">${group.desc}</div>
    </div>
  `).join("");

  // Render rows matching 10 Knowledge Areas
  const tbody = document.getElementById("matrix-table-body");
  tbody.innerHTML = Object.entries(pmbokKnowledgeAreas).map(([kaKey, kaName]) => {
    // Generate td cell for each Process Group
    const cellsHTML = Object.keys(pmbokProcessGroups).map(pgKey => {
      // Find all processes in this KA and PG
      const matched = pmbokProcesses.filter(pr => pr.ka === kaKey && pr.pg === pgKey);
      
      if (matched.length > 0) {
        return `
          <td>
            <div class="matrix-process-list">
              ${matched.map(process => `
                <span class="matrix-process-badge" onclick="switchToProcessItto('${process.id}')" title="Explore ITTOs">
                  ${process.name}
                </span>
              `).join("")}
            </div>
          </td>
        `;
      } else {
        return `<td><span style="color: var(--color-text-muted); font-size: 0.75rem;">—</span></td>`;
      }
    }).join("");

    return `
      <tr>
        <td class="matrix-ka-cell">${kaName}</td>
        ${cellsHTML}
      </tr>
    `;
  }).join("");
}

function switchToProcessItto(processId) {
  switchPage("itto");
  loadIttoDetails(processId);
}


// ==========================================
// 6. ITTO EXPLORER LOGIC
// ==========================================

function renderIttoDirectory() {
  const dirDom = document.getElementById("itto-process-directory-list");
  // Sort alphabetically
  const sorted = [...pmbokProcesses].sort((a, b) => a.name.localeCompare(b.name));
  
  dirDom.innerHTML = sorted.map(process => `
    <button class="itto-process-item" id="itto-item-${process.id}" onclick="loadIttoDetails('${process.id}')">
      ${process.name}
    </button>
  `).join("");
}

let activeIttoProcessId = "pr1";

function loadIttoDetails(processId) {
  activeIttoProcessId = processId;
  
  // Highlight active directory item
  document.querySelectorAll(".itto-process-item").forEach(item => {
    item.classList.remove("active");
  });
  const dirItem = document.getElementById(`itto-item-${processId}`);
  if (dirItem) dirItem.classList.add("active");

  const processData = pmbokProcesses.find(pr => pr.id === processId);
  if (!processData) return;

  // Title elements
  document.getElementById("itto-display-process-name").textContent = processData.name;
  
  const kaText = pmbokKnowledgeAreas[processData.ka];
  const pgText = pmbokProcessGroups[processData.pg].title;
  document.getElementById("itto-display-process-meta").textContent = `${kaText} • ${pgText} Group`;

  // Mastery button sync
  const masteryBtn = document.getElementById("itto-master-checkbox-btn");
  const isMastered = state.masteredProcesses.includes(processId);
  if (isMastered) {
    masteryBtn.classList.remove("btn-secondary");
    masteryBtn.classList.add("btn-primary");
    masteryBtn.innerHTML = `<i class="fa-solid fa-circle-check"></i> <span>Mastered!</span>`;
    masteryBtn.style.background = "var(--color-success)";
    masteryBtn.style.color = "var(--bg-deep)";
    masteryBtn.style.boxShadow = "0 0 10px rgba(16, 185, 129, 0.3)";
  } else {
    masteryBtn.classList.add("btn-secondary");
    masteryBtn.classList.remove("btn-primary");
    masteryBtn.innerHTML = `<i class="fa-regular fa-circle-check"></i> <span>Mark Mastered</span>`;
    masteryBtn.style.background = "";
    masteryBtn.style.color = "";
    masteryBtn.style.boxShadow = "";
  }

  // Load ITTO dataset or generate dynamic fallback
  const dbEntry = ittoDatabase[processId];
  
  if (dbEntry) {
    document.getElementById("itto-display-process-desc").textContent = dbEntry.desc;
    populateIttoNodes("itto-inputs-nodes", dbEntry.inputs);
    populateIttoNodes("itto-tools-nodes", dbEntry.tools);
    populateIttoNodes("itto-outputs-nodes", dbEntry.outputs);
  } else {
    // Generate dynamic fallback for complete standard saturation
    const fallbackDesc = `The PMBOK Guide standard governance workflow for ${processData.name}. Coordinates planning, execution metrics, and reviews within ${kaText} framework.`;
    document.getElementById("itto-display-process-desc").textContent = fallbackDesc;
    
    // Generic fallback mapping
    const genericInputs = ["Project Management Plan", "Project Documents", "Enterprise Environmental Factors", "Organizational Process Assets"];
    const genericTools = ["Expert Judgment", "Data Analysis", "Decision Making", "Meetings"];
    const genericOutputs = ["Project Management Plan Updates", "Project Documents Updates", "Work Performance Information"];
    
    populateIttoNodes("itto-inputs-nodes", genericInputs);
    populateIttoNodes("itto-tools-nodes", genericTools);
    populateIttoNodes("itto-outputs-nodes", genericOutputs);
  }
}

function populateIttoNodes(containerId, itemsArray) {
  const container = document.getElementById(containerId);
  container.innerHTML = itemsArray.map(item => `
    <div class="itto-item-node">${item}</div>
  `).join("");
}

function toggleProcessMasteryFromItto() {
  const processId = activeIttoProcessId;
  const idx = state.masteredProcesses.indexOf(processId);
  
  if (idx > -1) {
    state.masteredProcesses.splice(idx, 1);
  } else {
    state.masteredProcesses.push(processId);
    incrementStudyStreak();
  }

  // Save and redraw
  saveDataState();
  loadIttoDetails(processId);
}


// ==========================================
// 7. STUDY ZONE (FLASHCARDS & QUIZ)
// ==========================================

/* --- Flashcard System --- */
function updateFlashcardUI() {
  const card = flashcardsList[state.currentFlashcardIndex];
  
  // Unflip first
  const flashcardDom = document.getElementById("study-flashcard");
  flashcardDom.classList.remove("flipped");
  state.isFlashcardFlipped = false;

  // Delayed text swapping to allow transition to hide terms
  setTimeout(() => {
    document.getElementById("flashcard-tag").textContent = card.tag;
    document.getElementById("flashcard-front-content").textContent = card.term;
    document.getElementById("flashcard-back-content").textContent = card.definition;
  }, 150);

  // Indicators
  document.getElementById("flashcard-index-indicator").textContent = `${state.currentFlashcardIndex + 1} / ${flashcardsList.length}`;
}

function flipFlashcard() {
  const flashcardDom = document.getElementById("study-flashcard");
  state.isFlashcardFlipped = !state.isFlashcardFlipped;
  flashcardDom.classList.toggle("flipped", state.isFlashcardFlipped);
  incrementStudyStreak();
}

function nextFlashcard() {
  state.currentFlashcardIndex = (state.currentFlashcardIndex + 1) % flashcardsList.length;
  updateFlashcardUI();
}

function prevFlashcard() {
  state.currentFlashcardIndex = (state.currentFlashcardIndex - 1 + flashcardsList.length) % flashcardsList.length;
  updateFlashcardUI();
}

/* --- Situational Quiz Engine --- */
function resetQuizSession() {
  // Pull 5 random questions from database
  const shuffled = [...quizQuestions].sort(() => 0.5 - Math.random());
  state.quizActiveQuestions = shuffled.slice(0, 5);
  
  state.currentQuizQuestionIndex = 0;
  state.quizCorrectCount = 0;
  state.quizAnswersRecorded = [];

  // DOM swaps
  document.getElementById("quiz-container").style.display = "block";
  document.getElementById("quiz-results-container").style.display = "none";
  document.getElementById("quiz-next-btn").style.display = "none";

  loadQuizQuestion();
}

function loadQuizQuestion() {
  const questionIndex = state.currentQuizQuestionIndex;
  const question = state.quizActiveQuestions[questionIndex];

  // Title progress bars
  document.getElementById("quiz-progress-text").textContent = `Question ${questionIndex + 1} of 5`;
  document.getElementById("quiz-score-tracker").textContent = `Score: ${state.quizCorrectCount} / ${questionIndex}`;
  
  const percentageFill = ((questionIndex + 1) / 5) * 100;
  document.getElementById("quiz-progress-bar").style.width = `${percentageFill}%`;

  // Insert texts
  document.getElementById("quiz-question-field").textContent = question.question;

  // Load option buttons
  const optionsGrid = document.getElementById("quiz-options-grid");
  optionsGrid.innerHTML = question.options.map((option, idx) => `
    <button class="quiz-option-btn" onclick="submitQuizAnswer(${idx})">
      ${option}
    </button>
  `).join("");

  document.getElementById("quiz-next-btn").style.display = "none";
}

function submitQuizAnswer(selectedIdx) {
  const question = state.quizActiveQuestions[state.currentQuizQuestionIndex];
  
  // Prevent duplicate submissions
  if (state.quizAnswersRecorded.length > state.currentQuizQuestionIndex) return;

  const correctIdx = question.answerIndex;
  const isCorrect = (selectedIdx === correctIdx);
  
  if (isCorrect) {
    state.quizCorrectCount++;
    incrementStudyStreak();
  }

  state.quizAnswersRecorded.push({
    selected: selectedIdx,
    correct: correctIdx,
    isCorrect: isCorrect
  });

  // Color options immediately
  const optionButtons = document.querySelectorAll(".quiz-options .quiz-option-btn");
  optionButtons.forEach((btn, index) => {
    // Disable clicks
    btn.onclick = null;
    
    if (index === correctIdx) {
      btn.classList.add("correct");
      // Add visual rationale text
      const rationaleDiv = document.createElement("div");
      rationaleDiv.style.marginTop = "8px";
      rationaleDiv.style.fontSize = "0.8rem";
      rationaleDiv.style.color = "#a7f3d0";
      rationaleDiv.style.fontWeight = "500";
      rationaleDiv.innerHTML = `<strong>PMP Key Concept:</strong> ${question.rationale}`;
      btn.appendChild(rationaleDiv);
    } else if (index === selectedIdx) {
      btn.classList.add("incorrect");
    }
  });

  // Track scoreboard
  document.getElementById("quiz-score-tracker").textContent = `Score: ${state.quizCorrectCount} / ${state.currentQuizQuestionIndex + 1}`;

  // Enable Next button
  document.getElementById("quiz-next-btn").style.display = "inline-flex";
}

function advanceQuizQuestion() {
  state.currentQuizQuestionIndex++;
  
  if (state.currentQuizQuestionIndex < 5) {
    loadQuizQuestion();
  } else {
    // Show summary
    showQuizSummary();
  }
}

function showQuizSummary() {
  document.getElementById("quiz-container").style.display = "none";
  const resultsContainer = document.getElementById("quiz-results-container");
  resultsContainer.style.display = "block";

  // Calculations
  const score = state.quizCorrectCount;
  const pct = Math.round((score / 5) * 100);

  document.getElementById("quiz-result-score-bold").textContent = `${score} out of 5`;
  document.getElementById("quiz-result-percentage").textContent = `${pct}%`;

  // Score validation high scores
  if (pct > state.quizHighScore) {
    state.quizHighScore = pct;
    saveDataState();
  }
}


// ==========================================
// 8. CASE STUDIES MANAGER
// ==========================================

function loadCaseFilterDropdown() {
  const selectDom = document.getElementById("case-filter-select");
  // Collect all unique mappings
  const uniqueMappings = [...new Set(state.caseStudies.map(cs => cs.mapping))];
  
  selectDom.innerHTML = `<option value="all">All Domains / Core Topics</option>` +
    uniqueMappings.map(map => `<option value="${map}">${map}</option>`).join("");
}

function renderCaseStudies(filteredList = null) {
  const cardsContainer = document.getElementById("cases-cards-container");
  const casesToRender = filteredList || state.caseStudies;

  document.getElementById("case-count-indicator").textContent = `Showing ${casesToRender.length} case studies`;

  if (casesToRender.length === 0) {
    cardsContainer.innerHTML = `
      <div class="glass-card" style="grid-column: span 3; text-align: center; padding: 48px;">
        <i class="fa-solid fa-briefcase" style="font-size: 3rem; color: var(--color-text-muted); margin-bottom: 16px;"></i>
        <h3>No Case Studies Found</h3>
        <p style="margin-top: 6px;">Try adjusting your filter or upload a custom scenario study now!</p>
      </div>
    `;
    return;
  }

  cardsContainer.innerHTML = casesToRender.map((cs, idx) => {
    // Get absolute index in the global array (for edit/delete referencing)
    const globalIdx = state.caseStudies.findIndex(globalCs => globalCs.title === cs.title);

    return `
      <div class="glass-card case-card">
        <div class="case-card-header">
          <span class="case-tag-pill">${cs.mapping}</span>
          <span style="font-size: 0.75rem; color: var(--color-text-muted); font-weight: 500;">By ${cs.author}</span>
        </div>
        <h3 class="case-card-title">${cs.title}</h3>
        <p class="case-problem">${cs.problem}</p>
        
        <div class="case-footer">
          <button class="btn-primary" style="font-size: 0.8rem; padding: 6px 14px;" onclick="openCaseStudyReader(${globalIdx})">
            <span>Read Case</span> <i class="fa-solid fa-arrow-right"></i>
          </button>
          
          <div class="case-card-actions">
            <button class="btn-card-action" onclick="openCaseStudyModal(true, ${globalIdx})" title="Edit case study">
              <i class="fa-regular fa-pen-to-square"></i>
            </button>
            <button class="btn-card-action btn-delete" onclick="deleteCaseStudy(${globalIdx})" title="Delete case study">
              <i class="fa-regular fa-trash-can"></i>
            </button>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

function filterCaseStudies() {
  const filterVal = document.getElementById("case-filter-select").value;
  if (filterVal === "all") {
    renderCaseStudies();
  } else {
    const filtered = state.caseStudies.filter(cs => cs.mapping === filterVal);
    renderCaseStudies(filtered);
  }
}

// Modal Form handling
function openCaseStudyModal(isEditMode = false, globalIndex = null) {
  const modal = document.getElementById("case-form-modal");
  const form = document.getElementById("case-study-form");
  form.reset();

  if (isEditMode && globalIndex !== null) {
    const cs = state.caseStudies[globalIndex];
    document.getElementById("case-modal-title").textContent = "Modify Case Study";
    document.getElementById("case-edit-index").value = globalIndex;
    
    // Fill values
    document.getElementById("case-form-title").value = cs.title;
    document.getElementById("case-form-mapping").value = cs.mapping;
    document.getElementById("case-form-author").value = cs.author;
    document.getElementById("case-form-problem").value = cs.problem;
    document.getElementById("case-form-applied").value = cs.applied;
    document.getElementById("case-form-outcomes").value = cs.outcomes;
    
    document.getElementById("case-form-submit-btn").textContent = "Save Changes";
  } else {
    document.getElementById("case-modal-title").textContent = "Create Custom Case Study";
    document.getElementById("case-edit-index").value = "";
    document.getElementById("case-form-submit-btn").textContent = "Save Case Study";
  }

  modal.classList.add("active");
}

function handleCaseSubmit(e) {
  e.preventDefault();

  const editIdxStr = document.getElementById("case-edit-index").value;
  const newCase = {
    title: document.getElementById("case-form-title").value,
    mapping: document.getElementById("case-form-mapping").value,
    author: document.getElementById("case-form-author").value,
    problem: document.getElementById("case-form-problem").value,
    applied: document.getElementById("case-form-applied").value,
    outcomes: document.getElementById("case-form-outcomes").value
  };

  if (editIdxStr !== "") {
    // Edit existing
    const idx = parseInt(editIdxStr);
    state.caseStudies[idx] = newCase;
  } else {
    // Insert new
    state.caseStudies.push(newCase);
  }

  // Save states
  saveDataState();
  closeModal("case-form-modal");
  
  // Redraw
  loadCaseFilterDropdown();
  renderCaseStudies();
  incrementStudyStreak();
  updateProgressTracker();
}

function deleteCaseStudy(globalIndex) {
  if (confirm("Are you sure you want to delete this case study? This action cannot be undone.")) {
    state.caseStudies.splice(globalIndex, 1);
    saveDataState();
    loadCaseFilterDropdown();
    renderCaseStudies();
    updateProgressTracker();
  }
}

// Case Study Modal Reader Viewer
function openCaseStudyReader(globalIndex) {
  const cs = state.caseStudies[globalIndex];
  if (!cs) return;

  document.getElementById("reader-title").textContent = cs.title;
  document.getElementById("reader-meta-mapping").textContent = cs.mapping;
  document.getElementById("reader-meta-author").textContent = cs.author;

  document.getElementById("reader-body-problem").textContent = cs.problem;
  document.getElementById("reader-body-applied").textContent = cs.applied;
  document.getElementById("reader-body-outcomes").textContent = cs.outcomes;

  document.getElementById("case-reader-modal").classList.add("active");
  incrementStudyStreak();
}

// Import & Export Backup Operations
function triggerCaseExport() {
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(state.caseStudies, null, 2));
  const dlAnchorElem = document.createElement("a");
  dlAnchorElem.setAttribute("href", dataStr);
  dlAnchorElem.setAttribute("download", "pmbok_case_studies_backup.json");
  dlAnchorElem.click();
}

function handleCaseImport(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    try {
      const importedData = JSON.parse(e.target.result);
      if (Array.isArray(importedData)) {
        if (confirm(`Do you want to restore ${importedData.length} case studies? This will overwrite current ones.`)) {
          state.caseStudies = importedData;
          saveDataState();
          loadCaseFilterDropdown();
          renderCaseStudies();
          updateProgressTracker();
          alert("Restore completed successfully!");
        }
      } else {
        alert("Invalid file format. Ensure it's a valid JSON array.");
      }
    } catch(err) {
      alert("Error reading file. Ensure it is a correct JSON file.");
    }
  };
  reader.readAsText(file);
}


// ==========================================
// 9. RESOURCES HUB (YOUTUBE PANEL)
// ==========================================

function renderVideos(filteredState = "all") {
  const cardsContainer = document.getElementById("videos-cards-container");
  
  let targetVideos = state.videos;
  if (filteredState === "watched") {
    targetVideos = state.videos.filter(v => v.watched);
  } else if (filteredState === "unwatched") {
    targetVideos = state.videos.filter(v => !v.watched);
  }

  document.getElementById("video-count-indicator").textContent = `Showing ${targetVideos.length} videos`;

  if (targetVideos.length === 0) {
    cardsContainer.innerHTML = `
      <div class="glass-card" style="grid-column: span 3; text-align: center; padding: 48px;">
        <i class="fa-solid fa-film" style="font-size: 3rem; color: var(--color-text-muted); margin-bottom: 16px;"></i>
        <h3>No Videos Found</h3>
        <p style="margin-top: 6px;">Try changing the filter or add your own custom Youtube guide!</p>
      </div>
    `;
    return;
  }

  cardsContainer.innerHTML = targetVideos.map((video, idx) => {
    // Find matching global index for editing
    const globalIdx = state.videos.findIndex(v => v.youtubeId === video.youtubeId);

    return `
      <div class="glass-card video-card">
        <div class="video-thumbnail-container" onclick="playYouTubeVideo('${video.youtubeId}', '${video.title}', '${video.author}', ${globalIdx})">
          <img class="video-thumbnail" src="https://img.youtube.com/vi/${video.youtubeId}/mqdefault.jpg" alt="Video cover thumbnail">
          <div class="video-play-overlay">
            <div class="video-play-btn"><i class="fa-solid fa-play"></i></div>
          </div>
          <div class="video-duration">${video.duration}</div>
        </div>

        <div class="video-details">
          <h3 class="video-card-title">${video.title}</h3>
          <span class="video-author">Speaker: ${video.author}</span>
          
          <div class="video-card-footer">
            <div class="video-watched-badge ${video.watched ? 'watched' : ''}" onclick="toggleVideoWatchedState(${globalIdx})">
              <i class="fa-solid ${video.watched ? 'fa-circle-check' : 'fa-circle'}"></i>
              <span>${video.watched ? 'Watched' : 'To Watch'}</span>
            </div>
            
            <button class="btn-card-action btn-delete" onclick="deleteVideoGuide(${globalIdx})" title="Delete video">
              <i class="fa-regular fa-trash-can"></i>
            </button>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

function filterVideoHub(filterType) {
  // Navigation active tabs swap
  document.getElementById("video-filter-all").classList.toggle("active", filterType === "all");
  document.getElementById("video-filter-unwatched").classList.toggle("active", filterType === "unwatched");
  document.getElementById("video-filter-watched").classList.toggle("active", filterType === "watched");

  renderVideos(filterType);
}

// Open YouTube Video insertion form
function openVideoModal() {
  document.getElementById("video-resource-form").reset();
  document.getElementById("video-form-modal").classList.add("active");
}

function handleVideoSubmit(e) {
  e.preventDefault();

  const url = document.getElementById("video-form-url").value;
  const youtubeId = extractYouTubeID(url);

  if (!youtubeId) {
    alert("Could not extract a valid YouTube video ID from the provided URL. Please double-check.");
    return;
  }

  const newVideo = {
    title: document.getElementById("video-form-title").value,
    author: document.getElementById("video-form-author").value,
    duration: document.getElementById("video-form-duration").value,
    url: url,
    youtubeId: youtubeId,
    watched: false
  };

  state.videos.push(newVideo);
  saveDataState();

  closeModal("video-form-modal");
  renderVideos();
  updateProgressTracker();
  incrementStudyStreak();
}

function deleteVideoGuide(globalIndex) {
  if (confirm("Are you sure you want to delete this study video from your workspace?")) {
    state.videos.splice(globalIndex, 1);
    saveDataState();
    renderVideos();
    updateProgressTracker();
  }
}

// Regex helper to extract Youtube ID from URLs
function extractYouTubeID(url) {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11) ? match[2] : null;
}

function toggleVideoWatchedState(globalIdx) {
  state.videos[globalIdx].watched = !state.videos[globalIdx].watched;
  saveDataState();
  
  // Find current active filter tab and refresh
  const isWatchedActive = document.getElementById("video-filter-watched").classList.contains("active");
  const isUnwatchedActive = document.getElementById("video-filter-unwatched").classList.contains("active");
  
  let currentFilter = "all";
  if (isWatchedActive) currentFilter = "watched";
  if (isUnwatchedActive) currentFilter = "unwatched";
  
  renderVideos(currentFilter);
  updateProgressTracker();
  incrementStudyStreak();
}

/* --- Inline Video Player Modal --- */
let activePlayingVideoIdx = null;

function playYouTubeVideo(youtubeId, title, author, globalIdx) {
  activePlayingVideoIdx = globalIdx;
  
  document.getElementById("player-modal-title").textContent = title;
  document.getElementById("player-modal-author").textContent = `Speaker / Channel: ${author}`;
  
  // Sync watch button text
  const isWatched = state.videos[globalIdx].watched;
  const watchBtn = document.getElementById("player-modal-watched-toggle-btn");
  watchBtn.className = isWatched ? "btn-primary" : "btn-secondary";
  watchBtn.innerHTML = isWatched ? `<i class="fa-solid fa-circle-check"></i> <span>Watched!</span>` : `<i class="fa-regular fa-circle-check"></i> <span>Mark Watched</span>`;
  if (isWatched) watchBtn.style.background = "var(--color-success)";
  else watchBtn.style.background = "";

  // Set iframe src
  document.getElementById("player-youtube-iframe").src = `https://www.youtube.com/embed/${youtubeId}?autoplay=1`;
  document.getElementById("video-player-modal").classList.add("active");
  
  incrementStudyStreak();
}

function closeVideoPlayer() {
  document.getElementById("player-youtube-iframe").src = "";
  closeModal("video-player-modal");
  
  // Refresh standard states
  renderVideos();
  updateProgressTracker();
}

function togglePlayerVideoWatchedState() {
  if (activePlayingVideoIdx !== null) {
    toggleVideoWatchedState(activePlayingVideoIdx);
    
    // Sync current UI state immediately inside player modal
    const isWatched = state.videos[activePlayingVideoIdx].watched;
    const watchBtn = document.getElementById("player-modal-watched-toggle-btn");
    watchBtn.className = isWatched ? "btn-primary" : "btn-secondary";
    watchBtn.innerHTML = isWatched ? `<i class="fa-solid fa-circle-check"></i> <span>Watched!</span>` : `<i class="fa-regular fa-circle-check"></i> <span>Mark Watched</span>`;
    if (isWatched) watchBtn.style.background = "var(--color-success)";
    else watchBtn.style.background = "";
  }
}


// ==========================================
// 10. GLOBAL SEARCH ENGINE
// ==========================================

function handleGlobalSearch() {
  const query = document.getElementById("global-search-input").value.toLowerCase().trim();
  const searchPage = document.getElementById("search-results-page");
  
  if (query === "") {
    // Return back to dashboard or active page if search is cleared
    searchPage.classList.remove("active");
    switchPage(state.activePage);
    return;
  }

  // Deactivate other tabs visually, but do not override state.activePage
  document.querySelectorAll(".nav-item-btn").forEach(btn => btn.classList.remove("active"));
  document.querySelectorAll(".workspace-page").forEach(page => page.classList.remove("active"));
  searchPage.classList.add("active");

  document.getElementById("search-results-title").textContent = `Search Results for "${query}"`;
  
  const resultsGrid = document.getElementById("search-results-grid");
  const emptyState = document.getElementById("search-empty-state");
  
  // Accumulator of matches
  let resultsHTML = "";
  let matchesCount = 0;

  // 1. Search Principles
  pmbokPrinciples.forEach(p => {
    if (p.title.toLowerCase().includes(query) || p.description.toLowerCase().includes(query) || p.tags.some(t => t.toLowerCase().includes(query))) {
      matchesCount++;
      resultsHTML += `
        <div class="glass-card concept-card principle-type" onclick="switchPage('core'); toggleCoreSubTab('principles');" style="cursor: pointer;">
          <div class="concept-header">
            <div class="concept-icon">${p.icon}</div>
            <span class="concept-tag" style="background: rgba(0, 242, 254, 0.1); border-color: rgba(0,242,254,0.3); color: var(--cyan-primary);">PMBOK 7 Principle</span>
          </div>
          <h3 class="concept-title">${p.title}</h3>
          <p class="concept-desc">${p.summary}</p>
        </div>
      `;
    }
  });

  // 2. Search Domains
  pmbokDomains.forEach(d => {
    if (d.title.toLowerCase().includes(query) || d.description.toLowerCase().includes(query) || d.tags.some(t => t.toLowerCase().includes(query))) {
      matchesCount++;
      resultsHTML += `
        <div class="glass-card concept-card domain-type" onclick="switchPage('core'); toggleCoreSubTab('domains');" style="cursor: pointer;">
          <div class="concept-header">
            <div class="concept-icon">${d.icon}</div>
            <span class="concept-tag" style="background: rgba(157, 78, 221, 0.1); border-color: rgba(157,78,221,0.3); color: var(--violet-primary);">PMBOK 7 Domain</span>
          </div>
          <h3 class="concept-title">${d.title}</h3>
          <p class="concept-desc">${d.summary}</p>
        </div>
      `;
    }
  });

  // 3. Search Processes & ITTOs
  pmbokProcesses.forEach(pr => {
    const dbEntry = ittoDatabase[pr.id] || {};
    const processNameMatch = pr.name.toLowerCase().includes(query);
    const ittoInputMatch = dbEntry.inputs && dbEntry.inputs.some(i => i.toLowerCase().includes(query));
    const ittoToolMatch = dbEntry.tools && dbEntry.tools.some(t => t.toLowerCase().includes(query));
    const ittoOutputMatch = dbEntry.outputs && dbEntry.outputs.some(o => o.toLowerCase().includes(query));
    
    if (processNameMatch || ittoInputMatch || ittoToolMatch || ittoOutputMatch) {
      matchesCount++;
      resultsHTML += `
        <div class="glass-card concept-card" onclick="switchToProcessItto('${pr.id}')" style="cursor: pointer;">
          <div class="concept-header">
            <div class="concept-icon" style="background: rgba(16, 185, 129, 0.1); border-color: rgba(16,185,129,0.3); color: var(--color-success); font-size: 1.25rem;"><i class="fa-solid fa-gears"></i></div>
            <span class="concept-tag" style="background: rgba(16, 185, 129, 0.1); border-color: rgba(16,185,129,0.3); color: var(--color-success);">PMBOK 6 Process</span>
          </div>
          <h3 class="concept-title">${pr.name}</h3>
          <p class="concept-desc">Knowledge Area: ${pmbokKnowledgeAreas[pr.ka]}</p>
          <span style="font-size: 0.75rem; color: var(--cyan-primary); font-weight: 500;">Click to view inputs, tools & outputs <i class="fa-solid fa-arrow-right"></i></span>
        </div>
      `;
    }
  });

  // 4. Search Case Studies
  state.caseStudies.forEach((cs, idx) => {
    if (cs.title.toLowerCase().includes(query) || cs.problem.toLowerCase().includes(query) || cs.applied.toLowerCase().includes(query) || cs.mapping.toLowerCase().includes(query)) {
      matchesCount++;
      resultsHTML += `
        <div class="glass-card concept-card" onclick="switchPage('cases'); openCaseStudyReader(${idx});" style="cursor: pointer;">
          <div class="concept-header">
            <div class="concept-icon" style="background: rgba(245, 158, 11, 0.1); border-color: rgba(245,158,11,0.3); color: var(--color-warning); font-size: 1.25rem;"><i class="fa-solid fa-file-invoice"></i></div>
            <span class="concept-tag" style="background: rgba(245, 158, 11, 0.1); border-color: rgba(245,158,11,0.3); color: var(--color-warning);">Case Study Mapping</span>
          </div>
          <h3 class="concept-title">${cs.title}</h3>
          <p class="concept-desc" style="display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;">${cs.problem}</p>
        </div>
      `;
    }
  });

  // 5. Search Academic Articles (MIT, Stanford, Oxford)
  pmbokArticles.forEach(art => {
    if (art.title.toLowerCase().includes(query) || art.realLifeExample.toLowerCase().includes(query) || art.summary.toLowerCase().includes(query) || art.university.toLowerCase().includes(query)) {
      matchesCount++;
      let artBadge = "";
      if (art.university === "MIT") artBadge = "background: rgba(0, 242, 254, 0.1); color: var(--cyan-primary); border-color: rgba(0, 242, 254, 0.3);";
      else if (art.university === "Stanford") artBadge = "background: rgba(157, 78, 221, 0.1); color: var(--violet-primary); border-color: rgba(157, 78, 221, 0.3);";
      else artBadge = "background: rgba(16, 185, 129, 0.1); color: var(--color-success); border-color: rgba(16, 185, 129, 0.3);";

      resultsHTML += `
        <div class="glass-card concept-card" onclick="switchPage('library'); toggleLibrarySubTab('articles');" style="cursor: pointer;">
          <div class="concept-header">
            <div class="concept-icon" style="background: rgba(157, 78, 221, 0.1); border-color: rgba(157,78,221,0.3); color: var(--violet-primary); font-size: 1.25rem;"><i class="fa-solid fa-graduation-cap"></i></div>
            <span class="concept-tag" style="${artBadge}">${art.university} Case Study</span>
          </div>
          <h3 class="concept-title">${art.title}</h3>
          <p class="concept-desc" style="display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;">Example: ${art.realLifeExample}</p>
        </div>
      `;
    }
  });

  // Toggle visual states
  if (matchesCount > 0) {
    emptyState.style.display = "none";
    resultsGrid.innerHTML = resultsHTML;
  } else {
    emptyState.style.display = "block";
    resultsGrid.innerHTML = "";
  }

  document.getElementById("search-results-subtitle").textContent = `Found ${matchesCount} learning matches across the workspace`;
}


// ==========================================
// 11. MODALS CONTROLLERS & GENERAL HELPERS
// ==========================================

function closeModal(modalId) {
  document.getElementById(modalId).classList.remove("active");
}

// Close modal when clicking outside contents
document.querySelectorAll(".modal-overlay").forEach(overlay => {
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) {
      if (overlay.id === "video-player-modal") {
        closeVideoPlayer();
      } else {
        closeModal(overlay.id);
      }
    }
  });
});


// ==========================================
// 12. PMBOK KNOWLEDGE LIBRARY SUITE (MIT, STANFORD, OXFORD)
// ==========================================

let activeLibrarySubTab = "videos";
let activeArticleUniversityFilter = "all";

function toggleLibrarySubTab(tabName) {
  activeLibrarySubTab = tabName;

  document.getElementById("library-tab-videos").classList.toggle("active", tabName === "videos");
  document.getElementById("library-tab-articles").classList.toggle("active", tabName === "articles");

  document.getElementById("library-videos-panel").style.display = tabName === "videos" ? "block" : "none";
  document.getElementById("library-articles-panel").style.display = tabName === "articles" ? "block" : "none";

  // Hide or show the "Add Video Guide" button based on active tab
  const addVideoBtn = document.getElementById("library-add-video-btn");
  if (addVideoBtn) {
    addVideoBtn.style.display = tabName === "videos" ? "inline-flex" : "none";
  }

  // Double-check render states on tab swap
  if (tabName === "articles") {
    renderArticles();
  } else {
    renderVideos();
  }
  
  incrementStudyStreak();
}

function renderArticles(filteredList = null) {
  const container = document.getElementById("articles-cards-container");
  const articlesToRender = filteredList || pmbokArticles;

  document.getElementById("article-count-indicator").textContent = `Showing ${articlesToRender.length} articles`;

  if (articlesToRender.length === 0) {
    container.innerHTML = `
      <div class="glass-card" style="grid-column: span 3; text-align: center; padding: 48px;">
        <i class="fa-solid fa-graduation-cap" style="font-size: 3rem; color: var(--color-text-muted); margin-bottom: 16px;"></i>
        <h3>No Articles Found</h3>
        <p style="margin-top: 6px;">Try adjusting your university filter or clear your search input.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = articlesToRender.map(art => {
    // Generate distinct style badges based on university
    let univClass = "";
    let univIcon = "";
    if (art.university === "MIT") {
      univClass = "background: rgba(0, 242, 254, 0.1); border-color: rgba(0, 242, 254, 0.3); color: var(--cyan-primary);";
      univIcon = "<i class='fa-solid fa-microchip' style='margin-right: 4px;'></i>";
    } else if (art.university === "Stanford") {
      univClass = "background: rgba(157, 78, 221, 0.1); border-color: rgba(157, 78, 221, 0.3); color: var(--violet-primary);";
      univIcon = "<i class='fa-solid fa-tree' style='margin-right: 4px;'></i>";
    } else {
      univClass = "background: rgba(16, 185, 129, 0.1); border-color: rgba(16, 185, 129, 0.3); color: var(--color-success);";
      univIcon = "<i class='fa-solid fa-building-columns' style='margin-right: 4px;'></i>";
    }

    return `
      <div class="glass-card case-card">
        <div class="case-card-header">
          <span class="case-tag-pill" style="${univClass}">
            ${univIcon} ${art.university} Case Study
          </span>
          <span style="font-size: 0.75rem; color: var(--color-text-muted); font-weight: 600;">${art.pmbokMapping}</span>
        </div>
        <h3 class="case-card-title" style="font-size: 1.15rem; margin-bottom: 8px; line-height: 1.3;">${art.title}</h3>
        <p style="font-size: 0.75rem; color: var(--color-text-muted); margin-bottom: 12px; font-weight: 500;">Source: ${art.source}</p>
        
        <div style="font-size: 0.85rem; color: var(--color-text-secondary); line-height: 1.5; flex-grow: 1; display: flex; flex-direction: column; gap: 8px;">
          <div>
            <strong>Real-Life Example:</strong> ${art.realLifeExample}
          </div>
          <div style="border-top: 1px dashed rgba(255,255,255,0.06); padding-top: 6px; font-size: 0.8rem; color: var(--color-text-muted);">
            <strong>Open-Source Summary:</strong> ${art.summary}
          </div>
        </div>

        <div class="case-footer" style="padding-top: 14px; margin-top: 14px; display: flex; flex-direction: column; gap: 8px; width: 100%;">
          ${art.redirectUrls.map(link => `
            <a class="btn-primary" href="${link.url}" target="_blank" style="font-size: 0.8rem; padding: 8px 14px; text-decoration: none; width: 100%; text-align: center; display: inline-flex; justify-content: center; align-items: center; gap: 6px;" onclick="incrementStudyStreak()">
              <span>${link.label}</span> <i class="fa-solid fa-arrow-up-right-from-square" style="font-size: 0.75rem;"></i>
            </a>
          `).join("")}
        </div>
      </div>
    `;
  }).join("");
}

function filterArticles(univ) {
  activeArticleUniversityFilter = univ;

  // Toggle button styles
  document.getElementById("article-filter-all").classList.toggle("active", univ === "all");
  document.getElementById("article-filter-mit").classList.toggle("active", univ === "MIT");
  document.getElementById("article-filter-stanford").classList.toggle("active", univ === "Stanford");
  document.getElementById("article-filter-oxford").classList.toggle("active", univ === "Oxford");

  // Filter list
  let filtered = pmbokArticles;
  if (univ !== "all") {
    filtered = pmbokArticles.filter(art => art.university === univ);
  }

  // Sync search input query if present
  const query = document.getElementById("article-search-input").value.toLowerCase().trim();
  if (query !== "") {
    filtered = filtered.filter(art => 
      art.title.toLowerCase().includes(query) || 
      art.realLifeExample.toLowerCase().includes(query) || 
      art.summary.toLowerCase().includes(query)
    );
  }

  renderArticles(filtered);
}

function handleArticleSearch() {
  const query = document.getElementById("article-search-input").value.toLowerCase().trim();
  const univ = activeArticleUniversityFilter;

  // Initial filter by university
  let filtered = pmbokArticles;
  if (univ !== "all") {
    filtered = pmbokArticles.filter(art => art.university === univ);
  }

  // Filter by query search
  if (query !== "") {
    filtered = filtered.filter(art => 
      art.title.toLowerCase().includes(query) || 
      art.realLifeExample.toLowerCase().includes(query) || 
      art.summary.toLowerCase().includes(query) ||
      art.pmbokMapping.toLowerCase().includes(query)
    );
  }

  renderArticles(filtered);
}
