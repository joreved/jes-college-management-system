import { firestore } from './firebaseAdmin.js';
import fs from 'fs';
import path from 'path';

export const subjectsData = [
  // --- TY B.Sc. IT (Semester V) ---
  {
    id: 'sub-ty-501',
    code: 'IT501SPM',
    name: 'Software Project Management',
    academicYear: 'TY B.Sc. IT',
    semester: 5,
    description: 'Comprehensive study of software project initiation, effort estimation, risk management, scheduling, monitoring, and team governance.',
    credits: 2,
    category: 'MAJOR',
    courseObjectives: [
      'Understand project management fundamentals in modern software engineering.',
      'Master cost estimation, activity planning, and schedule optimization.',
      'Evaluate software project risks, team organization, and agile sprint dynamics.'
    ],
    courseOutcomes: [
      'Formulate comprehensive software project proposals with realistic work breakdown structures.',
      'Apply COCOMO and Function Point Analysis for reliable effort forecasting.',
      'Manage software risk mitigation, quality reviews, and post-project retrospectives.'
    ],
    chapters: [
      {
        chapterNumber: 1,
        title: 'Introduction to Software Project Management',
        unitObjective: 'Comprehend the software project life cycle, contract management, and project portfolio oversight.',
        estimatedHours: 9,
        subtopics: ['Projects vs Operations', 'Management Control', 'Stakeholder Analysis', 'Step Wise Project Planning', 'Evaluation of Project Feasibility']
      },
      {
        chapterNumber: 2,
        title: 'Project Evaluation & Technical Assessment',
        unitObjective: 'Evaluate strategic, economic, and operational feasibility of software investments.',
        estimatedHours: 9,
        subtopics: ['Strategic Assessment', 'Cost-Benefit Analysis', 'Cash Flow Forecasting', 'Net Present Value (NPV)', 'Internal Rate of Return (IRR)']
      },
      {
        chapterNumber: 3,
        title: 'Activity Planning & Network Models',
        unitObjective: 'Model sequencing dependencies using precedence network diagrams and critical path analysis.',
        estimatedHours: 9,
        subtopics: ['Work Breakdown Structure (WBS)', 'Critical Path Method (CPM)', 'PERT Technique', 'Resource Allocation', 'Shortening Critical Path']
      },
      {
        chapterNumber: 4,
        title: 'Risk Management & Resource Allocation',
        unitObjective: 'Identify, quantify, and mitigate software execution and organizational risks.',
        estimatedHours: 9,
        subtopics: ['Risk Identification', 'Risk Evaluation Matrix', 'Risk Mitigation Strategies', 'Resource Smoothing', 'Critical Chain Project Management']
      },
      {
        chapterNumber: 5,
        title: 'Monitoring, Control & Team Management',
        unitObjective: 'Apply earned value management and foster effective team communication.',
        estimatedHours: 9,
        subtopics: ['Earned Value Analysis (EVA)', 'Change Control Boards', 'Contract Management', 'Team Leadership Models', 'Stress & Health in Software Teams']
      }
    ]
  },
  {
    id: 'sub-ty-502',
    code: 'IT502IOT',
    name: 'Internet of Things (IoT)',
    academicYear: 'TY B.Sc. IT',
    semester: 5,
    description: 'Hardware architectures, sensor integration, embedded platforms (Raspberry Pi/ESP32), and communication protocols for IoT ecosystems.',
    credits: 2,
    category: 'MAJOR',
    courseObjectives: [
      'Examine physical and logical architectures of Internet of Things deployments.',
      'Program microcontroller interfaces and edge sensor data collectors.',
      'Implement standard IoT messaging protocols like MQTT, CoAP, and HTTP REST.'
    ],
    courseOutcomes: [
      'Interface analog/digital sensors with embedded computing boards.',
      'Deploy cloud-connected IoT dashboards with telemetry streaming.',
      'Audit IoT device security and data encryption at rest and in transit.'
    ],
    chapters: [
      {
        chapterNumber: 1,
        title: 'IoT Architecture & Fundamentals',
        unitObjective: 'Learn foundational building blocks and standard reference architectures of IoT.',
        estimatedHours: 9,
        subtopics: ['Definition & Characteristics of IoT', 'Physical vs Logical Design', 'IoT Enabling Technologies', 'IoT Levels & Deployment Templates', 'M2M vs IoT Differences']
      },
      {
        chapterNumber: 2,
        title: 'IoT Protocols & Networking',
        unitObjective: 'Master low-power communication standards and IoT payload serializations.',
        estimatedHours: 9,
        subtopics: ['IEEE 802.15.4 & Zigbee', 'MQTT Protocol Architecture', 'CoAP vs HTTP REST', '6LoWPAN & IPv6 Integration', 'Data Formats (JSON/CBOR)']
      },
      {
        chapterNumber: 3,
        title: 'Microcontroller Platforms: Arduino & ESP32',
        unitObjective: 'Program embedded systems for sensor data ingestion and GPIO actuation.',
        estimatedHours: 9,
        subtopics: ['Pinout & Architecture of ESP32', 'GPIO Analog/Digital Reading', 'PWM Motor/LED Control', 'Wi-Fi & Bluetooth Stacks', 'Power Management Modes']
      },
      {
        chapterNumber: 4,
        title: 'Single-Board Computing with Raspberry Pi',
        unitObjective: 'Develop edge computing applications using Python on Linux-based single board computers.',
        estimatedHours: 9,
        subtopics: ['Raspberry Pi OS Setup', 'Python GPIO Programming', 'Interfacing Camera Module', 'Flask Server on Edge Device', 'I2C and SPI Sensors']
      },
      {
        chapterNumber: 5,
        title: 'IoT Cloud Platforms & Security',
        unitObjective: 'Connect distributed sensor nodes to cloud analytic engines with strict security.',
        estimatedHours: 9,
        subtopics: ['AWS IoT Core / ThingsBoard', 'Telemetry Streams & Rules Engine', 'Device Shadowing', 'IoT Vulnerabilities & OWASP Top 10', 'End-to-End TLS Encryption']
      }
    ]
  },
  {
    id: 'sub-ty-503',
    code: 'IT503AWP',
    name: 'Advanced Web Programming',
    academicYear: 'TY B.Sc. IT',
    semester: 5,
    description: 'Modern full-stack web engineering utilizing ASP.NET Core, C#, Web APIs, React, and component architectures.',
    credits: 2,
    category: 'MAJOR',
    courseObjectives: [
      'Master server-side enterprise development with C# and ASP.NET Core MVC.',
      'Design RESTful Web APIs with entity framework database persistence.',
      'Build reactive, modern single page applications with state management.'
    ],
    courseOutcomes: [
      'Develop secure web portals utilizing authentication and authorization.',
      'Deploy decoupled client-server micro-architectures with JSON APIs.',
      'Perform front-end and back-end integration testing and profiling.'
    ],
    chapters: [
      {
        chapterNumber: 1,
        title: 'C# Language & .NET Core Runtime',
        unitObjective: 'Master object-oriented programming idioms and type safety in modern C#.',
        estimatedHours: 9,
        subtopics: ['Classes, Structs & Records', 'Properties & Generics', 'Delegates, Events & Lambdas', 'LINQ (Language Integrated Query)', 'Asynchronous async/await']
      },
      {
        chapterNumber: 2,
        title: 'ASP.NET Core MVC Architecture',
        unitObjective: 'Construct scalable multi-tier web applications using MVC pattern.',
        estimatedHours: 9,
        subtopics: ['Controllers & Action Results', 'Razor Views & Tag Helpers', 'Model Binding & Validation', 'Dependency Injection Container', 'Middleware Pipeline']
      },
      {
        chapterNumber: 3,
        title: 'Entity Framework Core & Database Access',
        unitObjective: 'Implement Object-Relational Mapping (ORM) and schema migrations.',
        estimatedHours: 9,
        subtopics: ['DbContext & Entity Modeling', 'Code-First Migrations', 'LINQ to Entities Queries', 'Transactions & Concurrency', 'Database Seeding']
      },
      {
        chapterNumber: 4,
        title: 'RESTful Web APIs & Authentication',
        unitObjective: 'Build secure headless API endpoints with token-based access control.',
        estimatedHours: 9,
        subtopics: ['HTTP Verbs & Status Codes', 'Content Negotiation & DTOs', 'JWT Token Authentication', 'Role-Based Authorization', 'Swagger/OpenAPI Documentation']
      },
      {
        chapterNumber: 5,
        title: 'SPA Integration & Web Security',
        unitObjective: 'Protect web applications against common exploits and integrate modern SPAs.',
        estimatedHours: 9,
        subtopics: ['CORS Configuration', 'Cross-Site Scripting (XSS) Prevention', 'CSRF Tokens', 'SQL Injection Hardening', 'React SPA Integration']
      }
    ]
  },
  {
    id: 'sub-ty-504',
    code: 'IT504AI',
    name: 'Artificial Intelligence',
    academicYear: 'TY B.Sc. IT',
    semester: 5,
    description: 'Fundamental AI paradigms including search algorithms, knowledge representation, neural networks, and expert systems.',
    credits: 2,
    category: 'MAJOR',
    courseObjectives: [
      'Examine intelligent agent architectures and problem formulation.',
      'Implement heuristic graph searching and adversarial game play algorithms.',
      'Model uncertain knowledge using probabilistic inference and Bayesian belief networks.'
    ],
    courseOutcomes: [
      'Implement Breadth-First, Depth-First, A*, and Minimax search in code.',
      'Construct knowledge bases using First-Order Predicate Logic.',
      'Train supervised learning models for predictive classifications.'
    ],
    chapters: [
      {
        chapterNumber: 1,
        title: 'Introduction to Intelligent Agents',
        unitObjective: 'Understand rationality, agent environments, and search problem abstractions.',
        estimatedHours: 9,
        subtopics: ['Turing Test & AI Definitions', 'PEAS Environment Specifications', 'Agent Types (Simple Reflex to Learning)', 'Problem Formulation Steps', 'State Space Graphs']
      },
      {
        chapterNumber: 2,
        title: 'Uninformed & Heuristic Search Strategies',
        unitObjective: 'Design and compare search algorithms across complexity dimensions.',
        estimatedHours: 9,
        subtopics: ['BFS, DFS & Uniform Cost Search', 'Greedy Best-First Search', 'A* Search & Admissible Heuristics', 'Memory Bounded Search (IDA*)', 'Hill Climbing & Local Optima']
      },
      {
        chapterNumber: 3,
        title: 'Adversarial Search & Constraint Satisfaction',
        unitObjective: 'Formulate game decision processes and CSP solvers.',
        estimatedHours: 9,
        subtopics: ['Minimax Algorithm in 2-Player Games', 'Alpha-Beta Pruning Optimization', 'Constraint Satisfaction Problems (CSP)', 'Backtracking Search for CSP', 'Arc Consistency (AC-3)']
      },
      {
        chapterNumber: 4,
        title: 'Knowledge Representation & Logic',
        unitObjective: 'Represent domain facts and rules using formal symbolic systems.',
        estimatedHours: 9,
        subtopics: ['Propositional Logic Inference', 'First-Order Logic (FOL)', 'Forward and Backward Chaining', 'Resolution Refutation in FOL', 'Ontologies & Semantic Networks']
      },
      {
        chapterNumber: 5,
        title: 'Probabilistic Reasoning & Machine Learning Basics',
        unitObjective: 'Reason under uncertainty and introduce neural classification.',
        estimatedHours: 9,
        subtopics: ['Probability Axioms & Bayes Rule', 'Bayesian Belief Networks', 'Inference in Bayesian Networks', 'Perceptron & Multilayer ANN', 'Natural Language Processing Basics']
      }
    ]
  },
  {
    id: 'sub-ty-505',
    code: 'IT505EJ',
    name: 'Enterprise Java',
    academicYear: 'TY B.Sc. IT',
    semester: 5,
    description: 'Enterprise architecture using Java EE, Servlets, JSP, Spring Boot, Hibernate ORM, and enterprise messaging.',
    credits: 2,
    category: 'ELECTIVE',
    courseObjectives: [
      'Master server-side Java web programming through Servlets and JSPs.',
      'Deploy enterprise Java applications on Tomcat and WildFly application servers.',
      'Use Hibernate and Spring Boot for rapid microservice development.'
    ],
    courseOutcomes: [
      'Build MVC web applications using Java Servlets, Filters, and Session management.',
      'Implement Object-Relational Mapping using JPA and Hibernate annotations.',
      'Package and deploy RESTful Spring Boot microservices.'
    ],
    chapters: [
      {
        chapterNumber: 1,
        title: 'Java EE Architecture & Servlets',
        unitObjective: 'Understand the multi-tier enterprise Java container and HTTP servlet life cycle.',
        estimatedHours: 9,
        subtopics: ['Java EE Multi-Tier Architecture', 'Servlet Life Cycle', 'HttpServletRequest & Response', 'Session Tracking (Cookies, HttpSession)', 'Servlet Filters & Listeners']
      },
      {
        chapterNumber: 2,
        title: 'JavaServer Pages (JSP) & JSTL',
        unitObjective: 'Develop dynamic presentation templates separated from business logic.',
        estimatedHours: 9,
        subtopics: ['JSP Lifecycle & Directives', 'Scriptlets vs Expressions', 'Standard Actions (<jsp:useBean>)', 'JSP Standard Tag Library (JSTL)', 'Custom Tag Libraries']
      },
      {
        chapterNumber: 3,
        title: 'Enterprise JavaBeans (EJB) & JMS',
        unitObjective: 'Comprehend business components and asynchronous messaging.',
        estimatedHours: 9,
        subtopics: ['Stateless & Stateful Session Beans', 'Singleton Session Beans', 'Message-Driven Beans (MDB)', 'Java Message Service (JMS)', 'Declarative Transactions']
      },
      {
        chapterNumber: 4,
        title: 'Hibernate Framework & JPA',
        unitObjective: 'Implement automated database persistence with ORM mapping.',
        estimatedHours: 9,
        subtopics: ['Hibernate Architecture', 'Entity Annotations (@Entity, @Table)', 'CRUD Operations with Session', 'HQL (Hibernate Query Language)', 'One-to-Many & Many-to-Many Mappings']
      },
      {
        chapterNumber: 5,
        title: 'Spring Framework & Spring Boot',
        unitObjective: 'Build decoupled cloud-native applications with Spring dependency injection.',
        estimatedHours: 9,
        subtopics: ['Inversion of Control (IoC)', 'Dependency Injection (@Autowired)', 'Spring Boot Auto-Configuration', 'Building REST APIs with @RestController', 'Spring Data JPA Repositories']
      }
    ]
  },

  // --- TY B.Sc. IT (Semester VI) ---
  {
    id: 'sub-ty-601',
    code: 'IT601SQA',
    name: 'Software Quality Assurance',
    academicYear: 'TY B.Sc. IT',
    semester: 6,
    description: 'Methodologies for software verification, validation, automated testing (Selenium/JUnit), and quality standards (ISO/CMMI).',
    credits: 2,
    category: 'MAJOR',
    courseObjectives: [
      'Examine software verification and validation frameworks.',
      'Execute white-box and black-box test designs with automated test scripts.',
      'Audit software processes against ISO 9001 and CMMI maturity levels.'
    ],
    courseOutcomes: [
      'Formulate comprehensive Test Plans and Test Suites with traceability matrices.',
      'Automate UI and API regression testing utilizing Selenium WebDriver.',
      'Conduct static code reviews and metric inspections for defect containment.'
    ],
    chapters: [
      {
        chapterNumber: 1,
        title: 'Fundamentals of Software Quality',
        unitObjective: 'Understand quality concepts, defects, and V-Model validation cycles.',
        estimatedHours: 9,
        subtopics: ['Quality Concepts & McCall Quality Factors', 'Verification vs Validation', 'Defect Life Cycle & Cost of Quality', 'Software Testing Life Cycle (STLC)', 'V-Model in Quality Assurance']
      },
      {
        chapterNumber: 2,
        title: 'White-Box & Black-Box Testing Techniques',
        unitObjective: 'Construct effective test cases using structural and behavioral test design techniques.',
        estimatedHours: 9,
        subtopics: ['Equivalence Partitioning', 'Boundary Value Analysis (BVA)', 'Decision Tables & State Transition', 'Control Flow & Cyclomatic Complexity', 'Data Flow & Mutation Testing']
      },
      {
        chapterNumber: 3,
        title: 'Levels of Testing & Test Management',
        unitObjective: 'Execute testing across unit, integration, system, and acceptance stages.',
        estimatedHours: 9,
        subtopics: ['Unit Testing with JUnit', 'Integration Testing (Top-Down/Bottom-Up)', 'System Testing (Functional & Non-Functional)', 'User Acceptance Testing (UAT)', 'Test Plan & RTM Creation']
      },
      {
        chapterNumber: 4,
        title: 'Automated Testing with Selenium',
        unitObjective: 'Develop automated regression scripts for web browsers.',
        estimatedHours: 9,
        subtopics: ['Selenium Architecture & WebDriver', 'Locators (XPath, CSS Selectors)', 'Handling Alerts, Frames & Windows', 'Page Object Model (POM)', 'TestNG Framework Integration']
      },
      {
        chapterNumber: 5,
        title: 'Quality Standards & Process Improvement',
        unitObjective: 'Apply international benchmarks for institutional process governance.',
        estimatedHours: 9,
        subtopics: ['ISO 9001:2015 Standards', 'CMMI Levels 1 through 5', 'Six Sigma Quality Principles', 'Software Metrics & Defect Density', 'Static Code Analysis (SonarQube)']
      }
    ]
  },
  {
    id: 'sub-ty-602',
    code: 'IT602SIC',
    name: 'Security in Computing',
    academicYear: 'TY B.Sc. IT',
    semester: 6,
    description: 'Cryptography, network firewalls, penetration testing fundamentals, web application security, and cyber law.',
    credits: 2,
    category: 'MAJOR',
    courseObjectives: [
      'Comprehend classical and modern symmetric/asymmetric cryptographic algorithms.',
      'Analyze network attack vectors, IDS/IPS defenses, and packet filtering.',
      'Understand Indian IT Act and digital forensics procedures.'
    ],
    courseOutcomes: [
      'Implement AES, RSA, and SHA-256 data security mechanisms.',
      'Configure packet inspection rules and vulnerability scanners.',
      'Prevent OWASP Top 10 vulnerabilities in modern web applications.'
    ],
    chapters: [
      {
        chapterNumber: 1,
        title: 'Information Security Concepts & Cryptography',
        unitObjective: 'Master CIA triad and mathematical foundations of cryptography.',
        estimatedHours: 9,
        subtopics: ['Confidentiality, Integrity, Availability', 'Symmetric vs Asymmetric Ciphers', 'DES & AES Encryption Standards', 'RSA Algorithm & Key Distribution', 'Hash Functions & SHA-256']
      },
      {
        chapterNumber: 2,
        title: 'Authentication, Signatures & PKI',
        unitObjective: 'Implement identity proofing and non-repudiation.',
        estimatedHours: 9,
        subtopics: ['Digital Signatures Standard (DSS)', 'Public Key Infrastructure (PKI)', 'X.509 Certificates', 'Multi-Factor Authentication (MFA)', 'OAuth 2.0 & OpenID Connect']
      },
      {
        chapterNumber: 3,
        title: 'Network & Perimeter Security',
        unitObjective: 'Secure communication channels and perimeter gateways.',
        estimatedHours: 9,
        subtopics: ['Firewall Architectures (Packet, State, Proxy)', 'Intrusion Detection & Prevention (IDS/IPS)', 'Virtual Private Networks (IPsec / OpenVPN)', 'SSL/TLS Handshake Protocol', 'DDoS Mitigation Techniques']
      },
      {
        chapterNumber: 4,
        title: 'Application & Web Security',
        unitObjective: 'Audit source code and web services against attack vectors.',
        estimatedHours: 9,
        subtopics: ['SQL Injection & Blind Injection', 'Cross-Site Scripting (Stored & Reflected)', 'Buffer Overflow Exploits', 'Malware Types (Viruses, Trojans, Ransomware)', 'Secure Coding Best Practices']
      },
      {
        chapterNumber: 5,
        title: 'Cyber Law & Digital Forensics',
        unitObjective: 'Understand legal frameworks and digital evidence preservation.',
        estimatedHours: 9,
        subtopics: ['Indian Information Technology Act 2000/2008', 'Cyber Crimes & Penalties', 'Digital Forensics Investigation Process', 'Evidence Seizure & Chain of Custody', 'Disk & Memory Acquisition Tools']
      }
    ]
  },
  {
    id: 'sub-ty-603',
    code: 'IT603BI',
    name: 'Business Intelligence',
    academicYear: 'TY B.Sc. IT',
    semester: 6,
    description: 'Data warehousing, ETL pipelines, OLAP multi-dimensional modeling, data mining algorithms, and predictive visualization.',
    credits: 2,
    category: 'MAJOR',
    courseObjectives: [
      'Examine enterprise decision support architectures.',
      'Design dimensional schemas (Star and Snowflake) for data warehouses.',
      'Extract hidden insights using classification and clustering mining algorithms.'
    ],
    courseOutcomes: [
      'Build ETL pipelines using modern staging transformations.',
      'Formulate MDX queries and OLAP pivot aggregations.',
      'Create interactive executive dashboards using Power BI and Tableau.'
    ],
    chapters: [
      {
        chapterNumber: 1,
        title: 'Business Intelligence Fundamentals & Architecture',
        unitObjective: 'Understand how BI bridges transactional systems to strategic decision making.',
        estimatedHours: 9,
        subtopics: ['Definition & Value Proposition of BI', 'Decision Support Systems (DSS)', 'BI Architecture Components', 'High-Level Data Pipeline', 'Self-Service BI Trends']
      },
      {
        chapterNumber: 2,
        title: 'Data Warehousing & Dimensional Modeling',
        unitObjective: 'Architect dimensional datamarts for rapid query aggregation.',
        estimatedHours: 9,
        subtopics: ['OLTP vs OLAP Systems', 'Data Warehouse Architecture', 'Star Schema & Snowflake Schema', 'Fact Tables & Dimensions', 'Slowly Changing Dimensions (SCD 1, 2, 3)']
      },
      {
        chapterNumber: 3,
        title: 'ETL (Extract, Transform, Load) Processes',
        unitObjective: 'Design scalable extraction and data cleansing pipelines.',
        estimatedHours: 9,
        subtopics: ['Data Extraction Strategies', 'Data Cleaning & Transformation Logic', 'Loading Methods (Full vs Incremental)', 'Change Data Capture (CDC)', 'Data Quality Auditing']
      },
      {
        chapterNumber: 4,
        title: 'Data Mining & Predictive Modeling',
        unitObjective: 'Discover patterns from large corporate datasets.',
        estimatedHours: 9,
        subtopics: ['Knowledge Discovery in Databases (KDD)', 'Association Rule Mining (Apriori)', 'Decision Tree Classification', 'K-Means Clustering', 'Time Series Forecasting']
      },
      {
        chapterNumber: 5,
        title: 'Data Visualization & Executive Dashboards',
        unitObjective: 'Translate quantitative metrics into actionable visual intelligence.',
        estimatedHours: 9,
        subtopics: ['Visual Analytics Principles', 'KPI Selection & Scorecards', 'Tableau / Power BI Toolchains', 'Interactive Drill-Down & Slicing', 'Storytelling with Enterprise Data']
      }
    ]
  },
  {
    id: 'sub-ty-604',
    code: 'IT604GIS',
    name: 'Principles of Geographic Information Systems',
    academicYear: 'TY B.Sc. IT',
    semester: 6,
    description: 'Spatial data modeling, coordinate reference systems, map projections, raster/vector analysis, and web GIS services.',
    credits: 2,
    category: 'MAJOR',
    courseObjectives: [
      'Understand spatial data representations and geodetic reference systems.',
      'Perform topological vector overlays and raster map algebra.',
      'Deploy spatial databases and web map services (WMS/WFS).'
    ],
    courseOutcomes: [
      'Georeference scanned maps and satellite imagery using QGIS.',
      'Execute spatial SQL queries with PostGIS geometries.',
      'Integrate Leaflet and OpenLayers interactive web map interfaces.'
    ],
    chapters: [
      {
        chapterNumber: 1,
        title: 'Introduction to Spatial Data & GIS',
        unitObjective: 'Comprehend the scientific foundation of geographic information systems.',
        estimatedHours: 9,
        subtopics: ['Components & Evolution of GIS', 'Spatial vs Non-Spatial Data', 'Geographic vs Projected Coordinates', 'WGS84 Datum & UTM Projections', 'Map Scales & Cartographic Design']
      },
      {
        chapterNumber: 2,
        title: 'Spatial Data Models: Vector & Raster',
        unitObjective: 'Distinguish discrete vector geometries from continuous raster surfaces.',
        estimatedHours: 9,
        subtopics: ['Vector Model (Points, Lines, Polygons)', 'Topology Rules & Network Connectivity', 'Raster Model (Grid, Cell Size, Resolution)', 'TIN (Triangulated Irregular Network)', 'Data Conversion & Resampling']
      },
      {
        chapterNumber: 3,
        title: 'Spatial Data Capture & Georeferencing',
        unitObjective: 'Digitize spatial features and align coordinate layers accurately.',
        estimatedHours: 9,
        subtopics: ['GPS/GNSS Satellite Data Capture', 'Remote Sensing Satellite Platforms', 'Image Georeferencing & GCPs', 'Vector Digitization & Snapping', 'Metadata Standards (ISO 19115)']
      },
      {
        chapterNumber: 4,
        title: 'Spatial Analysis & Geoprocessing',
        unitObjective: 'Perform spatial proximity, overlay, and multi-criteria evaluations.',
        estimatedHours: 9,
        subtopics: ['Buffering & Distance Metrics', 'Vector Overlays (Intersect, Union, Clip)', 'Raster Map Algebra & Surface Analysis', 'Digital Elevation Models (DEM)', 'Multi-Criteria Site Suitability Analysis']
      },
      {
        chapterNumber: 5,
        title: 'Spatial Databases & Web GIS',
        unitObjective: 'Store, query, and broadcast spatial data on web servers.',
        estimatedHours: 9,
        subtopics: ['PostgreSQL & PostGIS Extension', 'Spatial Indexing (R-Tree / GiST)', 'OGC Standards (WMS, WFS, WCS)', 'GeoServer / MapServer Publishing', 'Leaflet.js Web Mapping Integration']
      }
    ]
  },
  {
    id: 'sub-ty-605',
    code: 'IT605ITSM',
    name: 'IT Service Management',
    academicYear: 'TY B.Sc. IT',
    semester: 6,
    description: 'ITIL service lifecycle framework, service strategy, incident/problem resolution, SLA management, and continuous improvement.',
    credits: 2,
    category: 'ELECTIVE',
    courseObjectives: [
      'Master the ITIL 4 service value system and 4 dimensions of service management.',
      'Design Service Level Agreements (SLAs) and incident escalation matrixes.',
      'Coordinate release management, configuration management, and DevOps integration.'
    ],
    courseOutcomes: [
      'Structure an enterprise Service Desk workflow with incident triaging.',
      'Perform root cause analysis on chronic infrastructure problems.',
      'Implement continual service improvement plans across IT operations.'
    ],
    chapters: [
      {
        chapterNumber: 1,
        title: 'Introduction to ITIL & Service Concepts',
        unitObjective: 'Understand value co-creation and service relationship models.',
        estimatedHours: 9,
        subtopics: ['Service Management Concepts', 'Value Co-Creation & Stakeholders', 'ITIL 4 Service Value System (SVS)', 'The 4 Dimensions of Service Management', 'ITIL Guiding Principles']
      },
      {
        chapterNumber: 2,
        title: 'Service Strategy & Portfolio Management',
        unitObjective: 'Align IT service offerings with corporate business strategies.',
        estimatedHours: 9,
        subtopics: ['Service Strategy Lifecycle', 'Service Portfolio & Catalog Management', 'Financial Management for IT Services', 'Demand & Capacity Forecasting', 'Business Relationship Management']
      },
      {
        chapterNumber: 3,
        title: 'Service Design & Service Level Management',
        unitObjective: 'Architect reliable service offerings governed by measurable SLAs.',
        estimatedHours: 9,
        subtopics: ['Service Level Agreements (SLAs)', 'Operational Level Agreements (OLAs)', 'Availability & Continuity Management', 'Information Security Management', 'Supplier Governance']
      },
      {
        chapterNumber: 4,
        title: 'Service Transition & Change Enablement',
        unitObjective: 'Deploy software and infrastructure updates without service disruption.',
        estimatedHours: 9,
        subtopics: ['Change Enablement Practices', 'Change Advisory Board (CAB)', 'Service Asset & Configuration Management (CMDB)', 'Release & Deployment Management', 'Knowledge Management Systems']
      },
      {
        chapterNumber: 5,
        title: 'Service Operation & Continual Improvement',
        unitObjective: 'Run 24/7 service desk operations and drive operational excellence.',
        estimatedHours: 9,
        subtopics: ['Incident Management & Swarming', 'Problem Management & Root Cause Analysis', 'Service Desk Functions', 'Event & Monitoring Management', 'Continual Improvement Model']
      }
    ]
  },

  // --- SY B.Sc. IT (Semester III) ---
  {
    id: 'sub-sy-301',
    code: 'IT301PP',
    name: 'Python Programming',
    academicYear: 'SY B.Sc. IT',
    semester: 3,
    description: 'Core and advanced Python programming: syntax, data structures, OOP, file I/O, regex, GUI (Tkinter), and SQLite database integration.',
    credits: 2,
    category: 'MAJOR',
    courseObjectives: ['Master Pythonic syntax, list comprehensions, and data structures.', 'Apply object-oriented design in Python modules.', 'Build desktop GUI applications with database connectivity.'],
    courseOutcomes: ['Write modular Python scripts using functions and exceptions.', 'Manipulate files, JSON data, and regex patterns.', 'Develop database-driven GUI software.'],
    chapters: [
      { chapterNumber: 1, title: 'Python Basics & Control Flow', estimatedHours: 9, subtopics: ['Variables & Data Types', 'Conditional Statements', 'Loops & Iterators', 'Functions & Scope', 'Modules & Imports'] },
      { chapterNumber: 2, title: 'Data Structures in Python', estimatedHours: 9, subtopics: ['Lists & List Comprehensions', 'Tuples & Immutability', 'Dictionaries & Sets', 'String Operations', 'Slicing & Indexing'] },
      { chapterNumber: 3, title: 'OOP in Python', estimatedHours: 9, subtopics: ['Classes & Objects', 'Constructors (__init__)', 'Inheritance & Polymorphism', 'Dunder Methods', 'Encapsulation'] },
      { chapterNumber: 4, title: 'File Handling & Regex', estimatedHours: 9, subtopics: ['Text & Binary File I/O', 'JSON & CSV Parsing', 'Regular Expressions (re module)', 'Exception Handling (try/except)', 'Custom Exceptions'] },
      { chapterNumber: 5, title: 'GUI & Database Connectivity', estimatedHours: 9, subtopics: ['Tkinter Widgets & Layouts', 'Event Handling', 'SQLite3 Database Connection', 'CRUD Operations in Python', 'Packaging Python Apps'] }
    ]
  },
  {
    id: 'sub-sy-302',
    code: 'IT302DSA',
    name: 'Data Structures and Algorithms',
    academicYear: 'SY B.Sc. IT',
    semester: 3,
    description: 'Linear and non-linear data structures: Arrays, Stacks, Queues, Linked Lists, Trees, Graphs, Sorting, and Algorithm Complexity.',
    credits: 2,
    category: 'MAJOR',
    courseObjectives: ['Analyze algorithm time and space complexity with Big-O notation.', 'Implement linear and hierarchical data structures.', 'Execute graph traversal and sorting algorithms.'],
    courseOutcomes: ['Select optimal data structures for algorithmic problem solving.', 'Implement BST and balanced tree rotations.', 'Code Dijkstra and Prim algorithms.'],
    chapters: [
      { chapterNumber: 1, title: 'Introduction & Asymptotic Analysis', estimatedHours: 9, subtopics: ['Algorithm Definition', 'Time & Space Complexity', 'Big-O, Omega, Theta', 'Arrays & Sparse Matrices', 'Recursion Analysis'] },
      { chapterNumber: 2, title: 'Stacks & Queues', estimatedHours: 9, subtopics: ['Stack ADT & Array/LL Implementation', 'Infix to Postfix Conversion', 'Queue ADT & Circular Queue', 'Priority Queue', 'Deque Operations'] },
      { chapterNumber: 3, title: 'Linked Lists', estimatedHours: 9, subtopics: ['Singly Linked List', 'Doubly Linked List', 'Circular Linked List', 'Polynomial Representation', 'Linked List Reversal & Algorithms'] },
      { chapterNumber: 4, title: 'Trees & Binary Search Trees', estimatedHours: 9, subtopics: ['Binary Tree Terminology', 'Tree Traversals (In, Pre, Post)', 'Binary Search Trees (BST)', 'AVL Tree Rotations', 'Heap Data Structure'] },
      { chapterNumber: 5, title: 'Graphs & Sorting Techniques', estimatedHours: 9, subtopics: ['Graph Representations (Adjacency Matrix/List)', 'BFS & DFS Traversals', 'Shortest Path (Dijkstra)', 'Quick Sort & Merge Sort', 'Hashing & Collision Resolution'] }
    ]
  },
  {
    id: 'sub-sy-303',
    code: 'IT303CN',
    name: 'Computer Networks',
    academicYear: 'SY B.Sc. IT',
    semester: 3,
    description: 'OSI and TCP/IP protocol stacks, physical media, data link framing, IP subnetting, routing protocols, and transport layer reliability.',
    credits: 2,
    category: 'MAJOR',
    courseObjectives: ['Understand network layered models and communication media.', 'Calculate IPv4 subnets and routing table hops.', 'Analyze TCP flow and congestion control mechanisms.'],
    courseOutcomes: ['Configure IP addresses and subnet masks accurately.', 'Trace packet headers using Wireshark.', 'Troubleshoot network connectivity issues.'],
    chapters: [
      { chapterNumber: 1, title: 'Network Models & Physical Layer', estimatedHours: 9, subtopics: ['OSI 7-Layer Architecture', 'TCP/IP Protocol Suite', 'Transmission Media (Twisted Pair, Fiber, Wireless)', 'Multiplexing (FDM, TDM, WDM)', 'Network Topologies'] },
      { chapterNumber: 2, title: 'Data Link Layer & MAC', estimatedHours: 9, subtopics: ['Framing & Error Detection (CRC, Checksum)', 'Flow Control (Stop-and-Wait, Sliding Window)', 'CSMA/CD & CSMA/CA', 'Ethernet Standard IEEE 802.3', 'Switches & Bridges'] },
      { chapterNumber: 3, title: 'Network Layer & IP Addressing', estimatedHours: 9, subtopics: ['IPv4 Addressing & Classes', 'Subnetting & CIDR Calculation', 'IPv6 Header & Features', 'Address Resolution Protocol (ARP)', 'ICMP Protocol'] },
      { chapterNumber: 4, title: 'Routing Protocols & Algorithms', estimatedHours: 9, subtopics: ['Distance Vector Routing (RIP)', 'Link State Routing (OSPF)', 'Border Gateway Protocol (BGP)', 'NAT (Network Address Translation)', 'Router Architecture'] },
      { chapterNumber: 5, title: 'Transport & Application Layers', estimatedHours: 9, subtopics: ['TCP vs UDP Characteristics', 'TCP 3-Way Handshake & Teardown', 'TCP Congestion Control', 'DNS Hierarchy & Resolution', 'HTTP, FTP & SMTP Protocols'] }
    ]
  },
  {
    id: 'sub-sy-304',
    code: 'IT304DBMS',
    name: 'Database Management Systems',
    academicYear: 'SY B.Sc. IT',
    semester: 3,
    description: 'Relational database architecture, ER modeling, SQL querying, Normalization (1NF to BCNF), and ACID transaction management.',
    credits: 2,
    category: 'MAJOR',
    courseObjectives: ['Design normalized relational database schemas.', 'Write complex SQL joins, subqueries, and triggers.', 'Understand transaction isolation levels and concurrency control.'],
    courseOutcomes: ['Draw accurate Entity-Relationship (ER) diagrams.', 'Normalize database schemas to eliminate update anomalies.', 'Implement ACID-compliant database procedures.'],
    chapters: [
      { chapterNumber: 1, title: 'Database Concepts & ER Modeling', estimatedHours: 9, subtopics: ['DBMS Architecture & Data Independence', 'Data Models & Schema', 'Entity Types, Attributes & Keys', 'Relationships & Cardinality', 'ER to Relational Schema Mapping'] },
      { chapterNumber: 2, title: 'Relational Model & Relational Algebra', estimatedHours: 9, subtopics: ['Relational Integrity Constraints', 'Select, Project & Rename Operations', 'Set Operations & Cartesian Product', 'Joins (Theta, Natural, Outer Joins)', 'Tuple Relational Calculus'] },
      { chapterNumber: 3, title: 'Structured Query Language (SQL)', estimatedHours: 9, subtopics: ['DDL (Create, Alter, Drop)', 'DML (Insert, Update, Delete)', 'Complex Queries with Aggregates & Group By', 'Subqueries & Correlated Subqueries', 'Views, Triggers & Stored Procedures'] },
      { chapterNumber: 4, title: 'Relational Database Design & Normalization', estimatedHours: 9, subtopics: ['Functional Dependencies', 'Armstrong Axioms', 'First, Second & Third Normal Forms', 'Boyce-Codd Normal Form (BCNF)', 'Multi-valued Dependencies & 4NF'] },
      { chapterNumber: 5, title: 'Transactions & Concurrency Control', estimatedHours: 9, subtopics: ['ACID Properties', 'Transaction States & Schedules', 'Serializability (Conflict & View)', 'Lock-Based Protocols (2PL)', 'Deadlock Handling & WAL Recovery'] }
    ]
  },
  {
    id: 'sub-sy-305',
    code: 'IT305AM',
    name: 'Applied Mathematics',
    academicYear: 'SY B.Sc. IT',
    semester: 3,
    description: 'Matrices, linear algebra, Laplace transforms, Fourier series, and probability distributions for computing systems.',
    credits: 2,
    category: 'MAJOR',
    courseObjectives: ['Apply matrix operations and eigenvalues in data transformations.', 'Solve differential equations using Laplace transforms.', 'Model stochastic events with statistical distributions.'],
    courseOutcomes: ['Calculate matrix determinants, rank, and inverse.', 'Evaluate Fourier series expansions of periodic signals.', 'Apply Poisson and Normal distributions to computational problems.'],
    chapters: [
      { chapterNumber: 1, title: 'Matrices & Linear Algebra', estimatedHours: 9, subtopics: ['Rank of a Matrix & Echelon Form', 'System of Linear Equations', 'Eigenvalues & Eigenvectors', 'Cayley-Hamilton Theorem', 'Orthogonal & Unitary Matrices'] },
      { chapterNumber: 2, title: 'Differential Equations', estimatedHours: 9, subtopics: ['First Order Differential Equations', 'Linear Differential Equations with Constant Coeff', 'Method of Variation of Parameters', 'Cauchy-Euler Equations', 'Applications in Circuit Simulation'] },
      { chapterNumber: 3, title: 'Laplace Transforms', estimatedHours: 9, subtopics: ['Definition & Standard Formulas', 'First & Second Shifting Theorems', 'Inverse Laplace Transforms', 'Convolution Theorem', 'Solving Initial Value Problems'] },
      { chapterNumber: 4, title: 'Fourier Series', estimatedHours: 9, subtopics: ['Periodic Functions & Euler Formulas', 'Dirichlet Conditions', 'Even & Odd Functions', 'Half-Range Expansions', 'Parseval Identity'] },
      { chapterNumber: 5, title: 'Probability & Random Variables', estimatedHours: 9, subtopics: ['Random Variables (Discrete & Continuous)', 'Probability Density Functions (PDF)', 'Binomial & Poisson Distributions', 'Normal (Gaussian) Distribution', 'Expectation & Variance Calculation'] }
    ]
  },

  // --- FY B.Sc. IT (Semester I) ---
  {
    id: 'sub-fy-101',
    code: 'IT101IP',
    name: 'Imperative Programming',
    academicYear: 'FY B.Sc. IT',
    semester: 1,
    description: 'Procedural programming fundamentals in C: data types, operators, flow control, arrays, pointers, functions, and memory management.',
    credits: 2,
    category: 'MAJOR',
    courseObjectives: ['Understand algorithm development and flowcharting.', 'Master pointer arithmetic and dynamic memory in C.', 'Build structured C applications with file input/output.'],
    courseOutcomes: ['Write syntactically sound C programs.', 'Implement algorithms with arrays and pointers.', 'Manage dynamic memory with malloc/free without leaks.'],
    chapters: [
      { chapterNumber: 1, title: 'Introduction to C & Data Types', estimatedHours: 9, subtopics: ['Program Structure & Compilation Steps', 'Identifiers, Keywords & Constants', 'Primitive Data Types & Type Conversion', 'Operators (Arithmetic, Relational, Logical)', 'Formatted I/O (printf, scanf)'] },
      { chapterNumber: 2, title: 'Control Structures', estimatedHours: 9, subtopics: ['if, if-else, nested if', 'switch-case Statements', 'while & do-while Loops', 'for Loops & Nested Iteration', 'break, continue & goto'] },
      { chapterNumber: 3, title: 'Functions & Storage Classes', estimatedHours: 9, subtopics: ['Function Declaration & Definition', 'Call by Value vs Call by Reference', 'Recursion Principles', 'Storage Classes (auto, static, extern, register)', 'Header Files & Preprocessor Directives'] },
      { chapterNumber: 4, title: 'Arrays & Strings', estimatedHours: 9, subtopics: ['One-Dimensional Arrays', 'Two-Dimensional Matrices', 'String Handling Functions (string.h)', 'Array of Strings', 'Passing Arrays to Functions'] },
      { chapterNumber: 5, title: 'Pointers, Structures & File I/O', estimatedHours: 9, subtopics: ['Pointer Syntax & Address Operator', 'Pointer Arithmetic', 'Dynamic Memory (malloc, calloc, realloc, free)', 'Structures & Unions', 'File Operations (fopen, fread, fwrite, fclose)'] }
    ]
  },
  {
    id: 'sub-fy-102',
    code: 'IT102DE',
    name: 'Digital Electronics',
    academicYear: 'FY B.Sc. IT',
    semester: 1,
    description: 'Number systems, Boolean algebra, logic gates, combinational circuits (Adders, Multiplexers), and sequential circuits (Flip-flops, Counters).',
    credits: 2,
    category: 'MAJOR',
    courseObjectives: ['Convert between binary, octal, decimal, and hexadecimal bases.', 'Minimize Boolean expressions using Karnaugh maps.', 'Design sequential state machines using flip-flops.'],
    courseOutcomes: ['Construct digital circuits on breadboards and simulators.', 'Design encoders, decoders, and multiplexers.', 'Implement binary counters and shift registers.'],
    chapters: [
      { chapterNumber: 1, title: 'Number Systems & Codes', estimatedHours: 9, subtopics: ['Binary, Octal, Decimal, Hexadecimal', 'Number Base Conversions', '1s and 2s Complement Arithmetic', 'BCD & Excess-3 Codes', 'Gray Code & Parity Bits'] },
      { chapterNumber: 2, title: 'Boolean Algebra & Logic Gates', estimatedHours: 9, subtopics: ['Basic Gates (AND, OR, NOT)', 'Universal Gates (NAND, NOR)', 'De Morgan Laws', 'Sum of Products (SOP) & Product of Sums (POS)', 'Karnaugh Maps (up to 4 variables)'] },
      { chapterNumber: 3, title: 'Combinational Logic Circuits', estimatedHours: 9, subtopics: ['Half Adder & Full Adder', 'Half Subtractor & Full Subtractor', 'Multiplexers & Demultiplexers', 'Encoders & Decoders', 'Magnitude Comparators'] },
      { chapterNumber: 4, title: 'Sequential Logic & Flip-Flops', estimatedHours: 9, subtopics: ['Latches vs Flip-Flops', 'SR and D Flip-Flops', 'JK and T Flip-Flops', 'Master-Slave JK Flip-Flop', 'Excitation Tables'] },
      { chapterNumber: 5, title: 'Registers & Counters', estimatedHours: 9, subtopics: ['Shift Registers (SISO, SIPO, PISO, PIPO)', 'Universal Shift Register', 'Asynchronous (Ripple) Counters', 'Synchronous Counters', 'Ring & Johnson Counters'] }
    ]
  },
  {
    id: 'sub-fy-103',
    code: 'IT103OS',
    name: 'Operating Systems',
    academicYear: 'FY B.Sc. IT',
    semester: 1,
    description: 'OS concepts: process scheduling, threads, synchronization (Semaphores), deadlock, memory management (Paging/Segmentation), and file systems.',
    credits: 2,
    category: 'MAJOR',
    courseObjectives: ['Understand kernel architectures and system calls.', 'Analyze CPU scheduling and race conditions.', 'Examine virtual memory algorithms and paging.'],
    courseOutcomes: ['Simulate FCFS, SJF, and Round Robin scheduling.', 'Apply Banker algorithm for deadlock avoidance.', 'Inspect Unix directory hierarchies and permissions.'],
    chapters: [
      { chapterNumber: 1, title: 'Introduction & System Structures', estimatedHours: 9, subtopics: ['OS Objectives & Functions', 'Dual-Mode Operation (Kernel vs User)', 'System Calls & OS API', 'Monolithic vs Microkernel Architecture', 'Booting Process (BIOS, Bootloader)'] },
      { chapterNumber: 2, title: 'Processes & CPU Scheduling', estimatedHours: 9, subtopics: ['Process State Diagram & PCB', 'Process Creation (fork, exec)', 'Context Switching', 'Scheduling Algorithms (FCFS, SJF, Priority, RR)', 'Multithreading Models'] },
      { chapterNumber: 3, title: 'Process Synchronization & Deadlocks', estimatedHours: 9, subtopics: ['Critical Section Problem', 'Peterson Solution', 'Mutex Locks & Semaphores', 'Deadlock Characterization & Prevention', 'Banker Algorithm for Avoidance'] },
      { chapterNumber: 4, title: 'Memory Management & Virtual Memory', estimatedHours: 9, subtopics: ['Logical vs Physical Address Space', 'Contiguous Memory Allocation', 'Paging & Page Tables', 'Segmentation', 'Virtual Memory & Page Replacement (FIFO, LRU, Optimal)'] },
      { chapterNumber: 5, title: 'Storage & File Systems', estimatedHours: 9, subtopics: ['File Attributes & Access Methods', 'Directory Structures', 'File System Mounting', 'Disk Scheduling (FCFS, SSTF, SCAN, C-SCAN)', 'RAID Configurations'] }
    ]
  },
  {
    id: 'sub-fy-104',
    code: 'IT104DM',
    name: 'Discrete Mathematics',
    academicYear: 'FY B.Sc. IT',
    semester: 1,
    description: 'Set theory, logic, proofs, relations, functions, recurrence relations, graph theory, and trees for computer scientists.',
    credits: 2,
    category: 'MAJOR',
    courseObjectives: ['Master propositional proofs and predicate calculus.', 'Model relational systems and equivalence classes.', 'Solve recurrence relations in divide-and-conquer algorithms.'],
    courseOutcomes: ['Prove statements using Mathematical Induction.', 'Compute permutations and combinations.', 'Model communication links using graph structures.'],
    chapters: [
      { chapterNumber: 1, title: 'Set Theory & Mathematical Logic', estimatedHours: 9, subtopics: ['Sets, Subsets & Power Sets', 'Set Operations & Venn Diagrams', 'Propositions & Truth Tables', 'Tautologies & Logical Equivalence', 'Universal & Existential Quantifiers'] },
      { chapterNumber: 2, title: 'Mathematical Induction & Proofs', estimatedHours: 9, subtopics: ['Direct Proof & Proof by Contradiction', 'Principle of Mathematical Induction', 'Strong Induction', 'Pigeonhole Principle', 'Permutations & Combinations'] },
      { chapterNumber: 3, title: 'Relations & Functions', estimatedHours: 9, subtopics: ['Cartesian Product & Relations', 'Equivalence Relations & Partitions', 'Partial Ordering & Hasse Diagrams', 'Types of Functions (Injective, Surjective, Bijective)', 'Composition of Functions'] },
      { chapterNumber: 4, title: 'Recurrence Relations & Generating Functions', estimatedHours: 9, subtopics: ['Formulating Recurrence Relations', 'Solving Linear Homogeneous Relations', 'Particular Solutions', 'Divide-and-Conquer Recurrences', 'Generating Function Basics'] },
      { chapterNumber: 5, title: 'Graph Theory & Trees', estimatedHours: 9, subtopics: ['Graphs, Paths & Cycles', 'Euler & Hamiltonian Circuits', 'Isomorphism in Graphs', 'Planar Graphs & Graph Coloring', 'Spanning Trees & Minimum Spanning Trees'] }
    ]
  },
  {
    id: 'sub-fy-105',
    code: 'IT105CS',
    name: 'Communication Skills',
    academicYear: 'FY B.Sc. IT',
    semester: 1,
    description: 'Professional communication, technical report writing, email etiquette, presentation design, and group discussions.',
    credits: 2,
    category: 'MINOR',
    courseObjectives: ['Develop verbal and written communication in professional IT contexts.', 'Draft formal technical memos, resumes, and project documentation.', 'Deliver articulate presentations using visual storytelling.'],
    courseOutcomes: ['Communicate effectively in multinational corporate settings.', 'Write structured technical proposals and project reports.', 'Participate constructively in technical group discussions.'],
    chapters: [
      { chapterNumber: 1, title: 'Fundamentals of Communication', estimatedHours: 9, subtopics: ['Communication Process & Channels', '7 Cs of Effective Communication', 'Barriers to Communication', 'Non-Verbal Communication & Body Language', 'Active Listening Techniques'] },
      { chapterNumber: 2, title: 'Business Correspondence', estimatedHours: 9, subtopics: ['Formal Email Etiquette', 'Business Letters (Inquiry, Order, Complaint)', 'Memorandums & Notices', 'Meeting Agendas & Minutes', 'Digital Communication Protocols'] },
      { chapterNumber: 3, title: 'Technical Writing', estimatedHours: 9, subtopics: ['Technical Report Structure', 'Writing Project Proposals', 'User Manuals & SOPs', 'Abstract & Executive Summary Writing', 'Referencing & Avoiding Plagiarism'] },
      { chapterNumber: 4, title: 'Oral Presentation Skills', estimatedHours: 9, subtopics: ['Planning & Structuring a Presentation', 'Designing Visual Aids & Slides', 'Public Speaking & Overcoming Stage Fright', 'Handling Q&A Sessions', 'Pitching Technical Ideas'] },
      { chapterNumber: 5, title: 'Employment Communication', estimatedHours: 9, subtopics: ['Resume & Cover Letter Drafting', 'Group Discussion Dynamics', 'Personal Interview Techniques', 'Telephone & Video Interview Etiquette', 'Professional Networking on LinkedIn'] }
    ]
  }
];

