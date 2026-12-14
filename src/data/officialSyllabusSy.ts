import { Subject, Chapter } from '../types';
import { makeChapter } from './syllabusHelpers';

export const SY_THEORY_SUBJECTS: Subject[] = [
  // ==========================================================
  // SY B.Sc. IT — SEMESTER III (Academic Year 2025-2026)
  // ==========================================================
  {
    id: 'sub-sy-it201mj',
    code: 'IT201MJ',
    name: 'Object Oriented Programming using Python',
    academicYear: 'SY B.Sc. IT',
    implementationYear: '2025-2026',
    academicYearPattern: '2025-2026',
    semester: 3,
    credits: 2,
    category: 'MAJOR',
    courseType: 'Major Core',
    isElective: false,
    isActive: true,
    syllabusPageRef: 'SY PDF pp. 2, 5–6',
    description: 'Official SPPU S.Y.B.Sc. (IT) Semester III Major Core theory course: Object Oriented Programming using Python (2 Credits, 2 hours/week).',
    teachingScheme: { lecturesPerWeek: 2, credits: 2 },
    examinationScheme: { internalMarks: 15, externalMarks: 35, totalMarks: 50 },
    prerequisites: ['Fundamental concepts of Python'],
    courseObjectives: [
      'To understand the principles of Object-Oriented Programming (OOP).',
      'To apply OOP concepts using Python.',
      'To implement real-world problems using Python classes and objects.',
      'To understand inheritance, polymorphism, encapsulation, and abstraction.',
      'To explore exception handling in Python.'
    ],
    courseOutcomes: [
      'Understand and apply OOP concepts in Python.',
      'Design and develop applications using Python classes and objects.',
      'Implement encapsulation, inheritance, and polymorphism effectively.',
      'Utilize file handling and exception handling for robust programming.'
    ],
    referenceBooks: [
      'Kenneth A. Lambert, The Fundamentals of Python: First Programs, Cengage Learning, ISBN: 978-1111822705',
      'R. G. Dromey, How to Solve it by Computer, Pearson Education India, ISBN-13: 978-8131705629',
      'Taneja Sheetal and Kumar Naveen, Python Programming: A Modular Approach, Pearson India, ISBN: 978-9332585348',
      "Mark Lutz, Programming Python, O'Reilly Media, ISBN: 978-0596158101",
      'Erich Gamma et al., Design Patterns: Elements of Reusable Object-Oriented Software, Addison-Wesley, ISBN: 978-0201633610'
    ],
    onlineMaterial: [
      'W3Schools Python OOP',
      'NPTEL – The Joy of Computing using Python',
      'Programming, Data Structures, and Algorithms using Python'
    ]
  },
  {
    id: 'sub-sy-it202mj',
    code: 'IT202MJ',
    name: 'Relational Database Management System',
    academicYear: 'SY B.Sc. IT',
    implementationYear: '2025-2026',
    academicYearPattern: '2025-2026',
    semester: 3,
    credits: 2,
    category: 'MAJOR',
    courseType: 'Major Core',
    isElective: false,
    isActive: true,
    syllabusPageRef: 'SY PDF pp. 2, 7–8',
    description: 'Official SPPU S.Y.B.Sc. (IT) Semester III Major Core theory course: Relational Database Management System (2 Credits, 2 hours/week).',
    teachingScheme: { lecturesPerWeek: 2, credits: 2 },
    examinationScheme: { internalMarks: 15, externalMarks: 35, totalMarks: 50 },
    prerequisites: ['Basic Knowledge of DBMS, Knowledge of SQL Queries'],
    courseObjectives: [
      'To perform Programs',
      'To study concurrency control',
      'To understand crash recovery techniques'
    ],
    courseOutcomes: [
      'Perform Database operations using PL/ PostgreSQL.',
      'To understand Transaction Concepts',
      'Compare and contrast different concurrency control and recovery techniques.',
      'Apply mechanisms for Crash and Recovery'
    ],
    referenceBooks: [
      'Henry F. Korth, Abraham Silberschatz, S. Sudarshan, "Database System Concepts", Tata McGraw-Hill Education',
      'Raghu Ramakrishnan and Johannes Gehrke, "Database Management Systems", McGraw-Hill',
      'Fundamentals of Database Systems - Ramez Elmasri, Shamkant B. Navathe, 6th edition – Pearson.',
      'Introduction to Database Management System - Bipin Desai, 3rd edition, Galgotia Publication',
      'An Introduction to Database Systems - C.J. Date, 7th edition, Addison-Wesley',
      "Practical PostgreSQL - Joshua D. Drake, John C Worsley, O'Reilly Publications"
    ],
    onlineMaterial: [
      'http://www.postgresql.org/docs/9.3/static/tutorial.html',
      'http://www.w3schools.com/html/html5_intro.asp'
    ]
  },
  {
    id: 'sub-sy-it221vsc',
    code: 'IT221VSC',
    name: 'E-Commerce',
    academicYear: 'SY B.Sc. IT',
    implementationYear: '2025-2026',
    academicYearPattern: '2025-2026',
    semester: 3,
    credits: 2,
    category: 'VSC',
    courseType: 'VSC',
    isElective: false,
    isActive: true,
    syllabusPageRef: 'SY PDF pp. 2, 12–13',
    description: 'Official SPPU S.Y.B.Sc. (IT) Semester III VSC theory course: E-Commerce (2 Credits, 2 hours/week).',
    teachingScheme: { lecturesPerWeek: 2, credits: 2 },
    examinationScheme: { internalMarks: 15, externalMarks: 35, totalMarks: 50 },
    prerequisites: [],
    courseObjectives: [
      'To understand the concepts, technologies, and tools used in e-commerce.',
      'To learn core business models and marketing strategies in e-commerce.',
      'To develop skills to analyze e-commerce business models and online strategies.',
      'To learn the legal, social, and ethical considerations in e-commerce.'
    ],
    courseOutcomes: [
      'Describe different e-commerce business models.',
      'Analyze the impact of e-commerce on businesses and consumers.',
      'Recognize the legal and security challenges in online businesses.',
      'Develop an understanding of e-commerce technologies and platforms.'
    ],
    referenceBooks: [
      'E-Commerce 2025: Business. Technology. Society by Kenneth C. Laudon and Carol Guercio Traver',
      'E-Commerce: Business, Technology, Society by Kenneth C. Laudon and Carol Guercio Traver',
      'Digital Marketing for Dummies by Ryan Deiss and Russ Henneberry',
      'Introduction to E-Commerce by Jeffrey F. Rayport and Bernard J. Jaworski',
      'Electronic Commerce, by Elias. M. Awad, Prentice-Hall of India Pvt Ltd.',
      "Electronic Commerce - A Manager's guide, by Ravi Kalakota, Andrew B. Whinston, Addison-Wesley."
    ],
    onlineMaterial: []
  },
  {
    id: 'sub-sy-it241mn-opt1',
    code: 'IT241MN',
    name: 'Wireless Networking',
    academicYear: 'SY B.Sc. IT',
    implementationYear: '2025-2026',
    academicYearPattern: '2025-2026',
    semester: 3,
    credits: 2,
    category: 'MINOR',
    courseType: 'Minor Elective',
    isElective: true,
    electiveGroup: 'SY-SEM3-MINOR',
    electiveChoiceLabel: 'Minor Elective Option 1 of 2 (OR IT241MN: Public Cloud – Google, AWS, Azure)',
    isActive: true,
    syllabusPageRef: 'SY PDF pp. 2, 15–16',
    description: 'Official SPPU S.Y.B.Sc. (IT) Semester III Minor Elective Option 1 (OR Public Cloud – Google, AWS, Azure): Wireless Networking (2 Credits, 2 hours/week).',
    teachingScheme: { lecturesPerWeek: 2, credits: 2 },
    examinationScheme: { internalMarks: 15, externalMarks: 35, totalMarks: 50 },
    prerequisites: ['Principle of Communication', 'Basic of Computer Network'],
    courseObjectives: [
      'To understand the fundamentals of Wireless Communication.',
      'To explore different wireless communication technologies such as Wi-Fi, Bluetooth, Zigbee, and 5G',
      'To understand the concept about Wireless networks, protocol stack and standards',
      'To learn and analyze Wireless Network Security Challenges',
      'To Emerging Trends in Wireless Networking'
    ],
    courseOutcomes: [
      'Describe the fundamental concepts of wireless communication and Wireless Generations.',
      'Identify and choose wireless network standard, protocol stack and standards.',
      'Appraise the importance of WPAN, WSN and Ad-hoc Networks.',
      'Analyze various Wireless Network Security Standards.',
      'Design and develop basic applications using wireless networking concepts in real-world scenarios such as IoT, smart cities.'
    ],
    referenceBooks: [
      'Wireless Communications - Principles & Practice, Theodore S. Rappaport, Prentice Hall Series. ISBN: 0130422320.',
      'Wireless Communications and Networks, William Stallings, Pearson / Prentice Hall. ISBN: 9780131967908',
      'Wireless Networks, Nicopolitidia, M S Obaidat, GI Papadimitriou, Wiley India (Student Edition, 2010). ISBN: 8126522208',
      'Wireless Networking Complete by Pei Zheng, Larry L. Peterson, Bruce S. Davie, Adrian Farrel. ISBN: 9780123785701'
    ],
    onlineMaterial: [
      'http://ebooks.lpude.in/computer_application/mca/term_6/DCAP311_DCAP607_WIRELESS_NETWORKS.pdf',
      'https://doi.org/10.3390/books978-3-03842-780-3',
      'https://web.stanford.edu/~dntse/wireless_book.html',
      'https://archive.nptel.ac.in/courses/117/102/117102062',
      'https://archive.nptel.ac.in/courses/106/105/106105160'
    ]
  },
  {
    id: 'sub-sy-it241mn-opt2',
    code: 'IT241MN',
    name: 'Public Cloud – Google, AWS, Azure',
    academicYear: 'SY B.Sc. IT',
    implementationYear: '2025-2026',
    academicYearPattern: '2025-2026',
    semester: 3,
    credits: 2,
    category: 'MINOR',
    courseType: 'Minor Elective',
    isElective: true,
    electiveGroup: 'SY-SEM3-MINOR',
    electiveChoiceLabel: 'Minor Elective Option 2 of 2 (OR IT241MN: Wireless Networking)',
    isActive: true,
    syllabusPageRef: 'SY PDF pp. 2, 17–19',
    description: 'Official SPPU S.Y.B.Sc. (IT) Semester III Minor Elective Option 2 (OR Wireless Networking): Public Cloud – Google, AWS, Azure (2 Credits, 2 hours/week).',
    teachingScheme: { lecturesPerWeek: 2, credits: 2 },
    examinationScheme: { internalMarks: 15, externalMarks: 35, totalMarks: 50 },
    prerequisites: [
      'Understanding cloud computing fundamentals, service models (IaaS, PaaS, SaaS), and deployment models (Public, Private, Hybrid).',
      'Knowledge of key cloud components such as compute, storage, and networking, along with familiarity with major cloud providers (AWS, Azure, GCP).',
      'Ability to apply cloud services for application deployment, manage resources efficiently, and utilize automation tools for scalability.',
      'Understanding performance tuning, cost optimization, security best practices, and compliance requirements for cloud-based applications.'
    ],
    courseObjectives: [
      'Overview of the basic concepts, services, and components of public cloud platforms.',
      'Understand the functionality and applications of public cloud services.',
      'How to apply cloud service models (IaaS, PaaS, SaaS) for deployment.',
      'How to utilize key cloud services (compute, storage, and networking) to build and manage cloud-based applications.',
      'How to design and deploy basic cloud applications using public cloud services.',
      'How to optimize cloud applications for performance, cost efficiency, and security compliance.'
    ],
    courseOutcomes: [
      'Recall and identify the basic concepts, services, and components of public cloud platforms.',
      'Explain and describe the functionality and applications of public cloud services.',
      'Apply cloud service models (IaaS, PaaS, SaaS) for deploying applications.',
      'Utilize key cloud services (compute, storage, and networking) to build and manage cloud-based applications.',
      'Design and deploy basic cloud applications using public cloud services.',
      'Optimize cloud applications for performance, cost efficiency, and security compliance.'
    ],
    referenceBooks: [
      '"Cloud Computing: From Beginning to End" by Ray J. Rafaels',
      '"Cloud Computing: Concepts, Technology & Architecture" by Thomas Erl',
      '"Architecting the Cloud: Design Decisions for Cloud Computing Service Models (SaaS, PaaS, and IaaS)" by Michael J. Kavis',
      '"Cloud Application Architectures: Building Applications and Infrastructure in the Cloud" by George Reese',
      '"The Basics of Cloud Computing: Understanding the Fundamentals of Cloud Computing in Theory and Practice" by Derrick Rountree and Ileana Castrillo',
      'Cloud Computing Basics: Understanding AWS, Azure, and Google Cloud by Thompson Carter',
      "The Cloud Service Provider's Handbook: Best Practices for AWS, Azure, Google Cloud, and IBM Cloud by William M Floyd",
      'Fundamentals of AWS GCP Azure Cloud Technology by Sheikh Muhammad Ibraheem'
    ],
    onlineMaterial: [
      'Google Cloud Training and Certification',
      'AWS Training and Certification',
      'Microsoft Learn: Azure Fundamentals',
      'Coursera: Cloud Computing Specialization / edX: Cloud Computing Courses',
      'https://www.datacamp.com/cheat-sheet/aws-azure-and-gcp-service-comparison-for-data-science-and-ai'
    ]
  },
  {
    id: 'sub-sy-oe201it',
    code: 'OE201IT',
    name: 'E-Commerce I',
    academicYear: 'SY B.Sc. IT',
    implementationYear: '2025-2026',
    academicYearPattern: '2025-2026',
    semester: 3,
    credits: 2,
    category: 'GE/OE',
    courseType: 'GE/OE Elective',
    isElective: true,
    electiveGroup: 'SY-SEM3-GEOE',
    electiveChoiceLabel: 'GE/OE Basket Choice (OR OE202IT / OE203IT / OE204IT)',
    isActive: true,
    syllabusPageRef: 'SY PDF pp. 2, 24–25',
    description: 'Official SPPU S.Y.B.Sc. (IT) Semester III GE/OE theory course (OR OE202IT / OE203IT / OE204IT): E-Commerce I (2 Credits, 2 hours/week).',
    teachingScheme: { lecturesPerWeek: 2, credits: 2 },
    examinationScheme: { internalMarks: 15, externalMarks: 35, totalMarks: 50 },
    prerequisites: [
      'Basic Computer and Internet Knowledge',
      'Fundamentals of Business, Commerce and Digital Marketing Basics',
      'Financial and Payment Systems'
    ],
    courseObjectives: [
      'To understand basic concepts about e-Commerce.',
      'To understand the applications of e-Commerce.',
      'To learn Business model knowledge.',
      'To enable knowledge about E-payment system.',
      'To get a general idea of M-commerce'
    ],
    courseOutcomes: [
      'Learn and implement basic concepts and applications of e-Commerce.',
      'Understand operations of electronic payment system.',
      'Compare and analyze various business models.',
      'Understand regulatory framework for E-Commerce.'
    ],
    referenceBooks: [
      'Kenneth C. Laudon, E-Commerce: Business, Technology, Society, 4th Edition, Pearson',
      'S. J. Joseph, E-Commerce: An Indian perspective, PHI',
      'E-Commerce Law: National and Transnational Topics – Alan Davidson',
      'Artificial Intelligence in E-Commerce – Richard Boire'
    ],
    onlineMaterial: []
  },
  {
    id: 'sub-sy-oe202it',
    code: 'OE202IT',
    name: 'Web Design - I',
    academicYear: 'SY B.Sc. IT',
    implementationYear: '2025-2026',
    academicYearPattern: '2025-2026',
    semester: 3,
    credits: 2,
    category: 'GE/OE',
    courseType: 'GE/OE Elective',
    isElective: true,
    electiveGroup: 'SY-SEM3-GEOE',
    electiveChoiceLabel: 'GE/OE Basket Choice (OR OE201IT / OE203IT / OE204IT)',
    isActive: true,
    syllabusPageRef: 'SY PDF pp. 2, 26–28',
    description: 'Official SPPU S.Y.B.Sc. (IT) Semester III GE/OE theory course (OR OE201IT / OE203IT / OE204IT): Web Design - I (2 Credits, 2 hours/week).',
    teachingScheme: { lecturesPerWeek: 2, credits: 2 },
    examinationScheme: { internalMarks: 15, externalMarks: 35, totalMarks: 50 },
    prerequisites: [
      'Basic computer knowledge and the ability to work with files.',
      'Knowledge and understanding of Internet.'
    ],
    courseObjectives: [
      'To learn HTML tags and programming concepts and techniques.',
      'To develop the ability to logically plan and develop web pages.',
      'To learn writing and debugging HTML code.',
      'To learn to design table, frames etc.'
    ],
    courseOutcomes: [
      'Learn and use the HTML Tags.',
      'Understand and resolves errors in HTML codes.',
      'Design and develop the page using HTML codes.',
      'Implement and develop Web pages'
    ],
    referenceBooks: [
      'Computer Programming For Beginners: Learn The Basics Of HTML5 - Joseph Connor',
      'The Complete Reference HTML & CSS - Fifth Edition - Thomas A. Powell',
      "Learning Web Design: A beginner's Guide to HTML, CSS, Javascript, and Web Graphics - Jennifer Robbins",
      'HTML5: The Missing Manual - Matthew MacDonald.'
    ],
    onlineMaterial: []
  },
  {
    id: 'sub-sy-oe203it',
    code: 'OE203IT',
    name: 'Digital Marketing I',
    academicYear: 'SY B.Sc. IT',
    implementationYear: '2025-2026',
    academicYearPattern: '2025-2026',
    semester: 3,
    credits: 2,
    category: 'GE/OE',
    courseType: 'GE/OE Elective',
    isElective: true,
    electiveGroup: 'SY-SEM3-GEOE',
    electiveChoiceLabel: 'GE/OE Basket Choice (OR OE201IT / OE202IT / OE204IT)',
    isActive: true,
    syllabusPageRef: 'SY PDF pp. 2, 29–30',
    description: 'Official SPPU S.Y.B.Sc. (IT) Semester III GE/OE theory course (OR OE201IT / OE202IT / OE204IT): Digital Marketing I (2 Credits, 2 hours/week).',
    teachingScheme: { lecturesPerWeek: 2, credits: 2 },
    examinationScheme: { internalMarks: 15, externalMarks: 35, totalMarks: 50 },
    prerequisites: [
      'Creative & Logical thinking ability',
      'Digital devices operational skills and Knowledge'
    ],
    courseObjectives: [
      'To understand Digital Marketing as the most powerful marketing tool.',
      'Learn to create digital marketing artworks.',
      'Learn how to use email campaigns, blogging to produce worthwhile, pertinent material that draws in and engages a target audience.'
    ],
    courseOutcomes: [
      'Learn and visualize power to explore new ideas.',
      'Analyze and develop their Marketing skills.',
      'Analyze and understand tacts with corporate objectives and produce quantifiable outcomes from e-payment mechanisms.',
      'Identify and apply target demographics and company objectives, increasing brand awareness and boosting conversions.'
    ],
    referenceBooks: [
      'SEO 2025: Learn Search Engine Optimization with Smart Internet Marketing Strategies by Adam Clarke',
      'Digital Marketing: Nitin Kamat, Chinmay Kamat (Himalaya Publishing House); "Made to Stick: Why Some Ideas Survive and Others Die" by Chip Heath and Dan Heath',
      '"Digital Marketing: Strategy, Implementation, and Practice" by Dave Chaffey and Fiona Ellis-Chadwick'
    ],
    onlineMaterial: []
  },
  {
    id: 'sub-sy-oe204it',
    code: 'OE204IT',
    name: 'AI for Everyone - I',
    academicYear: 'SY B.Sc. IT',
    implementationYear: '2025-2026',
    academicYearPattern: '2025-2026',
    semester: 3,
    credits: 2,
    category: 'GE/OE',
    courseType: 'GE/OE Elective',
    isElective: true,
    electiveGroup: 'SY-SEM3-GEOE',
    electiveChoiceLabel: 'GE/OE Basket Choice (OR OE201IT / OE202IT / OE203IT)',
    isActive: true,
    syllabusPageRef: 'SY PDF pp. 2, 31–32',
    description: 'Official SPPU S.Y.B.Sc. (IT) Semester III GE/OE theory course (OR OE201IT / OE202IT / OE203IT): AI for Everyone - I (2 Credits, 2 hours/week).',
    teachingScheme: { lecturesPerWeek: 2, credits: 2 },
    examinationScheme: { internalMarks: 15, externalMarks: 35, totalMarks: 50 },
    prerequisites: [],
    courseObjectives: [
      'Understand the basics of artificial intelligence and its subfields.',
      'Explore real-world applications of AI across different industries.',
      'Gain insights into the ethical, social, and economic implications of AI.',
      'Develop an appreciation for the potential of AI to drive innovation and transformation.'
    ],
    courseOutcomes: [
      'Learn and analyse the fundamental concepts and subfields of AI.',
      'Understand the potential of AI to drive innovation and transformation in different domains.',
      'Identify and apply AI tools across various industries.',
      'Analyse and apply the ethical, social, and economic implications of AI.'
    ],
    referenceBooks: [
      '"Artificial Intelligence: A Guide for Thinking Humans" – Melanie Mitchell',
      '"The AI Revolution in Medicine: GPT-4 and Beyond" – Peter Lee, Carey Goldberg, Isaac Kohane',
      '"AI 2041: Ten Visions for Our Future" – Kai-Fu Lee, Chen Qiufan',
      '"The Business of AI: AI Technologies and How to Leverage Them for Business Success" – Anirudh Koul',
      '"AI-Powered Marketing: Harness the Future of Marketing with AI" – Peter Gentsch',
      '"The AI Marketing Handbook" – Ryan McKenzie'
    ],
    onlineMaterial: []
  },
  {
    id: 'sub-sy-it201iks',
    code: 'IT201IKS',
    name: 'Indian Knowledge System in Computing',
    academicYear: 'SY B.Sc. IT',
    implementationYear: '2025-2026',
    academicYearPattern: '2025-2026',
    semester: 3,
    credits: 2,
    category: 'IKS',
    courseType: 'IKS',
    isElective: false,
    isActive: true,
    syllabusPageRef: 'SY PDF pp. 2, 33–34',
    description: 'Official SPPU S.Y.B.Sc. (IT) Semester III IKS theory course: Indian Knowledge System in Computing (2 Credits, 2 hours/week).',
    teachingScheme: { lecturesPerWeek: 2, credits: 2 },
    examinationScheme: { internalMarks: 15, externalMarks: 35, totalMarks: 50 },
    prerequisites: [],
    courseObjectives: [
      'To introduce Vedic mathematical techniques and their relevance to modern computational methods.',
      "To understand Nyaya's logical framework and its application in reasoning and AI.",
      "To explore the algorithmic structure of Panini's grammar and Chandasastra's binary system in computational linguistics and mathematics.",
      'To explore real-world applications of IKS concepts in computational sciences'
    ],
    courseOutcomes: [
      'Understand the computational foundations of Indian Knowledge Systems by applying Vedic mathematical techniques in problem-solving.',
      "Use Nyaya's logical reasoning in AI and decision-making.",
      "Explore the connection between Panini's grammar and NLP technologies.",
      'Recognize the applications of IKS in modern computing fields'
    ],
    referenceBooks: [
      'Vedic Mathematics, Jagadguru Swami Bharati Krishna Tirtha, Motilal Banarsidass Publishing House, New Delhi.',
      '"The Power of Vedic Maths" – Atul Gupta, JAICO publishing',
      '"Nyaya Theory of Knowledge" – S.C. Vidyabhusana',
      '"A Primer of Indian Logic" – Kuppuswami Sastri, Hassell Street Press, 2021',
      '"Indian Logic: A Reader" – Jonardon Ganeri',
      '"Astadhyayi of Panini" (Volumes 1 & 2) – Rama Nath Sharma, Munshiram Manoharlal publication',
      '"Panini: His Work and Its Traditions" – George Cardona, Motilal Banarsidass Publishing House',
      '"The Mathematics of Metre" – Satyanarayana Das',
      '"Samkhya and Science" – Debabrata Sen Sharma',
      '"AI and Indian Philosophy" – Sangeet Kedia',
      '"Kautilya\'s Arthashastra" – R. Shamasastry (Translation)',
      '"History of Indian Cryptography" – Subhash Kak',
      'Saubhagya Vardhan, AI in Land of Vedas, Notion Press, 2023'
    ],
    onlineMaterial: []
  },

  // ==========================================================
  // SY B.Sc. IT — SEMESTER IV (Academic Year 2025-2026)
  // ==========================================================
  {
    id: 'sub-sy-it251mj',
    code: 'IT251MJ',
    name: 'Python Ecosystem: A Practical Approach with Libraries and Frameworks',
    academicYear: 'SY B.Sc. IT',
    implementationYear: '2025-2026',
    academicYearPattern: '2025-2026',
    semester: 4,
    credits: 2,
    category: 'MAJOR',
    courseType: 'Major Core',
    isElective: false,
    isActive: true,
    syllabusPageRef: 'SY PDF pp. 3, 36–37',
    description: 'Official SPPU S.Y.B.Sc. (IT) Semester IV Major Core theory course: Python Ecosystem: A Practical Approach with Libraries and Frameworks (2 Credits, 2 hours/week).',
    teachingScheme: { lecturesPerWeek: 2, credits: 2 },
    examinationScheme: { internalMarks: 15, externalMarks: 35, totalMarks: 50 },
    prerequisites: ['Fundamental concepts of Python'],
    courseObjectives: [
      'To understand the Foundation of Python Ecosystem',
      'To apply basic concepts Web Development using Python.',
      'To implement real-world problems using Python libraries and Frameworks.',
      'To understand Data Handling and Analysis Libraries.',
      'To explore Visualization and Reporting in Python.'
    ],
    courseOutcomes: [
      'Understand the structure and components of the Python ecosystem including package management tools.',
      'Apply data analysis libraries like NumPy, Pandas, and visualization tools to handle and interpret data.',
      'Develop command-line, GUI, and web applications using Python frameworks such as Flask and Tkinter.',
      'Automate real-world tasks, perform testing, and deploy Python applications using modern tools.'
    ],
    referenceBooks: [
      "Wes McKinney, Python for Data Analysis: Data Wrangling with Pandas, NumPy, and IPython, O'Reilly Media, ISBN: 978-1491957660",
      "Jake VanderPlas, Python Data Science Handbook: Essential Tools for Working with Data, O'Reilly Media, ISBN: 978-1491912058",
      "Joel Grus, Data Science from Scratch: First Principles with Python, O'Reilly Media, ISBN: 978-1492041139",
      'Erich Gamma et al., Design Patterns: Elements of Reusable Object-Oriented Software, Addison-Wesley, ISBN: 978-0201633610',
      'R.G. Dromey, How to Solve it by Computer, Pearson Education India ISBN-13: 978-8131705629'
    ],
    onlineMaterial: [
      'https://jakevdp.github.io/PythonDataScienceHandbook/',
      'NPTEL – The Joy of Computing using Python',
      'https://greenteapress.com/wp/think-python-2e/',
      'Anaconda Tutorial: https://docs.anaconda.com/anaconda/'
    ]
  },
  {
    id: 'sub-sy-it252mj',
    code: 'IT252MJ',
    name: 'Exploratory Data Analysis',
    academicYear: 'SY B.Sc. IT',
    implementationYear: '2025-2026',
    academicYearPattern: '2025-2026',
    semester: 4,
    credits: 2,
    category: 'MAJOR',
    courseType: 'Major Core',
    isElective: false,
    isActive: true,
    syllabusPageRef: 'SY PDF pp. 3, 38–40',
    description: 'Official SPPU S.Y.B.Sc. (IT) Semester IV Major Core theory course: Exploratory Data Analysis (2 Credits, 2 hours/week).',
    teachingScheme: { lecturesPerWeek: 2, credits: 2 },
    examinationScheme: { internalMarks: 15, externalMarks: 35, totalMarks: 50 },
    prerequisites: ['Python, Fundamentals of statistics concepts.'],
    courseObjectives: [
      'To understand the fundamental concepts of exploratory data analysis using Python.',
      'To find missing values in data and identify the correlation between different variables.',
      'To understand and interpret results obtained from graphical analysis',
      'To understand how to create a dashboard.'
    ],
    courseOutcomes: [
      'Understand the fundamentals of EDA',
      'Implement the data visualization using matplotlib and seaborn library.',
      'Understanding basics of python for performing data analysis.',
      'Understand the hypothesis testing and explore techniques of time-series analysis',
      'Identify and transform erroneous data using different data Wrangling techniques for Analyzing.',
      'Import, clean, and explore data to perform preliminary analysis.',
      'Understand Advance data visualization using tableau.'
    ],
    referenceBooks: [
      '"Hands-On Exploratory Data Analysis with Python", Suresh Kumar Mukhiya, Usman Ahmed. Packt Publication.',
      '"Python for Data Analysis", Wes Mckinney, O\'REILLY Publication. 2017',
      'Fundamental of mathematical statistics - S C Gupta & V K Kapoor Published by Sultan Chand & Sons.',
      'Data Science Fundamentals and Practical Approaches, Gypsy Nandi, Rupam Sharma, BPB Publications, 2020.',
      'Hands-On Introduction to Data Science, Chirag Shah, University of Washington, Cambridge University Press.'
    ],
    onlineMaterial: [
      'https://www.coursera.org/lecture/data-analysis-with-python/exploratory-data-analysis-iNeWs',
      'https://www.tableau.com/learn/tutorials/on-demand/getting-started',
      'https://www.w3schools.com/python/',
      'https://www.slideshare.net/JamieDornan2/exploratory-data-analysis-a-comprehensive-guide-to-edapdf',
      'https://www.geeksforgeeks.org/exploratory-data-analysis-eda-types-and-tools/'
    ]
  },
  {
    id: 'sub-sy-it231vsc',
    code: 'IT231VSC',
    name: 'Software Engineering',
    academicYear: 'SY B.Sc. IT',
    implementationYear: '2025-2026',
    academicYearPattern: '2025-2026',
    semester: 4,
    credits: 2,
    category: 'VSC',
    courseType: 'VSC',
    isElective: false,
    isActive: true,
    syllabusPageRef: 'SY PDF pp. 3, 45–46',
    description: 'Official SPPU S.Y.B.Sc. (IT) Semester IV VSC theory course: Software Engineering (2 Credits, 2 hours/week).',
    teachingScheme: { lecturesPerWeek: 2, credits: 2 },
    examinationScheme: { internalMarks: 15, externalMarks: 35, totalMarks: 50 },
    prerequisites: ['Knowledge of DBMS and ER Model'],
    courseObjectives: [
      'To learn and understand the principles of System and Software Engineering',
      'To understand the technique of visualizing and analyzing the software requirements.',
      'To understand and practice the design processes'
    ],
    courseOutcomes: [
      'Compare and contrast various Software Engineering models',
      'To know about the system engineering',
      'Identify requirements analyze and prepare model',
      'To gain thorough knowledge of designing DFD',
      'Prepare the SRS, Design document, Project plan of a given software system'
    ],
    referenceBooks: [
      "Software Engineering: A Practitioner's Approach (Seventh Edition) by Roger S. Pressman, McGraw Hill International Edition",
      'System Analysis, Design and Introduction to Software Engineering (SADSE) - S. Parthsarthy, B.W. Khalkar',
      'System Analysis and Design (Second Edition) by Elias M. Awad, Galgotia Publications Pvt. Ltd.',
      'A Concise Introduction to Software Engineering – Pankaj Jalote, Springer ISBN: 978-1-84800-301-9'
    ],
    onlineMaterial: []
  },
  {
    id: 'sub-sy-it291mn-opt1',
    code: 'IT291MN',
    name: 'Cryptography & Network Security',
    academicYear: 'SY B.Sc. IT',
    implementationYear: '2025-2026',
    academicYearPattern: '2025-2026',
    semester: 4,
    credits: 2,
    category: 'MINOR',
    courseType: 'Minor Elective',
    isElective: true,
    electiveGroup: 'SY-SEM4-MINOR',
    electiveChoiceLabel: 'Minor Elective Option 1 of 2 (OR IT291MN: Automation Tools for Cloud Deployment)',
    isActive: true,
    syllabusPageRef: 'SY PDF pp. 3, 48–50',
    description: 'Official SPPU S.Y.B.Sc. (IT) Semester IV Minor Elective Option 1 (OR Automation Tools for Cloud Deployment): Cryptography & Network Security (2 Credits, 2 hours/week).',
    teachingScheme: { lecturesPerWeek: 2, credits: 2 },
    examinationScheme: { internalMarks: 15, externalMarks: 35, totalMarks: 50 },
    prerequisites: [
      'Fundamental concepts of Computer',
      'Basic knowledge of Networking and Data Communication.',
      'Algorithmic and problem-solving skills.',
      'Strong foundation in mathematics - Basic knowledge of Discrete Mathematics and Linear Algebra'
    ],
    courseObjectives: [
      'To gain sound necessary knowledge of Cryptography and Network Security',
      'To know various cryptographic techniques using Symmetric Key Cryptographic Algorithms using Substitution Technique',
      'To know about various Symmetric Key Cryptographic Algorithms using Transposition Techniques',
      'To get acquainted with Asymmetric Cryptographic Algorithms.',
      'Understand Key Management and Digital Certificates',
      'To understand different Hash functions and their role in cryptography'
    ],
    courseOutcomes: [
      'Understand the concept of OSI Reference Model and the components of the Network Security',
      'Summarize the encryption, decryption and intrusion detection techniques and its solutions to overcome the attacks using Substitution techniques',
      'Understand cryptographic algorithms to design secure applications using different transposition techniques',
      'Develop attitude to apply appropriate asymmetric cryptographic algorithms',
      'Understand top down approach of data communication from one user to another user',
      'Develop attitude to apply appropriate encryption technique for the problem.'
    ],
    referenceBooks: [
      'Matt Bishop and Sathyanarayana, Introduction to Computer Security, Pearson Education, 2005.',
      'Behrouz A Forouzan, Cryptography And Network Security, McGraw Hill Education, 2015.',
      'Network Security and Cryptography: Bernard Menezes, CENGAGE Learning',
      'William Stallings, Network Security Essentials: Applications and Standards, Prentice Hall India, 4th Edition',
      'Atul Kahate, Cryptography and Network Security, TMH, 2019.',
      'V.K. Pachghare, Cryptography and Information Security, PHI Learning, Private Limited.',
      'Alfred J. Menezes, Paul C. van Oorschot and Scott A. Vanstone, Handbook of Applied Cryptography, Taylor & Francis, 2018.',
      'Margaret Cozzens, Steven J Miller, The Mathematics of Encryption, American Mathematical Society, 2017.',
      'Bruce Schneier, Applied Cryptography, John Wiley and Sons, 2012.',
      'S. Bose, Cryptography And Network Security, Pearson Education India, 2016.',
      'Bernard L. Menezes, Ravinder Kumar, Cryptography, Network Security, and Cyber Laws, Cengage Learning India Pvt. Ltd., 2018.'
    ],
    onlineMaterial: [
      'https://ocw.mit.edu/courses/electrical-engineering-and-computer-science/6-857-networkand-computer-security-spring-2014/lecture-notes-and-readings/',
      'https://nptel.ac.in/courses/106/105/106105031/',
      'https://www.khanacademy.org/computing/computer-science/cryptography',
      'https://www.tutorialspoint.com/cryptography/index.htm',
      'https://www.edureka.co/blog/what-is-cryptography/',
      'https://www.geeksforgeeks.org/cryptography-introduction/',
      'https://www.khanacademy.org/computing/computer-science/cryptography/crypt/v/introto-cryptography'
    ]
  },
  {
    id: 'sub-sy-it291mn-opt2',
    code: 'IT291MN',
    name: 'Automation Tools for Cloud Deployment',
    academicYear: 'SY B.Sc. IT',
    implementationYear: '2025-2026',
    academicYearPattern: '2025-2026',
    semester: 4,
    credits: 2,
    category: 'MINOR',
    courseType: 'Minor Elective',
    isElective: true,
    electiveGroup: 'SY-SEM4-MINOR',
    electiveChoiceLabel: 'Minor Elective Option 2 of 2 (OR IT291MN: Cryptography & Network Security)',
    isActive: true,
    syllabusPageRef: 'SY PDF pp. 3, 51–53',
    description: 'Official SPPU S.Y.B.Sc. (IT) Semester IV Minor Elective Option 2 (OR Cryptography & Network Security): Automation Tools for Cloud Deployment (2 Credits, 2 hours/week).',
    teachingScheme: { lecturesPerWeek: 2, credits: 2 },
    examinationScheme: { internalMarks: 15, externalMarks: 35, totalMarks: 50 },
    prerequisites: [
      'Basic Knowledge of Cloud Computing',
      'Familiarity with IT Infrastructure',
      'Foundational Programming & Scripting Skills',
      'Understanding of DevOps & CI/CD Concepts'
    ],
    courseObjectives: [
      'Understand the fundamentals of cloud computing and the need for automation in deployment.',
      'Apply Infrastructure as Code (IaC) tools for automated cloud infrastructure management.',
      'Implement configuration management and CI/CD pipelines to automate cloud deployments.',
      'How to evaluate cloud automation tools and apply best practices for efficient and secure deployment.',
      'How to design and develop cloud automation scripts using industry-standard tools and techniques.',
      'How to optimize and enhance cloud automation strategies by integrating advanced cloud technologies and security best practices.'
    ],
    courseOutcomes: [
      'Understand the fundamentals of cloud computing and the importance of automation in deployment.',
      'Apply Infrastructure as Code (IaC) tools to automate cloud infrastructure management efficiently.',
      'Implement configuration management and CI/CD pipelines for automating cloud-based application deployments.',
      'Evaluate cloud automation tools and apply best practices for secure and efficient cloud deployments.',
      'Design and develop cloud automation scripts using industry-standard tools and techniques to optimize deployment workflows.',
      'Optimize and enhance cloud automation strategies by integrating advanced cloud technologies and security best practices.'
    ],
    referenceBooks: [
      '"Cloud Computing: From Beginning to End" by Ray J. Rafaels',
      '"Cloud Computing: Concepts, Technology & Architecture" by Thomas Erl',
      '"Architecting the Cloud: Design Decisions for Cloud Computing Service Models (SaaS, PaaS, and IaaS)" by Michael J. Kavis',
      '"Cloud Application Architectures: Building Applications and Infrastructure in the Cloud" by George Reese',
      '"The Basics of Cloud Computing: Understanding the Fundamentals of Cloud Computing in Theory and Practice" by Derrick Rountree and Ileana Castrillo'
    ],
    onlineMaterial: [
      'Google Cloud Training and Certification',
      'AWS Training and Certification',
      'Microsoft Learn: Azure Fundamentals',
      'Coursera: Cloud Computing Specialization / edX: Cloud Computing Courses'
    ]
  },
  {
    id: 'sub-sy-oe251it',
    code: 'OE251IT',
    name: 'E-Commerce II',
    academicYear: 'SY B.Sc. IT',
    implementationYear: '2025-2026',
    academicYearPattern: '2025-2026',
    semester: 4,
    credits: 2,
    category: 'GE/OE',
    courseType: 'GE/OE Elective',
    isElective: true,
    electiveGroup: 'SY-SEM4-GEOE',
    electiveChoiceLabel: 'GE/OE Basket Choice (OR OE252IT / OE253IT / OE254IT)',
    isActive: true,
    syllabusPageRef: 'SY PDF pp. 3, 57–58',
    description: 'Official SPPU S.Y.B.Sc. (IT) Semester IV GE/OE theory course (OR OE252IT / OE253IT / OE254IT): E-Commerce II (2 Credits, 2 hours/week).',
    teachingScheme: { lecturesPerWeek: 2, credits: 2 },
    examinationScheme: { internalMarks: 15, externalMarks: 35, totalMarks: 50 },
    prerequisites: [
      'Knowledge of basic e-commerce concepts, business models and payment systems.',
      'Understanding of digital marketing, financial systems, and internet technologies'
    ],
    courseObjectives: [
      'To understand the technical and security aspects of e-commerce.',
      'To explore data-driven decision-making and analytics in e-commerce.',
      'To study supply chain and logistics management in e-commerce.',
      'To gain insights into global e-commerce trends and challenges.',
      'To learn about the integration of AI, Blockchain, and Cloud Computing in e-commerce.'
    ],
    courseOutcomes: [
      'Implement secure e-commerce transactions and protect user data.',
      'Apply analytics tools to track and enhance e-commerce performance.',
      'Manage e-commerce logistics and understand global trends.',
      'Use emerging technologies such as AI, Blockchain, and Cloud for e-commerce applications.'
    ],
    referenceBooks: [
      'E-Commerce Analytics: Analyze and Improve the Impact of Your Digital Strategy, Judah Phillips, Pearson',
      'Cloud Computing: Principles and Paradigms, Rajkumar Buyya, James Broberg, Andrzej Goscinski, Wiley',
      'Global E-Commerce: Theory and Case Studies, Jie Lin, Fei Gao, Springer',
      'Logistics and Supply Chain Management, Martin Christopher, Pearson'
    ],
    onlineMaterial: []
  },
  {
    id: 'sub-sy-oe252it',
    code: 'OE252IT',
    name: 'Web Design II',
    academicYear: 'SY B.Sc. IT',
    implementationYear: '2025-2026',
    academicYearPattern: '2025-2026',
    semester: 4,
    credits: 2,
    category: 'GE/OE',
    courseType: 'GE/OE Elective',
    isElective: true,
    electiveGroup: 'SY-SEM4-GEOE',
    electiveChoiceLabel: 'GE/OE Basket Choice (OR OE251IT / OE253IT / OE254IT)',
    isActive: true,
    syllabusPageRef: 'SY PDF pp. 3, 59–60',
    description: 'Official SPPU S.Y.B.Sc. (IT) Semester IV GE/OE theory course (OR OE251IT / OE253IT / OE254IT): Web Design II (2 Credits, 2 hours/week).',
    teachingScheme: { lecturesPerWeek: 2, credits: 2 },
    examinationScheme: { internalMarks: 15, externalMarks: 35, totalMarks: 50 },
    prerequisites: [
      'Knowledge and understanding of HTML is essential for structuring web pages.',
      'Basic design principles can enhance your web design abilities.',
      'Knowledge of programming concepts like variables, loops, and functions can be helpful when learning JavaScript.'
    ],
    courseObjectives: [
      'To learn to define the structure and content of XML documents using XML.',
      'To know and learning how to use the DOM to access and manipulate XML data within applications.',
      'To prepare the learners with the fundamentals of CSS programming and scripting languages.',
      'Learners should know how to create and interact with web pages effectively, develop static and dynamic websites, and understand how they work together.'
    ],
    courseOutcomes: [
      'Learn and use the CSS to design Webpages.',
      'Understand Linking and publishing of Web pages.',
      'Plan, design and implement webpages.',
      'Develop a dynamic web pages using JavaScript (client side programming).'
    ],
    referenceBooks: [
      "Learning Web Design: A beginner's Guide to HTML, CSS, Javascript, and Web Graphics - Jennifer Robbins",
      'HTML5: The Missing Manual - Matthew MacDonald',
      'HTML and JavaScript – Ivan Bayross',
      'Mastering HTML, CSS & Javascript Web Publishing'
    ],
    onlineMaterial: []
  },
  {
    id: 'sub-sy-oe253it',
    code: 'OE253IT',
    name: 'Digital Marketing II',
    academicYear: 'SY B.Sc. IT',
    implementationYear: '2025-2026',
    academicYearPattern: '2025-2026',
    semester: 4,
    credits: 2,
    category: 'GE/OE',
    courseType: 'GE/OE Elective',
    isElective: true,
    electiveGroup: 'SY-SEM4-GEOE',
    electiveChoiceLabel: 'GE/OE Basket Choice (OR OE251IT / OE252IT / OE254IT)',
    isActive: true,
    syllabusPageRef: 'SY PDF pp. 3, 61–62',
    description: 'Official SPPU S.Y.B.Sc. (IT) Semester IV GE/OE theory course (OR OE251IT / OE252IT / OE254IT): Digital Marketing II (2 Credits, 2 hours/week).',
    teachingScheme: { lecturesPerWeek: 2, credits: 2 },
    examinationScheme: { internalMarks: 15, externalMarks: 35, totalMarks: 50 },
    prerequisites: [
      'Digital marketing requires creativity and problem-solving abilities.',
      'Experience with social media platforms (Facebook, Instagram, Twitter, LinkedIn, etc.) is beneficial.'
    ],
    courseObjectives: [
      'To understand Digital Marketing as the most powerful marketing tool.',
      'To Learn to create digital marketing artworks.',
      'To use social media sites like Facebook, Instagram, Twitter, LinkedIn, and others to raise sales, engage customers, and establish your brand.'
    ],
    courseOutcomes: [
      'Understand and learn marketing strategies and results effectively to stakeholders.',
      "Assess and enhance digital marketing campaigns' return on Investment.",
      'Analyze and implement practical experience with industry-standard digital marketing tools.',
      'Analyze and use variety of social media channels to create and interact with communities, raise awareness of a brand.'
    ],
    referenceBooks: [
      'Digital Marketing: Nitin Kamat, Chinmay Kamat (Himalaya Publishing House)',
      '"Digital Marketing for Dummies" by Ryan Deiss and Russ Henneberry',
      '"Influence: The Psychology of Persuasion" by Robert B. Cialdini',
      '"Social Media Marketing Workbook: How to Use Social Media for Business" by Jason McDonald'
    ],
    onlineMaterial: []
  },
  {
    id: 'sub-sy-oe254it',
    code: 'OE254IT',
    name: 'AI for Everyone II',
    academicYear: 'SY B.Sc. IT',
    implementationYear: '2025-2026',
    academicYearPattern: '2025-2026',
    semester: 4,
    credits: 2,
    category: 'GE/OE',
    courseType: 'GE/OE Elective',
    isElective: true,
    electiveGroup: 'SY-SEM4-GEOE',
    electiveChoiceLabel: 'GE/OE Basket Choice (OR OE251IT / OE252IT / OE253IT)',
    isActive: true,
    syllabusPageRef: 'SY PDF pp. 3, 63–64',
    description: 'Official SPPU S.Y.B.Sc. (IT) Semester IV GE/OE theory course (OR OE251IT / OE252IT / OE253IT): AI for Everyone II (2 Credits, 2 hours/week).',
    teachingScheme: { lecturesPerWeek: 2, credits: 2 },
    examinationScheme: { internalMarks: 15, externalMarks: 35, totalMarks: 50 },
    prerequisites: [],
    courseObjectives: [
      'Understand the basics of artificial intelligence and its subfields.',
      'Explore real-world applications of AI across different industries.',
      'Gain insights into the ethical, social, and economic implications of AI.',
      'Develop an appreciation for the potential of AI to drive innovation and transformation.'
    ],
    courseOutcomes: [
      'Understand different types of AI Models',
      'Learn and use content optimization using AI.',
      'Compare and implement Animations and motions in AI',
      'Understand and analyse AI tools.'
    ],
    referenceBooks: [
      'Artificial Intelligence: A Modern Approach – Stuart Russell & Peter Norvig.',
      'Practical AI for Business Leaders – Anand S. Rao',
      'AI-Powered Automation Handbook – Will Kelly',
      'AI for Content Creators: How to Use AI Tools for Writing and Marketing – Rob Lennon',
      'Human Compatible: Artificial Intelligence and the Problem of Control – Stuart Russell'
    ],
    onlineMaterial: ['https://www.grammarly.com/ai/ai-writing-tools/article-writer']
  },
  {
    id: 'sub-sy-sec251it',
    code: 'SEC251IT',
    name: 'Linux Operating System',
    academicYear: 'SY B.Sc. IT',
    implementationYear: '2025-2026',
    academicYearPattern: '2025-2026',
    semester: 4,
    credits: 2,
    category: 'SEC',
    courseType: 'SEC',
    isElective: false,
    isActive: true,
    syllabusPageRef: 'SY PDF pp. 3, 65–67',
    description: 'Official SPPU S.Y.B.Sc. (IT) Semester IV SEC theory course: Linux Operating System (2 Credits, 2 hours/week).',
    teachingScheme: { lecturesPerWeek: 2, credits: 2 },
    examinationScheme: { internalMarks: 15, externalMarks: 35, totalMarks: 50 },
    prerequisites: [
      'Familiarity with any Operating System (e.g., Windows).',
      'Understanding of basic IT concepts like file management and processes.'
    ],
    courseObjectives: [
      'To provide a foundational understanding of Linux, its history, evolution and shell types.',
      'To introduce key Linux utilities for system information, user management, and session/terminal management.',
      'To explain the Linux file system, file handling commands, file permissions, and command linking techniques.',
      "To familiarize students with the vi editor's modes and key operations along with basic shell concepts and redirection.",
      'To provide theoretical knowledge of shell scripting, including variables, conditionals, loops, and input/output redirection'
    ],
    courseOutcomes: [
      'Understand the fundamental concepts of the Linux operating system.',
      'Navigate and manage Linux systems.',
      'Comprehend and write basic shell scripts.'
    ],
    referenceBooks: [
      'Richard Petersen, Linux The Complete Reference, McGraw Hill, 6th edition ISBN Number 978-0071492478',
      'Richard Fox, Linux with Operating System Concepts, CRC Press, 2nd Edition, ISBN Number 978-1-032-06670-7',
      'Sumitabha Das, Unix Concepts and Applications, McGraw-Hill Education (India) Pvt Limited, 2006, ISBN Number 978-0070635463',
      'Sobel M.: A Practical Guide to Linux Commands, Editors, and Shell Programming, Pearson Education, 2006.'
    ],
    onlineMaterial: [
      'Online Linux Compiler: https://www.onlinegdb.com/online_bash_shell',
      'Shell Scripts and Programs: https://www.shellscript.sh/',
      'Linux Basic Commands: https://maker.pro/linux/tutorial/basic-linux-commands-for-beginners',
      'Linux Basic Commands: https://www.guru99.com/must-know-linux-commands.html'
    ]
  }
];

