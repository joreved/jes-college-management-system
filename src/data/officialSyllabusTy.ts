import { Subject, Chapter } from '../types';
import { makeChapter } from './syllabusHelpers';

export const TY_THEORY_SUBJECTS: Subject[] = [
  // ==========================================================
  // TY B.Sc. IT — SEMESTER V (Academic Year 2026-2027)
  // ==========================================================
  {
    id: 'sub-ty-it301mj',
    code: 'IT301MJ',
    name: 'Full Stack Development using Python Programming',
    academicYear: 'TY B.Sc. IT',
    implementationYear: '2026-2027',
    academicYearPattern: '2026-2027',
    semester: 5,
    credits: 2,
    category: 'MAJOR',
    courseType: 'Major Core',
    isElective: false,
    isActive: true,
    syllabusPageRef: 'TY PDF pp. 2, 5–6',
    description: 'Official SPPU T.Y.B.Sc. (IT) Semester V Major Core theory course: Full Stack Development using Python Programming (2 Credits, 2 hours/week).',
    teachingScheme: { lecturesPerWeek: 2, credits: 2 },
    examinationScheme: { internalMarks: 15, externalMarks: 35, totalMarks: 50 },
    prerequisites: [
      'Basic knowledge of Python Programming',
      'Understanding of DBMS concepts and SQL queries',
      'Familiarity with command line and IDE usage (VS Code, PyCharm, etc)'
    ],
    courseObjectives: [
      'To understand the fundamentals of web applications and full stack development',
      'To introduce backend development using Python and Flask framework',
      'To develop knowledge of API creation and integration',
      'To learn database connectivity and data handling in applications',
      'To build and deploy simple full stack applications'
    ],
    courseOutcomes: [
      'CO1: Explain basic concepts of web applications and client – server architecture',
      'CO2: Develop simple backend applications using Python and Flask',
      'CO3: Design and implement RESTful APIs for data communication',
      'CO4: Perform database operations and integrate them with applications',
      'CO5: Build and test a basic full stack application'
    ],
    referenceBooks: [
      'Full Stack Web Development – Philip Ackermann',
      'Flask Web Development: Developing Web Applications with Python – Miguel Grinberg',
      'Building REST APIs with Flask – Kunal Relan'
    ],
    onlineMaterial: [
      'W3Schools (HTML, CSS, Python, SQL Tutorials)',
      'GeeksforGeeks (Flask & API Tutorials)',
      'The Joy of Computing using Python - https://nptel.ac.in/courses/106/106/106106182/'
    ]
  },
  {
    id: 'sub-ty-it302mj',
    code: 'IT302MJ',
    name: 'Object Oriented Analysis and Design',
    academicYear: 'TY B.Sc. IT',
    implementationYear: '2026-2027',
    academicYearPattern: '2026-2027',
    semester: 5,
    credits: 2,
    category: 'MAJOR',
    courseType: 'Major Core',
    isElective: false,
    isActive: true,
    syllabusPageRef: 'TY PDF pp. 2, 7–9',
    description: 'Official SPPU T.Y.B.Sc. (IT) Semester V Major Core theory course: Object Oriented Analysis and Design (2 Credits, 2 hours/week).',
    teachingScheme: { lecturesPerWeek: 2, credits: 2 },
    examinationScheme: { internalMarks: 15, externalMarks: 35, totalMarks: 50 },
    prerequisites: ['Fundamental Knowledge of Software Engineering'],
    courseObjectives: [
      'Understand object-oriented principles in software development.',
      'Apply OO concepts in system analysis and design.',
      'Model software systems using UML diagrams.',
      'Design maintainable and reusable object-oriented systems.'
    ],
    courseOutcomes: [
      'CO1: Apply object-oriented principles in software analysis.',
      'CO2: Develop UML models for real-world problems.',
      'CO3: Design modular and reusable software systems.',
      'CO4: Bridge theoretical SE concepts with practical OO implementation.'
    ],
    referenceBooks: [
      'Applying UML and Patterns – Craig Larman',
      'Object-Oriented Analysis and Design with Applications – Grady Booch',
      'The Unified Modeling Language User Guide – Grady Booch, James Rumbaugh, Ivar Jacobson',
      'Design Patterns: Elements of Reusable Object-Oriented Software – Erich Gamma et al.',
      'Agile Software Development, Principles, Patterns, and Practices – Robert C. Martin',
      'Software Engineering – Ian Sommerville',
      'UML Distilled – Martin Fowler',
      'Head First Design Patterns – Freeman et al.'
    ],
    onlineMaterial: [
      'NPTEL Object-Oriented Analysis and Design (IIT Kharagpur / IIT Madras) - https://nptel.ac.in',
      'MIT OpenCourseWare: Software Engineering (6.005 / 6.031) - https://ocw.mit.edu',
      'IBM Developer – UML & OO Concepts - https://developer.ibm.com',
      'Refactoring.Guru - https://refactoring.guru',
      'Martin Fowler – Testing Articles - https://martinfowler.com'
    ]
  },
  {
    id: 'sub-ty-it303mj',
    code: 'IT303MJ',
    name: 'Core Java',
    academicYear: 'TY B.Sc. IT',
    implementationYear: '2026-2027',
    academicYearPattern: '2026-2027',
    semester: 5,
    credits: 2,
    category: 'MAJOR',
    courseType: 'Major Core',
    isElective: false,
    isActive: true,
    syllabusPageRef: 'TY PDF pp. 2, 10–11',
    description: 'Official SPPU T.Y.B.Sc. (IT) Semester V Major Core theory course: Core Java (2 Credits, 2 hours/week).',
    teachingScheme: { lecturesPerWeek: 2, credits: 2 },
    examinationScheme: { internalMarks: 15, externalMarks: 35, totalMarks: 50 },
    prerequisites: ['Object Oriented Concepts of any language'],
    courseObjectives: [
      'Learn about java programming using oops concepts.',
      'Understand fundamentals of java program such as control structures, tokens, string, arrays, etc',
      'Learn fundamental features of object oriented language and JAVA.',
      'Understand how to develop Encapsulation, Inheritance and polymorphism using programming examples.',
      'To understand how to design applications with thread.'
    ],
    courseOutcomes: [
      'CO1: Able to solve real world problems using OOP techniques.',
      'CO2: Able to understand the use of abstract classes.',
      'CO3: Understand the concept of classes, object',
      'CO4: Understand the concepts of packages and Collections.',
      'CO5: Able to design GUI based applications'
    ],
    referenceBooks: [
      'Programming with JAVA - E Balgurusamy',
      'The Complete Reference – JAVA - Herbert Schildt',
      'Programming in Java, S. Malhotra, S. Chudhary, 2nd edition, Oxford Univ. Press.',
      'Java Programming and Object-oriented Application Development, R. A. Johnson, Cengage'
    ],
    onlineMaterial: [
      'https://www.geeksforgeeks.org/java/java/',
      'https://www.w3schools.com/java/',
      'https://www.tutorialspoint.com/java/index.htm'
    ]
  },
  {
    id: 'sub-ty-it304mj',
    code: 'IT304MJ',
    name: 'Data Structure',
    academicYear: 'TY B.Sc. IT',
    implementationYear: '2026-2027',
    academicYearPattern: '2026-2027',
    semester: 5,
    credits: 2,
    category: 'MAJOR',
    courseType: 'Major Core',
    isElective: false,
    isActive: true,
    syllabusPageRef: 'TY PDF pp. 2, 12–13',
    description: 'Official SPPU T.Y.B.Sc. (IT) Semester V Major Core theory course: Data Structure (2 Credits, 2 hours/week).',
    teachingScheme: { lecturesPerWeek: 2, credits: 2 },
    examinationScheme: { internalMarks: 15, externalMarks: 35, totalMarks: 50 },
    prerequisites: [
      'Fundamental concepts of computers.',
      'Basic knowledge of algorithms and problem solving',
      'Knowledge of Python Programming Language'
    ],
    courseObjectives: [
      'To learn the systematic way of solving problem',
      'To understand the different methods of organizing large amount of data',
      'To efficiently implement the different data structures',
      'To efficiently implement solutions for specific problems.'
    ],
    courseOutcomes: [
      'CO1: Inculcate and apply various skills in problem solving.',
      'CO2: Use well-organized data structures in solving various problems.',
      'CO3: Differentiated the usage of various structures in the problem solution.',
      'CO4: Implement the algorithms to solve problems using appropriate data structures.'
    ],
    referenceBooks: [
      'Data Structure and Algorithmic Thinking with Python: Data Structure and Algorithmic Puzzles by Karumanchi, Narasimha',
      'Data Structures using Python 2021 Edition by Dr Shriram K. Vasudevan.',
      'Hands-On Data Structures and Algorithms with Python, Second Edition by Benjamin Baka, Dr. Basant Agarwal'
    ],
    onlineMaterial: [
      'https://www.w3schools.com/python/',
      'The Joy of Computing using Python - https://nptel.ac.in/courses/106/106/106106182/',
      'Programming, Data Structures and Algorithms using Python - https://nptel.ac.in/courses/106/106/106106145/',
      'https://www.geeksforgeeks.org/dsa/dsa-tutorial-learn-data-structures-and-algorithms/'
    ]
  },
  {
    id: 'sub-ty-it307mj',
    code: 'IT307MJ',
    name: 'Data Mining',
    academicYear: 'TY B.Sc. IT',
    implementationYear: '2026-2027',
    academicYearPattern: '2026-2027',
    semester: 5,
    credits: 2,
    category: 'MAJOR',
    courseType: 'Major Elective',
    isElective: true,
    electiveGroup: 'TY-SEM5-MAJOR-ELECTIVE',
    electiveChoiceLabel: 'Major Elective Option 1 of 2 (OR IT309MJ: VB.NET)',
    isActive: true,
    syllabusPageRef: 'TY PDF pp. 2, 19–20',
    description: 'Official SPPU T.Y.B.Sc. (IT) Semester V Major Elective Option 1 (OR IT309MJ VB.NET): Data Mining (2 Credits, 2 hours/week).',
    teachingScheme: { lecturesPerWeek: 2, credits: 2 },
    examinationScheme: { internalMarks: 15, externalMarks: 35, totalMarks: 50 },
    prerequisites: [
      'Fundamentals of Databases',
      'Mathematical Techniques for IT.'
    ],
    courseObjectives: [
      'To introduce students the basic concepts and techniques of Data Mining',
      'To study data mining algorithms for solving practical problems.',
      'Be familiar with mathematical foundations of data mining tools.',
      'To understand data mining techniques in various applications like social, scientific and environmental context.',
      'Develop skill in selecting the appropriate data mining algorithm for solving practical problems.'
    ],
    courseOutcomes: [
      'CO1: Understand the functionality of the various data mining component.',
      'CO2: Explain the analyzing techniques of various data.',
      'CO3: Describe different methodologies used in data mining.',
      'CO4: Analyze the frequent patterns using association analysis algorithms like apriori etc.',
      'CO5: Develop ability to design various algorithms based on data mining tools'
    ],
    referenceBooks: [
      'Data Mining Concepts and Techniques by Jiawei Han and Micheline Kamber, ELSEVIER, Third Edition, ISBN: 9780123814791, 9780123814807',
      'Data Mining: Introductory and Advanced Topics by Margaret Dunham, S. Sridhar, Pearson Publication',
      'R and Data Mining, By Yanchang Zhao, Elsevier Inc., ISBN-10: 0123969638',
      'Data Mining: Concepts and Techniques, Han, Elsevier ISBN:9789380931913/9788131205358',
      'Tom Mitchell, "Machine Learning", McGraw-Hill, 1997',
      'Christopher M. Bishop, "Pattern Recognition and Machine Learning", Springer 2006',
      'Data Mining: Practical Machine Learning Tools and Techniques by Ian H. Witten, Eibe Frank, McGraw Hill'
    ],
    onlineMaterial: []
  },
  {
    id: 'sub-ty-it309mj',
    code: 'IT309MJ',
    name: 'VB.NET',
    academicYear: 'TY B.Sc. IT',
    implementationYear: '2026-2027',
    academicYearPattern: '2026-2027',
    semester: 5,
    credits: 2,
    category: 'MAJOR',
    courseType: 'Major Elective',
    isElective: true,
    electiveGroup: 'TY-SEM5-MAJOR-ELECTIVE',
    electiveChoiceLabel: 'Major Elective Option 2 of 2 (OR IT307MJ: Data Mining)',
    isActive: true,
    syllabusPageRef: 'TY PDF pp. 2, 23–25',
    description: 'Official SPPU T.Y.B.Sc. (IT) Semester V Major Elective Option 2 (OR IT307MJ Data Mining): VB.NET (2 Credits, 2 hours/week).',
    teachingScheme: { lecturesPerWeek: 2, credits: 2 },
    examinationScheme: { internalMarks: 15, externalMarks: 35, totalMarks: 50 },
    prerequisites: ['Object-Oriented Programming Concepts'],
    courseObjectives: [
      'Understand the fundamentals of .NET framework.',
      'Develop basic to intermediate applications using VB.NET.',
      'Design user-friendly graphical interfaces.',
      'Handle data using databases.'
    ],
    courseOutcomes: [
      'CO1: Explain the architecture of the .NET framework and the role of VB.NET in application development.',
      'CO2: Develop simple real-world applications integrating GUI, database, and programming logic.',
      'CO3: Connect to databases using ADO.NET.',
      'CO4: Apply debugging and exception handling techniques to build reliable applications.',
      'CO5: Develop programs using VB.NET by applying basic programming constructs such as variables, control structures, and functions.'
    ],
    referenceBooks: [
      'Programming Microsoft Visual Basic.NET – Francesco Balena',
      'The Complete Reference – Visual Basic .NET – Jefrey R. Shapiro',
      "Murach's VB.NET database programming with ADO.NET - Anne Prince and Doug Lowe",
      'The Visual Basic.NET COACH',
      'Visual Basic .NET 2003 in 21 Days – Steven Holzner, SAMS Publications.',
      'Mastering Crystal Report - BPB Publication',
      'Crystal Report – The Complete Reference :- Tata McGraw Hill'
    ],
    onlineMaterial: [
      'https://learn.microsoft.com/en-us/shows/visual-basic-fundamentals-for-absolute-beginners/01',
      'https://mis.alagappauniversity.ac.in/siteAdmin/dde-admin/uploads/2/__PG_MCA_Computer%20Applications_31524%20MCA%20VB.NET%20_8300.pdf',
      'https://bcaofficial.wordpress.com/wp-content/uploads/2017/05/vb-net-black-book.pdf'
    ]
  },
  {
    id: 'sub-ty-it321vsc',
    code: 'IT321VSC',
    name: 'Web Application Development',
    academicYear: 'TY B.Sc. IT',
    implementationYear: '2026-2027',
    academicYearPattern: '2026-2027',
    semester: 5,
    credits: 2,
    category: 'VSC',
    courseType: 'VSC',
    isElective: false,
    isActive: true,
    syllabusPageRef: 'TY PDF pp. 2, 28–30',
    description: 'Official SPPU T.Y.B.Sc. (IT) Semester V VSC theory course: Web Application Development (2 Credits, 2 hours/week).',
    teachingScheme: { lecturesPerWeek: 2, credits: 2 },
    examinationScheme: { internalMarks: 15, externalMarks: 35, totalMarks: 50 },
    prerequisites: [
      'Basic knowledge of computer fundamentals and operating systems',
      'Understanding of programming concepts (variables, conditions, loops)',
      'Basic knowledge of database concepts and SQL'
    ],
    courseObjectives: [
      'Understand the fundamentals of web technologies and web architecture',
      'Design and develop static web pages using HTML and CSS',
      'Implement client-side scripting using JavaScript for interactivity',
      'Develop server-side applications using PHP',
      'Integrate web applications with databases',
      'Introduce modern concepts like JSON, AJAX, and Web Services'
    ],
    courseOutcomes: [
      'CO1: Design structured web pages using HTML5',
      'CO2: Apply styling and layout using CSS3 and responsive design techniques',
      'CO3: Develop interactive web pages using JavaScript',
      'CO4: Build dynamic web applications using PHP',
      'CO5: Perform database operations (CRUD) through web interfaces',
      'CO6: Understand and use JSON, AJAX, and basic API concepts'
    ],
    referenceBooks: [
      'Jon Duckett, HTML and CSS: Design and Build Websites, Wiley Publications.',
      'Jon Duckett, JavaScript and jQuery: Interactive Front-End Web Development, Wiley Publications.',
      'Jon Duckett, PHP & MySQL: Server-Side Web Development, Wiley Publications.',
      'Julie C. Meloni, Sams Teach Yourself HTML, CSS, and JavaScript All in One, Pearson.',
      'DT Editorial Services, HTML5 Black Book, Dreamtech Press.'
    ],
    onlineMaterial: [
      'https://www.w3schools.com/',
      'Introduction to Modern Application Development - https://nptel.ac.in/courses/106106156',
      'Modern Application Development - https://nptel.ac.in/courses/106106222'
    ]
  },
  {
    id: 'sub-ty-it341mn-opt1',
    code: 'IT341MN',
    name: 'Network Infrastructure & Operations Management',
    academicYear: 'TY B.Sc. IT',
    implementationYear: '2026-2027',
    academicYearPattern: '2026-2027',
    semester: 5,
    credits: 2,
    category: 'MINOR',
    courseType: 'Minor Elective',
    isElective: true,
    electiveGroup: 'TY-SEM5-MINOR',
    electiveChoiceLabel: 'Minor Elective Option 1 of 2 (OR IT341MN: Cloud Computing Security and Management)',
    isActive: true,
    syllabusPageRef: 'TY PDF pp. 2, 34–36',
    description: 'Official SPPU T.Y.B.Sc. (IT) Semester V Minor Elective Option 1 (OR Cloud Computing Security and Management): Network Infrastructure & Operations Management (2 Credits, 2 hours/week).',
    teachingScheme: { lecturesPerWeek: 2, credits: 2 },
    examinationScheme: { internalMarks: 15, externalMarks: 35, totalMarks: 50 },
    prerequisites: ['Fundamental and advanced concepts of Computer Networking'],
    courseObjectives: [
      'To understand the fundamentals of enterprise network infrastructure, including architecture, devices, cabling, data centers, and topology design.',
      'To develop the ability to plan and design IP addressing schemes, perform subnetting, and understand network deployment processes using DHCP and DNS.',
      'To gain knowledge of configuring and managing network services.',
      'To learn techniques for monitoring network performance using key metrics, tools.',
      'To apply network operations and maintenance practices including preventive maintenance, configuration and change management, incident handling, and proper documentation.'
    ],
    courseOutcomes: [
      'CO1: Understand enterprise network components and architecture.',
      'CO2: Plan and design IP allocation in enterprise networks.',
      'CO3: Configure and manage enterprise network services.',
      'CO4: Monitor and analyze network performance.',
      'CO5: Apply operational practices in network management.'
    ],
    referenceBooks: [
      'Andrew S. Tanenbaum, David J. Wethrall, Computer Network, Pearson Education, ISBN: 978-0-13-212695-3',
      'Behrouz A. Forouzan, Data Communications and Networking, McGraw-Hill Education, ISBN: 978-0-07-337622-6',
      'James F. Kurose, Keith W. Ross, Computer Networking: A Top-Down Approach, Pearson Education, ISBN: 978-0-13-359414-0',
      'Mani Subramanian, Network Management: Principles and Practice, Pearson Education, ISBN: 978-81-7758-802-4'
    ],
    onlineMaterial: [
      'Enterprise Network Architecture Overview (Cisco learning material)',
      'Wireshark Official Free Learning - https://www.wireshark.org/learn/',
      'Network Monitoring Fundamentals (Cisco PDF)',
      'Fundamentals of Infrastructure Management (Open Textbook)'
    ]
  },
  {
    id: 'sub-ty-it341mn-opt2',
    code: 'IT341MN',
    name: 'Cloud Computing Security and Management',
    academicYear: 'TY B.Sc. IT',
    implementationYear: '2026-2027',
    academicYearPattern: '2026-2027',
    semester: 5,
    credits: 2,
    category: 'MINOR',
    courseType: 'Minor Elective',
    isElective: true,
    electiveGroup: 'TY-SEM5-MINOR',
    electiveChoiceLabel: 'Minor Elective Option 2 of 2 (OR IT341MN: Network Infrastructure & Operations Management)',
    isActive: true,
    syllabusPageRef: 'TY PDF pp. 2, 37–38',
    description: 'Official SPPU T.Y.B.Sc. (IT) Semester V Minor Elective Option 2 (OR Network Infrastructure & Operations Management): Cloud Computing Security and Management (2 Credits, 2 hours/week).',
    teachingScheme: { lecturesPerWeek: 2, credits: 2 },
    examinationScheme: { internalMarks: 15, externalMarks: 35, totalMarks: 50 },
    prerequisites: [
      'Understanding of cloud computing fundamentals (IaaS, PaaS, SaaS)',
      'Basic idea of operating systems and virtualization.',
      'Familiarity with basic security concepts (authentication, encryption)'
    ],
    courseObjectives: [
      'To understand advanced concepts of cloud computing and its architecture',
      'To learn cloud security frameworks, threats, and protection mechanisms',
      'To develop knowledge of cloud governance, compliance, and risk management',
      'To study cloud services, deployment strategies, and management techniques',
      'To analyze real-world cloud platforms and security practices'
    ],
    courseOutcomes: [
      'CO1: Explain advanced concepts of cloud computing and cloud architecture',
      'CO2: Identify cloud security threats and apply appropriate security mechanisms',
      'CO3: Apply cloud security frameworks and access control techniques',
      'CO4: Analyze cloud governance, risk management, and compliance issues',
      'CO5: Evaluate cloud services and implement secure cloud-based solutions'
    ],
    referenceBooks: [
      'Cloud Security and Privacy – Tim Mather, Subra Kumaraswamy, Shahed Latif',
      'Cloud Computing: Concepts, Technology & Architecture – Thomas Erl, Ricardo Puttini, Zaigham Mahmood.',
      'Security in Computing – Charles P. Pfleeger, Shari Lawrence Pfleeger'
    ],
    onlineMaterial: [
      'GeeksforGeeks – Cloud Security: https://www.geeksforgeeks.org/software-engineering/cloud-computing-security/',
      'GeeksforGeeks – AWS Cloud Security Model: https://www.geeksforgeeks.org/security-model-of-aws-cloud/'
    ]
  },

  // ==========================================================
  // TY B.Sc. IT — SEMESTER VI (Academic Year 2026-2027)
  // ==========================================================
  {
    id: 'sub-ty-it351mj',
    code: 'IT351MJ',
    name: 'Data Analysis Tools',
    academicYear: 'TY B.Sc. IT',
    implementationYear: '2026-2027',
    academicYearPattern: '2026-2027',
    semester: 6,
    credits: 2,
    category: 'MAJOR',
    courseType: 'Major Core',
    isElective: false,
    isActive: true,
    syllabusPageRef: 'TY PDF pp. 3, 40–42',
    description: 'Official SPPU T.Y.B.Sc. (IT) Semester VI Major Core theory course: Data Analysis Tools (2 Credits, 2 hours/week).',
    teachingScheme: { lecturesPerWeek: 2, credits: 2 },
    examinationScheme: { internalMarks: 15, externalMarks: 35, totalMarks: 50 },
    prerequisites: [
      'Basic knowledge of Python programming',
      'Understanding of NumPy and Pandas libraries',
      'Familiarity with data visualization concepts',
      'Basic knowledge of statistics (mean, median, graphs)',
      'Fundamental understanding of Exploratory Data Analysis (EDA)'
    ],
    courseObjectives: [
      'To develop the ability to analyze, preprocess, and interpret data using modern tools',
      'To introduce students to advanced data analysis techniques and visualization methods',
      'To enable students to build interactive dashboards and reports',
      'To provide exposure to statistical analysis and basic machine learning concepts',
      'To prepare students for real-world data-driven problem solving'
    ],
    courseOutcomes: [
      'CO1: Perform advanced data preprocessing and cleaning',
      'CO2: Apply data transformation and wrangling techniques',
      'CO3: Create advanced and interactive data visualizations',
      'CO4: Use statistical methods and hypothesis testing for data analysis',
      'CO5: Apply basic machine learning techniques for prediction and analysis',
      'CO6: Develop end-to-end data analysis solutions using real-world datasets'
    ],
    referenceBooks: [
      'Python for Data Analysis',
      'Hands-On Machine Learning with Scikit-Learn & TensorFlow',
      'Practical Statistics for Data Scientists',
      'Data Science from Scratch'
    ],
    onlineMaterial: [
      'Python for Data Science Handbook (Online) - https://jakevdp.github.io/PythonDataScienceHandbook/',
      'Data Analytics with Python - https://nptel.ac.in/courses/106107220',
      'Python for Data Science - https://nptel.ac.in/courses/106106212'
    ]
  },
  {
    id: 'sub-ty-it352mj',
    code: 'IT352MJ',
    name: 'Software Testing',
    academicYear: 'TY B.Sc. IT',
    implementationYear: '2026-2027',
    academicYearPattern: '2026-2027',
    semester: 6,
    credits: 2,
    category: 'MAJOR',
    courseType: 'Major Core',
    isElective: false,
    isActive: true,
    syllabusPageRef: 'TY PDF pp. 3, 43–44',
    description: 'Official SPPU T.Y.B.Sc. (IT) Semester VI Major Core theory course: Software Testing (2 Credits, 2 hours/week).',
    teachingScheme: { lecturesPerWeek: 2, credits: 2 },
    examinationScheme: { internalMarks: 15, externalMarks: 35, totalMarks: 50 },
    prerequisites: [
      'Fundamental concepts of computers',
      'Basic knowledge of algorithms, problem solving, expected inputs/outputs',
      'Basics of Software Engineering.',
      'Software Engineering Paradigms'
    ],
    courseObjectives: [
      'To study fundamental concepts of software testing.',
      'To discuss various software testing issues.',
      'To learn to manage software problems and defects.',
      'To learn to generate a testing report.',
      'To provide the knowledge of software testing techniques',
      'To understand how testing methods can be used as an effective tools in quality assurance of software.',
      'To provide skills to design test case plan for testing software.',
      'To provide knowledge of latest testing methods'
    ],
    courseOutcomes: [
      'CO1: Students will be able to apply software testing knowledge and engineering methods.',
      'CO2: Students will be able to plan test cases.',
      'CO3: Students will be able to design test cases.',
      'CO4: Students will be able to design defect report and to design test cases and test plans, review reports of testing for qualitative software.',
      'CO5: To understand various software testing methods and strategies.',
      'CO6: To understand latest testing methods used in the software industries.'
    ],
    referenceBooks: [
      'Kenneth A. Lambert, The Fundamentals of Python: First Programs, 2011, Cengage Learning, ISBN: 978-1111822705',
      'R. G. Dromey, "How to Solve it by Computer", Pearson Education India, ISBN-13: 978-8131705629; Maureen Spankle, "Problem Solving and Programming Concepts", Pearson, 9th edition, ISBN-13: 978-0132492645',
      'Python Programming: A modular approach, Taneja Sheetal and Kumar Naveen, First edition, Pearson India, 2017, ISBN: 978-9332585348'
    ],
    onlineMaterial: [
      'https://www.w3schools.com/python/',
      'The Joy of Computing using Python - https://nptel.ac.in/courses/106/106/106106182/',
      'Programming, Data Structures and Algorithms using Python - https://nptel.ac.in/courses/106/106/106106145/'
    ]
  },
  {
    id: 'sub-ty-it353mj',
    code: 'IT353MJ',
    name: 'Advanced Java',
    academicYear: 'TY B.Sc. IT',
    implementationYear: '2026-2027',
    academicYearPattern: '2026-2027',
    semester: 6,
    credits: 2,
    category: 'MAJOR',
    courseType: 'Major Core',
    isElective: false,
    isActive: true,
    syllabusPageRef: 'TY PDF pp. 3, 45–46',
    description: 'Official SPPU T.Y.B.Sc. (IT) Semester VI Major Core theory course: Advanced Java (2 Credits, 2 hours/week).',
    teachingScheme: { lecturesPerWeek: 2, credits: 2 },
    examinationScheme: { internalMarks: 15, externalMarks: 35, totalMarks: 50 },
    prerequisites: ['Core Java concepts'],
    courseObjectives: [
      'To know the concept of Java Programming.',
      'To understand how to use programming in day to day applications.',
      'To develop programming logic'
    ],
    courseOutcomes: [
      'CO1: Students will know the concepts of JDBC Programming',
      'CO2: Students will know the concepts of Spring and Hibernate',
      'CO3: Students will develop the project by using JSP and JDBC.',
      'CO4: Students will develop applications in Spring and hibernate'
    ],
    referenceBooks: [
      'Programming with JAVA - E Balgurusamy',
      'The Complete Reference – JAVA - Herbert Schildt',
      'Professional Hibernate, by Eric Pugh, Joseph D. Gradecki by Wiley Publishing, Inc., ISBN: 0-7645-7677-1',
      'Spring In Action, Craig Walls, Ryan Breidenbach, Manning Publishing Co., ISBN: 1-932394-35-4',
      "Head First Servlets and JSP: Passing the Sun Certified Web Component Developer Exam - 2nd Edition - Bryan Basham, Kathy Sierra, Bert Bates - O'REILLY"
    ],
    onlineMaterial: [
      'https://www.w3schools.com/python/',
      'The Joy of Computing using Python - https://nptel.ac.in/courses/106/106/106106182/',
      'Programming, Data Structures and Algorithms using Python - https://nptel.ac.in/courses/106/106/106106145/'
    ]
  },
  {
    id: 'sub-ty-it354mj',
    code: 'IT354MJ',
    name: 'Soft Computing',
    academicYear: 'TY B.Sc. IT',
    implementationYear: '2026-2027',
    academicYearPattern: '2026-2027',
    semester: 6,
    credits: 2,
    category: 'MAJOR',
    courseType: 'Major Core',
    isElective: false,
    isActive: true,
    syllabusPageRef: 'TY PDF pp. 3, 47–48',
    description: 'Official SPPU T.Y.B.Sc. (IT) Semester VI Major Core theory course: Soft Computing (2 Credits, 2 hours/week).',
    teachingScheme: { lecturesPerWeek: 2, credits: 2 },
    examinationScheme: { internalMarks: 15, externalMarks: 35, totalMarks: 50 },
    prerequisites: [
      'Knowledge of Set Theory',
      'Problem solving skills and critical thinking'
    ],
    courseObjectives: [
      'to give the basic ideas behind soft computing methods including fuzzy logic, neural networks and genetic algorithms',
      'to gain knowledge about fuzzy set theory and how it may be used to solve problems in the real world.',
      'to impart understanding of artificial neural networks and their structures in order to address challenging issues.'
    ],
    courseOutcomes: [
      'CO1: Understand the basic concepts of soft computing and its components.',
      'CO2: Apply fuzzy logic principles to solve real-life problems.',
      'CO3: understand the basic concepts of Neural Network',
      'CO4: Understand and apply Genetic Algorithms for optimization problems.',
      'CO5: Compare soft computing techniques with traditional computing methods'
    ],
    referenceBooks: [
      'Fuzzy Logic With Engineering Applications, 3rd Edition By Timothy Ross, Wiley Publication',
      'Neural Networks By Satish Kumar, Tata McGraw Hill',
      'Introduction to Soft Computing by Deepa & Shivanandan, Wiley Publication',
      'Genetic Algorithms in Search, Optimization and Machine Learning By David E. Goldberg, Pearson Education'
    ],
    onlineMaterial: ['https://pzs.dstu.dp.ua/logic/bibl/engineering.pdf (Fuzzy Logic Book)']
  },
  {
    id: 'sub-ty-it357mj',
    code: 'IT357MJ',
    name: 'Mobile Application Development',
    academicYear: 'TY B.Sc. IT',
    implementationYear: '2026-2027',
    academicYearPattern: '2026-2027',
    semester: 6,
    credits: 2,
    category: 'MAJOR',
    courseType: 'Major Elective',
    isElective: true,
    electiveGroup: 'TY-SEM6-MAJOR-ELECTIVE',
    electiveChoiceLabel: 'Major Elective Option 1 of 2 (OR IT359MJ: Go Programming)',
    isActive: true,
    syllabusPageRef: 'TY PDF pp. 3, 54–56',
    description: 'Official SPPU T.Y.B.Sc. (IT) Semester VI Major Elective Option 1 (OR IT359MJ Go Programming): Mobile Application Development (2 Credits, 2 hours/week).',
    teachingScheme: { lecturesPerWeek: 2, credits: 2 },
    examinationScheme: { internalMarks: 15, externalMarks: 35, totalMarks: 50 },
    prerequisites: ['Knowledge of Java Programming Language and OOP Concept'],
    courseObjectives: [
      'To understand the Android Operating System',
      'To study Android Apps Development Cycle',
      'To learn to create Android Applications.'
    ],
    courseOutcomes: [
      'CO1: After successful completion of this course, learner will be able to:',
      'CO2: Describe the process of developing mobile applications.',
      'CO3: Create mobile applications on the Android Platform.',
      'CO4: Design and implement mobile applications involving data storage in SQLite database',
      'CO5: Use location-based services while developing application'
    ],
    referenceBooks: [
      'Beginning Android Application Development by Wei-Meng Lee, Wiley',
      'React Native for Mobile Development by Akshat Paul and Abhishek Nalway'
    ],
    onlineMaterial: [
      'https://developer.android.com',
      'https://www.tutorialspoint.com/android/index.htm',
      'https://www.javatpoint.com/android-tutorial'
    ]
  },
  {
    id: 'sub-ty-it359mj',
    code: 'IT359MJ',
    name: 'Go Programming',
    academicYear: 'TY B.Sc. IT',
    implementationYear: '2026-2027',
    academicYearPattern: '2026-2027',
    semester: 6,
    credits: 2,
    category: 'MAJOR',
    courseType: 'Major Elective',
    isElective: true,
    electiveGroup: 'TY-SEM6-MAJOR-ELECTIVE',
    electiveChoiceLabel: 'Major Elective Option 2 of 2 (OR IT357MJ: Mobile Application Development)',
    isActive: true,
    syllabusPageRef: 'TY PDF pp. 3, 60–61',
    description: 'Official SPPU T.Y.B.Sc. (IT) Semester VI Major Elective Option 2 (OR IT357MJ Mobile Application Development): Go Programming (2 Credits, 2 hours/week).',
    teachingScheme: { lecturesPerWeek: 2, credits: 2 },
    examinationScheme: { internalMarks: 15, externalMarks: 35, totalMarks: 50 },
    prerequisites: ['Basic programming knowledge (C / Java / Python preferred)'],
    courseObjectives: [
      'Introduce students to Go programming language fundamentals and its design philosophy.',
      'Enable learners to develop efficient, readable, and concurrent programs using Go.',
      'Familiarize students with Go data types, functions, packages, and error handling.',
      'Develop skills in concurrency using goroutines and channels.',
      'Apply Go for real-world applications and mini projects following best practices.'
    ],
    courseOutcomes: [
      'CO1: Understand Go language features and program structure.',
      'CO2: Write Go programs using control structures, functions, arrays, slices, maps, and structures.',
      'CO3: Implement modular programs using packages and interfaces.',
      'CO4: Handle errors and files effectively in Go.',
      'CO5: Develop concurrent programs using goroutines and channels.',
      'CO6: Design simple applications using Go best practices.'
    ],
    referenceBooks: [
      'The Go Programming Language: Alan A. A. Donovan & Brian W. Kernighan, Addison-Wesley',
      'Go in Action: William Kennedy with Brian Ketelsen & Erik St. Martin, Manning Publications',
      "Learning Go – Jon Bodner, O'Reilly",
      'Introducing Go – Caleb Doxsey',
      "Head First Go – Jay McGavren, O'Reilly"
    ],
    onlineMaterial: [
      'Go Official Documentation: https://go.dev/doc/',
      'Go Tour (Interactive Learning): https://go.dev/tour/',
      'Go by Example (Concept-wise Examples): https://gobyexample.com/',
      'Learn Go with Tests: https://quii.gitbook.io/learn-go-with-tests/',
      'W3Schools Go Tutorial: https://www.w3schools.com/go/',
      'Playground (Run Go online): https://go.dev/play/'
    ]
  }
];