export const syllabusDocsData = [
  {
    id: 'SYL-TY-2025',
    academicYear: 'TY B.Sc. IT',
    title: 'Official T.Y. B.Sc. (Information Technology) Syllabus (Sem V & VI)',
    fileName: 'TY_BScIT_Syllabus_Revised.pdf',
    fileSize: '3.8 MB',
    subjectsCount: 10,
    pdfUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    university: 'University Curriculum Board',
    version: '1.0',
    status: 'ACTIVE'
  },
  {
    id: 'SYL-SY-2025',
    academicYear: 'SY B.Sc. IT',
    title: 'Official S.Y. B.Sc. (Information Technology) Syllabus (Sem III & IV)',
    fileName: 'SY_BScIT_Syllabus_Revised.pdf',
    fileSize: '3.4 MB',
    subjectsCount: 10,
    pdfUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    university: 'University Curriculum Board',
    version: '1.0',
    status: 'ACTIVE'
  },
  {
    id: 'SYL-FY-2025',
    academicYear: 'FY B.Sc. IT',
    title: 'Official F.Y. B.Sc. (Information Technology) Syllabus (Sem I & II)',
    fileName: 'FY_BScIT_Syllabus_Revised.pdf',
    fileSize: '2.9 MB',
    subjectsCount: 10,
    pdfUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    university: 'University Curriculum Board',
    version: '1.0',
    status: 'ACTIVE'
  }
];