export const SY_CHAPTERS: Chapter[] = [
  // ================= IT201MJ (5 chapters, Sem III) =================
  makeChapter({
    id: 'chap-sy-it201mj-1',
    subjectId: 'sub-sy-it201mj',
    chapterNumber: 1,
    unitLabel: 'Chapter 1',
    title: 'Introduction to OOP & Classes in Python',
    hours: '5 hours',
    estimatedHours: 5,
    topics: [
      { code: '1.1', title: 'Basics of Object-Oriented Programming (OOP) – Need for OOP, Procedural vs. OOP, OOP Principles', subtopics: [] },
      { code: '1.2', title: 'Classes and Objects – Defining a Class, Creating Objects, Instance Variables & Methods', subtopics: [] },
      { code: '1.3', title: 'The self Parameter, Class Attributes vs. Instance Attribute', subtopics: [] },
      { code: '1.4', title: 'Constructor (__init__() method) and Destructor', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-it201mj-2',
    subjectId: 'sub-sy-it201mj',
    chapterNumber: 2,
    unitLabel: 'Chapter 2',
    title: 'Encapsulation & Data Hiding',
    hours: '5 hours',
    estimatedHours: 5,
    topics: [
      { code: '2.1', title: 'Data Hiding and Access Modifiers – Public, Private, and Protected Members', subtopics: [] },
      { code: '2.2', title: 'Getters and Setters – Using Property Decorators (@property)', subtopics: [] },
      { code: '2.3', title: 'Name mangling in Python', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-it201mj-3',
    subjectId: 'sub-sy-it201mj',
    chapterNumber: 3,
    unitLabel: 'Chapter 3',
    title: 'OOP with Modules and Packages',
    hours: '8 hours',
    estimatedHours: 8,
    topics: [
      {
        code: '3.1',
        title: 'Introduction to Modules, Standard Python Modules',
        subtopics: ['Overview of commonly used built-in modules: math, random, datetime, os, sys, time']
      },
      { code: '3.2', title: 'Creating User-Defined Modules Writing your own .py files as modules', subtopics: [] },
      { code: '3.3', title: 'Introduction to Packages Using __init__.py & its role, Importing from packages', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-it201mj-4',
    subjectId: 'sub-sy-it201mj',
    chapterNumber: 4,
    unitLabel: 'Chapter 4',
    title: 'Error Handling in OOP',
    hours: '4 hours',
    estimatedHours: 4,
    topics: [
      { code: '4.1', title: 'Try-except in modular code', subtopics: [] },
      { code: '4.2', title: 'Raising and handling custom exceptions', subtopics: [] },
      { code: '4.3', title: 'Creating a custom exception class in a module', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-it201mj-5',
    subjectId: 'sub-sy-it201mj',
    chapterNumber: 5,
    unitLabel: 'Chapter 5',
    title: 'GUI and Object-Oriented Programming',
    hours: '8 hours',
    estimatedHours: 8,
    topics: [
      { code: '5.1', title: 'Review of GUI Basics Recap of Tkinter basics (widgets, layout managers, events)', subtopics: [] },
      {
        code: '5.2',
        title: 'Advanced Widgets and Controls',
        subtopics: ['Treeview widget (displaying tables)', 'Notebook (Tabbed interfaces)', 'Spinbox, Scale, Progressbar', 'Widget customization (fonts, styles, colors)']
      },
      {
        code: '5.3',
        title: 'File Dialogs and Data Integration',
        subtopics: ['Using filedialog for file I/O', 'messagebox and simpledialog', 'Reading/writing files from GUI (text, CSV, JSON)']
      }
    ]
  }),

  // ================= IT202MJ (4 chapters, Sem III) =================
  makeChapter({
    id: 'chap-sy-it202mj-1',
    subjectId: 'sub-sy-it202mj',
    chapterNumber: 1,
    unitLabel: 'Chapter 1',
    title: 'Introduction to PL/PGSQL',
    hours: '8 hours',
    estimatedHours: 8,
    topics: [
      { code: '1.1', title: 'Introduction', subtopics: [] },
      { code: '1.2', title: 'Data Types', subtopics: [] },
      { code: '1.3', title: 'Language structure', subtopics: [] },
      { code: '1.4', title: 'Controlling the program flow', subtopics: ['conditional statements', 'loops'] },
      { code: '1.5', title: 'Functions', subtopics: [] },
      { code: '1.6', title: 'Handling errors and exceptions', subtopics: [] },
      { code: '1.7', title: 'Cursors', subtopics: [] },
      { code: '1.8', title: 'Triggers', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-it202mj-2',
    subjectId: 'sub-sy-it202mj',
    chapterNumber: 2,
    unitLabel: 'Chapter 2',
    title: 'Transaction Concepts',
    hours: '8 hours',
    estimatedHours: 8,
    topics: [
      { code: '2.1', title: 'Transaction', subtopics: [] },
      { code: '2.2', title: 'Properties of transaction', subtopics: [] },
      { code: '2.3', title: 'States of transactions', subtopics: [] },
      { code: '2.4', title: 'Schedules', subtopics: [] },
      { code: '2.5', title: 'Types of schedules', subtopics: [] },
      { code: '2.6', title: 'Concept of serializability', subtopics: [] },
      { code: '2.7', title: 'Precedence graph for serializability', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-it202mj-3',
    subjectId: 'sub-sy-it202mj',
    chapterNumber: 3,
    unitLabel: 'Chapter 3',
    title: 'Concurrency Control',
    hours: '9 hours',
    estimatedHours: 9,
    topics: [
      { code: '3.1', title: 'Locks, Types of Locks', subtopics: [] },
      { code: '3.2', title: 'Ensuring serializability by locks', subtopics: [] },
      { code: '3.3', title: 'Lock Based Protocols - 2PL, 2PL and its variations.', subtopics: [] },
      { code: '3.4', title: 'Multiple Granularity locking protocol', subtopics: [] },
      { code: '3.5', title: 'Basic Timestamp method for concurrency', subtopics: [] },
      { code: '3.6', title: 'Thomas Write Rule', subtopics: [] },
      { code: '3.7', title: 'Deadlock', subtopics: [] },
      { code: '3.8', title: 'Deadlock Detection and Recovery (Wait for graph).', subtopics: [] },
      { code: '3.9', title: 'Deadlock Prevention Algorithms (Wound-wait, Wait-die)', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-it202mj-4',
    subjectId: 'sub-sy-it202mj',
    chapterNumber: 4,
    unitLabel: 'Chapter 4',
    title: 'Crash and recovery',
    hours: '5 hours',
    estimatedHours: 5,
    topics: [
      { code: '4.1', title: 'Concepts of failure, Failure Classification', subtopics: [] },
      { code: '4.2', title: 'Recovery concepts', subtopics: [] },
      { code: '4.3', title: 'Log base recovery techniques (Deferred and Immediate update)', subtopics: [] },
      { code: '4.4', title: 'Checkpoints', subtopics: [] },
      { code: '4.5', title: 'Recovery with concurrent transactions', subtopics: [] },
      { code: '4.6', title: 'Database backup and recovery from catastrophic failures', subtopics: [] }
    ]
  }),

  // ================= IT221VSC (5 chapters, Sem III) =================
  makeChapter({
    id: 'chap-sy-it221vsc-1',
    subjectId: 'sub-sy-it221vsc',
    chapterNumber: 1,
    unitLabel: 'Chapter 1',
    title: 'Introduction to E Commerce',
    hours: '6 hours',
    estimatedHours: 6,
    topics: [
      { code: '1.1', title: 'Introduction To Electronic Commerce', subtopics: ['Definition', 'Features of E-Commerce', 'Need to study e-commerce', 'Scope of e-commerce'] },
      { code: '1.2', title: 'Unique features of E-Commerce', subtopics: [] },
      { code: '1.3', title: 'History and Evolution of E-commerce', subtopics: ['History and Evolution of E-commerce', 'Importance of E-Commerce in the Modern Business Environment', 'Difference between E-Commerce and E-Business'] },
      { code: '1.4', title: 'E-Commerce Architecture Types', subtopics: ['Client-Server Architecture', 'Two-Tier Architecture', 'Three-Tier Architecture'] },
      { code: '1.5', title: 'Types of E-Commerce Models', subtopics: ['B2C', 'B2B', 'C2C', 'C2B', 'P2P', 'B2G'] },
      { code: '1.6', title: 'Advantages and Limitations of E-Commerce', subtopics: [] },
      { code: '1.7', title: 'Uses of E-Commerce', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-it221vsc-2',
    subjectId: 'sub-sy-it221vsc',
    chapterNumber: 2,
    unitLabel: 'Chapter 2',
    title: 'Internet Service Provider',
    hours: '4 hours',
    estimatedHours: 4,
    topics: [
      { code: '2.1', title: 'Electronic Commerce – A Generic Framework', subtopics: [] },
      { code: '2.2', title: 'ELECTRONIC DATA INTERCHANGE (EDI)', subtopics: ['Definition', 'Components of EDI', 'Advantages & Disadvantages of EDI', 'EDI Standards'] },
      { code: '2.3', title: 'Issues involved in E-Commerce', subtopics: [] },
      { code: '2.4', title: 'Basic Concepts of Internet', subtopics: ['Definition', 'Domain Name System', 'Advantages of Internet', 'Requirements of Internet'] },
      { code: '2.5', title: 'Internet Service Provider, Types of Internet Service Providers', subtopics: [] },
      { code: '2.6', title: 'World Wide Web, WWW Technologies', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-it221vsc-3',
    subjectId: 'sub-sy-it221vsc',
    chapterNumber: 3,
    unitLabel: 'Chapter 3',
    title: 'Electronic Payment Systems',
    hours: '6 hours',
    estimatedHours: 6,
    topics: [
      { code: '3.1', title: 'Electronic Payment System', subtopics: ['Introduction', 'Types of Electronic Payment Systems', 'Traditional Payment System vs Electronics Payment System'] },
      { code: '3.2', title: 'E-Commerce Platforms', subtopics: ['Overview of major platforms like Amazon, eBay, Shopify, etc.'] },
      { code: '3.3', title: 'Social networks and online communities, Online auctions, E-commerce portals', subtopics: [] },
      { code: '3.4', title: 'E-Commerce Payment Systems', subtopics: ['Credit Cards', 'Debit Card', 'Smart Card', 'E-Money', 'PayPal', 'Digital Wallets', 'Electronic Fund Transfer (EFT) etc.'] },
      { code: '3.5', title: 'Electronic billing presentment and Electronics payments and Protocols', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-it221vsc-4',
    subjectId: 'sub-sy-it221vsc',
    chapterNumber: 4,
    unitLabel: 'Chapter 4',
    title: 'Legal, Ethical, and Security Issues in E-Commerce',
    hours: '7 hours',
    estimatedHours: 7,
    topics: [
      { code: '4.1', title: 'Legal Aspects', subtopics: ['Consumer protection', 'digital contracts', 'data privacy', 'intellectual property'] },
      { code: '4.2', title: 'Cybersecurity in E-Commerce', subtopics: ['Secure online payments', 'fraud prevention', 'safe data handling'] },
      { code: '4.3', title: 'Ethical Issues', subtopics: ['Privacy concerns', 'online transparency', 'responsible marketing'] },
      { code: '4.4', title: 'Security Issues', subtopics: ['Security Requirements in Electronic Payment Systems', 'Threats in Computer Systems: Virus, Cyber Crime', 'Network Security: Encryption', 'Security Protocols in Security – SSL, SHTTP'] },
      { code: '4.5', title: 'Protecting Web server with a Firewall, Firewall and the Security Policy, Network Firewalls and Application Firewalls, Proxy Server.', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-it221vsc-5',
    subjectId: 'sub-sy-it221vsc',
    chapterNumber: 5,
    unitLabel: 'Chapter 5',
    title: 'Digital Marketing Concepts & Optimizing E-Commerce System',
    hours: '7 hours',
    estimatedHours: 7,
    topics: [
      { code: '5.1', title: 'Digital Marketing', subtopics: ['Definition', 'Online Advertisement', 'Display Ad Marketing'] },
      { code: '5.2', title: 'E-mail Marketing, Affiliate Marketing, Social Marketing, Mobile Marketing, Local Marketing, Online Marketing Metrics', subtopics: [] },
      { code: '5.3', title: 'Search Engine Optimization, Working mechanisms of Search Engines, On Page SEO, Off Page SEO, Page Ranks', subtopics: [] },
      { code: '5.4', title: 'Using Google Analytics, Social Media Analytics', subtopics: [] },
      { code: '5.5', title: 'Recommendation Systems', subtopics: ['Collaborative', 'Content Based', 'Use of Recommendation Systems in E-commerce'] }
    ]
  }),

  // ================= IT241MN Option 1: Wireless Networking (5 chapters, Sem III) =================
  makeChapter({
    id: 'chap-sy-it241mn-opt1-1',
    subjectId: 'sub-sy-it241mn-opt1',
    chapterNumber: 1,
    unitLabel: 'Chapter 1',
    title: 'Introduction to Wireless Networking',
    hours: '6 hours',
    estimatedHours: 6,
    topics: [
      { code: '1.1', title: 'Basics of wireless communication', subtopics: [] },
      { code: '1.2', title: 'Multiple Access Techniques', subtopics: ['FDMA', 'TDMA', 'CDMA'] },
      { code: '1.3', title: 'Spread Spectrum Techniques', subtopics: ['DSSS', 'FHSS'] },
      { code: '1.4', title: 'Evolution of wireless generations – 1G to 5G (Based on technological differences and advancements)', subtopics: [] },
      {
        code: '1.5',
        title: 'Wireless Networking',
        subtopics: ['1.5.1 Advantage of Wireless Networking', '1.5.2 Needs of Wireless Networking']
      }
    ]
  }),
  makeChapter({
    id: 'chap-sy-it241mn-opt1-2',
    subjectId: 'sub-sy-it241mn-opt1',
    chapterNumber: 2,
    unitLabel: 'Chapter 2',
    title: 'Wireless Network Standards & Protocols',
    hours: '6 hours',
    estimatedHours: 6,
    topics: [
      { code: '2.1', title: 'IEEE 802.11 (Wi-Fi) standards and architecture', subtopics: [] },
      { code: '2.2', title: 'WLAN components', subtopics: ['Access points', 'clients', 'SSID', 'BSS', 'ESS'] },
      { code: '2.2', title: 'Bluetooth', subtopics: ['Bluetooth architecture', 'Bluetooth protocol stack', 'Bluetooth frame structure'] },
      { code: '2.3', title: 'Zigbee & Z-wave', subtopics: ['Zigbee: Architecture, topologies, applications', 'Z wave: Protocol architecture, applications'] },
      { code: '2.4', title: 'RFID', subtopics: ['working of RFID system', 'types of RFID tags', 'RFID frequencies', 'applications'] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-it241mn-opt1-3',
    subjectId: 'sub-sy-it241mn-opt1',
    chapterNumber: 3,
    unitLabel: 'Chapter 3',
    title: 'Wireless Network Type',
    hours: '8 hours',
    estimatedHours: 8,
    topics: [
      { code: '3.1', title: 'Infrastructure-based Wireless Networks', subtopics: [] },
      { code: '3.2', title: 'Ad-hoc wireless networks', subtopics: [] },
      { code: '3.3', title: 'Wireless Sensor Networks (WSN)', subtopics: [] },
      { code: '3.4', title: 'Wireless Mesh Network (WMN)', subtopics: [] },
      { code: '3.5', title: 'Cellular Network Architecture', subtopics: [] },
      { code: '3.6', title: 'Software-Defined Wireless Networks (SDWN)', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-it241mn-opt1-4',
    subjectId: 'sub-sy-it241mn-opt1',
    chapterNumber: 4,
    unitLabel: 'Chapter 4',
    title: 'Wireless Network Security',
    hours: '5 hours',
    estimatedHours: 5,
    topics: [
      { code: '4.1', title: 'Wireless Network Security Threats', subtopics: [] },
      { code: '4.2', title: 'Types of Wireless Security Encryption (WEP, WPA, WPA2, WPA3)', subtopics: [] },
      { code: '4.3', title: 'Intrusion Detection Systems (IDS) in wireless environments', subtopics: [] },
      { code: '4.4', title: 'Best practices for securing wireless network', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-it241mn-opt1-5',
    subjectId: 'sub-sy-it241mn-opt1',
    chapterNumber: 5,
    unitLabel: 'Chapter 5',
    title: 'Emerging Trends in Wireless Networking',
    hours: '5 hours',
    estimatedHours: 5,
    topics: [
      { code: '5.1', title: 'Role of wireless networking in IoT', subtopics: [] },
      { code: '5.2', title: 'Communication between IoT devices using MQTT, CoAP', subtopics: [] },
      { code: '5.3', title: 'Case studies', subtopics: ['Wireless Sensor Networks in Smart cities', 'Healthcare', 'Agriculture', 'Automation'] },
      { code: '5.4', title: 'Future trends', subtopics: ['AI in Wireless Networks'] }
    ]
  }),

  // ================= IT241MN Option 2: Public Cloud (5 chapters, Sem III) =================
  makeChapter({
    id: 'chap-sy-it241mn-opt2-1',
    subjectId: 'sub-sy-it241mn-opt2',
    chapterNumber: 1,
    unitLabel: 'Chapter 1',
    title: 'Introduction to Public Cloud Platforms',
    hours: '6 hours',
    estimatedHours: 6,
    topics: [
      { code: '1.1', title: 'Introduction to Cloud Computing', subtopics: [] },
      { code: '1.2', title: 'Overview of Public Cloud Providers', subtopics: [] },
      { code: '1.3', title: 'Cloud Service Models - IaaS (Infrastructure as a Service), PaaS (Platform as a Service), SaaS (Software as a Service)', subtopics: [] },
      { code: '1.4', title: 'Cloud Deployment Models', subtopics: ['Public, Private, and Hybrid Cloud', 'Multi-cloud environments'] },
      { code: '1.5', title: 'Introduction to Google Cloud Platform (GCP), AWS, and Azure.', subtopics: [] },
      { code: '1.6', title: 'Comparative Analysis of Features, Pricing, and Use Cases.', subtopics: [] },
      { code: '1.7', title: 'Core Cloud Services (Compute, Storage, Networking)', subtopics: [] },
      { code: '1.8', title: 'Cloud Market Trends and Adoption in Enterprises', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-it241mn-opt2-2',
    subjectId: 'sub-sy-it241mn-opt2',
    chapterNumber: 2,
    unitLabel: 'Chapter 2',
    title: 'Google Cloud Platform (GCP)',
    hours: '5 hours',
    estimatedHours: 5,
    topics: [
      { code: '2.1', title: 'Introduction to Google Cloud Platform', subtopics: [] },
      { code: '2.2', title: 'Key GCP Services', subtopics: ['Compute Engine', 'Cloud Storage', 'Cloud SQL', 'BigQuery', 'Data analytics platform'] },
      { code: '2.3', title: 'GCP Pricing and Billing', subtopics: [] },
      { code: '2.4', title: 'Deploying Applications on GCP', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-it241mn-opt2-3',
    subjectId: 'sub-sy-it241mn-opt2',
    chapterNumber: 3,
    unitLabel: 'Chapter 3',
    title: 'Amazon Web Services (AWS): Compute and Storage Services',
    hours: '8 hours',
    estimatedHours: 8,
    topics: [
      { code: '3.1', title: 'Introduction to AWS', subtopics: [] },
      { code: '3.2', title: 'Key AWS Services', subtopics: ['EC2 (Elastic Compute Cloud)', 'S3 (Simple Storage Service)', 'RDS (Relational Database Service)', 'Serverless Computing with AWS Lambda'] },
      { code: '3.3', title: 'Compute Engine', subtopics: ['Virtual Machines and Auto-Scaling'] },
      { code: '3.4', title: 'AWS Pricing and Billing', subtopics: [] },
      { code: '3.5', title: 'Deploying Applications on AWS', subtopics: [] },
      { code: '3.6', title: 'Hands-on Lab', subtopics: ['Launch and manage VMs in each platform'] },
      { code: '3.7', title: 'Kubernetes Engine (GKE) and Containerization.', subtopics: [] },
      { code: '3.8', title: 'Virtual Private Cloud (VPC), Firewalls, Load Balancers', subtopics: [] },
      { code: '3.9', title: 'BigQuery for Data Analytics', subtopics: [] },
      { code: '3.10', title: 'AI & Machine Learning Services in GCP', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-it241mn-opt2-4',
    subjectId: 'sub-sy-it241mn-opt2',
    chapterNumber: 4,
    unitLabel: 'Chapter 4',
    title: 'Microsoft Azure: Compute and Storage Services',
    hours: '6 hours',
    estimatedHours: 6,
    topics: [
      { code: '4.1', title: 'Introduction to Microsoft Azure Architecture', subtopics: [] },
      { code: '4.2', title: 'Key Azure Services', subtopics: ['Virtual Machines (VM)', 'Azure Functions', 'App Services'] },
      { code: '4.3', title: 'Storage & Database Services', subtopics: ['Azure Blob Storage', 'Azure SQL Database', 'Cosmos DB'] },
      { code: '4.4', title: 'Block & File Storage', subtopics: ['EBS', 'File store', 'Azure Disk/File'] },
      { code: '4.5', title: 'Networking & Security in Azure', subtopics: [] },
      { code: '4.6', title: 'Data Encryption & Security Best Practices.', subtopics: [] },
      { code: '4.7', title: 'Azure Pricing and Billing', subtopics: [] },
      { code: '4.8', title: 'Deploying Applications on Azure', subtopics: [] },
      { code: '4.9', title: 'Hands-on Lab', subtopics: ['Upload, retrieve and manage data in each platform'] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-it241mn-opt2-5',
    subjectId: 'sub-sy-it241mn-opt2',
    chapterNumber: 5,
    unitLabel: 'Chapter 5',
    title: 'Deploying Applications in cloud computing',
    hours: '5 hours',
    estimatedHours: 5,
    topics: [
      { code: '5.1', title: 'Introduction', subtopics: [] },
      { code: '5.2', title: 'Cloud Migration', subtopics: [] },
      { code: '5.3', title: 'Challenges and Benefits of cloud Migration', subtopics: [] },
      { code: '5.4', title: 'Moving Applications to Cloud', subtopics: [] },
      { code: '5.5', title: 'Application Hosting in Azure', subtopics: [] },
      { code: '5.6', title: 'Google Cloud Applications', subtopics: [] }
    ]
  }),

  // ================= OE201IT (5 chapters, Sem III) =================
  makeChapter({
    id: 'chap-sy-oe201it-1',
    subjectId: 'sub-sy-oe201it',
    chapterNumber: 1,
    unitLabel: 'Chapter 1',
    title: 'E-Commerce and Business Model Concepts',
    hours: '7 Hours',
    estimatedHours: 7,
    topics: [
      { code: '1.1', title: 'Introduction to E Commerce', subtopics: ['Definition', 'Goals', 'Technical Components', 'Functions', 'Status', 'Prospects', 'Significance', 'Advantages', 'Disadvantages E-Commerce'] },
      { code: '1.2', title: 'Business Models', subtopics: ['Major Business to Consumer (B2C) Business Model Portal, E-tailor', 'Major Business to Business (B2B) Business Model, E Distributor, E-Procurement, Exchanges'] },
      { code: '1.3', title: 'Business models in Emerging E-Commerce Areas - C2C, P2P, and B2G, case studies.', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-oe201it-2',
    subjectId: 'sub-sy-oe201it',
    chapterNumber: 2,
    unitLabel: 'Chapter 2',
    title: 'E-Marketing and E-Commerce Application',
    hours: '7 Hours',
    estimatedHours: 7,
    topics: [
      { code: '2.1', title: 'Introduction, Identifying Goals, Definition', subtopics: [] },
      { code: '2.2', title: 'Browsing Behavior Model', subtopics: [] },
      {
        code: '2.3',
        title: 'Online Marketing',
        subtopics: ['2.3.1 e-Commerce and retailing', '2.3.2 e-Commerce and banking']
      },
      { code: '2.4', title: 'E-Advertising – Introduction, Purpose, Goals, advantages, disadvantages.', subtopics: [] },
      { code: '2.5', title: 'Internet Marketing Trends', subtopics: [] },
      { code: '2.6', title: 'Target Markets', subtopics: [] },
      { code: '2.7', title: 'E-Branding', subtopics: [] },
      { code: '2.8', title: 'Marketing Strategies', subtopics: [] },
      { code: '2.9', title: 'Consumer Online', subtopics: ['The Internet Audience and Consumer Behaviors'] },
      { code: '2.10', title: 'E-cycle of Internet Marketing', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-oe201it-3',
    subjectId: 'sub-sy-oe201it',
    chapterNumber: 3,
    unitLabel: 'Chapter 3',
    title: 'E-commerce Payment Method',
    hours: '6 Hours',
    estimatedHours: 6,
    topics: [
      { code: '3.1', title: 'The requirements of an electronic payment system', subtopics: [] },
      { code: '3.2', title: 'Traditional payment system, Electronic payment technology.', subtopics: [] },
      { code: '3.3', title: 'Electronic payment gateways.', subtopics: [] },
      { code: '3.4', title: 'B2B electronic payments.', subtopics: [] },
      { code: '3.5', title: 'Third-party payment processing, electronic or digital currency, characteristics, operation.', subtopics: [] },
      { code: '3.6', title: 'Online credit card payments and smart cards.', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-oe201it-4',
    subjectId: 'sub-sy-oe201it',
    chapterNumber: 4,
    unitLabel: 'Chapter 4',
    title: 'E-Commerce Laws & Regulations',
    hours: '5 Hours',
    estimatedHours: 5,
    topics: [
      { code: '4.1', title: 'Introduction to E-Commerce Laws', subtopics: [] },
      { code: '4.2', title: 'Information Technology (IT) Act, 2000 (India).', subtopics: [] },
      { code: '4.3', title: 'GDPR (General Data Protection Regulation) – EU.', subtopics: [] },
      { code: '4.4', title: 'Other Global E-Commerce Laws.', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-oe201it-5',
    subjectId: 'sub-sy-oe201it',
    chapterNumber: 5,
    unitLabel: 'Chapter 5',
    title: 'Future Trends in E-Commerce',
    hours: '5 Hours',
    estimatedHours: 5,
    topics: [
      { code: '5.1', title: 'AI & Chatbots in E-Commerce.', subtopics: [] },
      { code: '5.2', title: 'AR/VR Shopping Experiences.', subtopics: [] },
      { code: '5.3', title: 'Personalization & Data Analytics.', subtopics: [] },
      { code: '5.4', title: 'The Role of IoT in E-Commerce.', subtopics: [] }
    ]
  }),

  // ================= OE202IT (5 units, Sem III) =================
  makeChapter({
    id: 'chap-sy-oe202it-1',
    subjectId: 'sub-sy-oe202it',
    chapterNumber: 1,
    unitLabel: 'Chapter 1',
    title: 'Introduction to Web Design',
    hours: '8 hours',
    estimatedHours: 8,
    topics: [
      { code: '1.1', title: 'Introduction', subtopics: [] },
      { code: '1.2', title: 'Working of the Internet.', subtopics: [] },
      { code: '1.3', title: 'Role of Web Servers, Clients (Communication)', subtopics: [] },
      { code: '1.4', title: 'Web Browsers', subtopics: [] },
      { code: '1.5', title: 'Working of the Internet, Intranet and WWW', subtopics: [] },
      { code: '1.6', title: 'E-Mail Servers and Protocols', subtopics: [] },
      { code: '1.7', title: 'E-mail Clients and Web Based Mail Access using Browser', subtopics: [] },
      { code: '1.8', title: 'Messenger Services and Clients (Chat)', subtopics: [] },
      { code: '1.9', title: 'Advantages and Disadvantages of Internet', subtopics: [] },
      { code: '1.10', title: 'Concept of effective Web Design (Web site, classification of website, Advantages and Disadvantages of website)', subtopics: [] },
      { code: '1.11', title: 'Fundamental Principles of Web page design and issues', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-oe202it-2',
    subjectId: 'sub-sy-oe202it',
    chapterNumber: 2,
    unitLabel: 'Chapter 2',
    title: 'Getting Started with HTML',
    hours: '6 hours',
    estimatedHours: 6,
    topics: [
      { code: '2.1', title: 'Introduction to scripting Languages', subtopics: [] },
      { code: '2.2', title: 'HTML Editing Tools', subtopics: [] },
      {
        code: '2.3',
        title: 'WYSIWYG Authoring Tools',
        subtopics: [
          '2.3.1 HTML Script',
          '2.3.2 Basic HTML Document Structure',
          '2.3.3 Common HTML Tags and its attributes',
          '2.3.4 Design HTML Tags',
          '2.3.5 Text Formatting and Styles',
          '2.3.6 Images and Graphics',
          '2.3.7 Button, Formatting and Style',
          '2.3.8 Lists',
          '2.3.9 Hyperlinks'
        ]
      },
      { code: '2.4', title: 'Multimedia', subtopics: [] },
      { code: '2.5', title: 'Frames', subtopics: [] },
      { code: '2.6', title: 'HTML Forms', subtopics: [] },
      { code: '2.7', title: 'Linking Web pages', subtopics: [] },
      { code: '2.8', title: 'Publishing Web Pages', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-oe202it-3',
    subjectId: 'sub-sy-oe202it',
    chapterNumber: 3,
    unitLabel: 'Chapter 3',
    title: 'Tables',
    hours: '6 hours',
    estimatedHours: 6,
    topics: [
      { code: '3.1', title: 'Table Structure', subtopics: [] },
      { code: '3.2', title: 'Table tags', subtopics: [] },
      { code: '3.3', title: 'Affecting table appearance', subtopics: [] },
      { code: '3.4', title: 'Table troubleshooting', subtopics: [] },
      { code: '3.5', title: 'Tips and tricks', subtopics: [] },
      { code: '3.6', title: 'Standard table templates', subtopics: [] },
      { code: '3.7', title: 'Multipart images in tables', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-oe202it-4',
    subjectId: 'sub-sy-oe202it',
    chapterNumber: 4,
    unitLabel: 'Chapter 4',
    title: 'Frame / Forms',
    hours: '6 hours',
    estimatedHours: 6,
    topics: [
      { code: '4.1', title: 'Introduction to frames', subtopics: [] },
      { code: '4.2', title: 'Basic frameset structure', subtopics: [] },
      { code: '4.3', title: 'The frame function, appearance and Targeting frames.', subtopics: [] },
      { code: '4.4', title: 'The Inline (Floating) frames and Frame design tips and tricks', subtopics: [] },
      { code: '4.5', title: 'Forms', subtopics: ['FORM elements', 'FORM attributes', 'Unconventional use of FORM elements'] },
      { code: '4.8', title: 'Demystifying CGI', subtopics: [] },
      { code: '4.9', title: 'Retrieving parameter value using getParameter() method', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-oe202it-5',
    subjectId: 'sub-sy-oe202it',
    chapterNumber: 5,
    unitLabel: 'Case Studies',
    title: 'Case Studies',
    hours: '4 hours',
    estimatedHours: 4,
    topics: [
      { code: 'Case study 1', title: 'Creation of forms, small case study to create HTML pages using all the above learnt techniques.', subtopics: [] },
      { code: 'Case study 2', title: 'Creation of Forms layout designing by using div element with CSS property', subtopics: [] },
      { code: 'Case study 3', title: 'Create Multiple Web pages link them to publish a small website.', subtopics: [] }
    ]
  }),

  // ================= OE203IT (4 units, Sem III) =================
  makeChapter({
    id: 'chap-sy-oe203it-1',
    subjectId: 'sub-sy-oe203it',
    chapterNumber: 1,
    unitLabel: 'Chapter 1',
    title: 'History of Digital Marketing',
    hours: '8 Hours',
    estimatedHours: 8,
    topics: [
      { code: '1.1', title: 'Introduction', subtopics: [] },
      { code: '1.2', title: 'Offline digital marketing - Electronic billboards, Radio marketing, T.V. marketing, Phone marketing', subtopics: [] },
      { code: '1.3', title: 'Online marketing - Search Engine Optimization (SEO), Social media marketing, E-mail marketing', subtopics: [] },
      { code: '1.4', title: 'Difference between conventional marketing and online marketing.', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-oe203it-2',
    subjectId: 'sub-sy-oe203it',
    chapterNumber: 2,
    unitLabel: 'Chapter 2',
    title: 'Internet Marketing',
    hours: '8 Hours',
    estimatedHours: 8,
    topics: [
      { code: '2.1', title: 'Structure of Website - Team', subtopics: [] },
      { code: '2.2', title: 'Types of website - Static Website, Dynamic website, Personal, Commercial, Governmental, Non-profit organization', subtopics: [] },
      { code: '2.3', title: 'Web Portals - Type of Portals', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-oe203it-3',
    subjectId: 'sub-sy-oe203it',
    chapterNumber: 3,
    unitLabel: 'Chapter 3',
    title: 'Classification of e-Commerce',
    hours: '8 Hours',
    estimatedHours: 8,
    topics: [
      { code: '3.1', title: 'Business to Business (B2B) Model', subtopics: [] },
      { code: '3.2', title: 'Business to Consumer (B2C) Model', subtopics: [] },
      { code: '3.3', title: 'Consumer to Consumer (C2C) Model', subtopics: [] },
      { code: '3.4', title: 'Consumer to Business (C2B / B2B) Model', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-oe203it-4',
    subjectId: 'sub-sy-oe203it',
    chapterNumber: 4,
    unitLabel: 'Case Study',
    title: 'Case Study',
    hours: '6 Hours',
    estimatedHours: 6,
    topics: [
      { code: 'Case Study 1', title: 'Digital Platform like subscription-based streaming service that offers a vast library of TV shows, movies, documentaries, and original content. (eg. Prime Video, Netflix etc)', subtopics: [] },
      { code: 'Case Study 2', title: 'Any Private sector bank in India – Digital Transformation and Customer Engagement, Retail banking, corporate banking, credit cards, loans, digital banking, etc.', subtopics: [] },
      { code: 'Case Study 3', title: 'Multispecialty Hospital in 2-Tier city - Cardiology and Orthopedic Departments', subtopics: [] },
      { code: 'Case Study 4', title: 'Content Marketing - like HubSpot Content Marketing creates valuable content like blog posts, e-books and infographics that address their target audience and establishing themselves as thought leaders and attracting potential customers.', subtopics: [] },
      { code: 'Case Study 5', title: 'Any Newspaper like The New York Times – Digital Subscription Growth - Transition from print to digital revenue through subscriptions', subtopics: [] }
    ]
  }),

  // ================= OE204IT (4 units, Sem III) =================
  makeChapter({
    id: 'chap-sy-oe204it-1',
    subjectId: 'sub-sy-oe204it',
    chapterNumber: 1,
    unitLabel: 'Unit 1',
    title: 'Introduction to Artificial Intelligence',
    hours: '8 hours',
    estimatedHours: 8,
    topics: [
      { code: '1.1', title: 'Definition and scope of AI', subtopics: [] },
      { code: '1.2', title: 'Historical overview and key milestones', subtopics: [] },
      { code: '1.3', title: 'Differentiating AI from human intelligence', subtopics: [] },
      { code: '1.4', title: 'Types of AI tools', subtopics: ['Text', 'image', 'audio', 'video', 'coding', 'automation'] },
      { code: '1.5', title: 'Where to find free AI tools? (Google AI, Open AI, Hugging Face, etc.)', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-oe204it-2',
    subjectId: 'sub-sy-oe204it',
    chapterNumber: 2,
    unitLabel: 'Unit 2',
    title: 'AI Subfields',
    hours: '6 hours',
    estimatedHours: 6,
    topics: [
      { code: '2.1', title: 'Machine learning', subtopics: ['Supervised', 'unsupervised', 'reinforcement learning'] },
      { code: '2.2', title: 'Deep learning and neural networks', subtopics: [] },
      { code: '2.3', title: 'Natural language processing (NLP) and computer vision', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-oe204it-3',
    subjectId: 'sub-sy-oe204it',
    chapterNumber: 3,
    unitLabel: 'Unit 3',
    title: 'Applications of AI',
    hours: '8 hours',
    estimatedHours: 8,
    topics: [
      { code: '3.1', title: 'AI in healthcare', subtopics: ['Diagnosis', 'treatment', 'medical imaging'] },
      { code: '3.2', title: 'AI in finance', subtopics: ['Fraud detection', 'algorithmic trading', 'risk assessment'] },
      { code: '3.3', title: 'AI in transportation', subtopics: ['Autonomous vehicles', 'traffic optimization'] },
      { code: '3.4', title: 'AI in customer service and chatbots', subtopics: [] },
      { code: '3.5', title: 'AI in education', subtopics: ['Personalized learning', 'intelligent tutoring systems'] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-oe204it-4',
    subjectId: 'sub-sy-oe204it',
    chapterNumber: 4,
    unitLabel: 'Unit 4',
    title: 'Ethical and Social Implications of AI',
    hours: '8 hours',
    estimatedHours: 8,
    topics: [
      { code: '4.1', title: 'Bias and fairness in AI systems.', subtopics: [] },
      { code: '4.2', title: 'Privacy and data protection concerns', subtopics: [] },
      { code: '4.3', title: 'Impact of AI on employment and the workforce', subtopics: [] },
      { code: '4.4', title: 'AI and social inequality', subtopics: [] }
    ]
  }),

  // ================= IT201IKS (4 chapters, Sem III) =================
  makeChapter({
    id: 'chap-sy-it201iks-1',
    subjectId: 'sub-sy-it201iks',
    chapterNumber: 1,
    unitLabel: 'Chapter 1',
    title: 'Vedic Mathematics & Computational Thinking',
    hours: '8 hours',
    estimatedHours: 8,
    topics: [
      { code: '1.1', title: 'Introduction to Vedic Mathematics', subtopics: ['Origins and importance in ancient India', 'Sutras and their logical foundation'] },
      { code: '1.2', title: 'Basic Arithmetic using Vedic Methods', subtopics: ['Addition', 'subtraction', 'multiplication', 'division tricks'] },
      { code: '1.3', title: 'Algebraic Applications of Vedic Mathematics', subtopics: ['Squaring', 'square roots', 'cube roots', 'factorization'] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-it201iks-2',
    subjectId: 'sub-sy-it201iks',
    chapterNumber: 2,
    unitLabel: 'Chapter 2',
    title: 'Introduction to Nyaya (Indian Logic)',
    hours: '8 hours',
    estimatedHours: 8,
    topics: [
      { code: '2.1', title: 'Introduction to Nyaya Philosophy', subtopics: ['Introduction to Nyaya (Indian Logic)', 'Overview of Indian philosophical schools', 'Importance of Nyaya in logical reasoning', 'Types of reasoning (Anumana, Pramana, etc.)'] },
      { code: '2.2', title: "Nyaya's Four Sources of Knowledge (Pramana)", subtopics: ['Perception', 'inference', 'comparison', 'verbal Testimony'] },
      { code: '2.3', title: 'Types of Argumentations in Nyaya & Applications in AI & Machine Learning', subtopics: ['Vada (truth-based), Jalpa (debate-focused), Vitanda (criticism)', 'Applications in AI & Machine Learning: Logical reasoning models, expert systems, and rule-based AI'] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-it201iks-3',
    subjectId: 'sub-sy-it201iks',
    chapterNumber: 3,
    unitLabel: 'Chapter 3',
    title: "Panini's Astadhyayi & Chandasastra",
    hours: '8 hours',
    estimatedHours: 8,
    topics: [
      { code: '3.1', title: "Introduction to Panini's Astadhyayi", subtopics: ['Historical background and linguistic importance'] },
      { code: '3.2', title: 'Rule-Based System of Sanskrit Grammar', subtopics: ['Sutras', 'meta-rules', 'recursion', 'transformations'] },
      { code: '3.3', title: "Chandasastra's Binary logic and combinatorial techniques", subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-it201iks-4',
    subjectId: 'sub-sy-it201iks',
    chapterNumber: 4,
    unitLabel: 'Chapter 4',
    title: 'Applications of IKS in Computer Science',
    hours: '6 hours',
    estimatedHours: 6,
    topics: [
      { code: '4.1', title: 'Mind and cognition in Samkhya and Yoga', subtopics: ['AI insights'] },
      { code: '4.2', title: 'Machine Learning and Indian philosophies', subtopics: ['Understanding of human cognition in Indian philosophical schools (Advaita, Samkhya and Yoga)'] },
      { code: '4.3', title: 'Cryptography and Security', subtopics: ["Ancient cryptographic methods in Kautilya's Arthashastra", 'protecting information: analogies from Indian traditions'] }
    ]
  }),

  // ================= IT251MJ (5 chapters, Sem IV) =================
  makeChapter({
    id: 'chap-sy-it251mj-1',
    subjectId: 'sub-sy-it251mj',
    chapterNumber: 1,
    unitLabel: 'Chapter 1',
    title: 'Foundations of Python Ecosystem',
    hours: '5 hours',
    estimatedHours: 5,
    topics: [
      { code: '1.5', title: 'Introduction to Python Ecosystem, Setting up Python environments (Anaconda, Virtualenv, venv)', subtopics: [] },
      { code: '1.6', title: 'Package management with pip and conda', subtopics: [] },
      { code: '1.7', title: 'Introduction to Jupyter Notebooks and IDEs (VS Code, PyCharm)', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-it251mj-2',
    subjectId: 'sub-sy-it251mj',
    chapterNumber: 2,
    unitLabel: 'Chapter 2',
    title: 'Data Handling and Analysis Libraries',
    hours: '5 hours',
    estimatedHours: 5,
    topics: [
      { code: '2.1', title: 'Working with NumPy for numerical computations', subtopics: [] },
      { code: '2.2', title: 'Data manipulation with Pandas', subtopics: [] },
      { code: '2.3', title: 'Working with DateTime and Missing Data', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-it251mj-3',
    subjectId: 'sub-sy-it251mj',
    chapterNumber: 3,
    unitLabel: 'Chapter 3',
    title: 'Application and Web Development Frameworks',
    hours: '7 hours',
    estimatedHours: 7,
    topics: [
      { code: '3.1', title: 'Building command-line apps with argparse and Click', subtopics: [] },
      { code: '3.2', title: 'GUI Development using Tkinter or PyQt', subtopics: [] },
      { code: '3.3', title: 'Web Development with Flask and introduction to FastAPI', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-it251mj-4',
    subjectId: 'sub-sy-it251mj',
    chapterNumber: 4,
    unitLabel: 'Chapter 4',
    title: 'Visualization and Reporting',
    hours: '4 hours',
    estimatedHours: 4,
    topics: [
      { code: '3.1', title: 'Introduction to Data Visualization, Matplotlib – Basic Plotting, Seaborn – Statistical Plots', subtopics: [] },
      { code: '3.2', title: 'Creating Summary Reports using pandas-profiling.', subtopics: [] },
      { code: '3.3', title: 'Exporting Reports (PDF, Excel)', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-it251mj-5',
    subjectId: 'sub-sy-it251mj',
    chapterNumber: 5,
    unitLabel: 'Chapter 5',
    title: 'Automation, Utilities, and Applied Libraries',
    hours: '8 hours',
    estimatedHours: 8,
    topics: [
      { code: '4.1', title: 'File I/O and OS Operations (os, shutil, pathlib), Working with csv, json, and xml files', subtopics: [] },
      { code: '4.2', title: 'Email and Notification Automation (smtplib, email)', subtopics: [] },
      { code: '4.3', title: 'Working with PDFs and Excel (PyPDF2, openpyxl, xlsxwriter)', subtopics: [] },
      { code: '4.4', title: 'Introduction to Scheduling with schedule and time', subtopics: [] }
    ]
  }),

  // ================= IT252MJ (5 chapters, Sem IV) =================
  makeChapter({
    id: 'chap-sy-it252mj-1',
    subjectId: 'sub-sy-it252mj',
    chapterNumber: 1,
    unitLabel: 'Chapter 1',
    title: 'Fundamentals of EDA',
    hours: '4 hours',
    estimatedHours: 4,
    topics: [
      { code: '1.1', title: 'Meaning of Exploratory Data Analysis', subtopics: [] },
      { code: '1.2', title: 'Importance of Data Analysis', subtopics: [] },
      { code: '1.3', title: 'Different types of data analysis.', subtopics: [] },
      { code: '1.4', title: 'Data analysis vs exploratory data analysis', subtopics: [] },
      { code: '1.5', title: 'Main phases/steps involved in exploratory data analysis', subtopics: [] },
      { code: '1.6', title: 'Advantages and Applications areas of EDA.', subtopics: [] },
      { code: '1.7', title: 'The software tools required for/used in EDA.', subtopics: [] },
      { code: '1.8', title: 'Different types of Exploratory Data Analysis', subtopics: [] },
      { code: '1.9', title: 'EDA techniques', subtopics: ['Univariate non-graphical', 'Multivariate non-graphical', 'Univariate graphical', 'Multivariate graphical'] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-it252mj-2',
    subjectId: 'sub-sy-it252mj',
    chapterNumber: 2,
    unitLabel: 'Chapter 2',
    title: 'Understanding Data Analysis',
    hours: '8 hours',
    estimatedHours: 8,
    topics: [
      { code: '5.2', title: 'Significance of EDA – Making sense of data.', subtopics: [] },
      { code: '5.3', title: 'Types of data qualitative and quantitative data', subtopics: [] },
      { code: '5.4', title: 'Measurement scales - Comparing EDA with classical and Bayesian analysis.', subtopics: [] },
      { code: '5.5', title: 'Python libraries & Data preprocessing', subtopics: ['Python libraries: numpy, pandas, scipy', 'Data preprocessing: Steps involved in data preprocessing'] },
      { code: '5.6', title: 'Data transformation techniques/Data Wrangling', subtopics: ['functionalities of data Wrangling', 'Combining and Merging Datasets', 'filtering dataset', 'removing duplication', 'Reshaping and Pivoting'] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-it252mj-3',
    subjectId: 'sub-sy-it252mj',
    chapterNumber: 3,
    unitLabel: 'Chapter 3',
    title: 'Graphical Exploratory Data Analysis',
    hours: '8 hours',
    estimatedHours: 8,
    topics: [
      { code: '3.1', title: 'Python libraries for visualization', subtopics: ['matplotlib and seaborn', 'Difference between seaborn and matplotlib libraries'] },
      { code: '3.2', title: 'Visual Aids for EDA', subtopics: ['Implementing various types of Plots using matplotlib and seaborn', 'Line plot', 'Bar plot', 'Scatter plot', 'Table chart', 'Box plot', 'Histogram plot', 'Pie chart, etc.'] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-it252mj-4',
    subjectId: 'sub-sy-it252mj',
    chapterNumber: 4,
    unitLabel: 'Chapter 4',
    title: 'EDA Methods and Techniques',
    hours: '6 hours',
    estimatedHours: 6,
    topics: [
      { code: '4.1', title: 'EDA methods', subtopics: ['Data visualization', 'Correlation analysis and its types', 'Dimension reduction (PCA)', 'Clustering (k-means and hierarchical clustering)', 'Outlier detection (Z-score, IQR)'] },
      { code: '4.2', title: 'Types of analysis', subtopics: ['Univariate, Bivariate and Multivariate analysis', 'Multivariate analysis using Titanic dataset'] },
      { code: '4.3', title: 'Grouping dataset', subtopics: ['Understanding groupby()', 'groupby mechanics', 'cross tabulation'] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-it252mj-5',
    subjectId: 'sub-sy-it252mj',
    chapterNumber: 5,
    unitLabel: 'Chapter 5',
    title: 'Descriptive Statistics and Inferential Statistics',
    hours: '4 hours',
    estimatedHours: 4,
    topics: [
      { code: '5.1', title: 'Understanding statistics', subtopics: [] },
      { code: '5.2', title: 'Types of statistics (descriptive and inferential) & Inferential Statistics', subtopics: ['Frequency Distribution', 'Measures of central tendency (Mean, Median, Mode)', 'Inferential Statistics: Hypothesis testing, Types of hypothesis testing, Z-test, T-test'] },
      { code: '5.3', title: 'Regression Analysis, Types of regression (simple, multiple, polynomial, logistic).', subtopics: [] },
      { code: '5.4', title: 'Advanced data visualization tool', subtopics: ['Tableau - Connecting to data', 'Creating Sheets and Dashboards'] }
    ]
  }),

  // ================= IT231VSC (5 chapters, Sem IV) =================
  makeChapter({
    id: 'chap-sy-it231vsc-1',
    subjectId: 'sub-sy-it231vsc',
    chapterNumber: 1,
    unitLabel: 'Chapter 1',
    title: 'Introduction to Software Engineering',
    hours: '5 Lectures',
    estimatedHours: 5,
    topics: [
      { code: '1.1', title: 'Definition of Software Engineering', subtopics: [] },
      { code: '1.2', title: 'Characteristics of Software', subtopics: [] },
      { code: '1.3', title: 'General Principles', subtopics: [] },
      { code: '1.4', title: 'Software Application Domain', subtopics: [] },
      { code: '1.5', title: 'Need for software Engineering', subtopics: [] },
      { code: '1.6', title: 'Software Engineering: A layered technology', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-it231vsc-2',
    subjectId: 'sub-sy-it231vsc',
    chapterNumber: 2,
    unitLabel: 'Chapter 2',
    title: 'Software Development Life Cycle (SDLC)',
    hours: '8 Lectures',
    estimatedHours: 8,
    topics: [
      { code: '2.1', title: 'Introduction', subtopics: [] },
      { code: '2.2', title: 'Activities of SDLC', subtopics: [] },
      { code: '2.3', title: 'A Generic Process Model', subtopics: [] },
      {
        code: '2.4',
        title: 'Software Paradigms',
        subtopics: [
          '2.4.1 Waterfall Model',
          '2.4.2 Incremental Process Models',
          '2.4.3 Evolutionary process Models (Prototyping and Spiral Model)',
          '2.4.4 RAD Model',
          '2.4.5 Concurrent Models'
        ]
      }
    ]
  }),
  makeChapter({
    id: 'chap-sy-it231vsc-3',
    subjectId: 'sub-sy-it231vsc',
    chapterNumber: 3,
    unitLabel: 'Chapter 3',
    title: 'Requirement Engineering',
    hours: '7 Lectures',
    estimatedHours: 7,
    topics: [
      { code: '3.1', title: 'Introduction', subtopics: [] },
      {
        code: '3.2',
        title: 'Requirement Engineering Tasks',
        subtopics: [
          '3.2.1 Inception',
          '3.2.2 Elicitation',
          '3.2.3 Elaboration',
          '3.2.4 Negotiation',
          '3.2.5 Specification',
          '3.2.6 Validation'
        ]
      },
      {
        code: '3.3',
        title: 'Software Requirement Specification (SRS)',
        subtopics: ['3.3.1 Developing Use Cases (UML)']
      },
      { code: '3.4', title: 'Feasibility Study', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-it231vsc-4',
    subjectId: 'sub-sy-it231vsc',
    chapterNumber: 4,
    unitLabel: 'Chapter 4',
    title: 'Analysis and Design Engineering',
    hours: '6 Lecture',
    estimatedHours: 6,
    topics: [
      { code: '4.1', title: 'Introduction to DFD', subtopics: [] },
      { code: '4.2', title: 'Basic Notations', subtopics: [] },
      { code: '4.3', title: 'Context Level DFD', subtopics: [] },
      { code: '4.4', title: '1st Level DFD', subtopics: [] },
      { code: '4.5', title: '2nd Level DFD', subtopics: [] },
      { code: '4.6', title: 'Input and Output Screen Design', subtopics: [] },
      { code: '4.7', title: 'Cover at least three case studies on above topics', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-it231vsc-5',
    subjectId: 'sub-sy-it231vsc',
    chapterNumber: 5,
    unitLabel: 'Chapter 5',
    title: 'Agile Development',
    hours: '4 Lectures',
    estimatedHours: 4,
    topics: [
      { code: '5.1', title: 'What is Agility?', subtopics: [] },
      {
        code: '5.2',
        title: 'Agile Process',
        subtopics: [
          '5.2.1 Agility Principles',
          '5.2.2 The Politics of Agile Development'
        ]
      },
      { code: '5.3', title: 'Extreme Programming (XP)', subtopics: [] }
    ]
  }),

  // ================= IT291MN Option 1: Cryptography & Network Security (6 units, Sem IV) =================
  makeChapter({
    id: 'chap-sy-it291mn-opt1-1',
    subjectId: 'sub-sy-it291mn-opt1',
    chapterNumber: 1,
    unitLabel: 'Unit 1',
    title: 'Computer Security Essentials',
    hours: '3 hours',
    estimatedHours: 3,
    topics: [
      { code: '1.1', title: 'Computer and Network Security – an Introduction', subtopics: [] },
      { code: '1.2', title: 'Need for Security', subtopics: [] },
      { code: '1.3', title: 'Security Approaches and Principles', subtopics: [] },
      { code: '1.4', title: 'OSI Security Architecture', subtopics: [] },
      { code: '1.5', title: 'Security Services and Mechanisms', subtopics: [] },
      { code: '1.6', title: 'Network Security Model', subtopics: [] },
      { code: '1.7', title: 'Email Security (Domain Key Identified Mail (DKIM))', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-it291mn-opt1-2',
    subjectId: 'sub-sy-it291mn-opt1',
    chapterNumber: 2,
    unitLabel: 'Unit 2',
    title: 'Symmetric Key Cryptographic Algorithms - Substitution Techniques',
    hours: '5 hours',
    estimatedHours: 5,
    topics: [
      { code: '2.1', title: 'Introduction, Algorithm Types and Modes', subtopics: [] },
      { code: '2.2', title: 'Symmetric Cipher Model (Plain Text and Cipher Text, Cryptography, Cryptanalysis, Brute-Force Attack)', subtopics: [] },
      { code: '2.3', title: 'Encryption and Decryption', subtopics: [] },
      { code: '2.4', title: 'Substitution Techniques (Caesar Cipher, Monoalphabetic Ciphers, Playfair Cipher, Hill Cipher, Polyalphabetic Ciphers, One-Time Pad)', subtopics: [] },
      { code: '2.5', title: 'Types of security Attacks (General view and Technical view, Active and Passive attacks)', subtopics: [] },
      { code: '2.6', title: 'Possible Types of Attacks on substitution technique', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-it291mn-opt1-3',
    subjectId: 'sub-sy-it291mn-opt1',
    chapterNumber: 3,
    unitLabel: 'Unit 3',
    title: 'Symmetric Key Cryptographic Algorithms - Transposition Techniques',
    hours: '10 hours',
    estimatedHours: 10,
    topics: [
      { code: '3.1', title: 'Transposition Techniques (Single Columnar, Double Columnar) - Rail Fence technique, Simple Columnar transposition Technique', subtopics: [] },
      { code: '3.2', title: 'Possible Types of Attacks on transposition technique', subtopics: [] },
      { code: '3.3', title: 'Key Range and Key Size', subtopics: [] },
      { code: '3.4', title: 'Block Cipher Principles and modes of operations', subtopics: [] },
      { code: '3.5', title: 'Introduction to Data Encryption Standard (DES), Advanced Encryption Standard (AES)', subtopics: [] },
      { code: '3.6', title: 'Stream Ciphers', subtopics: [] },
      { code: '3.7', title: 'RC4, RC5, Blowfish', subtopics: [] },
      { code: '3.8', title: 'Steganography (Applications, Limitations)', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-it291mn-opt1-4',
    subjectId: 'sub-sy-it291mn-opt1',
    chapterNumber: 4,
    unitLabel: 'Unit 4',
    title: 'Asymmetric Key Cryptographic Algorithms',
    hours: '4 hours',
    estimatedHours: 4,
    topics: [
      { code: '4.1', title: 'Asymmetric Key Cryptography – Introduction, History and Outline', subtopics: [] },
      { code: '4.2', title: 'Principles of Public Key Cryptosystems', subtopics: [] },
      { code: '4.3', title: 'RSA Algorithm with example', subtopics: [] },
      { code: '4.4', title: 'Diffie Hellman Key Exchange algorithm with example', subtopics: [] },
      { code: '4.5', title: 'Knapsack Algorithm', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-it291mn-opt1-5',
    subjectId: 'sub-sy-it291mn-opt1',
    chapterNumber: 5,
    unitLabel: 'Unit 5',
    title: 'Public Key Infrastructure',
    hours: '4 hours',
    estimatedHours: 4,
    topics: [
      { code: '5.1', title: 'Introduction', subtopics: [] },
      { code: '5.2', title: 'Digital Certificates, Creation of Digital Certificates', subtopics: [] },
      { code: '5.3', title: 'Digital Signatures - Direct Digital Signature, Digital Signature Standard (DSS)', subtopics: [] },
      { code: '5.4', title: 'Private Key Management (PKI and PKIX Model)', subtopics: [] },
      { code: '5.5', title: 'Public Key Cryptographic Standards (PKCS), PKI and XML Security', subtopics: [] },
      { code: '5.6', title: 'Public key – distribution of secret keys, elliptic curve cryptography', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-it291mn-opt1-6',
    subjectId: 'sub-sy-it291mn-opt1',
    chapterNumber: 6,
    unitLabel: 'Unit 6',
    title: 'Cryptographic Hash Functions',
    hours: '4 hours',
    estimatedHours: 4,
    topics: [
      { code: '6.1', title: 'Introduction and Applications', subtopics: [] },
      { code: '6.2', title: 'Simple Hash Functions (XOR and rotated XOR, XOR with Cipher Block Chaining (CBC) mode)', subtopics: [] },
      { code: '6.3', title: 'Requirements and Security', subtopics: [] },
      { code: '6.4', title: 'Hash Functions based on Cipher Block Chaining', subtopics: [] },
      { code: '6.5', title: 'Secure Hash Algorithms (SHA), SHA-3, SHA-256', subtopics: [] }
    ]
  }),

  // ================= IT291MN Option 2: Automation Tools for Cloud Deployment (4 chapters, Sem IV) =================
  makeChapter({
    id: 'chap-sy-it291mn-opt2-1',
    subjectId: 'sub-sy-it291mn-opt2',
    chapterNumber: 1,
    unitLabel: 'Chapter 1',
    title: 'Introduction to Cloud Computing and Automation',
    hours: '7 hours',
    estimatedHours: 7,
    topics: [
      { code: '1.1', title: 'Introduction to Cloud Computing', subtopics: ['Definition and characteristics', 'Cloud service models: IaaS, PaaS, And SaaS', 'Cloud deployment models: Public, Private, Hybrid', 'Benefits and challenges of cloud deployment'] },
      { code: '1.2', title: 'Need for Automation in Cloud Deployment', subtopics: ['Benefits of automation', 'Speed, efficiency, consistency', 'Challenges of manual deployment', 'Use cases of automation in cloud environments'] },
      { code: '1.3', title: 'Automation Concepts in Cloud', subtopics: ['Infrastructure as Code (IaC)', 'Configuration management basics', 'Continuous Integration and Continuous Deployment (CI/CD)'] },
      { code: '1.4', title: 'Overview of Cloud Platforms', subtopics: ['AWS, Azure, and Google Cloud Platform (GCP)', 'Native automation tools: Cloud Formation, Azure Resource Manager, GCP Deployment Manager'] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-it291mn-opt2-2',
    subjectId: 'sub-sy-it291mn-opt2',
    chapterNumber: 2,
    unitLabel: 'Chapter 2',
    title: 'Infrastructure as Code (IaC) Tools',
    hours: '6 hours',
    estimatedHours: 6,
    topics: [
      { code: '2.1', title: 'Introduction to Infrastructure as Code (IaC)', subtopics: [] },
      { code: '2.2', title: 'Terraform', subtopics: [] },
      { code: '2.3', title: 'AWS CloudFormation', subtopics: [] },
      { code: '2.4', title: 'Comparison of IaC Tools', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-it291mn-opt2-3',
    subjectId: 'sub-sy-it291mn-opt2',
    chapterNumber: 3,
    unitLabel: 'Chapter 3',
    title: 'Configuration Management and CI/CD Tools',
    hours: '8 hours',
    estimatedHours: 8,
    topics: [
      { code: '3.1', title: 'Configuration Management', subtopics: ['Definition and significance', 'Tools: Ansible, Chef, Puppet', 'Automating cloud configuration with Ansible', 'Managing cloud instances with Ansible playbooks'] },
      { code: '3.2', title: 'Continuous Integration and Continuous Deployment (CI/CD)', subtopics: ['CI/CD concepts and benefits', 'Tools: Jenkins, GitLab CI/CD, GitHub Actions', 'Automating deployment processes in cloud environments'] },
      { code: '3.3', title: 'CI/CD Pipeline Deployment', subtopics: ['Creating CI/CD pipelines', 'Automating testing and deployment', 'Integrating Docker and Kubernetes with CI/CD pipelines'] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-it291mn-opt2-4',
    subjectId: 'sub-sy-it291mn-opt2',
    chapterNumber: 4,
    unitLabel: 'Chapter 4',
    title: 'Cloud Automation Best Practices and Security',
    hours: '9 hours',
    estimatedHours: 9,
    topics: [
      { code: '4.1', title: 'Best Practices for Cloud Automation', subtopics: ['Automation principles Error handling and logging', 'Monitoring and scaling automated services'] },
      { code: '4.2', title: 'Security and Compliance in Cloud Automation', subtopics: ['Security risks in cloud automation', 'Automating security enforcement', 'Secure IaC practices', 'Automating compliance checks'] },
      { code: '4.3', title: 'Cloud Automation Case Studies', subtopics: ['Real-world cloud automation projects', 'Examples from AWS, Azure, and GCP'] },
      { code: '4.4', title: 'Emerging Trends in Cloud Automation', subtopics: ['AI-driven cloud automation', 'Serverless frameworks', 'Cloud-native DevOps and GitOps', 'Future of automation in cloud deployment'] }
    ]
  }),

  // ================= OE251IT (5 chapters, Sem IV) =================
  makeChapter({
    id: 'chap-sy-oe251it-1',
    subjectId: 'sub-sy-oe251it',
    chapterNumber: 1,
    unitLabel: 'Chapter 1',
    title: 'E-Commerce Logistics and Supply Chain Management',
    hours: '6 Hours',
    estimatedHours: 6,
    topics: [
      { code: '1.1', title: 'E-Commerce Supply Chain Overview', subtopics: [] },
      { code: '1.2', title: 'Inventory Management in E-Commerce', subtopics: [] },
      { code: '1.3', title: 'Role of Warehousing and Fulfillment Centers', subtopics: [] },
      { code: '1.4', title: 'Last-Mile Delivery Challenges', subtopics: [] },
      { code: '1.5', title: 'Reverse Logistics and Return Policies', subtopics: [] },
      { code: '1.6', title: 'Green and Sustainable Supply Chains', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-oe251it-2',
    subjectId: 'sub-sy-oe251it',
    chapterNumber: 2,
    unitLabel: 'Chapter 2',
    title: 'Data Analytics and Consumer Behavior in E-Commerce',
    hours: '7 Hours',
    estimatedHours: 7,
    topics: [
      { code: '2.1', title: 'Importance of Data Analytics in E-Commerce', subtopics: [] },
      { code: '2.2', title: 'Key Performance Indicators (KPIs) and Metrics', subtopics: [] },
      { code: '2.3', title: 'Web Analytics (Google Analytics, Heatmaps, A/B Testing)', subtopics: [] },
      { code: '2.4', title: 'Predictive Analytics & Customer Insights', subtopics: [] },
      { code: '2.5', title: 'Recommendation Engines & Personalization', subtopics: [] },
      { code: '2.6', title: 'Conversion Rate Optimization (CRO)', subtopics: [] },
      { code: '2.7', title: 'Fraud Detection Using AI in E-Commerce', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-oe251it-3',
    subjectId: 'sub-sy-oe251it',
    chapterNumber: 3,
    unitLabel: 'Chapter 3',
    title: 'E-Commerce Security and Privacy',
    hours: '6 Hours',
    estimatedHours: 6,
    topics: [
      { code: '3.1', title: 'Importance of Security in E-Commerce', subtopics: [] },
      { code: '3.2', title: 'Threats to E-Commerce (Phishing, Fraud, Cyber Attacks)', subtopics: [] },
      { code: '3.3', title: 'Cryptography & Secure Transactions (SSL/TLS, Encryption)', subtopics: [] },
      { code: '3.4', title: 'Digital Signatures & Certificates', subtopics: [] },
      { code: '3.5', title: 'Firewalls & Intrusion Detection Systems', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-oe251it-4',
    subjectId: 'sub-sy-oe251it',
    chapterNumber: 4,
    unitLabel: 'Chapter 4',
    title: 'Advanced E-Commerce Technologies',
    hours: '5 Hours',
    estimatedHours: 5,
    topics: [
      { code: '4.1', title: 'Machine Learning for Product Recommendations', subtopics: [] },
      { code: '4.2', title: 'Block chain for Secure Transactions and Smart Contracts', subtopics: [] },
      { code: '4.3', title: 'Cloud Computing and SaaS Platforms for E-Commerce', subtopics: [] },
      { code: '4.4', title: 'The Role of 5G in E-Commerce Growth', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-oe251it-5',
    subjectId: 'sub-sy-oe251it',
    chapterNumber: 5,
    unitLabel: 'Chapter 5',
    title: 'Global Trends of E-Commerce',
    hours: '6 Hours',
    estimatedHours: 6,
    topics: [
      { code: '5.1', title: 'Cross-Border E-Commerce and Global Expansion', subtopics: [] },
      { code: '5.2', title: 'Mobile Commerce (M-Commerce) Innovations', subtopics: [] },
      { code: '5.3', title: 'Subscription-Based E-Commerce Models', subtopics: [] },
      { code: '5.4', title: 'Social Commerce (Instagram, Facebook Shops, TikTok Commerce)', subtopics: [] },
      { code: '5.5', title: 'Ethical and Sustainable E-Commerce Practices', subtopics: [] },
      { code: '5.6', title: 'Future Challenges in E-Commerce', subtopics: [] }
    ]
  }),

  // ================= OE252IT (4 units, Sem IV) =================
  makeChapter({
    id: 'chap-sy-oe252it-1',
    subjectId: 'sub-sy-oe252it',
    chapterNumber: 1,
    unitLabel: 'Chapter 1',
    title: 'CSS (Cascading Style Sheet)',
    hours: '8 Hours',
    estimatedHours: 8,
    topics: [
      { code: '1.1', title: 'Introduction of CSS and its Syntax', subtopics: [] },
      { code: '1.2', title: 'Ways to Insert CSS and Background image handling', subtopics: [] },
      { code: '1.3', title: 'Background colour management using CSS', subtopics: [] },
      { code: '1.4', title: 'Text and Font management using CSS', subtopics: [] },
      { code: '1.5', title: 'Managing Hyperlinks and List using CSS', subtopics: [] },
      { code: '1.6', title: 'Designing Borders and Outline', subtopics: [] },
      { code: '1.7', title: 'Setting Page Margin using CSS', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-oe252it-2',
    subjectId: 'sub-sy-oe252it',
    chapterNumber: 2,
    unitLabel: 'Chapter 2',
    title: 'XML (Extensible Markup Language)',
    hours: '8 Hours',
    estimatedHours: 8,
    topics: [
      { code: '2.1', title: 'XML Namespaces and Infoset and Document Type', subtopics: [] },
      { code: '2.2', title: 'Definitions (DTDs)', subtopics: [] },
      { code: '2.3', title: 'XML Schemas and XML-Parser', subtopics: [] },
      { code: '2.4', title: 'Data Modeling, Document and Object Model (DOM)', subtopics: [] },
      { code: '2.5', title: 'Displaying XML with XSLT', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-oe252it-3',
    subjectId: 'sub-sy-oe252it',
    chapterNumber: 3,
    unitLabel: 'Chapter 3',
    title: 'Introduction to JavaScript',
    hours: '8 Hours',
    estimatedHours: 8,
    topics: [
      { code: '3.1', title: 'Concept of Script, Types of Scripts, Scripting Languages', subtopics: [] },
      { code: '3.2', title: 'Introduction to JavaScript.', subtopics: [] },
      { code: '3.3', title: 'Variables, identifier and Operator, Control structure.', subtopics: [] },
      { code: '3.4', title: 'Examples on JavaScript Operators.', subtopics: [] },
      { code: '3.5', title: 'Functions', subtopics: [] },
      { code: '3.6', title: 'Event Handling in JavaScript with examples.', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-oe252it-4',
    subjectId: 'sub-sy-oe252it',
    chapterNumber: 4,
    unitLabel: 'Case Study',
    title: 'Case Study',
    hours: '6 Hours',
    estimatedHours: 6,
    topics: [
      { code: 'Case study 1', title: 'Creation of forms, small case study to create HTML pages using all the above learnt techniques.', subtopics: [] },
      { code: 'Case study 2', title: 'Redesigning the Website of a Small Business.', subtopics: [] },
      { code: 'Case study 3', title: 'Create a Styled Web Page for a Coffee Shop.', subtopics: [] }
    ]
  }),

  // ================= OE253IT (4 units, Sem IV) =================
  makeChapter({
    id: 'chap-sy-oe253it-1',
    subjectId: 'sub-sy-oe253it',
    chapterNumber: 1,
    unitLabel: 'Chapter 1',
    title: 'Online Consumer Behavior Analysis',
    hours: '8 Hours',
    estimatedHours: 8,
    topics: [
      { code: '1.1', title: 'Consumer Behavior', subtopics: [] },
      { code: '1.2', title: 'Segmentation and Targeting online customers', subtopics: [] },
      { code: '1.3', title: 'Psychological Responses', subtopics: [] },
      { code: '1.4', title: 'Social Trends', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-oe253it-2',
    subjectId: 'sub-sy-oe253it',
    chapterNumber: 2,
    unitLabel: 'Chapter 2',
    title: 'Social Media Marketing',
    hours: '8 Hours',
    estimatedHours: 8,
    topics: [
      { code: '2.1', title: 'Social Media Sites', subtopics: [] },
      { code: '2.2', title: 'Influence of Social Media Marketing', subtopics: [] },
      { code: '2.3', title: 'Power of Social Media', subtopics: [] },
      { code: '2.4', title: 'Monetization through Social Media', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-oe253it-3',
    subjectId: 'sub-sy-oe253it',
    chapterNumber: 3,
    unitLabel: 'Chapter 3',
    title: 'Future of Digital Marketing',
    hours: '8 Hours',
    estimatedHours: 8,
    topics: [
      { code: '3.1', title: 'Use of Artificial Intelligence (AI) in Digital Marketing.', subtopics: [] },
      { code: '3.2', title: 'Common use of household gadgets for online marketing.', subtopics: [] },
      { code: '3.3', title: 'Digital Marketing strategies.', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-oe253it-4',
    subjectId: 'sub-sy-oe253it',
    chapterNumber: 4,
    unitLabel: 'Case Study',
    title: 'Case Study',
    hours: '6 Hours',
    estimatedHours: 6,
    topics: [
      { code: 'Case Study 1', title: 'Experiential Learning: Creating a website.', subtopics: [] },
      { code: 'Case Study 2', title: 'Online Consumer Behavior Analysis for an E-Commerce Fashion Brand', subtopics: [] }
    ]
  }),

  // ================= OE254IT (4 chapters, Sem IV) =================
  makeChapter({
    id: 'chap-sy-oe254it-1',
    subjectId: 'sub-sy-oe254it',
    chapterNumber: 1,
    unitLabel: 'Chapter 1',
    title: 'Advanced AI Fundamentals',
    hours: '6 Hours',
    estimatedHours: 6,
    topics: [
      { code: '1.1', title: 'Deep Dive into AI, Machine Learning & Deep Learning', subtopics: [] },
      { code: '1.2', title: 'Types of AI Models', subtopics: ['Generative AI', 'NLP', 'Computer Vision', 'Reinforcement Learning'] },
      { code: '1.3', title: 'Latest AI Trends', subtopics: ['AGI', 'Large Language Models (LLMs)', 'multimodal AI'] },
      { code: '1.4', title: 'Exploring AI Frameworks & APIs', subtopics: ['Open AI', 'Hugging Face', 'Google AI'] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-oe254it-2',
    subjectId: 'sub-sy-oe254it',
    chapterNumber: 2,
    unitLabel: 'Chapter 2',
    title: 'AI for Advanced Text & Content Creation',
    hours: '8 Hours',
    estimatedHours: 8,
    topics: [
      { code: '2.1', title: 'AI for Long-form Writing & Reports', subtopics: [] },
      { code: '2.2', title: 'Automating Research & Citation Management', subtopics: [] },
      { code: '2.3', title: 'AI for SEO & Content Optimization', subtopics: [] },
      { code: '2.4', title: 'Using AI for Professional Emails & Business Writing', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-oe254it-3',
    subjectId: 'sub-sy-oe254it',
    chapterNumber: 3,
    unitLabel: 'Chapter 3',
    title: 'Advanced AI for Image & Video Processing',
    hours: '8 Hours',
    estimatedHours: 8,
    topics: [
      { code: '3.1', title: 'AI Image Generation Beyond Basics', subtopics: [] },
      { code: '3.2', title: 'Deepfake Technology & Ethical Concerns', subtopics: [] },
      { code: '3.3', title: 'AI Video Editing & Creation', subtopics: [] },
      { code: '3.4', title: 'AI Animation & Motion Capture', subtopics: [] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-oe254it-4',
    subjectId: 'sub-sy-oe254it',
    chapterNumber: 4,
    unitLabel: 'Chapter 4',
    title: 'AI Tools',
    hours: '8 Hours',
    estimatedHours: 8,
    topics: [
      { code: '4.1', title: 'Chat GPT (Open AI)', subtopics: [] },
      { code: '4.2', title: 'Google Gemini (Bard AI)', subtopics: [] },
      { code: '4.3', title: 'Canva, Beautiful.AI, Gamma, Slides AI', subtopics: [] },
      { code: '4.4', title: 'Rytr, Grammarly', subtopics: [] }
    ]
  }),

  // ================= SEC251IT (5 chapters, Sem IV) =================
  makeChapter({
    id: 'chap-sy-sec251it-1',
    subjectId: 'sub-sy-sec251it',
    chapterNumber: 1,
    unitLabel: 'Chapter 1',
    title: 'Introduction to Linux Operating System',
    hours: '6 hours',
    estimatedHours: 6,
    topics: [
      { code: '1.1', title: 'Introduction to Operating System', subtopics: [] },
      { code: '1.2', title: 'Types of Operating Systems', subtopics: [] },
      { code: '1.3', title: 'History, Evolution, and Overview of Linux', subtopics: [] },
      { code: '1.4', title: 'Linux Releases', subtopics: ['Ubuntu', 'CentOS', 'Kali'] },
      { code: '1.5', title: 'Features and Advantages of Linux', subtopics: [] },
      { code: '1.6', title: 'Architecture of Linux (Including Overview of Linux Kernel)', subtopics: [] },
      { code: '1.7', title: 'Shell', subtopics: ['Bourne', 'Korn', 'Cshell', 'Bash'] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-sec251it-2',
    subjectId: 'sub-sy-sec251it',
    chapterNumber: 2,
    unitLabel: 'Chapter 2',
    title: 'General Purpose Utilities',
    hours: '6 hours',
    estimatedHours: 6,
    topics: [
      { code: '2.1', title: 'System Information', subtopics: ['uname: Knowing Your Machine Characteristics', 'who: Who Are the Users?', 'tty: Knowing Your Terminal'] },
      { code: '2.2', title: 'User Management', subtopics: ['passwd (Changing Your Password)'] },
      { code: '2.3', title: 'Session/Terminal Management', subtopics: ['cal: The Calendar', 'date: Displaying the System Date', 'echo: Displaying Messages', 'printf: An Alternative to echo', 'bc: The Calculator', 'script: Recording Your Session', 'stty: Displaying and Setting Terminal Characteristics'] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-sec251it-3',
    subjectId: 'sub-sy-sec251it',
    chapterNumber: 3,
    unitLabel: 'Chapter 3',
    title: 'Linux File Management and Command Line Basics',
    hours: '6 hours',
    estimatedHours: 6,
    topics: [
      { code: '3.1', title: 'Concept of Directories', subtopics: ['Home directory', 'Directory handling commands: cd, mkdir, rmdir, pwd'] },
      { code: '3.2', title: 'File Concept', subtopics: ['File types', 'File system tree'] },
      { code: '3.3', title: 'File Handling Commands', subtopics: ['ls, cat, cp, mv, rm, wc, more, cmp, diff'] },
      { code: '3.4', title: 'Basic File Attributes', subtopics: ['Viewing and changing file attributes (e.g., permissions, ownership)', 'chmod: Changing file or directory permissions'] },
      { code: '3.5', title: 'File Filters', subtopics: ['cut, paste, sort, uniq, head, tail, grep'] },
      { code: '3.6', title: 'Command Linking', subtopics: ['Using Pipe (|) Operator', 'Command Substitution (e.g., $(command))'] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-sec251it-4',
    subjectId: 'sub-sy-sec251it',
    chapterNumber: 4,
    unitLabel: 'Chapter 4',
    title: 'The vi Editor',
    hours: '6 hours',
    estimatedHours: 6,
    topics: [
      { code: '4.1', title: 'The vi Editor Overview', subtopics: ['Introduction to vi', 'The vi Interface'] },
      { code: '4.2', title: 'vi Basic Operations', subtopics: ['Entering vi', 'Modes of vi: Command mode, Input mode (Insert mode), Ex mode', 'Switching between modes (e.g., i, o, a, Esc)'] },
      { code: '4.3', title: 'vi Command Mode Operations', subtopics: ['Cursor Movements, Basic navigation using h, j, k, l', 'Word navigation using b, e, w', 'Moving to line extremes using 0, |, $, Absolute movement using G', 'Editing Commands, Deleting characters, words, and lines (d, x, dd), Joining lines (J)', 'Undo/Redo operations (u, Ctrl+r)', 'Repeating commands (using the repeat factor.)'] },
      { code: '4.4', title: 'vi Input Mode Operations', subtopics: ['Switching to Input Mode', 'Inserting and replacing text'] },
      { code: '4.5', title: 'vi Saving and Exiting', subtopics: ['Saving Files - :w, :x, :q, :wq', 'Selecting and writing lines to another file - :w filename', 'Exiting vi - q!, :x, ZZ'] },
      { code: '4.6', title: 'Searching and Replacing in vi', subtopics: ['Searching for Patterns: Forward search /pattern, Backward search ?pattern', 'Repeat Search', 'Search and Replace (:s/pattern/replacement/g)'] }
    ]
  }),
  makeChapter({
    id: 'chap-sy-sec251it-5',
    subjectId: 'sub-sy-sec251it',
    chapterNumber: 5,
    unitLabel: 'Chapter 5',
    title: 'Shell Scripting Fundamentals',
    hours: '6 hours',
    estimatedHours: 6,
    topics: [
      { code: '5.1', title: 'Introduction to Shell Scripting', subtopics: ['What is Shell Scripting?', 'Definition of shell scripting and its role in automating tasks', 'Overview of common shell environments (Bash, Zsh, etc.)', 'Difference between shell commands and shell scripts'] },
      { code: '5.2', title: 'Writing Basic Shell Scripts', subtopics: ['Creating a Script File: How to create a basic shell script (.sh file)', 'Setting file permissions (chmod +x script.sh)', 'Writing a simple "Hello, World!" script', 'Understanding the shebang (#!/bin/bash)', 'Executing a Script: Running a script directly or with the bash command', 'Troubleshooting common errors when running shell scripts'] },
      { code: '5.3', title: 'Variables in Shell Scripting', subtopics: ['Defining Variables: Assigning values to variables (e.g. var=value)', 'Accessing variables ($var, ${var})', 'Using environment variables and user-defined variables', 'Special Variables: $0, $1, $2, ..., $#, $@, $?, etc. (positional parameters and exit status)'] },
      { code: '5.4', title: 'Conditional Statements in Shell Scripting', subtopics: ['Using if Statements: Syntax and structure of if, elif, and else statements', 'Comparison operators (e.g., -eq, -ne, -lt, -gt, -le, -ge, =, !=)', 'Example: Simple script using if to check file existence', 'Using test Command or [ ] for Conditions (file checks, string comparisons)'] },
      { code: '5.5', title: 'Loops in Shell Scripting', subtopics: ['for Loop', 'while Loop', 'until Loop', 'Breaking and Continuing in Loops'] },
      { code: '5.6', title: 'Input and Output in Shell Scripts', subtopics: ['Reading User Input', 'Displaying Output', 'Redirecting Output'] }
    ]
  })
];