export const TY_CHAPTERS: Chapter[] = [
  // ================= IT301MJ (5 chapters, Sem V) =================
  makeChapter({
    id: 'chap-ty-it301mj-1',
    subjectId: 'sub-ty-it301mj',
    chapterNumber: 1,
    unitLabel: 'Chapter 1',
    title: 'Introduction to Web and Full Stack Concepts',
    hours: '5 hours',
    estimatedHours: 5,
    topics: [
      { code: '1.1', title: 'Basics of Web Applications and difference between static and Dynamic Websites', subtopics: [] },
      { code: '1.2', title: 'Client - Server Architecture and request - response cycle', subtopics: [] },
      { code: '1.3', title: 'Components of Full Stack: Frontend, Backend, Database', subtopics: [] },
      { code: '1.4', title: 'Overview of HTTP/HTTPS protocols and methods (GET, POST, PUT, DELETE)', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-ty-it301mj-2',
    subjectId: 'sub-ty-it301mj',
    chapterNumber: 2,
    unitLabel: 'Chapter 2',
    title: 'Backend Development using Python',
    hours: '7 hours',
    estimatedHours: 7,
    topics: [
      { code: '2.1', title: 'Introduction to backend programming and role of server-side scripting', subtopics: [] },
      { code: '2.2', title: 'Basics of Flask framework and application structure', subtopics: [] },
      { code: '2.3', title: 'Handling user input through forms and request objects', subtopics: [] },
      { code: '2.4', title: 'Generating responses in different formats (HTML, JSON)', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-ty-it301mj-3',
    subjectId: 'sub-ty-it301mj',
    chapterNumber: 3,
    unitLabel: 'Chapter 3',
    title: 'API Development and Integration',
    hours: '7 hours',
    estimatedHours: 7,
    topics: [
      { code: '3.1', title: 'Concept of APIs and their importance in full stack development', subtopics: [] },
      { code: '3.2', title: 'Designing and developing RESTful APIs using Flask', subtopics: [] },
      { code: '3.3', title: 'Working with JSON data for data exchange', subtopics: [] },
      { code: '3.4', title: 'Testing and debugging APIs using tools (Postman basics)', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-ty-it301mj-4',
    subjectId: 'sub-ty-it301mj',
    chapterNumber: 4,
    unitLabel: 'Chapter 4',
    title: 'Database Integration with Python',
    hours: '5 hours',
    estimatedHours: 5,
    topics: [
      { code: '4.1', title: 'Overview of relational databases and connection with Python', subtopics: [] },
      { code: '4.2', title: 'Performing CRUD operations using SQL queries', subtopics: [] },
      { code: '4.3', title: 'Integration of database with Flask applications', subtopics: [] },
      { code: '4.4', title: 'Managing data validation and basic error handling', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-ty-it301mj-5',
    subjectId: 'sub-ty-it301mj',
    chapterNumber: 5,
    unitLabel: 'Chapter 5',
    title: 'Full Stack Application Development',
    hours: '6 hours',
    estimatedHours: 6,
    topics: [
      { code: '5.1', title: 'Designing simple user interface using basic HTML forms', subtopics: [] },
      { code: '5.2', title: 'Integrating frontend with backend and database', subtopics: [] },
      { code: '5.3', title: 'Implementing basic validation and error handling', subtopics: [] },
      { code: '5.4', title: 'Testing, debugging, and running complete application', subtopics: [] }
    ]
  }),

  // ================= IT302MJ (5 chapters, Sem V) =================
  makeChapter({
    id: 'chap-ty-it302mj-1',
    subjectId: 'sub-ty-it302mj',
    chapterNumber: 1,
    unitLabel: 'Chapter 1',
    title: 'Introduction to Object-Oriented Concepts',
    hours: '6 Hours',
    estimatedHours: 6,
    topics: [
      { code: '1.1', title: 'Evolution from Procedural to Object-Oriented Development', subtopics: [] },
      { code: '1.2', title: 'Overview of Software Engineering vs Object-Oriented Approach', subtopics: [] },
      {
        code: '1.3',
        title: 'Object-Oriented Paradigm',
        subtopics: ['1.3.1 Objects and Classes', '1.3.2 Abstraction', '1.3.3 Encapsulation', '1.3.4 Inheritance', '1.3.5 Polymorphism']
      },
      { code: '1.4', title: 'Advantages of Object-Oriented Development', subtopics: [] },
      { code: '1.5', title: 'Comparison: Structured vs Object-Oriented Development', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-ty-it302mj-2',
    subjectId: 'sub-ty-it302mj',
    chapterNumber: 2,
    unitLabel: 'Chapter 2',
    title: 'Requirements Engineering & Object-Oriented Analysis',
    hours: '6 hours',
    estimatedHours: 6,
    topics: [
      { code: '2.1', title: 'Requirement Gathering Techniques', subtopics: [] },
      { code: '2.2', title: 'Functional vs Non-Functional Requirements', subtopics: [] },
      {
        code: '2.3',
        title: 'Use Case Modeling',
        subtopics: ['2.3.1 Actors and Use Cases', '2.3.2 Use Case Diagrams', '2.3.3 Use Case Documentation (Textual Format)']
      },
      { code: '2.4', title: 'User Stories and Agile Perspective', subtopics: [] },
      { code: '2.5', title: 'Identifying Classes, Attributes, and Methods', subtopics: [] },
      { code: '2.6', title: 'CRC (Class-Responsibility-Collaborator) Cards', subtopics: [] },
      { code: '2.7', title: 'Domain Modeling Concepts', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-ty-it302mj-3',
    subjectId: 'sub-ty-it302mj',
    chapterNumber: 3,
    unitLabel: 'Chapter 3',
    title: 'Unified Modeling Language (UML)',
    hours: '8 hours',
    estimatedHours: 8,
    topics: [
      { code: '3.1', title: 'Introduction to UML', subtopics: [] },
      {
        code: '3.2',
        title: 'Structural Diagrams',
        subtopics: ['3.2.1 Class Diagram', '3.2.2 Object Diagram', '3.2.3 Package Diagram']
      },
      {
        code: '3.3',
        title: 'Behavioral Diagrams',
        subtopics: ['3.3.1 Use Case Diagram', '3.3.2 Sequence Diagram', '3.3.3 Communication Diagram', '3.3.4 Activity Diagram', '3.3.5 State Chart Diagram']
      },
      {
        code: '3.4',
        title: 'Additional Diagrams',
        subtopics: ['3.4.1 Component Diagram', '3.4.2 Deployment Diagram']
      }
    ]
  }),
  makeChapter({
    id: 'chap-ty-it302mj-4',
    subjectId: 'sub-ty-it302mj',
    chapterNumber: 4,
    unitLabel: 'Chapter 4',
    title: 'Object-Oriented Design Principles',
    hours: '5 hours',
    estimatedHours: 5,
    topics: [
      { code: '4.1', title: 'Design Concepts: Coupling & Cohesion', subtopics: [] },
      { code: '4.2', title: 'SOLID Principles', subtopics: [] },
      { code: '4.3', title: 'GRASP Principles (Basic Introduction)', subtopics: [] },
      { code: '4.4', title: 'Interface Design Concepts', subtopics: [] },
      { code: '4.5', title: 'Reusability and Maintainability', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-ty-it302mj-5',
    subjectId: 'sub-ty-it302mj',
    chapterNumber: 5,
    unitLabel: 'Chapter 5',
    title: 'Design Patterns, Testing & Case Study',
    hours: '5 hours',
    estimatedHours: 5,
    topics: [
      {
        code: '5.1',
        title: 'Introduction to Design Patterns',
        subtopics: ['5.1.1 Creational: Singleton, Factory', '5.1.2 Structural: Adapter, Decorator', '5.1.3 Behavioral: Observer, Strategy']
      },
      {
        code: '5.2',
        title: 'Testing in OO Systems',
        subtopics: ['5.2.1 Unit Testing', '5.2.2 Integration Testing']
      },
      { code: '5.3', title: 'Test-Driven Development (TDD)', subtopics: [] },
      { code: '5.4', title: 'Software Metrics (CK Metrics – overview)', subtopics: [] },
      { code: '5.5', title: 'Case Study (Library / Banking / E-commerce System)', subtopics: [] }
    ]
  }),

  // ================= IT303MJ (5 chapters, Sem V) =================
  makeChapter({
    id: 'chap-ty-it303mj-1',
    subjectId: 'sub-ty-it303mj',
    chapterNumber: 1,
    unitLabel: 'Chapter 1',
    title: 'Introduction to Object Oriented Programming (OOPs) and Java',
    hours: '4 hours',
    estimatedHours: 4,
    topics: [
      { code: '1.1', title: 'Fundamentals of Object Oriented Programming (OOP) concepts', subtopics: ['Abstraction', 'Encapsulation', 'Inheritance', 'Polymorphism'] },
      { code: '1.2', title: 'History of Java, Features of Java', subtopics: [] },
      { code: '1.3', title: 'JDK Environment', subtopics: [] },
      { code: '1.4', title: 'Java Virtual Machine, Java Runtime environment, Structure of java program', subtopics: [] },
      { code: '1.5', title: 'Data Types, Final Variable, Control structures', subtopics: [] },
      { code: '1.6', title: 'Simple Java program', subtopics: [] },
      { code: '1.7', title: 'Accepting Input', subtopics: ['Command Line Arguments', 'BufferedReader', 'Scanner'] }
    ]
  }),
  makeChapter({
    id: 'chap-ty-it303mj-2',
    subjectId: 'sub-ty-it303mj',
    chapterNumber: 2,
    unitLabel: 'Chapter 2',
    title: 'Objects and Classes',
    hours: '5 hours',
    estimatedHours: 5,
    topics: [
      { code: '2.1', title: 'Classes and objects: Definition classes, Creating objects, Fields', subtopics: [] },
      { code: '2.2', title: 'Access Specifiers, Modifiers & access control', subtopics: ['Default', 'public', 'private', 'protected', 'private protected'] },
      { code: '2.3', title: 'Array of Objects', subtopics: [] },
      { code: '2.4', title: 'Constructors: Types of constructor, Constructor Overloading', subtopics: [] },
      { code: '2.5', title: 'Methods: Method Overloading, Recursion, Passing and Returning object from Method', subtopics: [] },
      { code: '2.6', title: 'new operator, this and static keyword, finalize() method', subtopics: [] },
      { code: '2.7', title: 'Creating, Accessing And Using Packages, Wrapper Classes', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-ty-it303mj-3',
    subjectId: 'sub-ty-it303mj',
    chapterNumber: 3,
    unitLabel: 'Chapter 3',
    title: 'Inheritance and Interface',
    hours: '6 hours',
    estimatedHours: 6,
    topics: [
      { code: '3.1', title: 'Inheritance Basics (extends Keyword) and Types of Inheritance', subtopics: [] },
      { code: '3.2', title: 'Superclass, Subclass and use of Super Keyword', subtopics: [] },
      { code: '3.3', title: 'Method Overriding and runtime polymorphism', subtopics: [] },
      { code: '3.4', title: 'Use of final keyword related to method and class', subtopics: [] },
      { code: '3.5', title: 'Use of abstract class and abstract methods', subtopics: [] },
      { code: '3.6', title: 'Defining and Implementing Interfaces', subtopics: [] },
      { code: '3.7', title: 'Runtime polymorphism using interface', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-ty-it303mj-4',
    subjectId: 'sub-ty-it303mj',
    chapterNumber: 4,
    unitLabel: 'Chapter 4',
    title: 'Exception and File Handling',
    hours: '6 hours',
    estimatedHours: 6,
    topics: [
      { code: '4.1', title: 'Dealing with errors, Exception class, Checked And Unchecked Exception', subtopics: [] },
      { code: '4.2', title: 'Catching Exceptions, Multiple Catch Block, Nested try block', subtopics: [] },
      { code: '4.3', title: 'Creating User Defined Exception', subtopics: [] },
      { code: '4.4', title: 'Introduction to Files And Streams', subtopics: [] },
      { code: '4.5', title: 'Input-OutputStream', subtopics: ['FileInput/OutputStream', 'BufferedInput/OutputStream', 'DataInput/OutputStream'] },
      { code: '4.6', title: 'Reader - Writer', subtopics: ['FileReader/Writer', 'BufferedReader/Writer', 'InputStreamReader', 'OutputStreamWriter'] }
    ]
  }),
  makeChapter({
    id: 'chap-ty-it303mj-5',
    subjectId: 'sub-ty-it303mj',
    chapterNumber: 5,
    unitLabel: 'Chapter 5',
    title: 'Swing Programming',
    hours: '9 hours',
    estimatedHours: 9,
    topics: [
      {
        code: '1.1',
        title: 'Swing: Introduction to Swing Component and Container Classes, Swing Controls',
        subtopics: [
          'JLabel and Image Icon',
          'JText Field',
          'JButton',
          'JToggle Button',
          'JCheck Box',
          'JRadio Button',
          'JTabbed Pane',
          'JScroll Pane',
          'JList',
          'JTable',
          'JComboBox',
          'JFileOpen',
          'JColorChooser'
        ]
      }
    ]
  }),

  // ================= IT304MJ (5 units, Sem V) =================
  makeChapter({
    id: 'chap-ty-it304mj-1',
    subjectId: 'sub-ty-it304mj',
    chapterNumber: 1,
    unitLabel: 'Unit 1',
    title: 'Introduction to Data Structures',
    hours: '4 hours',
    estimatedHours: 4,
    topics: [
      {
        code: '1.1',
        title: 'Introduction',
        subtopics: ['1.1.1 Data type, Data object, ADT (ADT of array, Operations), Data Structure', '1.1.2 Need of Data Structure', '1.1.3 Types of Data Structure']
      },
      {
        code: '1.2',
        title: 'Algorithm analysis',
        subtopics: ['1.2.1 Space complexity, time complexity', '1.2.2 Best, Worst, Average case analysis, asymptotic notation (Big O, Omega Ω, Theta Θ)']
      }
    ]
  }),
  makeChapter({
    id: 'chap-ty-it304mj-2',
    subjectId: 'sub-ty-it304mj',
    chapterNumber: 2,
    unitLabel: 'Unit 2',
    title: 'Array as a Data Structure and Linked List',
    hours: '6 hours',
    estimatedHours: 6,
    topics: [
      { code: '2.1', title: 'Searching', subtopics: ['Linear', 'Binary'] },
      { code: '2.2', title: 'Sorting Technique', subtopics: ['Bubble Sort', 'Insertion Sort', 'Selection Sort', 'Quick Sort', 'Merge Sort'] },
      { code: '2.3', title: 'Linked List: List as a Data Structure, Dynamic implementation of Linked List', subtopics: [] },
      { code: '2.4', title: 'Types of Linked List', subtopics: ['Singly', 'Doubly', 'Circular'] },
      { code: '2.5', title: 'Operations on Linked List', subtopics: ['create', 'traverse', 'insert', 'delete', 'search', 'reverse'] }
    ]
  }),
  makeChapter({
    id: 'chap-ty-it304mj-3',
    subjectId: 'sub-ty-it304mj',
    chapterNumber: 3,
    unitLabel: 'Unit 3',
    title: 'Stack',
    hours: '6 hours',
    estimatedHours: 6,
    topics: [
      { code: '3.1', title: 'Introduction', subtopics: [] },
      { code: '3.2', title: 'Representation of Stack - Static & Dynamic', subtopics: [] },
      { code: '3.3', title: 'Operations', subtopics: ['init()', 'push()', 'pop()', 'isEmpty()', 'isFull()', 'peek()'] },
      { code: '3.4', title: 'Applications', subtopics: ['String reversal', 'Function Call', 'infix to postfix', 'infix to prefix', 'postfix Evaluation'] }
    ]
  }),
  makeChapter({
    id: 'chap-ty-it304mj-4',
    subjectId: 'sub-ty-it304mj',
    chapterNumber: 4,
    unitLabel: 'Unit 4',
    title: 'Queue',
    hours: '6 hours',
    estimatedHours: 6,
    topics: [
      { code: '4.1', title: 'Introduction', subtopics: [] },
      { code: '4.2', title: 'Representation of Queues - Static & Dynamic', subtopics: [] },
      { code: '4.3', title: 'Operations of Queues', subtopics: ['init()', 'enqueue()', 'dequeue()', 'isEmpty()', 'isFull()', 'peek()'] },
      {
        code: '4.4',
        title: 'Types of Queues',
        subtopics: ['4.4.1 Simple Queue', '4.4.2 Circular Queue', '4.4.2 Priority Queue', '4.4.3 Double Ended Queue']
      }
    ]
  }),
  makeChapter({
    id: 'chap-ty-it304mj-5',
    subjectId: 'sub-ty-it304mj',
    chapterNumber: 5,
    unitLabel: 'Unit 5',
    title: 'Trees and Graphs',
    hours: '8 hours',
    estimatedHours: 8,
    topics: [
      { code: '5.1', title: 'Concept & Terminologies of Tree, Representation (Static and Dynamic)', subtopics: [] },
      { code: '5.2', title: 'Binary tree, binary search tree, Operations on BST (create, Insert, delete)', subtopics: [] },
      { code: '5.3', title: 'Tree traversals – recursive and non-recursive (preorder, inorder, postorder)', subtopics: [] },
      { code: '5.4', title: 'Heapsort', subtopics: [] },
      { code: '5.5', title: 'Concept & Terminologies of Graph', subtopics: [] },
      { code: '5.6', title: 'Graph Representation', subtopics: ['Adjacency matrix', 'Adjacency list', 'Inverse Adjacency list'] },
      { code: '5.7', title: 'Traversals – BFS and DFS', subtopics: [] }
    ]
  }),

  // ================= IT307MJ Data Mining (4 chapters, Sem V) =================
  makeChapter({
    id: 'chap-ty-it307mj-1',
    subjectId: 'sub-ty-it307mj',
    chapterNumber: 1,
    unitLabel: 'Chapter 1',
    title: 'Introduction to Data Mining & Data Warehousing',
    hours: '06 hours',
    estimatedHours: 6,
    topics: [
      { code: '1.1', title: 'Basic of Data mining - Techniques, Applications, Issues / Challenges in data mining', subtopics: [] },
      { code: '1.2', title: 'Knowledge Discovery in Databases (KDD)', subtopics: [] },
      { code: '1.3', title: 'Introduction & Basic Concepts of Data warehouse', subtopics: ['Characteristics', 'Architecture', 'Data Mart and Data Cubes'] },
      {
        code: '1.4',
        title: 'Data Mining Modeling',
        subtopics: ['1.4.1 Types of OLAP - Different OLAP Operations', '1.4.2 OLTP Vs OLAP']
      },
      { code: '1.5', title: 'Fact Table and Dimension Table', subtopics: [] },
      {
        code: '1.6',
        title: 'Dimensional Data Modeling',
        subtopics: ['1.6.1 Star Schema', '1.6.2 Snowflake schema']
      }
    ]
  }),
  makeChapter({
    id: 'chap-ty-it307mj-2',
    subjectId: 'sub-ty-it307mj',
    chapterNumber: 2,
    unitLabel: 'Chapter 2',
    title: 'Classification and Regression',
    hours: '10 hours',
    estimatedHours: 10,
    topics: [
      { code: '2.1', title: 'Introduction to Decision Tree', subtopics: [] },
      { code: '2.2', title: 'Classification: Introduction, Issues', subtopics: ['Over-fitting', 'Tree pruning methods', 'Attribute selection Measures'] },
      {
        code: '2.3',
        title: 'Types of Classification',
        subtopics: ['2.3.1 Rule-Based Classification', '2.3.2 Random Forests', '2.3.3 Support Vector Machines (SVM)', '2.3.4 K-Nearest neighbors Algorithm and its numerical']
      },
      { code: '2.4', title: 'Regression: Introduction', subtopics: [] },
      {
        code: '2.5',
        title: 'Types of Regression',
        subtopics: ['2.5.1 Linear regression', '2.5.2 Non-linear regression', '2.5.3 Logistic Regression']
      }
    ]
  }),
  makeChapter({
    id: 'chap-ty-it307mj-3',
    subjectId: 'sub-ty-it307mj',
    chapterNumber: 3,
    unitLabel: 'Chapter 3',
    title: 'Clustering',
    hours: '06 hours',
    estimatedHours: 6,
    topics: [
      { code: '3.1', title: 'Basics of Clustering', subtopics: [] },
      { code: '3.2', title: 'Types of Clustering', subtopics: [] },
      {
        code: '3.3',
        title: 'Hierarchical clustering',
        subtopics: ['3.3.1 Divisive', '3.3.2 Agglomerative']
      },
      { code: '3.4', title: 'K-means', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-ty-it307mj-4',
    subjectId: 'sub-ty-it307mj',
    chapterNumber: 4,
    unitLabel: 'Chapter 4',
    title: 'Association',
    hours: '8 hours',
    estimatedHours: 8,
    topics: [
      { code: '4.1', title: 'Introduction', subtopics: [] },
      {
        code: '4.2',
        title: 'Association Rule Mining',
        subtopics: ['4.2.1 Support', '4.2.2 Confidence', '4.2.3 Item sets', '4.2.4 Frequent item-sets']
      },
      { code: '4.3', title: 'Market Basket Analysis', subtopics: [] },
      { code: '4.4', title: 'Apriori algorithm', subtopics: ['Problems based on all above topics'] }
    ]
  }),

  // ================= IT309MJ VB.NET (5 chapters, Sem V) =================
  makeChapter({
    id: 'chap-ty-it309mj-1',
    subjectId: 'sub-ty-it309mj',
    chapterNumber: 1,
    unitLabel: 'Chapter 1',
    title: 'Introduction to the .NET Framework',
    hours: '4 hours',
    estimatedHours: 4,
    topics: [
      { code: '1.1', title: 'IDE (Integrated Development Environment)', subtopics: [] },
      { code: '1.2', title: 'Event-Driven Programming', subtopics: [] },
      { code: '1.3', title: '.NET Framework', subtopics: [] },
      { code: '1.4', title: 'Architecture of .Net', subtopics: [] },
      { code: '1.5', title: 'Execution Process of .Net Application', subtopics: [] },
      { code: '1.6', title: 'Features of .Net and Advantages of .Net', subtopics: [] },
      { code: '1.7', title: 'Develop simple .Net Application', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-ty-it309mj-2',
    subjectId: 'sub-ty-it309mj',
    chapterNumber: 2,
    unitLabel: 'Chapter 2',
    title: 'Introduction to VB.Net',
    hours: '12 hours',
    estimatedHours: 12,
    topics: [
      {
        code: '2.1',
        title: 'Basics of VB.Net',
        subtopics: ['2.1.1 Operators', '2.1.2 Data Types']
      },
      {
        code: '2.2',
        title: 'Control Structures',
        subtopics: ['2.2.1 Decision-making statements', '2.2.2 Loops — for, while, do-while, etc.']
      },
      { code: '2.3', title: 'Exit Statements', subtopics: [] },
      {
        code: '2.4',
        title: 'Build Console Applications',
        subtopics: ['2.4.1 Methods - Read(), Readline(), Write(), Writeline(), etc.']
      },
      {
        code: '2.5',
        title: 'Build Windows Applications',
        subtopics: [
          '2.5.1 Controls - Form, TextBox, Button, Label, CheckBox, ListBox, ComboBox, RadioButton, DateTimePicker, MonthCalender, Timer, Progressbar, Scrollbar, PictureBox, ImageBox, ImageList, TreeView, ListView, Toolbar, StatusBar, Datagridview',
          '2.5.2 Menus and Pop-Up Menus',
          '2.5.3 Predefined Dialog controls',
          '2.5.4 DialogBox - InputBox(), MessageBox(), MsgBox()'
        ]
      }
    ]
  }),
  makeChapter({
    id: 'chap-ty-it309mj-3',
    subjectId: 'sub-ty-it309mj',
    chapterNumber: 3,
    unitLabel: 'Chapter 3',
    title: 'Object-Oriented Programming in VB.Net',
    hours: '6 hours',
    estimatedHours: 6,
    topics: [
      { code: '3.1', title: 'Class and Object', subtopics: [] },
      { code: '3.2', title: 'Properties, methods, and events.', subtopics: [] },
      { code: '3.3', title: 'Constructors and Destructors', subtopics: [] },
      { code: '3.4', title: 'Method overloading', subtopics: [] },
      {
        code: '3.5',
        title: 'Inheritance',
        subtopics: ['3.5.1 MyBase, MyClass keywords.']
      },
      { code: '3.6', title: 'Access modifiers: Public, Private, Protected, Friend.', subtopics: [] },
      { code: '3.7', title: 'Method Overriding.', subtopics: [] },
      { code: '3.8', title: 'Interfaces.', subtopics: [] },
      { code: '3.9', title: 'Polymorphism', subtopics: [] },
      { code: '3.10', title: 'Exception Handling', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-ty-it309mj-4',
    subjectId: 'sub-ty-it309mj',
    chapterNumber: 4,
    unitLabel: 'Chapter 4',
    title: 'Architecture Of ADO.Net',
    hours: '4 hours',
    estimatedHours: 4,
    topics: [
      { code: '4.1', title: 'Database: Connection, Command, DataAdapter, DataSet, DataReader, DataTable', subtopics: [] },
      { code: '4.2', title: 'Connection to database with Server Explorer', subtopics: [] },
      { code: '4.3', title: 'Multiple Table Connection', subtopics: [] },
      { code: '4.4', title: 'Data binding with controls like TextBox, ListBox, DataGrid.', subtopics: [] },
      { code: '4.5', title: 'Navigating data source', subtopics: [] },
      { code: '4.6', title: 'DataGridView, DataFormwizard, Data validation', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-ty-it309mj-5',
    subjectId: 'sub-ty-it309mj',
    chapterNumber: 5,
    unitLabel: 'Chapter 5',
    title: 'Crystal Report',
    hours: '4 hours',
    estimatedHours: 4,
    topics: [
      { code: '5.1', title: 'Connection to Database, Table, Queries, Building Report, Modifying Report, Formatting Fields And Object.', subtopics: [] },
      { code: '5.2', title: 'Header, Footer, Working with formula fields, parameter fields, Special fields.', subtopics: [] },
      { code: '5.3', title: 'Working with Multiple Tables.', subtopics: [] }
    ]
  }),

  // ================= IT321VSC Web Application Development (5 chapters, Sem V) =================
  makeChapter({
    id: 'chap-ty-it321vsc-1',
    subjectId: 'sub-ty-it321vsc',
    chapterNumber: 1,
    unitLabel: 'Chapter 1',
    title: 'Basics of Web & HTML5',
    hours: '6 hours',
    estimatedHours: 6,
    topics: [
      { code: '1.1', title: 'Introduction to Internet and Web', subtopics: ['Definition of Internet', 'World Wide Web (WWW)', 'Difference between Internet and Web'] },
      { code: '1.2', title: 'Web Browsers and Web Servers', subtopics: ['Types of web browsers', 'Working of browsers', 'Introduction to web servers'] },
      { code: '1.3', title: 'Structure of Web Page', subtopics: ['Basic HTML document structure', 'DOCTYPE declaration', 'Head and Body sections'] },
      { code: '1.4', title: 'HTML Basics', subtopics: ['Tags and elements', 'Attributes', 'Empty and container tags'] },
      { code: '1.5', title: 'Text Formatting and Lists', subtopics: ['Headings', 'paragraphs', 'formatting tags (bold, italic, underline, superscript, subscript)', 'Ordered, unordered and definition lists'] },
      { code: '1.6', title: 'Tables, Links and Images', subtopics: ['Table structure and attributes', 'Merging rows and columns', 'Anchor tag and hyperlinks', 'Internal and external links', 'Image tag and attributes'] },
      { code: '1.7', title: 'Introduction to HTML5', subtopics: ['New features of HTML5', 'Semantic elements'] }
    ]
  }),
  makeChapter({
    id: 'chap-ty-it321vsc-2',
    subjectId: 'sub-ty-it321vsc',
    chapterNumber: 2,
    unitLabel: 'Chapter 2',
    title: 'CSS3 & Responsive Design',
    hours: '6 hours',
    estimatedHours: 6,
    topics: [
      { code: '2.1', title: 'Introduction to CSS', subtopics: ['Purpose', 'Advantages of CSS'] },
      { code: '2.2', title: 'Types of CSS', subtopics: ['Inline', 'Internal and External CSS'] },
      { code: '2.3', title: 'CSS Selectors and Properties', subtopics: ['Element, class and ID selectors', 'Grouping selectors', 'Basic styling properties'] },
      { code: '2.4', title: 'Colors, Fonts and Backgrounds', subtopics: ['Text colors', 'Background colors', 'Font properties', 'Background images'] },
      { code: '2.5', title: 'CSS Box Model', subtopics: ['Margin', 'Border', 'Padding and Content'] },
      { code: '2.6', title: 'Layout Techniques', subtopics: ['Display property', 'Positioning (static, relative, absolute)'] },
      { code: '2.7', title: 'Responsive Design', subtopics: ['Concept of responsive design', 'Introduction to media queries'] }
    ]
  }),
  makeChapter({
    id: 'chap-ty-it321vsc-3',
    subjectId: 'sub-ty-it321vsc',
    chapterNumber: 3,
    unitLabel: 'Chapter 3',
    title: 'JavaScript (Client-Side Scripting)',
    hours: '7 hours',
    estimatedHours: 7,
    topics: [
      { code: '3.1', title: 'Introduction to JavaScript', subtopics: ['Features and uses in web development'] },
      { code: '3.2', title: 'Variables and Data Types', subtopics: ['Declaration of variables', 'Data types (number, string, boolean)'] },
      { code: '3.3', title: 'Operators and Expressions', subtopics: ['Arithmetic, logical and comparison operators'] },
      { code: '3.4', title: 'Control Statements', subtopics: ['if', 'if-else', 'loops (for, while)'] },
      { code: '3.5', title: 'Functions', subtopics: ['Function definition and function calling'] },
      { code: '3.6', title: 'Events and Event Handling', subtopics: ['Types of events', 'Event handling methods'] },
      { code: '3.7', title: 'DOM Manipulation', subtopics: ['Accessing elements', 'Changing content and styles'] },
      { code: '3.8', title: 'Form Validation', subtopics: ['Validation of input fields such as name, email and password'] }
    ]
  }),
  makeChapter({
    id: 'chap-ty-it321vsc-4',
    subjectId: 'sub-ty-it321vsc',
    chapterNumber: 4,
    unitLabel: 'Chapter 4',
    title: 'PHP & Database Integration',
    hours: '7 hours',
    estimatedHours: 7,
    topics: [
      { code: '4.1', title: 'Introduction to PHP', subtopics: ['Features and basic syntax of PHP'] },
      { code: '4.2', title: 'Variables and Operators', subtopics: ['Variable declaration', 'Types of operators'] },
      { code: '4.3', title: 'Control Statements', subtopics: ['if', 'if-else', 'loops in PHP'] },
      { code: '4.4', title: 'Functions', subtopics: ['User-defined and built-in functions'] },
      { code: '4.5', title: 'Form Handling', subtopics: ['GET and POST methods'] },
      { code: '4.6', title: 'Sessions and Cookies', subtopics: ['Concept and usage of sessions and cookies'] },
      { code: '4.7', title: 'Database Connectivity', subtopics: ['Connecting PHP with MySQL', 'Executing queries'] },
      { code: '4.8', title: 'CRUD Operations', subtopics: ['Insert, retrieve, update and delete operations'] },
      { code: '4.9', title: 'Displaying Records', subtopics: ['Fetching data from database and displaying in web pages'] }
    ]
  }),
  makeChapter({
    id: 'chap-ty-it321vsc-5',
    subjectId: 'sub-ty-it321vsc',
    chapterNumber: 5,
    unitLabel: 'Chapter 5',
    title: 'Modern Web Concepts',
    hours: '4 hours',
    estimatedHours: 4,
    topics: [
      { code: '5.1', title: 'Introduction to JSON', subtopics: ['Definition and advantages of JSON'] },
      { code: '5.2', title: 'JSON Syntax and Usage', subtopics: ['JSON objects and arrays'] },
      { code: '5.3', title: 'AJAX Concept', subtopics: ['Introduction to AJAX and its advantages'] },
      { code: '5.4', title: 'Web Services', subtopics: ['Introduction and types of web services'] },
      { code: '5.5', title: 'REST API Overview', subtopics: ['Concept and basic working of REST APIs'] }
    ]
  }),

  // ================= IT341MN Option 1: Network Infrastructure & Operations Management (5 chapters, Sem V) =================
  makeChapter({
    id: 'chap-ty-it341mn-opt1-1',
    subjectId: 'sub-ty-it341mn-opt1',
    chapterNumber: 1,
    unitLabel: 'Chapter 1',
    title: 'Enterprise Network Infrastructure',
    hours: '6 hours',
    estimatedHours: 6,
    topics: [
      { code: '1.1', title: 'Definition: Enterprise Network Architecture Overview', subtopics: ['Three-Tier Hierarchical Model', 'Core Hardware', 'Edge & Security'] },
      { code: '1.2', title: 'Role of routers, switches, servers in organizations', subtopics: ['Roles', 'Key Functions'] },
      { code: '1.3', title: 'Structured cabling concepts', subtopics: [] },
      { code: '1.4', title: 'Data center basics', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-ty-it341mn-opt1-2',
    subjectId: 'sub-ty-it341mn-opt1',
    chapterNumber: 2,
    unitLabel: 'Chapter 2',
    title: 'IP Planning & Network Deployment',
    hours: '6 hours',
    estimatedHours: 6,
    topics: [
      {
        code: '2.1',
        title: 'IP addressing planning in organizations: Concept of IP addressing (IPv4 & IPv6 basics)',
        subtopics: [
          'Public vs Private IP addresses',
          'IP address classes (Class A, B, C)',
          'Need for IP planning in enterprises',
          'IP address hierarchy and allocation strategy',
          'Static vs Dynamic IP addressing',
          'Address exhaustion and introduction to IPv6'
        ]
      },
      { code: '2.2', title: 'Subnet allocation', subtopics: ['Subnet mask and CIDR notation', 'Subnet calculation'] },
      { code: '2.3', title: 'DHCP configuration concepts', subtopics: [] },
      { code: '2.4', title: 'DNS', subtopics: ['working principle', 'Need for DNS', 'Hierarchical structure'] }
    ]
  }),
  makeChapter({
    id: 'chap-ty-it341mn-opt1-3',
    subjectId: 'sub-ty-it341mn-opt1',
    chapterNumber: 3,
    unitLabel: 'Chapter 3',
    title: 'Network Services & Configuration',
    hours: '6 hours',
    estimatedHours: 6,
    topics: [
      { code: '3.1', title: 'VLAN concepts, implementation, advantages', subtopics: [] },
      { code: '3.2', title: 'File and print services', subtopics: ['Definition and purpose', 'Centralized file storage', 'File sharing in network (server-client model)', 'Access permissions (read, write, execute)'] },
      { code: '3.3', title: 'Proxy server', subtopics: [] },
      { code: '3.4', title: 'Client-server configuration: concept components', subtopics: [] },
      { code: '3.5', title: 'Backup and restoration procedures', subtopics: ['need', 'types of backups', 'storage methods'] }
    ]
  }),
  makeChapter({
    id: 'chap-ty-it341mn-opt1-4',
    subjectId: 'sub-ty-it341mn-opt1',
    chapterNumber: 4,
    unitLabel: 'Chapter 4',
    title: 'Network Monitoring & Performance Management',
    hours: '6 hours',
    estimatedHours: 6,
    topics: [
      { code: '4.1', title: 'Network performance key parameters, factors affecting performance', subtopics: [] },
      { code: '4.2', title: 'Bandwidth monitoring: concepts, techniques and benefits', subtopics: [] },
      { code: '4.3', title: 'Log management: basics, types, log management process', subtopics: [] },
      { code: '4.4', title: 'Network monitoring tools overview: types of tools, wireshark', subtopics: [] },
      { code: '4.5', title: 'Troubleshooting methodologies: steps in troubleshooting', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-ty-it341mn-opt1-5',
    subjectId: 'sub-ty-it341mn-opt1',
    chapterNumber: 5,
    unitLabel: 'Chapter 5',
    title: 'Network Operations & Maintenance',
    hours: '6 hours',
    estimatedHours: 6,
    topics: [
      { code: '5.1', title: 'Preventive maintenance', subtopics: [] },
      { code: '5.2', title: 'Configuration management', subtopics: [] },
      { code: '5.3', title: 'Change management process', subtopics: [] },
      { code: '5.4', title: 'Incident reporting', subtopics: [] },
      { code: '5.5', title: 'Network documentation standards', subtopics: [] }
    ]
  }),

  // ================= IT341MN Option 2: Cloud Computing Security and Management (4 chapters, Sem V) =================
  makeChapter({
    id: 'chap-ty-it341mn-opt2-1',
    subjectId: 'sub-ty-it341mn-opt2',
    chapterNumber: 1,
    unitLabel: 'Chapter 1',
    title: 'Advanced Cloud Computing Concepts',
    hours: '5 hours',
    estimatedHours: 5,
    topics: [
      { code: '1.1', title: 'Cloud Architecture (Front-end & Back-end, Layered Architecture)', subtopics: [] },
      { code: '1.2', title: 'Virtualization vs Containerization (Docker Basics)', subtopics: [] },
      { code: '1.3', title: 'Microservices Architecture in Cloud', subtopics: [] },
      { code: '1.4', title: 'Cloud Deployment Design and Multi-Cloud Concept', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-ty-it341mn-opt2-2',
    subjectId: 'sub-ty-it341mn-opt2',
    chapterNumber: 2,
    unitLabel: 'Chapter 2',
    title: 'Cloud Security Frameworks and Controls',
    hours: '7 hours',
    estimatedHours: 7,
    topics: [
      { code: '2.1', title: 'Introduction to Cloud Security', subtopics: [] },
      { code: '2.2', title: 'Security Threats and Risks in Cloud Environment (Data Loss, Hacking, etc.)', subtopics: [] },
      { code: '2.3', title: 'Authentication and Authorization', subtopics: [] },
      { code: '2.4', title: 'Data Security and Encryption Basics', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-ty-it341mn-opt2-3',
    subjectId: 'sub-ty-it341mn-opt2',
    chapterNumber: 3,
    unitLabel: 'Chapter 3',
    title: 'Advanced Cloud Concepts and Specialized Services',
    hours: '7 hours',
    estimatedHours: 7,
    topics: [
      { code: '3.1', title: 'Cloud Migration Strategies', subtopics: [] },
      { code: '3.2', title: 'Service Level Agreements (SLA) in Cloud', subtopics: [] },
      { code: '3.3', title: 'Multi-Tenancy and Data Isolation Techniques.', subtopics: [] },
      { code: '3.4', title: 'Cloud Storage Types and Data Lifecycle Management', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-ty-it341mn-opt2-4',
    subjectId: 'sub-ty-it341mn-opt2',
    chapterNumber: 4,
    unitLabel: 'Chapter 4',
    title: 'Cloud Security Management and Case Studies',
    hours: '5 hours',
    estimatedHours: 5,
    topics: [
      { code: '4.1', title: 'Security Policies and Risk Management', subtopics: [] },
      { code: '4.2', title: 'Backup and Disaster Recovery', subtopics: [] },
      { code: '4.3', title: 'Identity and Access Management (IAM)', subtopics: [] },
      { code: '4.4', title: 'Case Studies (AWS, Azure, Google Cloud Basics)', subtopics: [] }
    ]
  }),

  // ================= IT351MJ Data Analysis Tools (5 chapters, Sem VI) =================
  makeChapter({
    id: 'chap-ty-it351mj-1',
    subjectId: 'sub-ty-it351mj',
    chapterNumber: 1,
    unitLabel: 'Chapter 1',
    title: 'Advanced Data Preprocessing & Wrangling',
    hours: '5 hours',
    estimatedHours: 5,
    topics: [
      { code: '1.1', title: 'Data Preprocessing Concepts', subtopics: ['Data cleaning', 'transformation', 'normalization', 'handling inconsistencies'] },
      { code: '1.2', title: 'Handling Missing and Noisy Data', subtopics: ['Imputation techniques (mean, median, mode)', 'outlier handling'] },
      { code: '1.3', title: 'Data Transformation Techniques', subtopics: ['Scaling', 'encoding (label, one-hot)', 'feature transformation'] },
      { code: '1.4', title: 'Advanced Data Wrangling using Pandas', subtopics: ['Merging', 'joining', 'concatenation', 'pivot tables'] },
      { code: '1.5', title: 'Working with Large Datasets', subtopics: ['Efficient data handling and performance considerations'] }
    ]
  }),
  makeChapter({
    id: 'chap-ty-it351mj-2',
    subjectId: 'sub-ty-it351mj',
    chapterNumber: 2,
    unitLabel: 'Chapter 2',
    title: 'Advanced Data Visualization & Dashboarding',
    hours: '6 hours',
    estimatedHours: 6,
    topics: [
      {
        code: '2.1',
        title: 'Advanced Visualization Concepts',
        subtopics: [
          'Introduction to charts & Chart selection criteria',
          'Comparison chart - Bar chart, column chart',
          'Trend over time chart - Line chart, area chart',
          'Distribution chart - Histogram, box plot',
          'Relationship chart - Scatter plot, Pair plot',
          'Composition chart - Pie chart, stacked bar',
          'Correlation chart - Scatter plot, heatmap'
        ]
      },
      { code: '2.2', title: 'Interactive Visualization', subtopics: ['Introduction to Plotly (interactive charts)'] },
      { code: '2.3', title: 'Dashboard Creation', subtopics: ['Introduction to dashboards and layout design'] },
      { code: '2.4', title: 'Introduction to BI Tools', subtopics: ['Creating dashboards using Excel / Power BI (basic)'] }
    ]
  }),
  makeChapter({
    id: 'chap-ty-it351mj-3',
    subjectId: 'sub-ty-it351mj',
    chapterNumber: 3,
    unitLabel: 'Chapter 3',
    title: 'Statistical Analysis & Hypothesis Testing',
    hours: '7 hours',
    estimatedHours: 7,
    topics: [
      { code: '3.1', title: 'Introduction of Descriptive Statistics', subtopics: ['Mean', 'median', 'variance', 'standard deviation'] },
      { code: '3.2', title: 'Inferential Statistics', subtopics: ['Concept of sampling and probability', 'Probability rules', 'Random variables', 'Probability distributions - Normal distribution & Binomial distribution'] },
      { code: '3.3', title: 'Hypothesis Testing', subtopics: ['Null hypothesis', 'Alternative hypothesis', 'p-value', 'Errors in Hypothesis Testing - Type I Error, Type II Error'] },
      { code: '3.4', title: 'Statistical Tests', subtopics: ['Z-test', 'T-test', 'Chi-square test'] },
      { code: '3.5', title: 'Correlation and Regression Analysis', subtopics: ['Linear regression', 'Logistic Regression', 'Multiple Regression', 'Correlation interpretation'] }
    ]
  }),
  makeChapter({
    id: 'chap-ty-it351mj-4',
    subjectId: 'sub-ty-it351mj',
    chapterNumber: 4,
    unitLabel: 'Chapter 4',
    title: 'Introduction to Machine Learning for Data Analysis',
    hours: '7 hours',
    estimatedHours: 7,
    topics: [
      { code: '4.1', title: 'Machine Learning Overview', subtopics: ['Introduction of Machine Learning', 'Types of machine learning - Supervised, Unsupervised & Reinforcement machine learning', 'Machine Learning Workflow'] },
      { code: '4.2', title: 'Key concepts & Data Preparation for ML', subtopics: ['Basic concepts for analysis - Feature, Target, Training, Testing, Overfitting, Underfitting', 'Train-test split', 'feature selection'] },
      { code: '4.3', title: 'Supervised Learning', subtopics: ['Linear Regression', 'Classification basics'] },
      { code: '4.4', title: 'Unsupervised Learning', subtopics: ['Clustering (K-means concept)'] },
      { code: '4.5', title: 'Model Evaluation', subtopics: ['Regression Metrics: Mean Absolute Error (MAE), Mean Squared Error (MSE), R² score', 'Classification Metrics: Accuracy, Precision, Recall, F1-score, Confusion matrix'] }
    ]
  }),
  makeChapter({
    id: 'chap-ty-it351mj-5',
    subjectId: 'sub-ty-it351mj',
    chapterNumber: 5,
    unitLabel: 'Chapter 5',
    title: 'Data Analysis Applications & Tools',
    hours: '5 hours',
    estimatedHours: 5,
    topics: [
      { code: '5.1', title: 'Introduction to APIs for Data Analysis: Fetching data using APIs', subtopics: [] },
      { code: '5.3', title: 'Automation in Data Analysis: Scheduling scripts, report generation.', subtopics: [] },
      { code: '5.4', title: 'Introduction to Big Data Concepts and tools', subtopics: [] },
      { code: '5.5', title: 'Case Study: End-to-end data analysis project (data cleaning -> visualization -> insights)', subtopics: [] }
    ]
  }),

  // ================= IT352MJ Software Testing (5 chapters, Sem VI) =================
  makeChapter({
    id: 'chap-ty-it352mj-1',
    subjectId: 'sub-ty-it352mj',
    chapterNumber: 1,
    unitLabel: 'Chapter 1',
    title: 'Introduction to Software Testing',
    hours: '5 hours',
    estimatedHours: 5,
    topics: [
      { code: '1.1', title: 'Introduction to Software testing', subtopics: [] },
      { code: '1.2', title: 'Testing objectives', subtopics: [] },
      { code: '1.3', title: 'Principles of testing', subtopics: [] },
      { code: '1.4', title: 'Testing fundamentals and debugging', subtopics: [] },
      { code: '1.5', title: 'V-V Model (Verification and Validation)', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-ty-it352mj-2',
    subjectId: 'sub-ty-it352mj',
    chapterNumber: 2,
    unitLabel: 'Chapter 2',
    title: 'Testing Techniques',
    hours: '6 hours',
    estimatedHours: 6,
    topics: [
      { code: '2.1', title: 'Introduction to', subtopics: ['White Box Testing', 'Black Box Testing', 'Gray Box Testing'] },
      { code: '2.2', title: 'Types of white box testing, black box testing', subtopics: [] },
      { code: '2.3', title: 'Differences between BBT & WBT', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-ty-it352mj-3',
    subjectId: 'sub-ty-it352mj',
    chapterNumber: 3,
    unitLabel: 'Chapter 3',
    title: 'Software Testing Strategies (Testing Levels)',
    hours: '8 hours',
    estimatedHours: 8,
    topics: [
      { code: '3.1', title: 'Software Testing Process', subtopics: [] },
      {
        code: '3.2',
        title: 'Testing Levels',
        subtopics: ['Unit Testing', 'Integration Testing (Top-down, Bottom up)', 'System Testing', 'Acceptance Testing', 'Regression Testing', 'Smoke Testing']
      }
    ]
  }),
  makeChapter({
    id: 'chap-ty-it352mj-4',
    subjectId: 'sub-ty-it352mj',
    chapterNumber: 4,
    unitLabel: 'Chapter 4',
    title: 'Software Development Models',
    hours: '8 hours',
    estimatedHours: 8,
    topics: [
      { title: 'Software Development Models', subtopics: ['Waterfall Model', 'V-Model', 'Agile Model', 'Spiral Model'] },
      { title: 'Software Development Life Cycle (SDLC)', subtopics: [] },
      { title: 'Software Testing Life Cycle (STLC)', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-ty-it352mj-5',
    subjectId: 'sub-ty-it352mj',
    chapterNumber: 5,
    unitLabel: 'Chapter 5',
    title: 'Automation Testing',
    hours: '3 hours',
    estimatedHours: 3,
    topics: [
      { title: 'Introduction to Automation', subtopics: ['Manual vs Automation Testing', 'Automation Tools (e.g., Selenium)'] }
    ]
  }),

  // ================= IT353MJ Advanced Java (5 chapters, Sem VI) =================
  makeChapter({
    id: 'chap-ty-it353mj-1',
    subjectId: 'sub-ty-it353mj',
    chapterNumber: 1,
    unitLabel: 'Chapter 1',
    title: 'Collection Framework',
    hours: '4 hours',
    estimatedHours: 4,
    topics: [
      { code: '1.1', title: 'Introduction to the Collection framework', subtopics: [] },
      { code: '1.2', title: 'List ArrayList, LinkedList', subtopics: [] },
      { code: '1.3', title: 'Set - HashSet, TreeSet', subtopics: [] },
      { code: '1.4', title: 'Map - HashMap and TreeMap', subtopics: [] },
      { code: '1.5', title: 'Interfaces such as Comparator, Iterator, ListIterator, Enumeration', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-ty-it353mj-2',
    subjectId: 'sub-ty-it353mj',
    chapterNumber: 2,
    unitLabel: 'Chapter 2',
    title: 'Multithreading',
    hours: '5 hours',
    estimatedHours: 5,
    topics: [
      { code: '2.1', title: 'Introduction to Multithreading.', subtopics: [] },
      { code: '2.2', title: 'Thread creation: Thread Class, Runnable Interface.', subtopics: [] },
      { code: '2.3', title: 'Life cycle of Thread.', subtopics: [] },
      { code: '2.4', title: 'Thread Priority.', subtopics: [] },
      { code: '2.5', title: 'Execution of Thread Application.', subtopics: [] },
      { code: '2.6', title: 'Synchronization and Inter thread communication', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-ty-it353mj-3',
    subjectId: 'sub-ty-it353mj',
    chapterNumber: 3,
    unitLabel: 'Chapter 3',
    title: 'JDBC',
    hours: '6 hours',
    estimatedHours: 6,
    topics: [
      { code: '3.1', title: 'Introduction', subtopics: [] },
      { code: '3.2', title: 'JDBC Architecture.', subtopics: [] },
      { code: '3.3', title: 'JDBC Process', subtopics: [] },
      { code: '3.4', title: 'Working with ResultSet Interface.', subtopics: [] },
      { code: '3.5', title: 'JDBC Metadata', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-ty-it353mj-4',
    subjectId: 'sub-ty-it353mj',
    chapterNumber: 4,
    unitLabel: 'Chapter 4',
    title: 'Servlet and JSP',
    hours: '7 hours',
    estimatedHours: 7,
    topics: [
      {
        title: 'Servlet',
        subtopics: ['5.1 Introduction to Servlet', '5.2 Types of Servlet: Generic Servlet and Http Servlet', '5.3 Life cycle of servlet', '5.4 Session Tracking.', '5.5 Servlet with database.']
      },
      {
        title: 'JSP',
        subtopics: ['5.6 Introduction to JSP.', '5.7 JSP Life Cycle.', '5.8 Components of JSP.', '5.9 JSP with Database']
      }
    ]
  }),
  makeChapter({
    id: 'chap-ty-it353mj-5',
    subjectId: 'sub-ty-it353mj',
    chapterNumber: 5,
    unitLabel: 'Chapter 5',
    title: 'Spring Framework',
    hours: '8 hours',
    estimatedHours: 8,
    topics: [
      { code: '6.1', title: 'Introduction of Spring framework', subtopics: [] },
      { code: '6.2', title: 'Spring Modules / Architecture', subtopics: [] },
      { code: '6.3', title: 'Spring Applications', subtopics: [] },
      { code: '6.4', title: 'Spring MVC', subtopics: [] },
      { code: '6.5', title: 'Spring MVC Forms, Validation', subtopics: [] },
      { code: '6.6', title: 'Hello World Example', subtopics: [] }
    ]
  }),

  // ================= IT354MJ Soft Computing (4 chapters, Sem VI) =================
  makeChapter({
    id: 'chap-ty-it354mj-1',
    subjectId: 'sub-ty-it354mj',
    chapterNumber: 1,
    unitLabel: 'Chapter 1',
    title: 'Introduction to Soft Computing',
    hours: '3 hours',
    estimatedHours: 3,
    topics: [
      { code: '1.1', title: 'Introduction', subtopics: [] },
      { code: '1.2', title: 'Soft Computing Versus Hard Computing', subtopics: [] },
      { code: '1.3', title: 'Various Types of Soft Computing Techniques.', subtopics: [] },
      { code: '1.4', title: 'Applications of Soft Computing', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-ty-it354mj-2',
    subjectId: 'sub-ty-it354mj',
    chapterNumber: 2,
    unitLabel: 'Chapter 2',
    title: 'Fuzzy Logic',
    hours: '15 hours',
    estimatedHours: 15,
    topics: [
      { code: '2.1', title: 'Introduction', subtopics: [] },
      { code: '2.2', title: 'Overview of Conventional Set Theory', subtopics: [] },
      { code: '2.3', title: 'Fuzzy Sets, Properties of Fuzzy Sets', subtopics: [] },
      { code: '2.4', title: 'Classical Sets, Properties of Classical Sets', subtopics: [] },
      { code: '2.5', title: 'Cartesian Product', subtopics: [] },
      { code: '2.6', title: 'Crisp Relations, Fuzzy Relations', subtopics: [] },
      { code: '2.7', title: 'Membership Functions, Features of the membership Function', subtopics: [] },
      { code: '2.8', title: 'Fuzzy Max-Min and Max-Product Composition', subtopics: [] },
      { code: '2.9', title: 'Fuzzification, Defuzzification to Crisp Sets', subtopics: [] },
      { code: '2.10', title: 'λ-Cuts for Fuzzy Relations.', subtopics: [] },
      { code: '2.11', title: 'Fuzzy (Ruled-Based) system', subtopics: [] },
      { code: '2.12', title: 'Applications of Fuzzy Logic', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-ty-it354mj-3',
    subjectId: 'sub-ty-it354mj',
    chapterNumber: 3,
    unitLabel: 'Chapter 3',
    title: 'Neural Network',
    hours: '6 hours',
    estimatedHours: 6,
    topics: [
      { code: '3.1', title: 'Introduction', subtopics: [] },
      { code: '3.2', title: 'Biological Neural Network', subtopics: [] },
      { code: '3.3', title: 'Artificial Neural Network', subtopics: [] },
      { code: '3.4', title: 'Comparison Between Biological Neuron and Artificial Neuron (Brain vs. Computer)', subtopics: [] },
      { code: '3.5', title: 'Neural Networks Architectures: Feedforward and Feedback', subtopics: [] },
      { code: '3.6', title: 'Applications of Neural Network', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-ty-it354mj-4',
    subjectId: 'sub-ty-it354mj',
    chapterNumber: 4,
    unitLabel: 'Chapter 4',
    title: 'Genetic Algorithms',
    hours: '6 hours',
    estimatedHours: 6,
    topics: [
      { code: '4.1', title: 'Introduction', subtopics: [] },
      { code: '4.2', title: 'How are Genetic Algorithms different from Traditional Methods?', subtopics: [] },
      { code: '4.3', title: 'Basic terminologies in Genetic Algorithm', subtopics: [] },
      { code: '4.4', title: 'Operators in Genetic Algorithm', subtopics: [] },
      { code: '4.5', title: 'A simple Genetic Algorithm', subtopics: [] },
      { code: '4.6', title: 'Applications of Genetic Algorithms', subtopics: [] }
    ]
  }),

  // ================= IT357MJ Mobile Application Development (6 chapters, Sem VI) =================
  makeChapter({
    id: 'chap-ty-it357mj-1',
    subjectId: 'sub-ty-it357mj',
    chapterNumber: 1,
    unitLabel: 'Chapter 1',
    title: 'Introduction to Android',
    hours: '4 hours',
    estimatedHours: 4,
    topics: [
      { code: '1.1', title: 'What is Android?', subtopics: [] },
      { code: '1.2', title: 'History', subtopics: [] },
      { code: '1.3', title: 'Features of Android', subtopics: [] },
      { code: '1.4', title: 'Architecture of Android', subtopics: [] },
      { code: '1.5', title: 'AndroidManifest.xml', subtopics: [] },
      { code: '1.6', title: 'Emulator - Android Virtual Device', subtopics: [] },
      { code: '1.7', title: 'Resources & R.java, Assets', subtopics: [] },
      { code: '1.8', title: 'Creating your first Android Application', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-ty-it357mj-2',
    subjectId: 'sub-ty-it357mj',
    chapterNumber: 2,
    unitLabel: 'Chapter 2',
    title: 'Basic UI design',
    hours: '7 hours',
    estimatedHours: 7,
    topics: [
      { code: '2.1', title: 'Basic UI Designing (Form widgets, Text Fields, Layouts, [dip, dp, sip, sp] versus px)', subtopics: [] },
      {
        code: '2.2',
        title: 'Using Basic Views',
        subtopics: ['TextView', 'Button', 'ImageButton', 'EditText', 'CheckBox', 'Switch', 'ToggleButton', 'RadioButton, and RadioGroup Views', 'ProgressBar View']
      },
      {
        code: '2.3',
        title: 'Understanding the components of a screen',
        subtopics: ['Views and View Groups', 'Linear Layout', 'Absolute Layout', 'Table Layout', 'Relative Layout', 'Frame Layout', 'Scroll Layout', 'Scroll View', 'Constraint Layout']
      }
    ]
  }),
  makeChapter({
    id: 'chap-ty-it357mj-3',
    subjectId: 'sub-ty-it357mj',
    chapterNumber: 3,
    unitLabel: 'Chapter 3',
    title: 'Activities and Intents',
    hours: '5 hours',
    estimatedHours: 5,
    topics: [
      { code: '3.1', title: 'Introduction to Activities', subtopics: [] },
      { code: '3.2', title: 'Activity Lifecycle', subtopics: [] },
      { code: '3.3', title: 'Introduction to Intents', subtopics: [] },
      { code: '3.4', title: 'Linking Activities using Intents', subtopics: [] },
      { code: '3.5', title: 'Calling built-in applications using Intents', subtopics: [] },
      { code: '3.6', title: 'Toast', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-ty-it357mj-4',
    subjectId: 'sub-ty-it357mj',
    chapterNumber: 4,
    unitLabel: 'Chapter 4',
    title: 'Designing Your User Interface with Views',
    hours: '3 hours',
    estimatedHours: 3,
    topics: [
      { code: '4.1', title: 'Split Screen / Multi-Screen Activities', subtopics: [] },
      { code: '4.2', title: 'Using Picker Views', subtopics: ['TimePicker View', 'DatePicker View'] },
      { code: '4.3', title: 'Using List Views to Display Long Lists', subtopics: ['ListView View', 'Using the Spinner View', 'GridView'] }
    ]
  }),
  makeChapter({
    id: 'chap-ty-it357mj-5',
    subjectId: 'sub-ty-it357mj',
    chapterNumber: 5,
    unitLabel: 'Chapter 5',
    title: 'Databases – SQLite',
    hours: '3 hours',
    estimatedHours: 3,
    topics: [
      { code: '5.1', title: 'Introduction to SQLite', subtopics: [] },
      { code: '5.2', title: 'SQLite Open Helper and SQLite Database', subtopics: [] },
      { code: '5.3', title: 'Creating, opening and closing database', subtopics: [] },
      { code: '5.4', title: 'Working with cursors, Insert, Update, Delete', subtopics: [] },
      { code: '5.5', title: 'Building and executing queries', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-ty-it357mj-6',
    subjectId: 'sub-ty-it357mj',
    chapterNumber: 6,
    unitLabel: 'Chapter 6',
    title: 'Messaging and E-mail and Google Map',
    hours: '05 hours',
    estimatedHours: 5,
    topics: [
      { code: '6.1', title: 'SMS Messaging', subtopics: ['Sending SMS Messages Programmatically', 'Sending SMS Messages Using Intent', 'Receiving SMS Messages'] },
      { code: '6.2', title: 'Sending E-mail', subtopics: [] },
      {
        code: '6.3',
        title: 'Display Google Maps',
        subtopics: ['Creating the project', 'Obtaining the Maps API Key', 'Displaying the Map', 'Displaying the Zoom Control', 'Changing Views', 'Navigating to a specific location', 'Adding Markers', 'Geocoding and Reverse Geocoding']
      },
      { code: '6.4', title: 'Getting Location Data', subtopics: [] }
    ]
  }),

  // ================= IT359MJ Go Programming (5 chapters, Sem VI) =================
  makeChapter({
    id: 'chap-ty-it359mj-1',
    subjectId: 'sub-ty-it359mj',
    chapterNumber: 1,
    unitLabel: 'Chapter 1',
    title: 'Introduction to Go Language',
    hours: '5 hours',
    estimatedHours: 5,
    topics: [
      { code: '1.1', title: 'History and features of Go', subtopics: [] },
      { code: '1.2', title: 'Go vs C / Java / Python', subtopics: [] },
      { code: '1.3', title: 'Installation and Go environment setup', subtopics: [] },
      { code: '1.4', title: 'Go program structure', subtopics: [] },
      { code: '1.5', title: 'Tokens, keywords, identifiers', subtopics: [] },
      { code: '1.6', title: 'Variables and constants', subtopics: [] },
      { code: '1.7', title: 'Data types', subtopics: [] },
      { code: '1.8', title: 'Type inference', subtopics: [] },
      { code: '1.9', title: 'Input / Output operations', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-ty-it359mj-2',
    subjectId: 'sub-ty-it359mj',
    chapterNumber: 2,
    unitLabel: 'Chapter 2',
    title: 'Control Structures & Functions',
    hours: '6 hours',
    estimatedHours: 6,
    topics: [
      { code: '2.1', title: 'Operators and expressions', subtopics: [] },
      { code: '2.2', title: 'Conditional statements (if, switch)', subtopics: [] },
      { code: '2.3', title: 'Looping (for, range)', subtopics: [] },
      { code: '2.4', title: 'Functions', subtopics: ['Declaration and calling', 'Multiple return values', 'Named return values', 'Recursion'] },
      { code: '2.5', title: 'Anonymous functions and closures', subtopics: [] },
      { code: '2.6', title: 'defer keyword', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-ty-it359mj-3',
    subjectId: 'sub-ty-it359mj',
    chapterNumber: 3,
    unitLabel: 'Chapter 3',
    title: 'Data Collections & Structures',
    hours: '6 hours',
    estimatedHours: 6,
    topics: [
      { code: '3.1', title: 'Arrays', subtopics: [] },
      { code: '3.2', title: 'Slices (creation, slicing, append)', subtopics: [] },
      { code: '3.3', title: 'Maps', subtopics: [] },
      { code: '3.4', title: 'Structures', subtopics: [] },
      { code: '3.5', title: 'Pointers in Go', subtopics: [] },
      { code: '3.6', title: 'Methods and receivers', subtopics: [] },
      { code: '3.7', title: 'Introduction to Interfaces', subtopics: [] },
      { code: '3.8', title: 'Interface implementation', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-ty-it359mj-4',
    subjectId: 'sub-ty-it359mj',
    chapterNumber: 4,
    unitLabel: 'Chapter 4',
    title: 'Packages, Error Handling & File I/O',
    hours: '10 hours',
    estimatedHours: 10,
    topics: [
      { code: '4.1', title: 'Go packages and modules', subtopics: [] },
      { code: '4.2', title: 'Creating and using custom packages', subtopics: [] },
      { code: '4.3', title: 'Standard packages (fmt, math, strings, time)', subtopics: [] },
      { code: '4.4', title: 'Error handling: error interface, errors.New()', subtopics: [] },
      { code: '4.5', title: 'File handling: Reading and writing files, Working with directories', subtopics: [] },
      { code: '4.6', title: 'Command-line arguments', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-ty-it359mj-5',
    subjectId: 'sub-ty-it359mj',
    chapterNumber: 5,
    unitLabel: 'Chapter 5',
    title: 'Concurrency',
    hours: '6 hours',
    estimatedHours: 6,
    topics: [
      { code: '5.1', title: 'Introduction to concurrency', subtopics: [] },
      { code: '5.2', title: 'Goroutines', subtopics: [] },
      { code: '5.3', title: 'Channels', subtopics: [] },
      { code: '5.4', title: 'Buffered & unbuffered channels', subtopics: [] },
      { code: '5.5', title: 'select statement', subtopics: [] },
      { code: '5.6', title: 'Basic synchronization concepts', subtopics: [] },
      { code: '5.7', title: 'Go coding best practices', subtopics: [] }
    ]
  })
];