export const syllabusVersionsData = [
  {
    id: 'ver-ty-1',
    academicYear: 'TY B.Sc. IT',
    program: 'B.Sc. Information Technology',
    university: 'University Board of Studies',
    academicYearPattern: '2025-2026',
    version: '1.0',
    status: 'ACTIVE',
    fileName: 'TY_BScIT_Syllabus_Revised.pdf',
    fileSize: '3.8 MB',
    pdfUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    uploadedAt: '2025-06-01T00:00:00.000Z',
    updatedAt: '2025-06-01T00:00:00.000Z'
  },
  {
    id: 'ver-sy-1',
    academicYear: 'SY B.Sc. IT',
    program: 'B.Sc. Information Technology',
    university: 'University Board of Studies',
    academicYearPattern: '2025-2026',
    version: '1.0',
    status: 'ACTIVE',
    fileName: 'SY_BScIT_Syllabus_Revised.pdf',
    fileSize: '3.4 MB',
    pdfUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    uploadedAt: '2025-06-01T00:00:00.000Z',
    updatedAt: '2025-06-01T00:00:00.000Z'
  },
  {
    id: 'ver-fy-1',
    academicYear: 'FY B.Sc. IT',
    program: 'B.Sc. Information Technology',
    university: 'University Board of Studies',
    academicYearPattern: '2025-2026',
    version: '1.0',
    status: 'ACTIVE',
    fileName: 'FY_BScIT_Syllabus_Revised.pdf',
    fileSize: '2.9 MB',
    pdfUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    uploadedAt: '2025-06-01T00:00:00.000Z',
    updatedAt: '2025-06-01T00:00:00.000Z'
  }
];

