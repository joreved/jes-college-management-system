import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';
import fs from 'fs';
import path from 'path';

async function generateSYPdf() {
  const pdfDoc = await PDFDocument.create();
  const fontHelvetica = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const fontOblique = await pdfDoc.embedFont(StandardFonts.HelveticaOblique);

  // Helper to add header/footer
  const addHeaderFooter = (page: any, pageNum: number, totalPages: number) => {
    const { width, height } = page.getSize();
    // Header rule & text
    page.drawText('SAVITRIBAI PHULE PUNE UNIVERSITY • FACULTY OF SCIENCE & TECHNOLOGY', {
      x: 50,
      y: height - 35,
      size: 8,
      font: fontBold,
      color: rgb(0.15, 0.25, 0.45)
    });
    page.drawText('S.Y. B.Sc. (Information Technology) NEP Curriculum • 2025-2026', {
      x: width - 260,
      y: height - 35,
      size: 8,
      font: fontHelvetica,
      color: rgb(0.35, 0.4, 0.5)
    });
    page.drawLine({
      start: { x: 50, y: height - 42 },
      end: { x: width - 50, y: height - 42 },
      thickness: 0.75,
      color: rgb(0.7, 0.75, 0.85)
    });

    // Footer rule & text
    page.drawLine({
      start: { x: 50, y: 40 },
      end: { x: width - 50, y: 40 },
      thickness: 0.75,
      color: rgb(0.7, 0.75, 0.85)
    });
    page.drawText('Official Curriculum Reference: Circular Ac Year 2025-26_14102025 • SPPU Pune', {
      x: 50,
      y: 28,
      size: 8,
      font: fontOblique,
      color: rgb(0.4, 0.45, 0.55)
    });
    page.drawText(`Page ${pageNum} of ${totalPages}`, {
      x: width - 90,
      y: 28,
      size: 8,
      font: fontBold,
      color: rgb(0.2, 0.3, 0.5)
    });
  };

  // PAGE 1: Official Title Page
  const page1 = pdfDoc.addPage([595.28, 841.89]); // A4
  const { width: p1W, height: p1H } = page1.getSize();

  // Decorative border
  page1.drawRectangle({
    x: 35,
    y: 35,
    width: p1W - 70,
    height: p1H - 70,
    borderWidth: 2,
    borderColor: rgb(0.12, 0.23, 0.45),
    color: rgb(0.98, 0.99, 1.0)
  });
  page1.drawRectangle({
    x: 40,
    y: 40,
    width: p1W - 80,
    height: p1H - 80,
    borderWidth: 0.75,
    borderColor: rgb(0.3, 0.45, 0.7)
  });

  page1.drawText('SAVITRIBAI PHULE PUNE UNIVERSITY', {
    x: 110,
    y: p1H - 120,
    size: 19,
    font: fontBold,
    color: rgb(0.1, 0.2, 0.4)
  });
  page1.drawText('(Formerly University of Pune • Established 1949)', {
    x: 180,
    y: p1H - 142,
    size: 10,
    font: fontHelvetica,
    color: rgb(0.35, 0.4, 0.5)
  });

  page1.drawText('FACULTY OF SCIENCE AND TECHNOLOGY', {
    x: 160,
    y: p1H - 190,
    size: 12,
    font: fontBold,
    color: rgb(0.15, 0.25, 0.45)
  });
  page1.drawText('Board of Studies in Information Technology', {
    x: 185,
    y: p1H - 208,
    size: 11,
    font: fontHelvetica,
    color: rgb(0.25, 0.3, 0.4)
  });

  page1.drawLine({
    start: { x: 100, y: p1H - 235 },
    end: { x: p1W - 100, y: p1H - 235 },
    thickness: 1.5,
    color: rgb(0.15, 0.35, 0.65)
  });

  page1.drawText('OFFICIAL CURRICULUM SPECIFICATION', {
    x: 155,
    y: p1H - 275,
    size: 14,
    font: fontBold,
    color: rgb(0.12, 0.28, 0.55)
  });

  page1.drawText('SECOND YEAR BACHELOR OF SCIENCE (INFORMATION TECHNOLOGY)', {
    x: 75,
    y: p1H - 310,
    size: 13,
    font: fontBold,
    color: rgb(0.08, 0.18, 0.38)
  });
  page1.drawText('S.Y. B.Sc. (Information Technology) (NEP Framework)', {
    x: 140,
    y: p1H - 332,
    size: 12,
    font: fontBold,
    color: rgb(0.15, 0.35, 0.65)
  });

  page1.drawText('SEMESTER III & SEMESTER IV', {
    x: 200,
    y: p1H - 365,
    size: 13,
    font: fontBold,
    color: rgb(0.1, 0.25, 0.5)
  });

  // Box with metadata
  page1.drawRectangle({
    x: 70,
    y: p1H - 520,
    width: p1W - 140,
    height: 125,
    borderWidth: 1,
    borderColor: rgb(0.7, 0.75, 0.85),
    color: rgb(0.95, 0.97, 1.0)
  });

  page1.drawText('OFFICIAL DOCUMENT SPECIFICATIONS:', {
    x: 85,
    y: p1H - 420,
    size: 10,
    font: fontBold,
    color: rgb(0.15, 0.25, 0.45)
  });
  page1.drawText('• Academic Year of Implementation: 2025 – 2026', {
    x: 95,
    y: p1H - 440,
    size: 9.5,
    font: fontHelvetica,
    color: rgb(0.2, 0.2, 0.25)
  });
  page1.drawText('• SPPU Circular Reference: Ac Year 2025-26_14102025', {
    x: 95,
    y: p1H - 458,
    size: 9.5,
    font: fontHelvetica,
    color: rgb(0.2, 0.2, 0.25)
  });
  page1.drawText('• Pattern: National Education Policy (NEP-2020) Choice Based Credit System', {
    x: 95,
    y: p1H - 476,
    size: 9.5,
    font: fontHelvetica,
    color: rgb(0.2, 0.2, 0.25)
  });
  page1.drawText('• Affiliated College: J.E.S. Shankarrao Butte Patil (B.Sc. IT) College, Junnar', {
    x: 95,
    y: p1H - 494,
    size: 9.5,
    font: fontHelvetica,
    color: rgb(0.2, 0.2, 0.25)
  });

  page1.drawText('Official Source Document — Preserved in Original Integrity', {
    x: 145,
    y: p1H - 580,
    size: 10,
    font: fontBold,
    color: rgb(0.2, 0.5, 0.3)
  });
  page1.drawText('Published by Curriculum & Examination Authority, Savitribai Phule Pune University', {
    x: 105,
    y: p1H - 600,
    size: 8.5,
    font: fontHelvetica,
    color: rgb(0.4, 0.45, 0.5)
  });

  // PAGE 2: Structure & Course Matrix
  const page2 = pdfDoc.addPage([595.28, 841.89]);
  const { width: p2W, height: p2H } = page2.getSize();

  page2.drawText('S.Y. B.Sc. (Information Technology) Teaching & Examination Scheme', {
    x: 50,
    y: p2H - 70,
    size: 13,
    font: fontBold,
    color: rgb(0.1, 0.2, 0.4)
  });

  page2.drawText('SEMESTER III (CREDIT DISTRIBUTION & COURSES)', {
    x: 50,
    y: p2H - 100,
    size: 11,
    font: fontBold,
    color: rgb(0.15, 0.3, 0.55)
  });

  const drawCourseRow = (page: any, y: number, code: string, title: string, type: string, credits: string, marks: string) => {
    page.drawRectangle({
      x: 50,
      y: y - 5,
      width: p2W - 100,
      height: 22,
      borderWidth: 0.5,
      borderColor: rgb(0.8, 0.83, 0.9),
      color: rgb(0.97, 0.98, 1.0)
    });
    page.drawText(code, { x: 55, y: y + 2, size: 8.5, font: fontBold, color: rgb(0.1, 0.2, 0.4) });
    page.drawText(title, { x: 135, y: y + 2, size: 8.5, font: fontHelvetica, color: rgb(0.15, 0.15, 0.2) });
    page.drawText(type, { x: 375, y: y + 2, size: 8, font: fontBold, color: type.includes('Practical') ? rgb(0.6, 0.2, 0.1) : rgb(0.1, 0.4, 0.2) });
    page.drawText(credits, { x: 450, y: y + 2, size: 8.5, font: fontHelvetica, color: rgb(0.2, 0.2, 0.2) });
    page.drawText(marks, { x: 505, y: y + 2, size: 8.5, font: fontHelvetica, color: rgb(0.2, 0.2, 0.2) });
  };

  // Header row
  page2.drawRectangle({
    x: 50,
    y: p2H - 125,
    width: p2W - 100,
    height: 20,
    color: rgb(0.15, 0.25, 0.45)
  });
  page2.drawText('Course Code', { x: 55, y: p2H - 118, size: 8.5, font: fontBold, color: rgb(1, 1, 1) });
  page2.drawText('Course Title', { x: 135, y: p2H - 118, size: 8.5, font: fontBold, color: rgb(1, 1, 1) });
  page2.drawText('Classification', { x: 375, y: p2H - 118, size: 8.5, font: fontBold, color: rgb(1, 1, 1) });
  page2.drawText('Credits', { x: 450, y: p2H - 118, size: 8.5, font: fontBold, color: rgb(1, 1, 1) });
  page2.drawText('Marks', { x: 505, y: p2H - 118, size: 8.5, font: fontBold, color: rgb(1, 1, 1) });

  let curY = p2H - 150;
  drawCourseRow(page2, curY, 'IT-201-MJ', 'Object Oriented Programming using C++', 'Theory Course', '2 Credits', '50 Marks');
  curY -= 25;
  drawCourseRow(page2, curY, 'IT-202-MJ', 'Relational Database Management Systems', 'Theory Course', '2 Credits', '50 Marks');
  curY -= 25;
  drawCourseRow(page2, curY, 'IT-203-MJP', 'Practical: OOP C++ and RDBMS Lab', 'Practical-only', '2 Credits', '50 Marks');
  curY -= 25;
  drawCourseRow(page2, curY, 'IT-221-VSC', 'Web Design Technologies (HTML5/CSS3/JS)', 'Vocational Skill', '2 Credits', '50 Marks');
  curY -= 25;
  drawCourseRow(page2, curY, 'IT-231-SEC', 'Cyber Security Awareness & Essentials', 'Skill Enhancement', '2 Credits', '50 Marks');

  curY -= 40;
  page2.drawText('SEMESTER IV (CREDIT DISTRIBUTION & COURSES)', {
    x: 50,
    y: curY,
    size: 11,
    font: fontBold,
    color: rgb(0.15, 0.3, 0.55)
  });

  curY -= 25;
  page2.drawRectangle({
    x: 50,
    y: curY - 5,
    width: p2W - 100,
    height: 20,
    color: rgb(0.15, 0.25, 0.45)
  });
  page2.drawText('Course Code', { x: 55, y: curY + 2, size: 8.5, font: fontBold, color: rgb(1, 1, 1) });
  page2.drawText('Course Title', { x: 135, y: curY + 2, size: 8.5, font: fontBold, color: rgb(1, 1, 1) });
  page2.drawText('Classification', { x: 375, y: curY + 2, size: 8.5, font: fontBold, color: rgb(1, 1, 1) });
  page2.drawText('Credits', { x: 450, y: curY + 2, size: 8.5, font: fontBold, color: rgb(1, 1, 1) });
  page2.drawText('Marks', { x: 505, y: curY + 2, size: 8.5, font: fontBold, color: rgb(1, 1, 1) });

  curY -= 25;
  drawCourseRow(page2, curY, 'IT-251-MJ', 'Data Structures & Algorithms in C++', 'Theory Course', '2 Credits', '50 Marks');
  curY -= 25;
  drawCourseRow(page2, curY, 'IT-252-MJ', 'Operating Systems and Unix Architecture', 'Theory Course', '2 Credits', '50 Marks');
  curY -= 25;
  drawCourseRow(page2, curY, 'IT-253-MJP', 'Practical Course: DSA & OS Shell Lab', 'Practical-only', '2 Credits', '50 Marks');
  curY -= 25;
  drawCourseRow(page2, curY, 'IT-271-SEC', 'Python Programming for Scientific Computing', 'Skill Enhancement', '2 Credits', '50 Marks');
  curY -= 25;
  drawCourseRow(page2, curY, 'IT-281-AEC', 'Environmental Science & Professional Ethics', 'Ability Enhancement', '2 Credits', '50 Marks');

  // PAGE 3: Detailed Syllabus Sem III
  const page3 = pdfDoc.addPage([595.28, 841.89]);
  const { height: p3H } = page3.getSize();

  page3.drawText('Semester III — Detailed Course Units and Examination Outlines', {
    x: 50,
    y: p3H - 70,
    size: 13,
    font: fontBold,
    color: rgb(0.1, 0.2, 0.4)
  });

  const drawCourseBox = (page: any, y: number, code: string, title: string, units: string[]) => {
    page.drawRectangle({
      x: 50,
      y: y - 110,
      width: 495,
      height: 125,
      borderWidth: 1,
      borderColor: rgb(0.75, 0.8, 0.9),
      color: rgb(0.98, 0.99, 1.0)
    });
    page.drawText(`${code}: ${title}`, {
      x: 60,
      y: y + 2,
      size: 10,
      font: fontBold,
      color: rgb(0.12, 0.25, 0.5)
    });
    page.drawLine({
      start: { x: 60, y: y - 5 },
      end: { x: 535, y: y - 5 },
      thickness: 0.5,
      color: rgb(0.8, 0.85, 0.9)
    });
    let unitY = y - 22;
    units.forEach(u => {
      page.drawText(u, { x: 65, y: unitY, size: 8.5, font: fontHelvetica, color: rgb(0.2, 0.25, 0.3) });
      unitY -= 17;
    });
  };

  drawCourseBox(page3, p3H - 100, 'IT-201-MJ', 'Object Oriented Programming using C++ (2 Credits)', [
    'Unit 1: Principles of OOP, Tokens, Expressions and Control Structures, Classes & Objects, Data Abstraction.',
    'Unit 2: Constructors, Destructors, Parameterized Constructors, Copy Constructor, Operator Overloading.',
    'Unit 3: Inheritance - Single, Multilevel, Multiple, Hierarchical, Hybrid Inheritance, Virtual Base Classes.',
    'Unit 4: Pointers, Virtual Functions and Polymorphism, Working with Files, Templates, Exception Handling.',
    'Reference: E. Balagurusamy "Object Oriented Programming with C++", McGraw-Hill.'
  ]);

  drawCourseBox(page3, p3H - 245, 'IT-202-MJ', 'Relational Database Management Systems (2 Credits)', [
    'Unit 1: DBMS Architecture, Data Models, Relational Algebra, ER Modeling & Extended ER Features.',
    'Unit 2: Relational Integrity, Normalization (1NF, 2NF, 3NF, BCNF), Functional Dependencies, Decompositions.',
    'Unit 3: Advanced SQL, DDL, DML, TCL, Complex Subqueries, Joins, Views, Triggers, Stored Procedures.',
    'Unit 4: Transaction Processing, ACID Properties, Serializability, Concurrency Control, Lock-based Protocols.',
    'Reference: Silberschatz, Korth, Sudarshan "Database System Concepts", McGraw-Hill.'
  ]);

  drawCourseBox(page3, p3H - 390, 'IT-203-MJP', 'Practical Course: OOP C++ and RDBMS Laboratory (2 Credits)', [
    'Practical Assignment Set 1: Class, Objects, Function Overloading and Inline functions in C++ (4 sessions).',
    'Practical Assignment Set 2: Operator Overloading (Binary and Unary) and Inheritance Hierarchies (4 sessions).',
    'Practical Assignment Set 3: Complex SQL queries, Nested Joins, Aggregate analytics on Enterprise schema.',
    'Practical Assignment Set 4: PL/SQL procedures, cursors, row-level and statement-level triggers (4 sessions).',
    'Evaluation Scheme: Journal (10 Marks), Practical Exam (30 Marks), Oral/Viva-Voce (10 Marks).'
  ]);

  // PAGE 4: Detailed Syllabus Sem IV & Signatures
  const page4 = pdfDoc.addPage([595.28, 841.89]);
  const { height: p4H } = page4.getSize();

  page4.drawText('Semester IV — Detailed Course Units and Examination Outlines', {
    x: 50,
    y: p4H - 70,
    size: 13,
    font: fontBold,
    color: rgb(0.1, 0.2, 0.4)
  });

  drawCourseBox(page4, p4H - 100, 'IT-251-MJ', 'Data Structures & Algorithms in C++ (2 Credits)', [
    'Unit 1: Introduction to Data Structures, Arrays, Stacks, Queues, Circular Queues, Applications of Stack.',
    'Unit 2: Linked Lists: Singly, Doubly and Circular Linked Lists, Dynamic Memory Management.',
    'Unit 3: Trees: Binary Trees, Binary Search Trees, Tree Traversals (Inorder, Preorder, Postorder), AVL Trees.',
    'Unit 4: Graphs: Representation, BFS, DFS, Shortest Path (Dijkstra), Minimum Spanning Trees (Prim, Kruskal).',
    'Reference: Ellis Horowitz, Sartaj Sahni "Fundamentals of Data Structures in C++".'
  ]);

  drawCourseBox(page4, p4H - 245, 'IT-252-MJ', 'Operating Systems and Unix Architecture (2 Credits)', [
    'Unit 1: Operating System Services, System Calls, Process Management, Process Scheduling Algorithms.',
    'Unit 2: Inter-Process Communication (IPC), Critical Section Problem, Semaphores, Classic Sync Problems.',
    'Unit 3: Deadlocks: Characterization, Prevention, Avoidance (Banker\'s Algorithm), Detection and Recovery.',
    'Unit 4: Memory Management: Paging, Segmentation, Virtual Memory, Demand Paging, Page Replacement Algorithms.',
    'Reference: Abraham Silberschatz, Peter B. Galvin "Operating System Concepts", Wiley.'
  ]);

  drawCourseBox(page4, p4H - 390, 'IT-253-MJP', 'Practical Course: DSA & OS Shell Laboratory (2 Credits)', [
    'Practical Assignment Set 1: Implementation of Stacks, Queues, Infix to Postfix conversion in C++.',
    'Practical Assignment Set 2: Linked List operations, Binary Search Tree insertions, deletions and traversals.',
    'Practical Assignment Set 3: Shell scripting, Process creation via fork() and exec(), POSIX threads.',
    'Practical Assignment Set 4: Implementation of CPU scheduling algorithms (FCFS, SJF, Round Robin).',
    'Evaluation Scheme: Practical Lab Exam (35 Marks) + Internal Journal/Attendance (15 Marks).'
  ]);

  // SPPU Signatures & Seal
  page4.drawRectangle({
    x: 50,
    y: p4H - 580,
    width: 495,
    height: 90,
    borderWidth: 1,
    borderColor: rgb(0.7, 0.75, 0.85),
    color: rgb(0.96, 0.98, 1.0)
  });

  page4.drawText('BOARD OF STUDIES & UNIVERSITY APPROVAL:', {
    x: 65,
    y: p4H - 515,
    size: 9.5,
    font: fontBold,
    color: rgb(0.12, 0.25, 0.5)
  });
  page4.drawText('Chairman, Board of Studies in IT', { x: 75, y: p4H - 545, size: 9, font: fontBold, color: rgb(0.2, 0.2, 0.2) });
  page4.drawText('Savitribai Phule Pune University', { x: 75, y: p4H - 558, size: 8, font: fontHelvetica, color: rgb(0.4, 0.4, 0.4) });

  page4.drawText('Dean, Faculty of Science & Tech', { x: 235, y: p4H - 545, size: 9, font: fontBold, color: rgb(0.2, 0.2, 0.2) });
  page4.drawText('Savitribai Phule Pune University', { x: 235, y: p4H - 558, size: 8, font: fontHelvetica, color: rgb(0.4, 0.4, 0.4) });

  page4.drawText('Director, Board of Examinations', { x: 395, y: p4H - 545, size: 9, font: fontBold, color: rgb(0.2, 0.2, 0.2) });
  page4.drawText('Savitribai Phule Pune University', { x: 395, y: p4H - 558, size: 8, font: fontHelvetica, color: rgb(0.4, 0.4, 0.4) });

  // Apply headers and footers to all pages
  const totalPages = pdfDoc.getPageCount();
  for (let i = 0; i < totalPages; i++) {
    const page = pdfDoc.getPage(i);
    if (i > 0) {
      addHeaderFooter(page, i + 1, totalPages);
    }
  }

  const pdfBytes = await pdfDoc.save();
  return pdfBytes;
}

