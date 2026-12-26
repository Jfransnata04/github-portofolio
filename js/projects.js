/*
  JHOSEP FRANSNATA — PORTFOLIO PROJECT DATA
  To add a project: duplicate one object, give it a unique id, and add its cover
  under assets/projects/<id>/cover.webp. Keep category labels consistent.
*/
const projects = [
  {
    id: "fishy", title: "Fishy — Fish Care & Discovery App", category: "UI/UX & Product Design",
    description: "A mobile experience that helps fish enthusiasts discover aquatic information, access fish care services, and learn proper fish maintenance.",
    cover: "assets/projects/fishy/cover.webp",
    overview: "Fishy is a mobile application concept that brings fish care services and educational resources into one accessible platform. It is designed to help fish enthusiasts find relevant fish information and connect with professional caretakers.",
    problem: "Fish owners may have limited time, knowledge, or access to professional fish care services. These barriers can make it difficult to maintain healthy aquatic environments.",
    solution: "The proposed experience combines educational content, fish care services, fish discovery, and personal activity history in a single mobile interface.",
    role: "UI/UX Designer. Contributed to user experience research, user-flow planning, wireframing, interface design, and interactive prototyping.",
    process: "User Persona → User Journey → Task Flow → Wireframing → Navigation Mapping → UI Design → Interactive Prototyping.",
    tools: ["Figma"], projectUrl: "https://www.figma.com/design/x9vpEzExwIiALY22sUbsKY/FIshZy-Project?node-id=0-1&t=zE2kuCCXlJ36bP69-1"
  },
  {
    id: "hyuvel", title: "HYUVEL — Creative Writing Community Platform", category: "UI/UX & Product Design",
    description: "A mobile platform for discovering writing inspiration, developing stories, and connecting with a community of readers and writers.",
    cover: "assets/projects/hyuvel/cover.webp",
    overview: "HYUVEL is a writing and reading community app concept designed to encourage creative expression. It brings inspiration, personal writing projects, reading content, and community interaction into one mobile experience.",
    problem: "Aspiring writers need inspiration, a place to organize their writing projects, and opportunities to share their work and connect with other writers.",
    solution: "The interface brings together onboarding, daily inspiration, writing-project collections, reading content, and community-oriented navigation.",
    role: "UI/UX Designer. Contributed to the mobile interface design and the organization of a user-friendly experience across the app's main features.",
    process: "Concept Development → UI Structure → Interface Design → Screen Layout Design → Prototype Development.",
    tools: ["Figma"], projectUrl: "https://www.figma.com/design/TYpORwxJn4lvYn7pPST1Fx/Hyuvei-Project?node-id=0-1&t=NzY9Hak904mvNZYK-1"
  },
  {
    id: "cardz", title: "CARDZ — Business Card Design & Printing App", category: "UI/UX & Product Design",
    description: "A mobile app concept for exploring, customizing, and ordering professional business cards through ready-to-use design templates.",
    cover: "assets/projects/cardz/cover.webp",
    overview: "CARDZ is a mobile application concept that makes business card creation more accessible. Users can explore design inspiration, select templates, personalize their cards, and manage related orders.",
    problem: "Creating professional business cards can take time and may require external design services. Users need a more accessible way to explore designs and personalize their professional identity.",
    solution: "The proposed app combines design inspiration, customizable templates, card creation, order history, community features, and account management.",
    role: "UI/UX Designer. Contributed to application interface design, user navigation structure, and the overall user experience.",
    process: "Concept Development → User Flow → Wireframing → UI Design → Interactive Prototyping.",
    tools: ["Figma"], projectUrl: "https://www.figma.com/design/SDElzc52u2Tu4i30r0PJgu/Cardz?node-id=0-1&t=zz2omZV1fAsXm3Ro-1"
  },
  {
    id: "krealogi", title: "Krealogi — Digital Craft Learning Platform", category: "UI/UX & Product Design",
    description: "A responsive learning platform that supports local craft communities through online courses, interactive learning, and community participation.",
    cover: "assets/projects/krealogi/cover.webp",
    overview: "Krealogi is a digital learning platform concept that helps users learn traditional craft techniques through structured courses and interactive educational materials. The experience is designed for both desktop and mobile use.",
    problem: "Traditional craft knowledge, including weaving, batik, and knitting, needs accessible learning experiences that can help preserve skills and broaden learning opportunities.",
    solution: "The platform concept combines online courses, learning materials, saved courses, community interaction, and reward-based learning.",
    role: "UI/UX Designer. Contributed to interface design and learning-experience structure across desktop and mobile platforms.",
    process: "User Flow Planning → Information Architecture → Wireframing → UI Design → Responsive Interface Design → Prototyping.",
    tools: ["Figma"], projectUrl: "https://docs.google.com/document/d/1LYXEYBsIcSQhxoDRaJIjR5U3zugtfOwbr1lCBN4nu7U/edit?tab=t.0"
  },
  {
    id: "beehive-fnb", title: "Beehive F&B — Revenue & Expenditure Process Modeling", category: "Business Analysis & Process",
    description: "A business process analysis project documenting retail revenue and expenditure cycles using BPMN and supporting process documentation.",
    cover: "assets/projects/beehive-fnb/cover.webp",
    overview: "This project analyzes and models Beehive F&B retail operations, focusing on the revenue and expenditure cycles. It documents workflows, responsibilities, supporting records, and operational controls.",
    problem: "Retail operations depend on coordinated sales, inventory, and supplier activities. When workflows are not clearly documented, businesses may face operational errors, delays, and inventory discrepancies.",
    solution: "BPMN diagrams and process documentation were developed to make the workflows, responsible roles, documents, risks, and control points easier to understand.",
    role: "Business Process Analyst. Contributed to process mapping, BPMN modeling, activity documentation, and risk and control identification.",
    process: "Business Process Identification → Activity Analysis → Workflow Mapping → BPMN Modeling → Risk & Control Analysis → Documentation.",
    tools: ["Draw.io", "Microsoft Excel"], projectUrl: "https://drive.google.com/drive/u/0/folders/1GppI7BXppV7hL5WdSGkvKdzUvQN3EviD"
  },
  {
    id: "hampiness", title: "Hampiness — E-Commerce System Analysis & Design", category: "Systems Analysis & Design",
    description: "An e-commerce system analysis and design project for browsing, purchasing, and managing customized hamper orders.",
    cover: "assets/projects/hampiness/cover.webp",
    overview: "Hampiness is an e-commerce system concept for a hamper business. The project covers business-process analysis, system modeling, transaction workflows, and mobile interface design.",
    problem: "Traditional hamper ordering can involve fragmented vendor information, limited product visibility, and manual transaction management, making the customer journey less structured.",
    solution: "The proposed system organizes vendor discovery, product browsing, shopping cart, checkout, payment, order tracking, and order history.",
    role: "System Analyst & UI/UX Designer. Contributed to problem analysis, system modeling, process design, and mobile interface development.",
    process: "Problem Identification → Fishbone Analysis → System Requirements → DFD Modeling → Sequence Diagram → UI Design → Transaction Flow Design.",
    tools: ["Draw.io", "Figma"], projectUrl: "https://docs.google.com/document/d/1ApVHLsv0Gqahuh3Y3VM2_HdydLAGDQi05JaMXdhZmuA/edit?tab=t.0"
  },
  {
    id: "oracle-database", title: "Oracle Database — Relational Database Design & SQL", category: "Software Development & Database",
    description: "A relational database project involving table design, data constraints, validation, and SQL queries using Oracle Database.",
    cover: "assets/projects/oracle-database/cover.webp",
    overview: "This project applies relational database concepts to a fashion-retail dataset. It covers table creation, constraint implementation, data validation, and SQL query development for transaction reporting.",
    problem: "Business applications need well-structured databases to maintain data consistency, enforce validation rules, and support reliable data retrieval and reporting.",
    solution: "Relational tables were implemented with validation constraints, followed by SQL queries using filtering, aggregation, date formatting, and grouping to generate transaction reports.",
    role: "Database Developer. Responsible for database table creation, constraint implementation, SQL query development, and data analysis.",
    process: "Database Design → Table Creation → Constraint Implementation → Data Validation → SQL Query Development → Query Execution & Result Analysis.",
    tools: ["Oracle Database", "SQL"], projectUrl: "https://docs.google.com/document/d/1t6Sj2DUAa5sXSxcdacIGcfGaBDYR0Wq4v9mNaM9e9iI/edit?tab=t.0"
  },
  {
    id: "vibeon", title: "VibeOn — Mobile Application Testing & Quality Assurance", category: "Software Testing & QA",
    description: "A software testing project evaluating the functionality and reliability of a mobile live-streaming and social interaction application.",
    cover: "assets/projects/vibeon/cover.webp",
    overview: "This project evaluates VibeOn through structured test planning, test-case preparation, functional testing, defect reporting, and verification activities.",
    problem: "Mobile applications need systematic testing to confirm that features behave as expected, user interactions remain consistent, and defects are identified before release.",
    solution: "Test cases were prepared and executed to assess application behavior. A defect in the rating feature was identified, documented, and verified after its resolution.",
    role: "Software Tester. Contributed to test-case preparation, functional testing, defect identification, bug reporting, and testing evaluation.",
    process: "Test Planning → Test Case Design → Functional Testing → Bug Identification → Bug Reporting → Defect Verification → Testing Evaluation.",
    tools: ["VibeOn App", "Test Case Documentation", "Bug Report Documentation"], projectUrl: "https://docs.google.com/document/d/1uhI0t7w8VdoSoIyQjnpfORp3bVTH7K-zHeU1SQhQm-k/edit?tab=t.ehr4dk9evg6"
  },
  {
    id: "timeless-cuisine", title: "Timeless Cuisine — Restaurant Management & Ordering System", category: "Systems Analysis & Design",
    description: "An integrated restaurant system concept designed to coordinate food ordering, payment processing, inventory, and operational workflows.",
    cover: "assets/projects/timeless-cuisine/cover.webp",
    overview: "Timeless Cuisine is a restaurant management and ordering system project focused on analyzing business processes and designing connected customer and operational workflows.",
    problem: "Restaurant operations can become inefficient when customer orders, payment handling, inventory management, and supplier coordination rely on disconnected processes.",
    solution: "The project models an integrated ordering experience covering food browsing, order details, payment, and coordination with restaurant operations.",
    role: "System Analyst & UI/UX Designer. Contributed to business-process analysis, system modeling, order-workflow design, and user-interface development.",
    process: "Requirement Analysis → System Modeling → Context Diagram → Data Flow Diagram → Sequence Diagram → UI Design → Order Workflow Design.",
    tools: ["Draw.io", "Figma"], projectUrl: "https://docs.google.com/document/d/17qeNVdfC3Xmv1O2rcdLsZxsvF4J1_KSzeu7TzSeVpNs/edit?tab=t.0"
  },
  {
    id: "impactpath", title: "ImpactPath — Green Career Web Platform", category: "Software Development & Database",
    description: "A web platform concept connecting job seekers with organizations offering environmentally sustainable and socially impactful career opportunities.",
    cover: "assets/projects/impactpath/cover.webp",
    overview: "ImpactPath is a web-based platform designed to make green career opportunities easier to discover. The project includes interface implementation, database design, and user-registration functionality.",
    problem: "People looking for careers aligned with sustainability and social responsibility may find it difficult to access centralized information about relevant opportunities.",
    solution: "The platform brings together user registration, company profiles, green job listings, and job-application management.",
    role: "Web Developer. Contributed to website development, interface implementation, database design, and user-registration functionality.",
    process: "Requirement Analysis → Database Design → ERD Modeling → Frontend Development → Backend Integration → Website Implementation.",
    tools: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"], projectUrl: "https://www.canva.com/design/DAG7Fxn-ZjA/CUEr9Q6iy-Smk8fNiUetew/edit"
  },
  {
    id: "kopi-jago", title: "Kopi Jago — Customer-Driven Menu Innovation System", category: "Systems Analysis & Design",
    description: "A database-backed concept for collaborative menu innovation involving customer ideas, R&D review, product trials, community voting, and feedback.",
    cover: "assets/projects/kopi-jago/cover.webp",
    overview: "Kopi Jago explores a customer-driven approach to menu innovation. The proposed system connects customers, R&D staff, testers, and product-development activities through a structured data model and interface prototype.",
    problem: "Menu innovation can rely heavily on internal R&D input, while customer preferences may not be systematically collected or incorporated into product-development decisions.",
    solution: "A structured database and interface prototype were designed to support idea submission, ingredient management, R&D reviews, menu trials, community voting, and product feedback.",
    role: "Database Designer & System Analyst. Responsible for conceptual and logical database modeling, ERD design, and translating business requirements into structured data relationships.",
    process: "Business Requirement Analysis → Entity Identification → Conceptual ERD → Logical ERD → Relational Database Design → Interface Design.",
    tools: ["Draw.io", "Figma", "Oracle SQL"], projectUrl: "https://www.canva.com/design/DAG2h1ZzICQ/L3_GAt4PgulB4wWvisOEzQ/edit"
  },
  {
    id: "medicare-plus", title: "MediCare+ — AI-Powered Healthcare Assistant", category: "AI & Data Analytics",
    description: "An AI-enabled healthcare application concept featuring conversational symptom assistance, image-based skin analysis, and personalized health insights.",
    cover: "assets/projects/medicare-plus/cover.webp",
    overview: "MediCare+ explores how AI technologies can support access to preliminary health information through a mobile healthcare experience. The concept combines conversational assistance, visual analysis, and health-related features.",
    problem: "Understanding preliminary symptoms and finding accessible health information can be challenging. Users may benefit from a digital experience that brings together conversational support and visual analysis.",
    solution: "The application concept includes conversational symptom assistance, image-based skin analysis, health insights, reminders, weather information, and pharmacy discovery.",
    role: "AI & Application Development Team Member. Collaborated with the team on identifying relevant AI use cases, shaping healthcare-assistance features, and considering how technologies such as conversational AI and image analysis could support the application concept.",
    process: "Problem Identification → AI Use Case Analysis → Technology Selection → Application Design → AI Integration Concept → Feature Development → Testing.",
    tools: ["Python", "Google Cloud AI", "Firebase", "OpenCV", "NLP Models", "Figma"], projectUrl: "https://www.canva.com/design/DAGnZbqjKeY/LeD4Y9POMB6zgki3M-5RWA/edit"
  },
  {
    id: "leafcare", title: "LeafCare — Plant Care Management System", category: "Systems Analysis & Design",
    description: "A plant-care system concept for managing plants, tracking care routines, purchasing gardening products, and booking consultations.",
    cover: "assets/projects/leafcare/cover.webp",
    overview: "LeafCare is a plant-care management system designed to support plant owners through plant records, care tracking, product discovery, and access to plant specialists.",
    problem: "Plant owners may have difficulty maintaining plants because of limited care knowledge, challenges tracking plant conditions, and limited access to professional advice and gardening products.",
    solution: "The system concept covers account registration, plant management, care tracking, product purchasing, consultation booking, and order management.",
    role: "System Analyst & UI/UX Designer. Responsible for requirement analysis, system modeling, workflow design, and application interface design.",
    process: "Requirement Gathering → Use Case Modeling → Activity Diagram → System Workflow Analysis → UI/UX Design → System Documentation.",
    tools: ["Visual Paradigm", "Figma"], projectUrl: "https://docs.google.com/document/d/1YgMxNl1o-JBGSWLYu9uvCIna_7y1k2Fb_ryELJ7EmL8/edit?usp=sharing"
  },
  {
    id: "e-mova", title: "E-MOVA — Smart Mobility Project Planning", category: "Business & Project Management",
    description: "A project-planning case for an AI-enabled Mobility as a Service platform combining EV rentals, route recommendations, and sustainable transport.",
    cover: "assets/projects/e-mova/cover.webp",
    overview: "E-MOVA is a Mobility as a Service concept intended to improve urban transportation through electric-vehicle rentals, intelligent route recommendations, and sustainable mobility services.",
    problem: "Urban transportation faces challenges involving congestion, fuel consumption, environmental impact, and access to sustainable mobility options.",
    solution: "The project developed a structured plan for an integrated electric-mobility platform, including business feasibility, product requirements, scheduling, resource planning, and risk assessment.",
    role: "Project Planning & Management Team Member. Contributed to business-case development, project-scope definition, financial feasibility analysis, backlog planning, scheduling, and risk management.",
    process: "Business Case Analysis → Scope Definition → Financial Feasibility → Product Backlog → WBS → Gantt Chart → Critical Path Analysis → Risk Planning.",
    tools: ["Microsoft Excel", "Google Sheets", "PowerPoint", "Figma", "Notion"], projectUrl: "https://www.canva.com/design/DAHKjGXrDcI/4txno41ykKPRadocApbETw/edit"
  },
  {
    id: "football-data", title: "Football Data — Performance Analytics Dashboard", category: "AI & Data Analytics",
    description: "An Excel-based data modeling and analytics project exploring historical football data, team performance, league standings, and scoring patterns.",
    cover: "assets/projects/football-data/cover.webp",
    overview: "This project organizes and analyzes historical football league data across seasons, teams, and divisions. The workbook uses structured datasets and analytical summaries to compare performance and identify trends.",
    problem: "Historical football datasets contain information across multiple seasons and divisions. Without consistent data organization, comparing statistics and identifying performance patterns can be difficult.",
    solution: "The data was organized and analyzed using Pivot Tables, calculations, and dashboard visualizations to compare team performance and football statistics.",
    role: "Data Analyst. Responsible for data organization, data modeling, Pivot Table development, statistical analysis, and dashboard visualization.",
    process: "Data Collection → Data Cleaning → Data Structuring → Pivot Table Development → Statistical Analysis → Data Visualization → Insight Generation.",
    tools: ["Microsoft Excel"], projectUrl: "https://drive.google.com/drive/folders/10qm-Cd_jBoMfofgIfJvyyavPFMVJ0NVE"
  },
  {
    id: "heritage-ai", title: "Heritage AI — AI-Powered Marketing Workspace", category: "AI & Data Analytics",
    description: "An integrated marketing workspace concept connecting campaign planning, AI-assisted content creation, publishing, influencer collaboration, and analytics.",
    cover: "assets/projects/heritage-ai/cover.webp",
    overview: "Heritage AI Marketing Workspace is an integrated platform concept for PT Heritage (Jodamo Group). It brings multiple digital-marketing activities into a centralized workspace, from campaign planning to performance analysis.",
    problem: "PT Heritage's marketing workflow relied on separate tools for research, visual creation, copywriting, and quality control. This fragmentation created inefficiencies, inconsistent AI-generated outputs, and challenges in coordinating marketing activities.",
    solution: "The proposed workspace connects campaign planning, visual inspiration, prompt management, AI-assisted content production, social publishing, influencer collaboration, and cross-platform performance analytics.",
    role: "System Analyst & Project Documentation. Contributed to system analysis and documentation for the integrated marketing workspace concept.",
    process: "Marketing Workflow Analysis → Requirement Definition → System Design → AI Integration Planning → Platform Integration Design → Documentation.",
    tools: ["Figma", "Visual Paradigm", "Microsoft Word", "Google Gemini / Vertex AI"], projectUrl: "https://www.canva.com/design/DAHeO74BFdE/mmDG4Ls3AyhD30LNop0Wag/edit"
  },
  {
    id: "moodle-aws", title: "Moodle — AWS Cloud Architecture Design", category: "Cloud Computing",
    description: "An academic cloud architecture design project proposing a scalable and highly available AWS environment for Moodle.",
    cover: "assets/projects/moodle-aws/cover.webp",
    overview: "This group project focused on planning a cloud architecture for Moodle, an open-source Learning Management System. The scope was architecture design and documentation rather than deploying or implementing a live cloud environment.",
    problem: "Moodle needs to support simultaneous access from students, lecturers, and administrators, particularly during examinations, assignment submissions, and course registration. A single-server design may struggle with traffic spikes and can introduce a single point of failure.",
    solution: "The proposed design outlines a multi-Availability Zone environment and considers load balancing, auto scaling, shared storage, distributed caching, and managed database services to address scalability, availability, and reliability requirements.",
    role: "Cloud Architecture Design Team Member. Collaborated with the team to analyze Moodle's infrastructure requirements, consider suitable AWS services, and develop the proposed architecture. The project deliverable was a design proposal, not a deployed implementation.",
    process: "Workload & Requirement Analysis → AWS Service Evaluation → Architecture Planning → Multi-AZ Design → Scalability & Availability Planning → Architecture Documentation.",
    tools: ["Amazon Web Services", "AWS Architecture Icons"],
    projectUrl: ""
  },
  {
    id: "aksa", title: "AKSA — Inclusive Mobility & Accessibility Platform", category: "UI/UX & Product Design",
    description: "An inclusive mobility app concept helping people with disabilities discover accessible places and plan journeys with greater confidence.",
    cover: "assets/projects/aksa/cover.webp",
    overview: "AKSA is an inclusive mobility platform concept designed to help people with disabilities navigate public spaces. It focuses on accessibility-focused location discovery, facility information, and community-driven reporting.",
    problem: "People with disabilities may face uncertainty when navigating public spaces because information about accessible routes, ramps, elevators, toilets, and facility conditions is often incomplete or difficult to verify.",
    solution: "The concept includes an interactive accessibility map, detailed facility information, mobility-based filters, and community reporting to support more informed travel planning.",
    role: "UI/UX Design & System Analysis. Contributed to the design and analysis of the inclusive mobility application concept.",
    process: "Accessibility Problem Analysis → User & Requirement Consideration → Information Structure → System Analysis → UI/UX Design → Prototype Development.",
    tools: ["Figma", "Visual Paradigm"], projectUrl: "https://www.figma.com/design/POo1Q0oIA62QW6hFIlNgdJ/AKSA-by-Masha-Team?node-id=0-1&t=oEs00LpU51wPeupa-1"
  },
  {
    id: "nusachain", title: "NusaChain — AI-Assisted Food Distribution Platform", category: "AI & Data Analytics",
    description: "A food-distribution management platform concept combining logistics visibility, cold-chain monitoring, inventory insights, and AI-assisted redistribution.",
    cover: "assets/projects/nusachain/cover.webp",
    overview: "NusaChain is an AI-powered food distribution management platform concept designed to improve supply-chain operations and reduce food waste. Its dashboard connects shipment tracking, warehouse inventory, cold-chain monitoring, and redistribution recommendations.",
    problem: "Food distribution can be affected by limited shipment visibility, inconsistent storage conditions, inventory imbalance, delayed spoilage detection, and fragmented coordination between warehouses and logistics operators.",
    solution: "The proposed platform centralizes operational information, monitors shipment and inventory conditions, identifies high-risk stock, and supports AI-assisted redistribution decisions based on availability and regional demand.",
    role: "UI/UX Design & System Analysis. Contributed to the design and analysis of the proposed food-distribution management platform.",
    process: "Supply-Chain Problem Analysis → Requirement Analysis → Dashboard & Information Design → System Analysis → AI-Assisted Feature Design → Prototype Development.",
    tools: ["Figma", "Visual Paradigm"], projectUrl: "https://www.figma.com/slides/ltxZphlsuZrLm5bxKdGqiz/NusaChain?node-id=69-194&t=WMXtfBswUSjAZZkB-0"
  },
  {
    id: "groundsup", title: "GroundsUp — Circular Economy Business Model", category: "Business & Project Management",
    description: "A digital business-platform concept connecting coffee-waste producers with upcycling partners to turn used coffee grounds into valuable resources.",
    cover: "assets/projects/groundsup/cover.webp",
    overview: "GroundsUp is a circular-economy business concept that connects coffee shops, waste collectors, processing partners, and upcycling vendors. It explores how used coffee grounds can become a resource for new products and business opportunities.",
    problem: "Coffee shops generate used coffee grounds that are often discarded, while upcycling businesses may struggle to access consistent raw materials and reliable supply chains. A structured connection between these groups is often missing.",
    solution: "The proposed digital platform facilitates collaboration between waste producers, collection partners, and upcycling vendors through a more structured collection and redistribution ecosystem.",
    role: "Business Model Development & Analysis. Contributed to developing and analyzing the proposed circular-economy business model.",
    process: "Problem Identification → Stakeholder Mapping → Business Model Canvas → Value Proposition & Partnership Design → Business Model Analysis.",
    tools: ["Business Model Canvas", "Market Analysis", "Financial Estimation", "Canva"]
  }
];
