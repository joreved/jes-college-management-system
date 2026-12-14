import { Subject, Chapter } from '../types';
import { makeChapter } from './syllabusHelpers';

export const FY_THEORY_SUBJECTS: Subject[] = [
  // ==========================================================
  // FY B.Sc. IT — SEMESTER I (Academic Year 2024-2025)
  // ==========================================================
  {
    id: 'sub-fy-it101mj',
    code: 'IT101MJ',
    name: 'Problem Solving using Python Programming',
    academicYear: 'FY B.Sc. IT',
    implementationYear: '2024-2025',
    academicYearPattern: '2024-2025',
    semester: 1,
    credits: 2,
    category: 'MAJOR',
    courseType: 'Major Core',
    isElective: false,
    isActive: true,
    syllabusPageRef: 'FY PDF pp. 4, 15–16',
    description: 'Official SPPU F.Y.B.Sc. (IT) Semester I Major Core theory course: Problem Solving using Python Programming (2 Credits, 2 hrs/week).',
    teachingScheme: { lecturesPerWeek: 2, credits: 2 },
    examinationScheme: { internalMarks: 15, externalMarks: 35, totalMarks: 50 },
    prerequisites: ['Fundamental concepts of computers'],
    courseObjectives: [
      'To understand problem solving aspects.',
      'To learn problem solving using computers.',
      'To analyze a problem and devise an algorithm to solve it.',
      'To learn the basics of Python language.',
      'To acquaint with data types, input output statements, decision making, looping and functions in Python.'
    ],
    courseOutcomes: [
      'Inculcate and apply various skills in problem solving.',
      'Choose most appropriate programming constructs and features to solve problems in diversified domains.',
      'Demonstrate Python programming skills for problems that require the writing of well documented programs including use of the logical constructs of the language',
      'Design algorithms, implement, test, debug and execute programs in the Python language.'
    ],
    referenceBooks: [
      'Kenneth A. Lambert, The Fundamentals of Python: First Programs, 2011, Cengage Learning, ISBN: 978-1111822705',
      'R. G. Dromey, "How to Solve it by Computer", Pearson Education India; 1st edition, ISBN10: 8131705625, ISBN-13: 978-8131705629; Maureen Spankle, "Problem Solving and Programming Concepts", Pearson; 9th edition, ISBN-10: 9780132492645, ISBN-13: 978-0132492645',
      'Python Programming: A modular approach, Taneja Sheetal and Kumar Naveen, First edition, Pearson India, 2017, ISBN: 978-9332585348'
    ],
    onlineMaterial: [
      'https://www.w3schools.com/python/',
      'The Joy of Computing using Python - https://nptel.ac.in/courses/106/106/106106182/',
      'Programming, Data Structures and Algorithms using Python - https://nptel.ac.in/courses/106/106/106106145/'
    ]
  },
  {
    id: 'sub-fy-it103mj',
    code: 'IT103MJ',
    name: 'Basics of Computer Network',
    academicYear: 'FY B.Sc. IT',
    implementationYear: '2024-2025',
    academicYearPattern: '2024-2025',
    semester: 1,
    credits: 2,
    category: 'MAJOR',
    courseType: 'Major Core',
    isElective: false,
    isActive: true,
    syllabusPageRef: 'FY PDF pp. 4, 19–20',
    description: 'Official SPPU F.Y.B.Sc. (IT) Semester I Major Core theory course: Basics of Computer Network (2 Credits, 2 hrs/week).',
    teachingScheme: { lecturesPerWeek: 2, credits: 2 },
    examinationScheme: { internalMarks: 15, externalMarks: 35, totalMarks: 50 },
    prerequisites: [],
    courseObjectives: [
      'To understand basic terms of computer networks and the internet environment.',
      'Become familiar with layered communication architectures (OSI and TCP/IP).'
    ],
    courseOutcomes: [
      'To familiarize the student with the basic taxonomy and terminology of computer networks.',
      'To prepare the student for advanced courses in computer networking.',
      'To understand data transmission across the network.',
      'Gather knowledge of various types of networks and topologies.',
      'Get an overview of the Internet, its applications and various browsers available to access the Internet.',
      'Connect to the Internet using various modes of connections/devices available.'
    ],
    referenceBooks: [
      'Computer Networks and Internets, 5th Edition, Douglas E. Comer, Pearson',
      'Networking Basics, 2nd Edition, Patrick Ciccarelli, Christina Faulkner, Jerry Fitzgerald, Alan Dennis, David Groth and Toby Skandier with Frank Miller, Wiley',
      'Internetworking with TCP/IP, Volume I, 5th Edition, Douglas E. Comer, PHI.',
      'Internetworking with TCP/IP, Volume II, 3rd Edition, Douglas E. Comer, D.L. Stevens, PHI',
      'TCP/IP Illustrated, Eastern Economy Edition, N.P. Gopalan, B. Siva Selvan, PHI',
      'Computer Networking by Ed Tittel, McGraw Hills Companies'
    ],
    onlineMaterial: []
  },
  {
    id: 'sub-fy-it105mj',
    code: 'IT105MJ',
    name: 'Fundamentals of Cloud Computing',
    academicYear: 'FY B.Sc. IT',
    implementationYear: '2024-2025',
    academicYearPattern: '2024-2025',
    semester: 1,
    credits: 2,
    category: 'MAJOR',
    courseType: 'Major Core',
    isElective: false,
    isActive: true,
    syllabusPageRef: 'FY PDF pp. 4, 22–23',
    description: 'Official SPPU F.Y.B.Sc. (IT) Semester I Major Core theory course: Fundamentals of Cloud Computing (2 Credits, 2 hrs/week).',
    teachingScheme: { lecturesPerWeek: 2, credits: 2 },
    examinationScheme: { internalMarks: 15, externalMarks: 35, totalMarks: 50 },
    prerequisites: ['Programming Skills, Familiarity with Operating System and Databases, Basics of Networking Security'],
    courseObjectives: [
      'To study cloud computing concepts, technologies, architecture and applications.',
      'To understand issues in application deployment and implementations in cloud environment.',
      'To learn recent trends in cloud computing.'
    ],
    courseOutcomes: [
      'Explain the core issues in cloud computing such as security, privacy, and interoperability.',
      'Compare and contrast various cloud services',
      'Choose the appropriate technologies and approaches for the given application.'
    ],
    referenceBooks: [
      'Srinivasan, J. Suresh, "Cloud Computing: A Practical Approach for Learning and Implementation", Pearson, ISBN: 978-81-317-7651-3',
      'Rajkumar Buyya, Christian Vecchiola, S. Thamarai Selvi, "Mastering Cloud Computing", McGraw Hill Education, ISBN-13: 978-1-25-902995-0',
      'Cloud Computing: Principles and Paradigms, Editors, Rajkumar Buyya, James Broberg, Andrzej M. Goscinski, Wiley, 2011.',
      'Enterprise Cloud Computing - Technology, Architecture, Applications, Gautam Shroff, Cambridge University Press, 2010.',
      'Cloud Computing Bible, Barrie Sosinsky, Wiley-India, 2010.',
      'Cloud Security: A Comprehensive Guide to Secure Cloud Computing, Ronald L. Krutz, Russell Dean Vines, Wiley-India, 2010.',
      'Cloud Computing: Technologies and Strategies of the Ubiquitous Data Center, Brian J. S. Chee and Curtis Franklin.',
      'Microsoft Azure: Planning, Deploying, and Managing Your Data Center in the Cloud, Anthony Puca, Mike Manning, Marshal Copeland, Julian Soh, David Gollob.'
    ],
    onlineMaterial: [
      'https://openlibrary.org/',
      'https://nlist.inflibnet.ac.in/',
      'https://archive.org/'
    ]
  },
  {
    id: 'sub-fy-oe101it',
    code: 'OE101IT',
    name: 'MS Office Automation',
    academicYear: 'FY B.Sc. IT',
    implementationYear: '2024-2025',
    academicYearPattern: '2024-2025',
    semester: 1,
    credits: 2,
    category: 'GE/OE',
    courseType: 'GE/OE',
    isElective: false,
    isActive: true,
    syllabusPageRef: 'FY PDF pp. 4, 27–29',
    description: 'Official SPPU F.Y.B.Sc. (IT) Semester I GE/OE theory course: MS Office Automation (2 Credits, 2 hrs/week).',
    teachingScheme: { lecturesPerWeek: 2, credits: 2 },
    examinationScheme: { internalMarks: 15, externalMarks: 35, totalMarks: 50 },
    prerequisites: ['Knowledge of using Personal Computers, Input and output devices'],
    courseObjectives: [
      'To familiarize the students with MS Windows Operating System',
      'To enable the students in crafting MS Word documents',
      'To enable the students to create Excel Spreadsheets',
      'To enable the students to create power point presentations'
    ],
    courseOutcomes: [
      'interact with Windows OS in command mode',
      'create, edit documents in MS Word, WordPad and Notepad',
      'create spreadsheet and accounting operations using basic and advanced concepts of MS Excel',
      'create Seminar Presentations using MS PowerPoint'
    ],
    referenceBooks: [
      'Office Automation A Complete Guide - 2020 Edition by Gerardus Blokdyk',
      'Office Automation Clerk Gifts by RMP Amazing Press House'
    ],
    onlineMaterial: [
      'https://www.javatpoint.com/ms-word-tutorial',
      'https://www.javatpoint.com/excel-tutorial',
      'https://www.javatpoint.com/powerpoint-tutorial',
      'https://www.javatpoint.com/internet',
      'https://www.tutorialspoint.com'
    ]
  },
  {
    id: 'sub-fy-sec101it',
    code: 'SEC101IT',
    name: 'Database Management System',
    academicYear: 'FY B.Sc. IT',
    implementationYear: '2024-2025',
    academicYearPattern: '2024-2025',
    semester: 1,
    credits: 2,
    category: 'SEC',
    courseType: 'SEC',
    isElective: false,
    isActive: true,
    syllabusPageRef: 'FY PDF pp. 4, 30–31',
    description: 'Official SPPU F.Y.B.Sc. (IT) Semester I SEC theory course: Database Management System (2 Credits, 2 hrs/week).',
    teachingScheme: { lecturesPerWeek: 2, credits: 2 },
    examinationScheme: { internalMarks: 15, externalMarks: 35, totalMarks: 50 },
    prerequisites: ['Knowledge of fundamental concepts and principles of organizing, storing, and retrieving data.'],
    courseObjectives: [
      'To understand Database Management System conceptually.',
      'To understand how user requirements can be mapped to schemas.',
      'To introduce core principles and techniques required in the design and implementation of database systems.',
      'To become skilled at how to organize, maintain and retrieve - efficiently and effectively information from a DBMS.'
    ],
    courseOutcomes: [
      'Take the most important responsibility as a Database Administrator.',
      'Design an Entity-Relationship model from a realistic problem specification.',
      'Improve the database design by applying normalization techniques to normalize the database.',
      'Formulate SQL queries on database.'
    ],
    referenceBooks: [
      'Henry F. Korth, Abraham Silberschatz, S. Sudarshan, "Database System Concepts", Tata McGraw-Hill Education',
      'Raghu Ramakrishnan and Johannes Gehrke, "Database Management Systems", McGraw-Hill',
      'Beginning Databases with PostgreSQL: From Novice to Professional, Richard Stones, Neil Matthew, ISBN: 9781590594780, Apress',
      'NoSQL Distilled: A Brief Guide to the Emerging World of Polyglot Persistence by Pramod J. Sadalage, Martin Fowler',
      'An Introduction to Cloud Databases by Vlad Vlasceanu, Wendy A. Neu, Andy Oram, Sam Alapati',
      'Big Data: Concepts, Technology and Architecture, Balamarugan Balusamy, Nandhini Abirami R, Seifedine Kadry and Amir Gandomi.'
    ],
    onlineMaterial: [
      'https://www.w3schools.com/postgresql/',
      'https://www.geeksforgeeks.org/dbms/'
    ]
  },

  // ==========================================================
  // FY B.Sc. IT — SEMESTER II (Academic Year 2024-2025)
  // ==========================================================
  {
    id: 'sub-fy-it151mj',
    code: 'IT151MJ',
    name: 'Advanced Python',
    academicYear: 'FY B.Sc. IT',
    implementationYear: '2024-2025',
    academicYearPattern: '2024-2025',
    semester: 2,
    credits: 2,
    category: 'MAJOR',
    courseType: 'Major Core',
    isElective: false,
    isActive: true,
    syllabusPageRef: 'FY PDF pp. 5, 33–34',
    description: 'Official SPPU F.Y.B.Sc. (IT) Semester II Major Core theory course: Advanced Python (2 Credits, 2 hrs/week).',
    teachingScheme: { lecturesPerWeek: 2, credits: 2 },
    examinationScheme: { internalMarks: 15, externalMarks: 35, totalMarks: 50 },
    prerequisites: ['Problem solving with Python'],
    courseObjectives: [
      'To learn how to write loops and decision statements in Python.',
      'To define the structure and components of a Python program.',
      'To learn GUI programming.',
      'To learn the Advanced of Python language.',
      "Python's threading module provides mechanisms for parallel execution, making it suitable for tasks that can benefit from concurrency."
    ],
    courseOutcomes: [
      'Demonstration of more advanced topics like object-oriented programming, modules, files handling, and exception handling.',
      'Build basic programs using fundamental programming constructs like variables, conditional logic, looping, and functions.',
      "The fundamental programming skills they'll learn in this course are transferrable between programming languages and problem domains.",
      'To handle abnormal termination of a program using exception handling.'
    ],
    referenceBooks: [
      'Kenneth A. Lambert, The Fundamentals of Python: First Programs, 2011, Cengage Learning, ISBN: 978-1111822705',
      'Programming through Python, M. T Savaliya, R. K. Maurya, G M Magar, Revised Edition, Sybgen Learning India, 2020',
      'Paul Gries, Jennifer Campbell, Jason Montojo, Practical Programming: An Introduction to Computer Science Using Python 3, Pragmatic Bookshelf, 3rd Edition, 2018'
    ],
    onlineMaterial: [
      'https://www.geeksforgeeks.org/advanced-python-tutorials/',
      'https://realpython.com/tutorials/advanced/',
      'https://www.scaler.com/topics/python/'
    ]
  },
  {
    id: 'sub-fy-it153mj',
    code: 'IT153MJ',
    name: 'Advanced Networking',
    academicYear: 'FY B.Sc. IT',
    implementationYear: '2024-2025',
    academicYearPattern: '2024-2025',
    semester: 2,
    credits: 2,
    category: 'MAJOR',
    courseType: 'Major Core',
    isElective: false,
    isActive: true,
    syllabusPageRef: 'FY PDF pp. 5, 38',
    description: 'Official SPPU F.Y.B.Sc. (IT) Semester II Major Core theory course: Advanced Networking (2 Credits, 2 hrs/week).',
    teachingScheme: { lecturesPerWeek: 2, credits: 2 },
    examinationScheme: { internalMarks: 15, externalMarks: 35, totalMarks: 50 },
    prerequisites: [],
    courseObjectives: [
      'To understand basic understanding and application of complex networking concepts, technologies, and protocols.',
      'Student will demonstrate understanding in: Internet Protocol and Routing in the Internet.'
    ],
    courseOutcomes: [
      'Understand the Internet Protocol, Routing Protocol.',
      'Explore protocols at application layer.',
      'Analyze the fundamentals concepts of computer security and network security.'
    ],
    referenceBooks: [
      'TCP / IP Protocol Suite Fourth Edition – Behrouz A. Forouzan',
      'Computer Networks Fourth Edition – Andrew Tanenbaum',
      'Cryptography & Network Security – William Stallings'
    ],
    onlineMaterial: []
  },
  {
    id: 'sub-fy-it155mj',
    code: 'IT155MJ',
    name: 'Cloud Computing Architecture and Design',
    academicYear: 'FY B.Sc. IT',
    implementationYear: '2024-2025',
    academicYearPattern: '2024-2025',
    semester: 2,
    credits: 2,
    category: 'MAJOR',
    courseType: 'Major Core',
    isElective: false,
    isActive: true,
    syllabusPageRef: 'FY PDF pp. 5, 41–42',
    description: 'Official SPPU F.Y.B.Sc. (IT) Semester II Major Core theory course: Cloud Computing Architecture and Design (2 Credits, 2 hrs/week).',
    teachingScheme: { lecturesPerWeek: 2, credits: 2 },
    examinationScheme: { internalMarks: 15, externalMarks: 35, totalMarks: 50 },
    prerequisites: ['To start learning cloud computing one should have better knowledge in Virtualization concepts, operating system, Networking, and coding skills'],
    courseObjectives: [
      'To study cloud computing concepts, technologies, and architectures.',
      'Get understanding of Cloud Data center Infrastructure framework',
      'Understand components which help achieve cloud infrastructure',
      'To understand the implementation of Virtualization in Cloud Computing.',
      'To learn the application and security of cloud computing.',
      'To study risk management in cloud computing.',
      'To understand the advanced technologies and recent trends in cloud computing'
    ],
    courseOutcomes: [
      'Identify the architecture, infrastructure and delivery models of cloud computing',
      'Apply suitable virtualization concept.',
      'Choose the appropriate cloud player, Programming Models and approach.',
      'Address the core issues of cloud computing such as security, privacy and interoperability and design Cloud Services and Set a private cloud',
      'Understand the different Cloud Computing environment.'
    ],
    referenceBooks: [
      'Cloud Computing Bible, Barrie Sosinsky, Wiley-India, 2010.',
      'Cloud Security: A Comprehensive Guide to Secure Cloud Computing, Ronald L. Krutz, Russell Dean Vines, Wiley-India, 2010.',
      'Microsoft Azure: Planning, Deploying, and Managing Your Data Center in the Cloud, Anthony Puca, Mike Manning, Marshal Copeland, Julian Soh, David Gollob.',
      'Cloud Computing: Concepts, Technology & Architecture (The Prentice Hall Service Technology Series from Thomas Erl) by Thomas Erl',
      'Architecting the Cloud: Design Decisions for Cloud Computing Service Models (SaaS, PaaS, and IaaS) by Michael J. Kavis',
      'Mastering Citrix XenServer by Martez Reed',
      'VMware vSphere 5.5 or above official documentation'
    ],
    onlineMaterial: [
      'https://openlibrary.org/',
      'https://nlist.inflibnet.ac.in/',
      'https://archive.org/',
      'https://books.google.co.in/',
      'https://en.wikibooks.org/wiki/Main_Page'
    ]
  },
  {
    id: 'sub-fy-oe151it',
    code: 'OE151IT',
    name: 'Introduction to Google Apps',
    academicYear: 'FY B.Sc. IT',
    implementationYear: '2024-2025',
    academicYearPattern: '2024-2025',
    semester: 2,
    credits: 2,
    category: 'GE/OE',
    courseType: 'GE/OE Elective',
    isElective: true,
    electiveGroup: 'FY-SEM2-GEOE',
    electiveChoiceLabel: 'Elective Option 1 of 2 (OR OE152IT: Tally Prime)',
    isActive: true,
    syllabusPageRef: 'FY PDF pp. 5, 45–46',
    description: 'Official SPPU F.Y.B.Sc. (IT) Semester II GE/OE Elective Option 1 (OR OE152IT Tally Prime): Introduction to Google Apps (2 Credits, 2 hrs/week).',
    teachingScheme: { lecturesPerWeek: 2, credits: 2 },
    examinationScheme: { internalMarks: 15, externalMarks: 35, totalMarks: 50 },
    prerequisites: [
      'Basic knowledge of Computer concepts is assumed.',
      'Knowledge of Computer as operational tool is required.',
      'Knowledge of Internet is required'
    ],
    courseObjectives: [
      'To introduce the foundations of various Google tools.',
      'To develop the ability to analyses and use the tools effectively'
    ],
    courseOutcomes: [
      'Use the google tools for the day to day life',
      'Explore various applications available in the google tools.',
      'Develop the skills to implement the skills available in the google tools.'
    ],
    referenceBooks: [
      'Complete Beginners guide to Google Apps Script by Daniel Lawrie.',
      'Google Apps made easy by James Bernstein',
      'My Google Apps by Sherry Kinkoph Gunter'
    ],
    onlineMaterial: []
  },
  {
    id: 'sub-fy-oe152it',
    code: 'OE152IT',
    name: 'Tally Prime',
    academicYear: 'FY B.Sc. IT',
    implementationYear: '2024-2025',
    academicYearPattern: '2024-2025',
    semester: 2,
    credits: 2,
    category: 'GE/OE',
    courseType: 'GE/OE Elective',
    isElective: true,
    electiveGroup: 'FY-SEM2-GEOE',
    electiveChoiceLabel: 'Elective Option 2 of 2 (OR OE151IT: Introduction to Google Apps)',
    isActive: true,
    syllabusPageRef: 'FY PDF pp. 5, 47',
    description: 'Official SPPU F.Y.B.Sc. (IT) Semester II GE/OE Elective Option 2 (OR OE151IT Introduction to Google Apps): Tally Prime (2 Credits, 2 hrs/week). Note: Official SPPU syllabus sheet (p. 47) specifies Objectives, Outcomes, and 8 Practical Assignments with no separate theory chapters.',
    teachingScheme: { lecturesPerWeek: 2, credits: 2 },
    examinationScheme: { internalMarks: 15, externalMarks: 35, totalMarks: 50 },
    prerequisites: ['Help.tallysolutions.com'],
    courseObjectives: [
      'To understand Fundamentals of Accounts',
      'To study Basic Principles of Accounts (Golden Principles of Accountancy)',
      'To study Ledger, Transaction Entries.',
      'To understand the final effect of each transaction in Balance Sheet and Profit & Loss Accounts.'
    ],
    courseOutcomes: [
      'Create Ledgers in Tally Prime',
      'Pass the transaction Entries of Payment, Receipt, Contra, Sales, Purchase',
      'Pass the entries with automatic calculation of GST.',
      'Maintain Accounts only and Accounts with Inventory'
    ],
    referenceBooks: [],
    onlineMaterial: ['Help.tallysolutions.com']
  }
];