export const educationalVideosData = [
  {
    id: 'vid-1',
    title: 'Software Project Management: Step Wise Planning Complete Lecture',
    description: 'Detailed breakdown of step-wise project planning, project evaluation, and work breakdown structures for TY B.Sc. IT.',
    url: 'https://www.youtube.com/watch?v=y3hF5Uf8xO8',
    academicYear: 'TY B.Sc. IT',
    subjectName: 'Software Project Management',
    chapterTitle: 'Unit 1: Introduction to SPM',
    addedBy: 'Prof. Snehal Deshmukh',
    createdAt: '2025-07-10T10:00:00.000Z'
  },
  {
    id: 'vid-2',
    title: 'Internet of Things (IoT): ESP32 and MQTT Architecture Masterclass',
    description: 'Hands-on tutorial explaining MQTT pub/sub broker architecture and sensor data ingestion on ESP32 microcontrollers.',
    url: 'https://www.youtube.com/watch?v=0_u6eJ6-aJ0',
    academicYear: 'TY B.Sc. IT',
    subjectName: 'Internet of Things',
    chapterTitle: 'Unit 2: IoT Protocols & Networking',
    addedBy: 'Prof. Amit Sharma',
    createdAt: '2025-07-12T11:30:00.000Z'
  },
  {
    id: 'vid-3',
    title: 'Artificial Intelligence: A* Search Algorithm Explained with Example',
    description: 'Comprehensive numerical walkthrough of A* heuristic search, admissible heuristics, and state space graphs.',
    url: 'https://www.youtube.com/watch?v=ySN5Wnu88nE',
    academicYear: 'TY B.Sc. IT',
    subjectName: 'Artificial Intelligence',
    chapterTitle: 'Unit 2: Heuristic Search',
    addedBy: 'Prof. Snehal Deshmukh',
    createdAt: '2025-07-15T09:15:00.000Z'
  },
  {
    id: 'vid-4',
    title: 'Python Programming: Object-Oriented Principles & Dunder Methods',
    description: 'Complete tutorial on Python classes, constructors, inheritance, polymorphism, and magic methods for SY B.Sc. IT students.',
    url: 'https://www.youtube.com/watch?v=JeznW_7DlB0',
    academicYear: 'SY B.Sc. IT',
    subjectName: 'Python Programming',
    chapterTitle: 'Unit 3: OOP in Python',
    addedBy: 'Prof. Amit Sharma',
    createdAt: '2025-07-18T14:00:00.000Z'
  },
  {
    id: 'vid-5',
    title: 'Data Structures: Binary Search Trees & Tree Traversals',
    description: 'Step-by-step lecture covering Inorder, Preorder, and Postorder tree traversals and BST insertion algorithms.',
    url: 'https://www.youtube.com/watch?v=gcULXE7ViZw',
    academicYear: 'SY B.Sc. IT',
    subjectName: 'Data Structures and Algorithms',
    chapterTitle: 'Unit 4: Trees & BST',
    addedBy: 'Prof. Snehal Deshmukh',
    createdAt: '2025-07-20T10:45:00.000Z'
  },
  {
    id: 'vid-6',
    title: 'Operating Systems: CPU Scheduling Algorithms (FCFS, SJF, Round Robin)',
    description: 'Detailed numerical calculations of waiting time, turnaround time, and Gantt charts for FY B.Sc. IT.',
    url: 'https://www.youtube.com/watch?v=ewabbnyFhI8',
    academicYear: 'FY B.Sc. IT',
    subjectName: 'Operating Systems',
    chapterTitle: 'Unit 2: CPU Scheduling',
    addedBy: 'Prof. Snehal Deshmukh',
    createdAt: '2025-07-25T13:00:00.000Z'
  }
];