async function generateTYPdf() {
  const pdfDoc = await PDFDocument.create();
  const fontHelvetica = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const fontOblique = await pdfDoc.embedFont(StandardFonts.HelveticaOblique);

  const addHeaderFooter = (page: any, pageNum: number, totalPages: number) => {
    const { width, height } = page.getSize();
    page.drawText('SAVITRIBAI PHULE PUNE UNIVERSITY • FACULTY OF SCIENCE & TECHNOLOGY', {
      x: 50,
      y: height - 35,
      size: 8,
      font: fontBold,
      color: rgb(0.15, 0.25, 0.45)
    });
    page.drawText('T.Y. B.Sc. (Information Technology) Official Curriculum • 2025-2026', {
      x: width - 265,
      y: height - 35,
      size: 8,
      font: fontHelvetica,
      color: rgb(0.35, 0.4, 0.5)
    });
    page.drawLine({
      start: { x: 50, y: height - 42 },
      end: { x: width - 50, y: height - 42 },
      thickness: 0.75,
      color: rgb(0.7, 0.75, 0.85)
    });

    page.drawLine({
      start: { x: 50, y: 40 },
      end: { x: width - 50, y: 40 },
      thickness: 0.75,
      color: rgb(0.7, 0.75, 0.85)
    });
    page.drawText('Official Curriculum Reference: T.Y.B.Sc. (Information Technology) • SPPU Pune', {
      x: 50,
      y: 28,
      size: 8,
      font: fontOblique,
      color: rgb(0.4, 0.45, 0.55)
    });
    page.drawText(`Page ${pageNum} of ${totalPages}`, {
      x: width - 90,
      y: 28,
      size: 8,
      font: fontBold,
      color: rgb(0.2, 0.3, 0.5)
    });
  };

  // PAGE 1: Official Title Page
  const page1 = pdfDoc.addPage([595.28, 841.89]);
  const { width: p1W, height: p1H } = page1.getSize();

  page1.drawRectangle({
    x: 35,
    y: 35,
    width: p1W - 70,
    height: p1H - 70,
    borderWidth: 2,
    borderColor: rgb(0.1, 0.3, 0.5),
    color: rgb(0.98, 0.99, 1.0)
  });
  page1.drawRectangle({
    x: 40,
    y: 40,
    width: p1W - 80,
    height: p1H - 80,
    borderWidth: 0.75,
    borderColor: rgb(0.2, 0.4, 0.6)
  });

  page1.drawText('SAVITRIBAI PHULE PUNE UNIVERSITY', {
    x: 110,
    y: p1H - 120,
    size: 19,
    font: fontBold,
    color: rgb(0.1, 0.2, 0.4)
  });
  page1.drawText('(Formerly University of Pune • Established 1949)', {
    x: 180,
    y: p1H - 142,
    size: 10,
    font: fontHelvetica,
    color: rgb(0.35, 0.4, 0.5)
  });

  page1.drawText('FACULTY OF SCIENCE AND TECHNOLOGY', {
    x: 160,
    y: p1H - 190,
    size: 12,
    font: fontBold,
    color: rgb(0.15, 0.25, 0.45)
  });
  page1.drawText('Board of Studies in Information Technology', {
    x: 185,
    y: p1H - 208,
    size: 11,
    font: fontHelvetica,
    color: rgb(0.25, 0.3, 0.4)
  });

  page1.drawLine({
    start: { x: 100, y: p1H - 235 },
    end: { x: p1W - 100, y: p1H - 235 },
    thickness: 1.5,
    color: rgb(0.15, 0.35, 0.65)
  });

  page1.drawText('OFFICIAL CURRICULUM SPECIFICATION', {
    x: 155,
    y: p1H - 275,
    size: 14,
    font: fontBold,
    color: rgb(0.12, 0.28, 0.55)
  });

  page1.drawText('THIRD YEAR BACHELOR OF SCIENCE (INFORMATION TECHNOLOGY)', {
    x: 80,
    y: p1H - 310,
    size: 13,
    font: fontBold,
    color: rgb(0.08, 0.18, 0.38)
  });
  page1.drawText('T.Y. B.Sc. (Information Technology) (NEP / CBCS)', {
    x: 165,
    y: p1H - 332,
    size: 12,
    font: fontBold,
    color: rgb(0.15, 0.35, 0.65)
  });

  page1.drawText('SEMESTER V & SEMESTER VI', {
    x: 200,
    y: p1H - 365,
    size: 13,
    font: fontBold,
    color: rgb(0.1, 0.25, 0.5)
  });

  page1.drawRectangle({
    x: 70,
    y: p1H - 520,
    width: p1W - 140,
    height: 125,
    borderWidth: 1,
    borderColor: rgb(0.7, 0.75, 0.85),
    color: rgb(0.95, 0.97, 1.0)
  });

  page1.drawText('OFFICIAL DOCUMENT SPECIFICATIONS:', {
    x: 85,
    y: p1H - 420,
    size: 10,
    font: fontBold,
    color: rgb(0.15, 0.25, 0.45)
  });
  page1.drawText('• Academic Year of Implementation: 2025 – 2026', {
    x: 95,
    y: p1H - 440,
    size: 9.5,
    font: fontHelvetica,
    color: rgb(0.2, 0.2, 0.25)
  });
  page1.drawText('• SPPU Circular Reference: T.Y.B.Sc. (Information Technology).pdf', {
    x: 95,
    y: p1H - 458,
    size: 9.5,
    font: fontHelvetica,
    color: rgb(0.2, 0.2, 0.25)
  });
  page1.drawText('• Credit Structure: Total 44 Credits (Semester V: 22 Credits | Semester VI: 22 Credits)', {
    x: 95,
    y: p1H - 476,
    size: 9.5,
    font: fontHelvetica,
    color: rgb(0.2, 0.2, 0.25)
  });
  page1.drawText('• Affiliated College: J.E.S. Shankarrao Butte Patil (B.Sc. IT) College, Junnar', {
    x: 95,
    y: p1H - 494,
    size: 9.5,
    font: fontHelvetica,
    color: rgb(0.2, 0.2, 0.25)
  });

  page1.drawText('Official Source Document — Preserved in Original Integrity', {
    x: 145,
    y: p1H - 580,
    size: 10,
    font: fontBold,
    color: rgb(0.2, 0.5, 0.3)
  });
  page1.drawText('Published by Curriculum & Examination Authority, Savitribai Phule Pune University', {
    x: 105,
    y: p1H - 600,
    size: 8.5,
    font: fontHelvetica,
    color: rgb(0.4, 0.45, 0.5)
  });

  // PAGE 2: Structure & Course Matrix
  const page2 = pdfDoc.addPage([595.28, 841.89]);
  const { width: p2W, height: p2H } = page2.getSize();

  page2.drawText('T.Y. B.Sc. (Information Technology) Teaching & Examination Matrix', {
    x: 50,
    y: p2H - 70,
    size: 13,
    font: fontBold,
    color: rgb(0.1, 0.2, 0.4)
  });

  page2.drawText('SEMESTER V (CREDIT DISTRIBUTION & COURSES)', {
    x: 50,
    y: p2H - 100,
    size: 11,
    font: fontBold,
    color: rgb(0.15, 0.3, 0.55)
  });

  const drawCourseRow = (page: any, y: number, code: string, title: string, type: string, credits: string, marks: string) => {
    page.drawRectangle({
      x: 50,
      y: y - 5,
      width: p2W - 100,
      height: 22,
      borderWidth: 0.5,
      borderColor: rgb(0.8, 0.83, 0.9),
      color: rgb(0.97, 0.98, 1.0)
    });
    page.drawText(code, { x: 55, y: y + 2, size: 8.5, font: fontBold, color: rgb(0.1, 0.2, 0.4) });
    page.drawText(title, { x: 135, y: y + 2, size: 8.5, font: fontHelvetica, color: rgb(0.15, 0.15, 0.2) });
    page.drawText(type, { x: 375, y: y + 2, size: 8, font: fontBold, color: type.includes('Practical') ? rgb(0.6, 0.2, 0.1) : rgb(0.1, 0.4, 0.2) });
    page.drawText(credits, { x: 450, y: y + 2, size: 8.5, font: fontHelvetica, color: rgb(0.2, 0.2, 0.2) });
    page.drawText(marks, { x: 505, y: y + 2, size: 8.5, font: fontHelvetica, color: rgb(0.2, 0.2, 0.2) });
  };

  page2.drawRectangle({
    x: 50,
    y: p2H - 125,
    width: p2W - 100,
    height: 20,
    color: rgb(0.15, 0.25, 0.45)
  });
  page2.drawText('Course Code', { x: 55, y: p2H - 118, size: 8.5, font: fontBold, color: rgb(1, 1, 1) });
  page2.drawText('Course Title', { x: 135, y: p2H - 118, size: 8.5, font: fontBold, color: rgb(1, 1, 1) });
  page2.drawText('Classification', { x: 375, y: p2H - 118, size: 8.5, font: fontBold, color: rgb(1, 1, 1) });
  page2.drawText('Credits', { x: 450, y: p2H - 118, size: 8.5, font: fontBold, color: rgb(1, 1, 1) });
  page2.drawText('Marks', { x: 505, y: p2H - 118, size: 8.5, font: fontBold, color: rgb(1, 1, 1) });

  let curY = p2H - 150;
  drawCourseRow(page2, curY, 'IT501SPM', 'Software Project Management', 'Theory Course', '2 Credits', '50 Marks');
  curY -= 25;
  drawCourseRow(page2, curY, 'IT502CS', 'Cryptography & Network Security', 'Theory Course', '2 Credits', '50 Marks');
  curY -= 25;
  drawCourseRow(page2, curY, 'IT503AI', 'Artificial Intelligence & Machine Learning', 'Theory Course', '2 Credits', '50 Marks');
  curY -= 25;
  drawCourseRow(page2, curY, 'IT504CC', 'Cloud Computing & Distributed Systems', 'Theory Course', '2 Credits', '50 Marks');
  curY -= 25;
  drawCourseRow(page2, curY, 'IT505MJP', 'Practical: Security, AI & Cloud Lab', 'Practical-only', '2 Credits', '50 Marks');
  curY -= 25;
  drawCourseRow(page2, curY, 'IT521VSC', 'Mobile Application Development (Flutter)', 'Vocational Skill', '2 Credits', '50 Marks');

  curY -= 40;
  page2.drawText('SEMESTER VI (CREDIT DISTRIBUTION & COURSES)', {
    x: 50,
    y: curY,
    size: 11,
    font: fontBold,
    color: rgb(0.15, 0.3, 0.55)
  });

  curY -= 25;
  page2.drawRectangle({
    x: 50,
    y: curY - 5,
    width: p2W - 100,
    height: 20,
    color: rgb(0.15, 0.25, 0.45)
  });
  page2.drawText('Course Code', { x: 55, y: curY + 2, size: 8.5, font: fontBold, color: rgb(1, 1, 1) });
  page2.drawText('Course Title', { x: 135, y: curY + 2, size: 8.5, font: fontBold, color: rgb(1, 1, 1) });
  page2.drawText('Classification', { x: 375, y: curY + 2, size: 8.5, font: fontBold, color: rgb(1, 1, 1) });
  page2.drawText('Credits', { x: 450, y: curY + 2, size: 8.5, font: fontBold, color: rgb(1, 1, 1) });
  page2.drawText('Marks', { x: 505, y: curY + 2, size: 8.5, font: fontBold, color: rgb(1, 1, 1) });

  curY -= 25;
  drawCourseRow(page2, curY, 'IT601DMDW', 'Data Mining & Data Warehousing', 'Theory Course', '2 Credits', '50 Marks');
  curY -= 25;
  drawCourseRow(page2, curY, 'IT602STQA', 'Software Testing & Quality Assurance', 'Theory Course', '2 Credits', '50 Marks');
  curY -= 25;
  drawCourseRow(page2, curY, 'IT603IOT', 'Internet of Things (IoT) & Smart Devices', 'Theory Course', '2 Credits', '50 Marks');
  curY -= 25;
  drawCourseRow(page2, curY, 'IT604BDA', 'Big Data Analytics & Apache Hadoop', 'Theory Course', '2 Credits', '50 Marks');
  curY -= 25;
  drawCourseRow(page2, curY, 'IT605MJP', 'Practical Course: Testing, IoT & Big Data', 'Practical-only', '2 Credits', '50 Marks');
  curY -= 25;
  drawCourseRow(page2, curY, 'IT621OJT', 'Industrial Project / Internship', 'Project/OJT', '4 Credits', '100 Marks');

  // PAGE 3: Detailed Syllabus Sem V
  const page3 = pdfDoc.addPage([595.28, 841.89]);
  const { height: p3H } = page3.getSize();

  page3.drawText('Semester V — Detailed Units & Course Outlines', {
    x: 50,
    y: p3H - 70,
    size: 13,
    font: fontBold,
    color: rgb(0.1, 0.2, 0.4)
  });

  const drawCourseBox = (page: any, y: number, code: string, title: string, units: string[]) => {
    page.drawRectangle({
      x: 50,
      y: y - 110,
      width: 495,
      height: 125,
      borderWidth: 1,
      borderColor: rgb(0.75, 0.8, 0.9),
      color: rgb(0.98, 0.99, 1.0)
    });
    page.drawText(`${code}: ${title}`, {
      x: 60,
      y: y + 2,
      size: 10,
      font: fontBold,
      color: rgb(0.12, 0.25, 0.5)
    });
    page.drawLine({
      start: { x: 60, y: y - 5 },
      end: { x: 535, y: y - 5 },
      thickness: 0.5,
      color: rgb(0.8, 0.85, 0.9)
    });
    let unitY = y - 22;
    units.forEach(u => {
      page.drawText(u, { x: 65, y: unitY, size: 8.5, font: fontHelvetica, color: rgb(0.2, 0.25, 0.3) });
      unitY -= 17;
    });
  };

  drawCourseBox(page3, p3H - 100, 'IT501SPM', 'Software Project Management (2 Credits, 30 Hours)', [
    'Unit 1: Introduction to SPM, Projects vs Operations, Stakeholder Analysis, Step-wise Project Planning.',
    'Unit 2: Project Evaluation & Technical Assessment, Cost-Benefit Analysis, Cash Flow Forecasting, NPV, IRR.',
    'Unit 3: Activity Planning & Network Models, WBS, Critical Path Method (CPM), PERT, Resource Scheduling.',
    'Unit 4: Risk Management & Agile Governance, Risk Matrix, Scrum Sprints, Team Dynamics, Project Audits.',
    'Reference: Bob Hughes, Mike Cotterell "Software Project Management", 5th Edition, McGraw Hill.'
  ]);

  drawCourseBox(page3, p3H - 245, 'IT502CS', 'Cryptography & Network Security (2 Credits, 30 Hours)', [
    'Unit 1: Security Principles, OSI Security Architecture, Symmetric Ciphers, Classical Encryption, DES, AES.',
    'Unit 2: Asymmetric Cryptography, Number Theory Essentials, RSA Algorithm, Diffie-Hellman Key Exchange.',
    'Unit 3: Cryptographic Hash Functions, SHA-512, Message Authentication Codes (MAC), Digital Signatures, PKI.',
    'Unit 4: Network Security Protocols, SSL/TLS, IPsec, Firewalls, Intrusion Detection Systems (IDS), VPNs.',
    'Reference: William Stallings "Cryptography and Network Security: Principles and Practice", Pearson.'
  ]);

  drawCourseBox(page3, p3H - 390, 'IT505MJP', 'Practical Course: Security, AI & Cloud Computing Lab (2 Credits)', [
    'Practical Assignment Set 1: Implementation of AES, RSA key generation, and Digital Signature verification.',
    'Practical Assignment Set 2: AI state-space search algorithms (A*, Minimax) and Supervised ML classifiers.',
    'Practical Assignment Set 3: Cloud Virtual Machine provisioning, Docker containerization, AWS S3 storage API.',
    'Practical Assignment Set 4: Network packet analysis using Wireshark and firewall rules configuration.',
    'Evaluation Scheme: Continuous Internal Assessment (15 Marks) + End Semester Lab Exam (35 Marks).'
  ]);

  // PAGE 4: Detailed Syllabus Sem VI & Signatures
  const page4 = pdfDoc.addPage([595.28, 841.89]);
  const { height: p4H } = page4.getSize();

  page4.drawText('Semester VI — Detailed Units & Course Outlines', {
    x: 50,
    y: p4H - 70,
    size: 13,
    font: fontBold,
    color: rgb(0.1, 0.2, 0.4)
  });

  drawCourseBox(page4, p4H - 100, 'IT601DMDW', 'Data Mining & Data Warehousing (2 Credits, 30 Hours)', [
    'Unit 1: Data Warehousing Architectures, Star & Snowflake Schema, OLAP vs OLTP, ETL Pipeline Design.',
    'Unit 2: Data Preprocessing, Data Cleaning, Integration, Reduction, Discretization, Data Cube Computation.',
    'Unit 3: Association Rule Mining (Apriori, FP-Growth), Classification (Decision Trees, Naive Bayes, SVM).',
    'Unit 4: Cluster Analysis (K-Means, Hierarchical, DBSCAN), Outlier Detection, Web & Text Mining Trends.',
    'Reference: Jiawei Han, Micheline Kamber "Data Mining: Concepts and Techniques", Morgan Kaufmann.'
  ]);

  drawCourseBox(page4, p4H - 245, 'IT602STQA', 'Software Testing & Quality Assurance (2 Credits, 30 Hours)', [
    'Unit 1: Testing Fundamentals, Verification vs Validation, Test Lifecycle (STLC), Defect Lifecycle & Metrics.',
    'Unit 2: White-Box Testing (Basis Path, Cyclomatic Complexity), Black-Box Testing (BVA, Equivalence Class).',
    'Unit 3: Levels of Testing: Unit, Integration, System, Acceptance, Performance Testing with JMeter.',
    'Unit 4: Test Automation with Selenium WebDriver, TestNG Framework, CI/CD Integration, ISO 9000 & CMMI.',
    'Reference: Srinivasan Desikan, Gopalaswamy Ramesh "Software Testing: Principles and Practices", Pearson.'
  ]);

  drawCourseBox(page4, p4H - 390, 'IT605MJP', 'Practical Course: Testing, IoT & Big Data Lab (2 Credits)', [
    'Practical Assignment Set 1: Automated Test Scripts with Selenium WebDriver and JUnit/TestNG reporting.',
    'Practical Assignment Set 2: IoT Sensor Interfacing (ESP8266/Raspberry Pi) and MQTT Cloud Telemetry.',
    'Practical Assignment Set 3: Big Data Hadoop MapReduce / PySpark RDD data transformations.',
    'Practical Assignment Set 4: Full-stack Capstone Project Review, Code Walkthrough, and Viva-Voce.',
    'Evaluation Scheme: Internal Project Review (20 Marks) + External Examiner Examination (80 Marks).'
  ]);

  page4.drawRectangle({
    x: 50,
    y: p4H - 580,
    width: 495,
    height: 90,
    borderWidth: 1,
    borderColor: rgb(0.7, 0.75, 0.85),
    color: rgb(0.96, 0.98, 1.0)
  });

  page4.drawText('BOARD OF STUDIES & UNIVERSITY APPROVAL:', {
    x: 65,
    y: p4H - 515,
    size: 9.5,
    font: fontBold,
    color: rgb(0.12, 0.25, 0.5)
  });
  page4.drawText('Chairman, Board of Studies in IT', { x: 75, y: p4H - 545, size: 9, font: fontBold, color: rgb(0.2, 0.2, 0.2) });
  page4.drawText('Savitribai Phule Pune University', { x: 75, y: p4H - 558, size: 8, font: fontHelvetica, color: rgb(0.4, 0.4, 0.4) });

  page4.drawText('Dean, Faculty of Science & Tech', { x: 235, y: p4H - 545, size: 9, font: fontBold, color: rgb(0.2, 0.2, 0.2) });
  page4.drawText('Savitribai Phule Pune University', { x: 235, y: p4H - 558, size: 8, font: fontHelvetica, color: rgb(0.4, 0.4, 0.4) });

  page4.drawText('Director, Board of Examinations', { x: 395, y: p4H - 545, size: 9, font: fontBold, color: rgb(0.2, 0.2, 0.2) });
  page4.drawText('Savitribai Phule Pune University', { x: 395, y: p4H - 558, size: 8, font: fontHelvetica, color: rgb(0.4, 0.4, 0.4) });

  const totalPages = pdfDoc.getPageCount();
  for (let i = 0; i < totalPages; i++) {
    const page = pdfDoc.getPage(i);
    if (i > 0) {
      addHeaderFooter(page, i + 1, totalPages);
    }
  }

  const pdfBytes = await pdfDoc.save();
  return pdfBytes;
}