export const FY_CHAPTERS: Chapter[] = [
  // ================= IT101MJ (5 chapters) =================
  makeChapter({
    id: 'chap-fy-it101mj-1',
    subjectId: 'sub-fy-it101mj',
    chapterNumber: 1,
    unitLabel: 'Chapter 1',
    title: 'Problem Solving using Computer',
    hours: '5 hours',
    estimatedHours: 5,
    topics: [
      {
        code: '1.1',
        title: 'Problem Solving',
        subtopics: ['General Problem-Solving Concepts', 'Problem solving using computers', 'Problem solving steps']
      },
      {
        code: '1.2',
        title: 'Program Design Tools',
        subtopics: [
          'Algorithms',
          'Flowcharts and Pseudo-codes',
          'implementation of algorithms',
          'algorithmic problem solving',
          'simple strategies for developing algorithms (iteration, recursion)',
          'Illustrative problems: find minimum/maximum in a list, searching, etc.'
        ]
      },
      {
        code: '1.3',
        title: 'The Python Programming Language',
        subtopics: ['Installation', 'History', 'versions', 'features', 'Applications']
      }
    ]
  }),
  makeChapter({
    id: 'chap-fy-it101mj-2',
    subjectId: 'sub-fy-it101mj',
    chapterNumber: 2,
    unitLabel: 'Chapter 2',
    title: 'Basics of Python Programming',
    hours: '8 hours',
    estimatedHours: 8,
    topics: [
      {
        code: '2.1',
        title: 'The Python programming environment, Basic Syntax, Writing and executing a Python program, Comments, Keywords and identifiers, Data types and Variables, Getting and setting the data type, Constants',
        subtopics: []
      },
      {
        code: '2.2',
        title: 'Lines and indentation, Input/output with print and input, Command line arguments',
        subtopics: []
      },
      {
        code: '2.3',
        title: 'Operators and expressions, Precedence of operators, type conversion',
        subtopics: []
      },
      {
        title: 'Strings',
        subtopics: ['declaration', 'manipulation', 'special operations', 'escape character', 'string formatting']
      }
    ]
  }),
  makeChapter({
    id: 'chap-fy-it101mj-3',
    subjectId: 'sub-fy-it101mj',
    chapterNumber: 3,
    unitLabel: 'Chapter 3',
    title: 'Control Statements and Functions',
    hours: '8 hours',
    estimatedHours: 8,
    topics: [
      {
        code: '3.1',
        title: 'Conditional Statements',
        subtopics: ['if', 'if-else', 'nested if', 'if-elif-else statements']
      },
      {
        code: '3.2',
        title: 'Looping',
        subtopics: ['for', 'while', 'nested loops', 'the break, continue, pass, else statement used with loops', 'Understanding and using Ranges']
      },
      {
        code: '3.3',
        title: 'Functions',
        subtopics: ['Need for functions', 'Function: definition, call, variable scope and lifetime, the return statement, passing arguments, arbitrary arguments, keyword arguments']
      },
      {
        code: '3.4',
        title: 'default arguments, recursion, Lambda or anonymous function',
        subtopics: []
      }
    ]
  }),
  makeChapter({
    id: 'chap-fy-it101mj-4',
    subjectId: 'sub-fy-it101mj',
    chapterNumber: 4,
    unitLabel: 'Chapter 4',
    title: 'Built-in structures',
    hours: '5 hours',
    estimatedHours: 5,
    topics: [
      {
        code: '4.1',
        title: 'List',
        subtopics: ['Concept', 'creating and accessing elements', 'traversing a List', 'List operations: modifying, adding, deleting items', 'Built-in List functions', 'List comprehension and slicing']
      },
      {
        code: '4.2',
        title: 'Tuple',
        subtopics: ['Concept', 'Creating and Accessing a tuple', 'Basic tuples operations', 'unpacking a tuple', 'Concatenation', 'Repetition', 'in Operator', 'Iteration', 'Built-in tuple functions', 'indexing', 'slicing']
      },
      {
        code: '4.3',
        title: 'Dictionary',
        subtopics: ['Concept', 'Creating and Accessing dictionary elements', 'Updating Dictionary', 'Deleting Elements from Dictionary', 'Properties of Dictionary keys', 'Operations in Dictionary', 'Built-In Dictionary Functions', 'Built-in Dictionary Methods']
      },
      {
        code: '4.4',
        title: 'Set',
        subtopics: ['Concept', 'set operations (Adding, Union, intersection)', 'working with sets']
      }
    ]
  }),
  makeChapter({
    id: 'chap-fy-it101mj-5',
    subjectId: 'sub-fy-it101mj',
    chapterNumber: 5,
    unitLabel: 'Chapter 5',
    title: 'Files & Modules',
    hours: '4 hours',
    estimatedHours: 4,
    topics: [
      {
        code: '5.1',
        title: 'Files',
        subtopics: ['Introduction', 'File path', 'Types of files', 'Opening and Closing files', 'Reading and Writing files']
      },
      {
        code: '5.2',
        title: 'Introduction to modules, standard library modules, Importing modules in python program, using the dir()',
        subtopics: []
      },
      {
        code: '5.3',
        title: 'Working with Random Modules. E.g. - time, date time, calendar, sys, etc.',
        subtopics: []
      }
    ]
  }),

  // ================= IT103MJ (4 chapters) =================
  makeChapter({
    id: 'chap-fy-it103mj-1',
    subjectId: 'sub-fy-it103mj',
    chapterNumber: 1,
    unitLabel: 'Chapter 1',
    title: 'Introduction to Networking Fundamentals',
    hours: '09 Hours',
    estimatedHours: 9,
    topics: [
      { code: '1.1', title: 'Beginnings of Networking and data communication, ARPnet', subtopics: [] },
      { code: '1.2', title: 'Understanding Network Basics (N/W Components, N/W Device Roles)', subtopics: [] },
      { code: '1.3', title: 'Network Topologies', subtopics: ['Bus', 'Ring', 'Star and Mesh Topologies'] },
      { code: '1.4', title: 'Transmission Modes (Simplex, Half Duplex, Full Duplex)', subtopics: [] },
      { code: '1.5', title: 'Types of Computer Networks (PAN, LAN, MAN, WAN)', subtopics: [] },
      { code: '1.6', title: 'Network Architectures (Centralized, Decentralized and Distributed)', subtopics: [] },
      { code: '1.7', title: 'Difference between Internet, Intranet and Extranet', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-fy-it103mj-2',
    subjectId: 'sub-fy-it103mj',
    chapterNumber: 2,
    unitLabel: 'Chapter 2',
    title: 'Introduction to Physical Layer',
    hours: '07 Hours',
    estimatedHours: 7,
    topics: [
      { code: '2.1', title: 'Network Models', subtopics: ['TCP/IP protocol suite', 'OSI Model'] },
      { code: '2.2', title: 'Switching', subtopics: ['Packet, Message and Circuit Switching'] },
      { code: '2.3', title: 'Physical Layer', subtopics: ['Guided Transmission media: twisted pairs, coaxial cable, fiber optics', 'Wireless transmission'] },
      { code: '2.4', title: 'Analog and Digital signal, Analog to Digital transmission', subtopics: [] },
      { code: '2.5', title: 'Bandwidth utilization', subtopics: ['Multiplexing and Spectrum Spreading'] }
    ]
  }),
  makeChapter({
    id: 'chap-fy-it103mj-3',
    subjectId: 'sub-fy-it103mj',
    chapterNumber: 3,
    unitLabel: 'Chapter 3',
    title: 'Introduction to Data Link Layer',
    hours: '07 Hours',
    estimatedHours: 7,
    topics: [
      { code: '3.1', title: 'Function of data link layer', subtopics: [] },
      { code: '3.2', title: 'Data framing techniques', subtopics: ['Character Count', 'Character stuffing', 'Bit stuffing'] },
      { code: '3.3', title: 'Link layer addressing, Data Link layer design Issue', subtopics: [] },
      { code: '3.4', title: 'Error detection and correction', subtopics: ['Parity', 'Checksum'] },
      { code: '3.5', title: 'Elementary data link protocol', subtopics: ['Stop and wait', 'Sliding window protocol - Go back N: ARQ', 'Selective repeat ARQ'] },
      { code: '3.6', title: 'MAC Sublayer', subtopics: [] },
      { code: '3.7', title: 'Random Access Protocol', subtopics: ['ALOHA', 'CSMA', 'CSMA/CD', 'CSMA/CA'] },
      { code: '3.8', title: 'Data link layer devices', subtopics: ['Bridges', 'Switches'] }
    ]
  }),
  makeChapter({
    id: 'chap-fy-it103mj-4',
    subjectId: 'sub-fy-it103mj',
    chapterNumber: 4,
    unitLabel: 'Chapter 4',
    title: 'Network Layer',
    hours: '07 Hours',
    estimatedHours: 7,
    topics: [
      { code: '4.1', title: 'Function of network layer', subtopics: [] },
      { code: '4.2', title: 'Network service type', subtopics: ['virtual circuit and datagram'] },
      { code: '4.3', title: 'Routing algorithm', subtopics: ['shortest path routing', 'Flooding', 'Distance vector routing', 'Link state routing', 'hierarchical routing'] },
      { code: '4.4', title: 'Congestion control', subtopics: ['algorithm and congestion prevention policies'] },
      { code: '4.5', title: 'Internet protocols', subtopics: ['Ip frame format', 'IP addressing', 'subnets'] },
      { code: '4.6', title: 'Internet control protocols', subtopics: ['ICMP', 'ARP', 'DHCP'] },
      { code: '4.7', title: 'Internetworking', subtopics: ['network layer device - router'] }
    ]
  }),

  // ================= IT105MJ (6 chapters) =================
  makeChapter({
    id: 'chap-fy-it105mj-1',
    subjectId: 'sub-fy-it105mj',
    chapterNumber: 1,
    unitLabel: 'Chapter 1',
    title: 'Introduction to Cloud Computing',
    hours: '5 hours',
    estimatedHours: 5,
    topics: [
      { code: '1.1', title: 'Overview of Cloud', subtopics: [] },
      { code: '1.2', title: 'Layers and Types of Cloud', subtopics: [] },
      { code: '1.3', title: 'Desired Features of a Cloud', subtopics: [] },
      { code: '1.4', title: 'Benefits and Disadvantages of Cloud Computing', subtopics: [] },
      { code: '1.5', title: 'Cloud Infrastructure Management', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-fy-it105mj-2',
    subjectId: 'sub-fy-it105mj',
    chapterNumber: 2,
    unitLabel: 'Chapter 2',
    title: 'Abstraction and Virtualization',
    hours: '6 hours',
    estimatedHours: 6,
    topics: [
      { code: '2.1', title: 'Understanding Abstraction and Virtualization', subtopics: [] },
      { code: '2.2', title: 'Types of Virtualization', subtopics: [] },
      { code: '2.3', title: 'Advantages, Limitations of Virtualization', subtopics: [] },
      { code: '2.4', title: 'Load Balancing and Virtualization', subtopics: [] },
      { code: '2.5', title: 'Understanding Hypervisors – Virtual Machine types', subtopics: [] },
      { code: '2.6', title: 'Exploring PaaS - force.com', subtopics: [] },
      { code: '2.7', title: 'Exploring SaaS – salesforce.com', subtopics: [] },
      { code: '2.8', title: 'Exploring IaaS – Amazon EC2', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-fy-it105mj-3',
    subjectId: 'sub-fy-it105mj',
    chapterNumber: 3,
    unitLabel: 'Chapter 3',
    title: 'Programming Environment',
    hours: '6 hours',
    estimatedHours: 6,
    topics: [
      { code: '3.1', title: 'Features of Cloud Computing, Grid Computing', subtopics: [] },
      { code: '3.2', title: 'Difference between Cloud Computing and Grid Computing', subtopics: [] },
      { code: '3.3', title: 'Programming Support of Google App Engine', subtopics: [] },
      { code: '3.4', title: 'Programming on Amazon AWS', subtopics: [] },
      { code: '3.5', title: 'Microsoft Azure', subtopics: [] },
      { code: '3.6', title: 'Emerging Cloud Software Environments', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-fy-it105mj-4',
    subjectId: 'sub-fy-it105mj',
    chapterNumber: 4,
    unitLabel: 'Chapter 4',
    title: 'Cloud Platforms and Cloud Applications',
    hours: '6 hours',
    estimatedHours: 6,
    topics: [
      {
        code: '4.1',
        title: 'Amazon Web Services (AWS)',
        subtopics: ['Amazon Web Services and Components', 'Amazon Simple DB', 'Elastic Cloud Computing (EC2)', 'Amazon Storage System', 'Amazon Database services (Dynamo DB)']
      },
      {
        code: '4.2',
        title: 'Microsoft Cloud Services',
        subtopics: ['Azure core concepts', 'SQL Azure']
      },
      { code: '4.3', title: 'Microsoft Cloud Services', subtopics: [] },
      { code: '4.4', title: 'Google Cloud Applications', subtopics: [] },
      { code: '4.5', title: 'Amazon Cloud Services', subtopics: [] },
      { code: '4.6', title: 'Cloud Applications', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-fy-it105mj-5',
    subjectId: 'sub-fy-it105mj',
    chapterNumber: 5,
    unitLabel: 'Chapter 5',
    title: 'Security in Cloud Computing',
    hours: '02 hours',
    estimatedHours: 2,
    topics: [
      {
        code: '5.1',
        title: 'Risks in Cloud Computing',
        subtopics: ['Risk Management', 'Types of Risks in Cloud Computing']
      },
      {
        code: '5.2',
        title: 'Cloud Security Services',
        subtopics: ['Confidentiality, Integrity and Availability', 'Security Authorization']
      },
      { code: '5.3', title: 'Challenges in the Cloud, Security Issues in Cloud Computing', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-fy-it105mj-6',
    subjectId: 'sub-fy-it105mj',
    chapterNumber: 6,
    unitLabel: 'Chapter 6',
    title: 'Emerging Trends in Cloud',
    hours: '05 hours',
    estimatedHours: 5,
    topics: [
      { code: '6.1', title: 'Future Trends in cloud Computing', subtopics: ['Mobile Cloud'] },
      { code: '6.2', title: 'Multi-Cloud Vs Omni-Cloud', subtopics: [] },
      { code: '6.3', title: 'Integrated Blockchain technology', subtopics: [] },
      { code: '6.4', title: 'Cloud AI', subtopics: [] },
      { code: '6.5', title: 'Intelligent SaaS', subtopics: [] }
    ]
  }),

  // ================= OE101IT (5 chapters) =================
  makeChapter({
    id: 'chap-fy-oe101it-1',
    subjectId: 'sub-fy-oe101it',
    chapterNumber: 1,
    unitLabel: 'Chapter 1',
    title: 'Introduction to MS Windows Operating System',
    hours: '06 hours',
    estimatedHours: 6,
    topics: [
      { code: '1.1', title: 'What is Operating System (OS)', subtopics: [] },
      { code: '1.2', title: 'Functions of OS', subtopics: [] },
      { code: '1.3', title: 'Types of OS', subtopics: [] },
      {
        code: '1.4',
        title: 'Types of User Interface',
        subtopics: [
          '1.4.1 CUI (Comma User Interface): DOS Commands',
          '1.4.2 GUI (Graphical User Interface): Desktop, Types of Menus, Icons, Dialog Boxes, Task bar etc'
        ]
      },
      { code: '1.5', title: 'Working with WordPad and Notepads', subtopics: [] },
      { code: '1.6', title: 'Creating and editing images with MS Paint', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-fy-oe101it-2',
    subjectId: 'sub-fy-oe101it',
    chapterNumber: 2,
    unitLabel: 'Chapter 2',
    title: 'MS Office Application I : MS Word',
    hours: '06 hours',
    estimatedHours: 6,
    topics: [
      {
        code: '2.1',
        title: 'Working with Documents',
        subtopics: ['Opening & Saving files', 'Editing text documents', 'Inserting, Deleting, Cut, Copy, Paste, Undo, Redo, Find, Search, Replace', 'Converting files to different formats', 'Importing & Exporting documents']
      },
      {
        code: '2.2',
        title: 'Formatting Documents',
        subtopics: ['Formatting page & setting Margins', 'Setting Font styles', 'Font selection - style, size, colour etc', 'Type face - Bold, Italic, Underline, Case settings, Highlighting, Special symbols', 'Setting Paragraph style, Alignments, Indents, Line Space, Margins, Bullets & Numbering']
      },
      {
        code: '2.3',
        title: 'Setting Page style',
        subtopics: ['Formatting Page, Page tab, Margins, Layout settings, Paper tray, Border & Shading, Columns, Header & footer', 'Setting Footnotes & end notes – Shortcut Keys', 'Inserting manual page break, Column break and line break, Page Numbering']
      },
      {
        code: '2.4',
        title: 'Creating Tables',
        subtopics: ['Table settings', 'Borders', 'Alignments', 'Insertion, deletion, Merging, Splitting']
      },
      {
        code: '2.5',
        title: 'MS Word Tools',
        subtopics: ['Word Completion', 'Spell Checks', 'Mail merge']
      }
    ]
  }),
  makeChapter({
    id: 'chap-fy-oe101it-3',
    subjectId: 'sub-fy-oe101it',
    chapterNumber: 3,
    unitLabel: 'Chapter 3',
    title: 'MS Office Application II : MS Excel',
    hours: '08 hours',
    estimatedHours: 8,
    topics: [
      { code: '3.1', title: 'Spread Sheet & its Applications', subtopics: [] },
      {
        code: '3.2',
        title: 'Working with Spreadsheets',
        subtopics: ['opening, Saving files', 'Spread sheet addressing - Rows, Columns & Cells', 'Referring Cells & Selecting Cells', 'Shortcut Keys', 'setting Margins']
      },
      {
        code: '3.3',
        title: 'Entering & Deleting Data',
        subtopics: ['Entering data, Cut, Copy, Paste, Undo, Redo', 'Filling Continuous rows, columns', 'Highlighting values, Find, Search & replace', 'Inserting Data, Insert Cells, Column, rows & sheets', 'Symbols, Data from external files, Frames, Clipart, Pictures, Files etc']
      },
      {
        code: '3.4',
        title: 'Setting Formula',
        subtopics: ['finding total in a column or row', 'Mathematical operations (Addition, Subtraction, Multiplication, Division, Exponentiation)', 'Using other Formulae']
      },
      {
        code: '3.5',
        title: 'Formatting Spreadsheets',
        subtopics: ['Labeling columns & rows', 'Formatting - Cell, row, column & Sheet', 'Category - Alignment, Font, Border & Shading', 'Hiding/ Locking Cells, Anchoring objects', 'Formatting layout for Graphics, Clipart etc.', 'Worksheet Row & Column Headers, Sheet Name, Row height & Column width, Visibility - Row, Column, Sheet, Security', 'Sheet Formatting & style, Sheet background, Colour etc, Borders & Shading – Shortcut keys']
      },
      {
        code: '3.6',
        title: 'MS Excel basic and Advanced tools',
        subtopics: ['Creating Charts', 'Sorting', 'Filtering', 'Validation', 'Consolidation', 'Subtotal', 'Commonly used inbuilt Functions (Date Time Functions, Mathematical Functions, Statistical Functions)']
      }
    ]
  }),
  makeChapter({
    id: 'chap-fy-oe101it-4',
    subjectId: 'sub-fy-oe101it',
    chapterNumber: 4,
    unitLabel: 'Chapter 4',
    title: 'MS Office Application III : MS Power Point',
    hours: '06 hours',
    estimatedHours: 6,
    topics: [
      {
        code: '1.1',
        title: 'Introduction to presentation',
        subtopics: ['Opening new presentation', 'Different presentation templates', 'Setting backgrounds', 'Selecting presentation layouts']
      },
      {
        code: '1.2',
        title: 'Creating a presentation - Setting Presentation style, Adding text to the Presentation',
        subtopics: []
      },
      {
        code: '1.3',
        title: 'Formatting a Presentation',
        subtopics: ['Adding style, Colour, gradient fills', 'Arranging objects, Adding Header & Footer, Slide Background, Slide layout', 'Adding Graphics to the Presentation - Inserting pictures, movies, tables etc into presentation, Drawing Pictures using Draw']
      },
      {
        code: '1.4',
        title: 'Adding Effects to the Presentation',
        subtopics: ['Setting Animation & transition effect', 'Printing Handouts', 'Generating Standalone Presentation viewer']
      }
    ]
  }),
  makeChapter({
    id: 'chap-fy-oe101it-5',
    subjectId: 'sub-fy-oe101it',
    chapterNumber: 5,
    unitLabel: 'Chapter 5',
    title: 'Introduction to Internet and Applications',
    hours: '04 hours',
    estimatedHours: 4,
    topics: [
      { code: '5.1', title: 'Definition and History of Internet', subtopics: [] },
      { code: '5.2', title: 'Uses, Advantages and disadvantages of Internet', subtopics: [] },
      { code: '5.3', title: 'Browsers and its types', subtopics: [] },
      {
        code: '5.4',
        title: 'Introduction to various google applications',
        subtopics: ['Google Forms', 'Google Class Room', 'Google Meet', 'Google Docs', 'Google Sheets', 'Google Slides']
      }
    ]
  }),

  // ================= SEC101IT (4 chapters) =================
  makeChapter({
    id: 'chap-fy-sec101it-1',
    subjectId: 'sub-fy-sec101it',
    chapterNumber: 1,
    unitLabel: 'Chapter 1',
    title: 'Introduction to DBMS',
    hours: '4 hours',
    estimatedHours: 4,
    topics: [
      { code: '1.1', title: 'Introduction to Data, Database and Database Management System(DBMS)', subtopics: [] },
      { code: '1.2', title: 'File System Vs DBMS', subtopics: [] },
      { code: '1.3', title: 'Structure of DBMS', subtopics: [] },
      { code: '1.4', title: 'DBMS users and their roles', subtopics: [] },
      { code: '1.5', title: 'Levels of abstraction and Data independence', subtopics: [] },
      { code: '1.6', title: 'Advantages and Disadvantages of DBMS', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-fy-sec101it-2',
    subjectId: 'sub-fy-sec101it',
    chapterNumber: 2,
    unitLabel: 'Chapter 2',
    title: 'Database Design and Normalization',
    hours: '8 hours',
    estimatedHours: 8,
    topics: [
      { code: '2.1', title: 'Overview of DB design', subtopics: [] },
      { code: '2.2', title: 'Introduction to Data models (Hierarchical, Network, Relational)', subtopics: [] },
      { code: '2.3', title: 'E-R data model (Types of entities, attributes, relations, entity sets, relationship sets)', subtopics: [] },
      { code: '2.4', title: 'Extended features (Generalization, Specialization, Aggregation)', subtopics: [] },
      { code: '2.5', title: 'Structure of Relational Databases (table, row, column, attribute, key)', subtopics: [] },
      { code: '2.6', title: 'Concept of Normalization - Normal forms 1NF, 2NF, 3NF with Example, BCNF only definition', subtopics: [] },
      { code: '2.7', title: 'Case Studies', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-fy-sec101it-3',
    subjectId: 'sub-fy-sec101it',
    chapterNumber: 3,
    unitLabel: 'Chapter 3',
    title: 'SQL',
    hours: '14 hours',
    estimatedHours: 14,
    topics: [
      { code: '3.1', title: 'Introduction to SQL, Features, Advantages, Data types', subtopics: [] },
      { code: '3.2', title: 'Introduction to Database Languages (DDL, DML, DCL, TCL)', subtopics: [] },
      { code: '3.3', title: 'DDL and DML commands with examples, DCL and TCL commands introduction', subtopics: [] },
      { code: '3.4', title: 'Constraints (Not Null, Unique, Check, Primary Key, Referential, Key)', subtopics: [] },
      { code: '3.5', title: 'Basic structure of SQL query, Nested Sub-queries', subtopics: [] },
      { code: '3.6', title: 'Set operations, Aggregate functions, Date functions, String functions, Logical operators, Range Searching, Pattern Matching, clause (distinct, order by, group by, having)', subtopics: [] },
      { code: '3.7', title: 'SQL mechanisms for joining relations (inner joins, outer joins and their types)', subtopics: [] },
      { code: '3.8', title: 'Views', subtopics: [] },
      { code: '3.9', title: 'Case Studies', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-fy-sec101it-4',
    subjectId: 'sub-fy-sec101it',
    chapterNumber: 4,
    unitLabel: 'Chapter 4',
    title: 'Introduction to Emerging Databases',
    hours: '4 hours',
    estimatedHours: 4,
    topics: [
      { code: '4.1', title: 'NoSQL databases (Introduction, Advantages and Disadvantages, Applications)', subtopics: [] },
      { code: '4.2', title: 'Cloud databases (Introduction, Advantages and Disadvantages, Applications)', subtopics: [] },
      { code: '4.3', title: 'Big data (Introduction, Advantages and Disadvantages, Applications)', subtopics: [] }
    ]
  }),

  // ================= IT151MJ (5 chapters, Sem II) =================
  makeChapter({
    id: 'chap-fy-it151mj-1',
    subjectId: 'sub-fy-it151mj',
    chapterNumber: 1,
    unitLabel: 'Chapter 1',
    title: 'Working with files',
    hours: '5 hours',
    estimatedHours: 5,
    topics: [
      {
        title: 'Working with files',
        subtopics: [
          'Files',
          'opening and closing a file',
          'working with text files containing strings',
          'knowing whether a file exists or not',
          'working with binary files',
          'with statement',
          'the seek() and tell() methods',
          'random accessing of binary files',
          'zipping and unzipping files',
          'working with directories',
          'running other programs from python program'
        ]
      }
    ]
  }),
  makeChapter({
    id: 'chap-fy-it151mj-2',
    subjectId: 'sub-fy-it151mj',
    chapterNumber: 2,
    unitLabel: 'Chapter 2',
    title: 'Regular expressions and Threads in python',
    hours: '8 hours',
    estimatedHours: 8,
    topics: [
      {
        title: 'Regular expressions',
        subtopics: [
          'What is a regular expression?',
          'sequence characters in regular expressions',
          'quantifiers in regular expressions',
          'special characters in regular expressions',
          'using regular expression on files'
        ]
      },
      {
        title: 'Threads in python',
        subtopics: [
          'Difference between process and thread',
          'types of threads',
          'benefits of threads',
          'creating threads',
          'single tasking and multitasking',
          'thread synchronization',
          'deadlock in threads',
          'daemon threads'
        ]
      }
    ]
  }),
  makeChapter({
    id: 'chap-fy-it151mj-3',
    subjectId: 'sub-fy-it151mj',
    chapterNumber: 3,
    unitLabel: 'Chapter 3',
    title: 'Classes and objects',
    hours: '5 hours',
    estimatedHours: 5,
    topics: [
      { title: 'Creating a class', subtopics: [] },
      { title: 'the self-variable', subtopics: [] },
      { title: 'types of variables', subtopics: [] },
      { title: 'namespaces', subtopics: [] },
      {
        title: 'types of methods',
        subtopics: ['instance methods', 'class methods', 'static methods']
      },
      { title: 'passing members of one class to another class', subtopics: [] },
      { title: 'inner classes', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-fy-it151mj-4',
    subjectId: 'sub-fy-it151mj',
    chapterNumber: 4,
    unitLabel: 'Chapter 4',
    title: 'Inheritance and polymorphism',
    hours: '8 hours',
    estimatedHours: 8,
    topics: [
      {
        title: 'Inheritance in python',
        subtopics: ['single inheritance', 'multilevel inheritance', 'hierarchical inheritance', 'multiple inheritance']
      },
      { title: 'constructors in inheritance', subtopics: [] },
      { title: 'overriding super class constructors and methods', subtopics: [] },
      { title: 'the super() method', subtopics: [] },
      { title: 'method resolution order (mro)', subtopics: [] },
      {
        title: 'polymorphism',
        subtopics: ['duck typing', 'operator overloading', 'method overloading', 'method overriding']
      }
    ]
  }),
  makeChapter({
    id: 'chap-fy-it151mj-5',
    subjectId: 'sub-fy-it151mj',
    chapterNumber: 5,
    unitLabel: 'Chapter 5',
    title: 'Graphical user interface',
    hours: '4 hours',
    estimatedHours: 4,
    topics: [
      { title: 'Creating a GUI in python', subtopics: [] },
      { title: 'Widget classes', subtopics: [] },
      { title: 'Working with Fonts and Colours', subtopics: [] },
      { title: 'working with Frames', subtopics: [] },
      { title: 'Layout manager', subtopics: [] },
      { title: 'Event handling', subtopics: [] }
    ]
  }),

  // ================= IT153MJ (4 chapters, Sem II) =================
  makeChapter({
    id: 'chap-fy-it153mj-1',
    subjectId: 'sub-fy-it153mj',
    chapterNumber: 1,
    unitLabel: 'Chapter 1',
    title: 'Introduction',
    hours: '07 Hours',
    estimatedHours: 7,
    topics: [
      { code: '1.1', title: 'Communication models', subtopics: ['OSI Overview', 'TCP/IP Overview'] },
      { code: '1.2', title: 'Communication protocol overview', subtopics: [] },
      { code: '1.3', title: 'Bridging and Switching Overview', subtopics: [] },
      { code: '1.4', title: 'Virtual Private Networks Overview', subtopics: [] },
      { code: '1.5', title: 'LAN, WAN Review', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-fy-it153mj-2',
    subjectId: 'sub-fy-it153mj',
    chapterNumber: 2,
    unitLabel: 'Chapter 2',
    title: 'TCP/IP Protocol Overview',
    hours: '09 Hours',
    estimatedHours: 9,
    topics: [
      { code: '2.1', title: 'Overview of IP Addressing - Architecture', subtopics: [] },
      { code: '2.2', title: 'Class of Address', subtopics: ['Example of Addressing', 'Special Addresses'] },
      { code: '2.3', title: 'Addressing and Networks', subtopics: [] },
      { code: '2.4', title: 'Introduction to Subnetting', subtopics: ['Simple Subnets', 'Complex subnets', 'Variable Length Subnets'] },
      { code: '2.5', title: 'IP Addressing Design', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-fy-it153mj-3',
    subjectId: 'sub-fy-it153mj',
    chapterNumber: 3,
    unitLabel: 'Chapter 3',
    title: 'Network Layer protocol',
    hours: '07 Hours',
    estimatedHours: 7,
    topics: [
      { code: '3.1', title: 'IP Addressing', subtopics: ['Address Space', 'Notations', 'Classfull addressing'] },
      { code: '3.2', title: 'Classless addressing, Network address Translation', subtopics: [] },
      { code: '3.3', title: 'Internet protocol', subtopics: ['Datagram format', 'fragmentation'] },
      { code: '3.4', title: 'ICMPv4', subtopics: ['Messaging', 'Debugging tools', 'ICMP checksum'] },
      { code: '3.5', title: 'Mobile IP', subtopics: ['Addresses', 'agents', 'three phases', 'inefficiency in Mobile IP'] }
    ]
  }),
  makeChapter({
    id: 'chap-fy-it153mj-4',
    subjectId: 'sub-fy-it153mj',
    chapterNumber: 4,
    unitLabel: 'Chapter 4',
    title: 'Next generation of IP',
    hours: '07 Hours',
    estimatedHours: 7,
    topics: [
      { code: '4.1', title: 'IPv6 Addressing', subtopics: ['Representation', 'address space', 'address space allocation'] },
      { code: '4.2', title: 'Transition from IPv4 to IPv6', subtopics: ['Dual stack', 'Tunneling', 'Header Translation'] },
      { code: '4.3', title: 'IPv6 packet format', subtopics: [] }
    ]
  }),

  // ================= IT155MJ (4 chapters, Sem II) =================
  makeChapter({
    id: 'chap-fy-it155mj-1',
    subjectId: 'sub-fy-it155mj',
    chapterNumber: 1,
    unitLabel: 'Chapter 1',
    title: 'Cloud computing architecture and design',
    hours: '10 hours',
    estimatedHours: 10,
    topics: [
      { code: '1.1', title: 'Virtual data center concepts.', subtopics: [] },
      { code: '1.2', title: 'Cloud data center concepts.', subtopics: [] },
      { code: '1.3', title: 'Cloud data center building blocks, like cloud virtualization, cloud networking, cloud storage, cloud database, Cloud self service portal.', subtopics: [] },
      { code: '1.4', title: 'Cloud management software introduction – Openstack, Cloudstack, Microsoft system center, VMware cloud management software.', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-fy-it155mj-2',
    subjectId: 'sub-fy-it155mj',
    chapterNumber: 2,
    unitLabel: 'Chapter 2',
    title: 'Hybrid cloud architecture',
    hours: '10 hours',
    estimatedHours: 10,
    topics: [
      {
        code: '2.1',
        title: 'Cloud Deployment Models',
        subtopics: ['Public Cloud', 'Private Cloud', 'Community Cloud', 'Hybrid Cloud']
      },
      {
        code: '2.2',
        title: 'Hybrid cloud architecture',
        subtopics: ['on-premise to public cloud (hybrid architecture)', 'AWS and Google cloud (hybrid architecture)', 'Connecting multi clouds', 'Multi cloud management concepts (discuss software like manage IQ)']
      },
      {
        code: '2.3',
        title: 'Docker',
        subtopics: ['Docker concepts', 'docker and virtualization differences', 'docker hub', 'docker networking', 'docker volume', 'docker image', 'docker compose', 'docker swarm', 'docker enterprise edition']
      }
    ]
  }),
  makeChapter({
    id: 'chap-fy-it155mj-3',
    subjectId: 'sub-fy-it155mj',
    chapterNumber: 3,
    unitLabel: 'Chapter 3',
    title: 'Implementing Cloud Solutions',
    hours: '5 hours',
    estimatedHours: 5,
    topics: [
      {
        code: '3.1',
        title: 'Cloud Services',
        subtopics: ['Software as a service (SaaS)', 'Platform as a service (PaaS)', 'Infrastructure as a service (IaaS)']
      },
      {
        code: '3.2',
        title: 'Cloud Service Implementation',
        subtopics: ['Setting Up Cloud Environments', 'Managing Resources and Services', 'Automation And Orchestration']
      },
      {
        code: '3.3',
        title: 'Cloud Application Development',
        subtopics: ['Cloud-Native Application Design', 'DevOps and CI/CD in the Cloud', 'Microservices And Serverless Architectures']
      }
    ]
  }),
  makeChapter({
    id: 'chap-fy-it155mj-4',
    subjectId: 'sub-fy-it155mj',
    chapterNumber: 4,
    unitLabel: 'Chapter 4',
    title: 'Security and SLA Management',
    hours: '5 hours',
    estimatedHours: 5,
    topics: [
      { code: '4.1', title: 'Data in cloud, and how much security is required, responsibilities of each service model, Security strategies areas of focus on security', subtopics: [] },
      { code: '4.2', title: "Define SLA's and factors that impact SLA.", subtopics: [] }
    ]
  }),

  // ================= OE151IT (5 chapters, Sem II) =================
  makeChapter({
    id: 'chap-fy-oe151it-1',
    subjectId: 'sub-fy-oe151it',
    chapterNumber: 1,
    unitLabel: 'Chapter 1',
    title: 'Gmail',
    hours: '2 Hrs',
    estimatedHours: 2,
    topics: [
      { code: '1.1', title: 'Configuring an E-mail Account', subtopics: [] },
      { code: '1.2', title: 'Composing and Sending Mail', subtopics: [] },
      { code: '1.3', title: 'Receiving, Replying to and Forwarding Mail', subtopics: [] },
      { code: '1.4', title: 'Attachments to email', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-fy-oe151it-2',
    subjectId: 'sub-fy-oe151it',
    chapterNumber: 2,
    unitLabel: 'Chapter 2',
    title: 'Google Drive',
    hours: '3 Hrs',
    estimatedHours: 3,
    topics: [
      { code: '2.1', title: 'Opening the Drive', subtopics: [] },
      { code: '2.2', title: 'Creating folders, google docs, google sheets, google slides', subtopics: [] },
      { code: '2.3', title: 'Managing Files and folders', subtopics: [] },
      { code: '2.4', title: 'Sharing files and folders and managing permissions', subtopics: [] },
      { code: '2.5', title: 'Downloading the files and folders', subtopics: [] },
      { code: '2.6', title: 'Uploading files and folders', subtopics: [] },
      { code: '2.7', title: 'Printing files', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-fy-oe151it-3',
    subjectId: 'sub-fy-oe151it',
    chapterNumber: 3,
    unitLabel: 'Chapter 3',
    title: 'Google Docs, Sheets and Slides',
    hours: '8 Hrs',
    estimatedHours: 8,
    topics: [
      { code: '3.1', title: 'Creating Google docs, sheets and slides', subtopics: [] },
      { code: '3.2', title: 'Formatting the documents', subtopics: [] },
      { code: '3.3', title: 'Managing the document permissions', subtopics: [] },
      { code: '3.4', title: 'Uploading/downloading the documents', subtopics: [] },
      { code: '3.5', title: 'Special features in the docs, sheets and slides', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-fy-oe151it-4',
    subjectId: 'sub-fy-oe151it',
    chapterNumber: 4,
    unitLabel: 'Chapter 4',
    title: 'Google Forms',
    hours: '7 Hrs',
    estimatedHours: 7,
    topics: [
      { code: '4.1', title: 'Creating a google form', subtopics: [] },
      { code: '4.2', title: 'Adding various styles of the questions', subtopics: [] },
      { code: '4.3', title: 'settings of the google form', subtopics: [] },
      { code: '4.4', title: 'Creating the links of the google form and sharing the link', subtopics: [] },
      { code: '4.5', title: 'Creating and managing the permissions', subtopics: [] },
      { code: '4.6', title: 'Managing the data collected through google form', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-fy-oe151it-5',
    subjectId: 'sub-fy-oe151it',
    chapterNumber: 5,
    unitLabel: 'Chapter 5',
    title: 'Other Google tools',
    hours: '10 Hrs',
    estimatedHours: 10,
    topics: [
      { code: '5.1', title: 'Google Calendar', subtopics: [] },
      { code: '5.2', title: 'Google Meet', subtopics: [] },
      { code: '5.3', title: 'Google Chat', subtopics: [] },
      { code: '5.4', title: 'Google Contacts', subtopics: [] },
      { code: '5.5', title: 'Google Photos', subtopics: [] },
      { code: '5.6', title: 'Google Maps', subtopics: [] }
    ]
  })
];