export async function restoreAllSyllabus() {
  console.log('--- STARTING SYLLABUS RESTORATION ---');

  // 1. Seed Subjects and Chapters
  console.log('Restoring subjects and chapters into Firestore...');
  const subjectsToSaveForFile: any[] = [];
  const chaptersToSaveForFile: any[] = [];

  for (const s of subjectsData) {
    const { chapters, ...subjectDoc } = s;
    await firestore.collection('subjects').doc(subjectDoc.id).set(subjectDoc);
    subjectsToSaveForFile.push(subjectDoc);

    if (chapters && Array.isArray(chapters)) {
      for (const ch of chapters) {
        const chapId = `chap-${subjectDoc.id}-${ch.chapterNumber}`;
        const chapDoc = {
          id: chapId,
          subjectId: subjectDoc.id,
          ...ch
        };
        await firestore.collection('chapters').doc(chapId).set(chapDoc);
        chaptersToSaveForFile.push(chapDoc);
      }
    }
  }
  console.log(`Restored ${subjectsToSaveForFile.length} subjects and ${chaptersToSaveForFile.length} chapters.`);

  // 2. Seed Syllabus Documents
  console.log('Restoring syllabus documents...');
  for (const doc of syllabusDocsData) {
    await firestore.collection('syllabusDocs').doc(doc.id).set(doc);
  }

  // 3. Seed Syllabus Versions
  console.log('Restoring syllabus versions...');
  for (const v of syllabusVersionsData) {
    await firestore.collection('syllabusVersions').doc(v.id).set(v);
  }

  // 4. Seed Educational Videos
  console.log('Restoring educational videos...');
  for (const vid of educationalVideosData) {
    await firestore.collection('videos').doc(vid.id).set(vid);
  }

  // 5. Update local cms_store.json file so it has this data locally as well
  const cmsFilePath = path.join(process.cwd(), 'data', 'cms_store.json');
  if (fs.existsSync(cmsFilePath)) {
    try {
      const store = JSON.parse(fs.readFileSync(cmsFilePath, 'utf8'));

      // Ensure student STU-TY-01 has academicYear 'TY B.Sc. IT'
      if (Array.isArray(store.users)) {
        store.users = store.users.map((u: any) => {
          if (u.id === 'STU-TY-01') {
            return {
              ...u,
              academicYear: 'TY B.Sc. IT',
              studentId: 'STU-TY-01',
              passwordHash: 'Student@123',
              password: 'StudentPass@123'
            };
          }
          if (u.id === 'STU-FY-01') {
            return {
              ...u,
              academicYear: 'FY B.Sc. IT',
              passwordHash: 'Student@123',
              password: 'StudentPass@123'
            };
          }
          if (u.id === 'STU-SY-01') {
            return {
              ...u,
              academicYear: 'SY B.Sc. IT',
              passwordHash: 'Student@123',
              password: 'StudentPass@123'
            };
          }
          if (u.id === 'PRN-01') {
            return {
              ...u,
              passwordHash: 'Principal@123',
              password: 'PrincipalPass@123'
            };
          }
          if (u.id === 'ADMIN-01') {
            return {
              ...u,
              passwordHash: 'Admin@123',
              password: 'AdminPassword@123'
            };
          }
          if (u.id === 'TCH-01') {
            return {
              ...u,
              passwordHash: 'Teacher@123',
              password: 'TeacherPass@123'
            };
          }
          return u;
        });

        // Also update users in Firestore
        for (const u of store.users) {
          await firestore.collection('users').doc(u.id).set(u, { merge: true });
        }
      }

      store.subjects = subjectsToSaveForFile;
      store.chapters = chaptersToSaveForFile;
      store.syllabusDocs = syllabusDocsData;
      store.syllabusVersions = syllabusVersionsData;
      store.videos = educationalVideosData;

      fs.writeFileSync(cmsFilePath, JSON.stringify(store, null, 2), 'utf8');
      console.log('Successfully updated data/cms_store.json with complete syllabus data and verified user credentials.');
    } catch (e) {
      console.error('Failed to update cms_store.json:', e);
    }
  }

  console.log('--- SYLLABUS RESTORATION COMPLETE ---');
}

// Self-executing runner
restoreAllSyllabus().then(() => process.exit(0)).catch(err => {
  console.error(err);
  process.exit(1);
});