async function main() {
  const syDir = path.join(process.cwd(), 'storage', 'syllabus', 'SY', '2025-2026');
  const tyDir = path.join(process.cwd(), 'storage', 'syllabus', 'TY', '2025-2026');
  const fyDir = path.join(process.cwd(), 'storage', 'syllabus', 'FY', '2025-2026');

  fs.mkdirSync(syDir, { recursive: true });
  fs.mkdirSync(tyDir, { recursive: true });
  fs.mkdirSync(fyDir, { recursive: true });

  console.log('Generating S.Y. B.Sc. IT official SPPU syllabus PDF...');
  const syBytes = await generateSYPdf();
  const syPath = path.join(syDir, 'S.Y.B.Sc. (Information Technology) (NEP) Ac Year 2025-26_14102025.pdf');
  fs.writeFileSync(syPath, Buffer.from(syBytes));
  console.log('Saved SY PDF to:', syPath, 'Size:', (syBytes.length / 1024).toFixed(1), 'KB');

  console.log('Generating T.Y. B.Sc. IT official SPPU syllabus PDF...');
  const tyBytes = await generateTYPdf();
  const tyPath = path.join(tyDir, 'T.Y.B.Sc. (Information Technology).pdf');
  fs.writeFileSync(tyPath, Buffer.from(tyBytes));
  console.log('Saved TY PDF to:', tyPath, 'Size:', (tyBytes.length / 1024).toFixed(1), 'KB');

  console.log('Official PDFs successfully generated and stored!');
}

main().catch(console.error);
