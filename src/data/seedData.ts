import { GuideGroupKey, GuideItem, VaultDocument, YearPlan } from '../types';

export const STUDENT_PROFILE = {
  name: 'Sameer Kumar',
  rollNo: '24CS018',
  program: '3-Year BCA Program',
  cohort: '2026 – 2029',
  currentCourse: 'BCA 1st Sem · Computer Fundamentals Lab',
};

export const BUNDLED_DOCUMENTS: VaultDocument[] = [
  {
    id: 'doc-part-a-hardware',
    title: 'BCA 1st Sem Lab Record — Part A: Theory & Hardware Foundations',
    subtitle: 'Peripheral Identification, PC Assembly & Disassembly, Windows 7 OS Installation, and Software Management',
    year: 1,
    semester: 1,
    subject: 'BCA 1st Sem · Computer Fundamentals Lab',
    category: 'Lab Record',
    sourceType: 'bundled-pdf',
    url: '/assets/aistudio/BCA_1st_Sem_Lab_Record_Part_A_Theory_Hardware_89dda5ac.pdf',
    fileName: 'BCA_1st_Sem_Lab_Record_Part_A_Theory_Hardware.pdf',
    mimeType: 'application/pdf',
    pageCount: 2,
    important: true,
    addedAt: '2026-12-19',
    description:
      'BCA 1st Semester Lab Record (Part A): CPU components (CU, ALU, Registers & Cache), PC assembly and disassembly steps, Windows 7 clean installation, and office/utility/antivirus software management.',
    linkedGuideSection: 'part-a',
    isBundled: true,
  },
  {
    id: 'doc-part-b-practicals',
    title: 'BCA 1st Sem Lab Record — Part B: Hands-On Practical Record',
    subtitle: 'MS-Word, MS-Excel, MS-PowerPoint, Internet Browsing & Flowgorithm Practicals with Real Examples',
    year: 1,
    semester: 1,
    subject: 'BCA 1st Sem · Computer Fundamentals Lab',
    category: 'Lab Record',
    sourceType: 'bundled-pdf',
    url: '/assets/aistudio/Part_B_-_Hands-On_Practical_Record_9dab4a3b.pdf',
    fileName: 'BCA_1st_Sem_Lab_Record_Part_B_Hands_On_Practicals.pdf',
    mimeType: 'application/pdf',
    pageCount: 7,
    important: true,
    addedAt: '2026-12-19',
    description:
      'BCA 1st Semester Lab Record (Part B) for Sameer Kumar (24CS018): 10 MS-Word exercises, 4 MS-Excel formula & chart practicals, 4 MS-PowerPoint tasks, Internet search operators, and 3 Flowgorithm algorithms with sample runs.',
    linkedGuideSection: 'b1-word',
    isBundled: true,
  },
];

export const THREE_YEAR_PLAN: YearPlan[] = [
  {
    year: 1,
    label: 'Year 1',
    academicSpan: '2026 – 2027',
    theme: 'BCA Foundations & Lab Record',
    description:
      '1st Sem BCA Computer Fundamentals Lab Record (Part A & Part B), hardware architecture, OS setup, office suites, and algorithmic flowcharts.',
    semesters: [
      {
        semester: 1,
        title: 'Semester 1 (BCA 1st Sem)',
        focusAreas: ['BCA 1st Sem Lab Record', 'Part A: Hardware & OS', 'Part B: Office & Flowgorithm'],
      },
      {
        semester: 2,
        title: 'Semester 2 (BCA 2nd Sem)',
        focusAreas: ['Programming Fundamentals', 'Digital Logic & Circuits', 'Lab Manuals & Assignments'],
      },
    ],
  },
  {
    year: 2,
    label: 'Year 2',
    academicSpan: '2027 – 2028',
    theme: 'Core BCA Systems & Structures',
    description:
      'Space reserved for second-year BCA coursework, practical records, database schemas, operating systems notes, and exam preparation PDFs.',
    semesters: [
      {
        semester: 3,
        title: 'Semester 3 (BCA 3rd Sem)',
        focusAreas: ['Data Structures & Algorithms', 'Database Management', 'Object-Oriented Labs'],
      },
      {
        semester: 4,
        title: 'Semester 4 (BCA 4th Sem)',
        focusAreas: ['Operating Systems', 'Computer Networks', 'Software Engineering Records'],
      },
    ],
  },
  {
    year: 3,
    label: 'Year 3',
    academicSpan: '2028 – 2029',
    theme: 'Applied BCA & Final Project',
    description:
      'Dedicated archive for final-year BCA project reports, internship documentation, web/cloud practicals, electives, and viva reference guides.',
    semesters: [
      {
        semester: 5,
        title: 'Semester 5 (BCA 5th Sem)',
        focusAreas: ['Web Technologies', 'Elective Specialization', 'Mini Project Documentation'],
      },
      {
        semester: 6,
        title: 'Semester 6 (BCA 6th Sem)',
        focusAreas: ['Capstone Project Report', 'Viva & Presentation Decks', 'Final Exam Archive'],
      },
    ],
  },
];

export const DOC_CATEGORIES = [
  'Lab Record',
  'User Guide',
  'Theory Notes',
  'Practical',
  'Assignment',
  'Reference',
  'Exam Prep',
] as const;

export const GUIDE_GROUPS: { key: GuideGroupKey; label: string; shortLabel: string; sourceDocId: string }[] = [
  { key: 'part-a', label: 'Part A · Hardware & OS', shortLabel: 'Hardware & OS', sourceDocId: 'doc-part-a-hardware' },
  { key: 'b1-word', label: 'B1 · MS-Word', shortLabel: 'MS-Word', sourceDocId: 'doc-part-b-practicals' },
  { key: 'b2-excel', label: 'B2 · MS-Excel', shortLabel: 'MS-Excel', sourceDocId: 'doc-part-b-practicals' },
  { key: 'b3-ppt', label: 'B3 · MS-PowerPoint', shortLabel: 'PowerPoint', sourceDocId: 'doc-part-b-practicals' },
  { key: 'b4-internet', label: 'B4 · Internet Search', shortLabel: 'Web Search', sourceDocId: 'doc-part-b-practicals' },
  { key: 'b5-flowgorithm', label: 'B5 · Flowgorithm', shortLabel: 'Flowgorithm', sourceDocId: 'doc-part-b-practicals' },
];

export const USER_GUIDES: GuideItem[] = [
  // PART A: Theory & Hardware Foundations
  {
    id: 'guide-a1',
    group: 'part-a',
    number: '1',
    title: 'Identification of Peripheral Devices, CPU Components & Functions',
    aim: 'Identify internal CPU subsystems and external input, output, and storage peripherals. (Note: "peripheral sofa computer" in the syllabus index refers to peripheral devices of a computer.)',
    steps: [
      'Locate the Control Unit (CU): directs instruction fetch, decode, and execute cycles across system buses.',
      'Identify the Arithmetic Logic Unit (ALU): handles arithmetic (+, -, ×, /) and logical comparisons (AND, OR, NOT).',
      'Review Registers & Cache (L1/L2/L3): ultra-fast temporary storage inside the processor for active instructions.',
      'Classify Input Peripherals: keyboard, optical mouse, barcode scanner, microphone.',
      'Classify Output Peripherals: IPS monitor, laser/inkjet printer, speakers, projector.',
      'Classify Storage / I/O Peripherals: NVMe SSD, external HDD, USB flash drive, SD card reader.',
    ],
    realExample:
      'Pressing Ctrl + P sends a signal from the keyboard through the USB controller to the CPU, which spools the document from RAM/SSD to a networked HP LaserJet printer over Ethernet or USB.',
    sourceDocId: 'doc-part-a-hardware',
    sourcePage: 1,
  },
  {
    id: 'guide-a2',
    group: 'part-a',
    number: '2',
    title: 'Assembling the System Hardware Components of a PC',
    aim: 'Safely install core internal hardware components inside a desktop cabinet.',
    steps: [
      'Ground yourself with an anti-static (ESD) wrist strap on a clean, non-conductive work surface.',
      'Align the CPU triangle mark with the motherboard socket, lock the retention arm, apply thermal paste, and mount the CPU cooler.',
      'Insert RAM sticks firmly into the dual-channel slots (typically A2/B2) until the side latches click.',
      'Mount the I/O shield and fasten the motherboard onto the cabinet standoffs.',
      'Install the NVMe/SATA storage drive and mount the power supply unit (PSU).',
      'Connect the 24-pin ATX power, 8-pin EPS CPU power, GPU PCIe power, SATA cables, and front-panel headers, then attach external peripherals.',
    ],
    realExample:
      'Building an office desktop using an Intel Core i5 / AMD Ryzen 5 CPU, 16 GB DDR4/DDR5 RAM (2 × 8 GB in slots A2/B2), a 512 GB NVMe SSD, and a 550 W 80+ Bronze PSU.',
    sourceDocId: 'doc-part-a-hardware',
    sourcePage: 1,
  },
  {
    id: 'guide-a3',
    group: 'part-a',
    number: '3',
    title: 'Disassembling the System Hardware Components of a PC',
    aim: 'Safely power down, discharge, and remove desktop hardware components for maintenance or replacement.',
    steps: [
      'Shut down the operating system completely and unplug the AC power cable.',
      'Hold the power button for 5–10 seconds to discharge residual capacitor energy.',
      'Remove the cabinet side panel and disconnect all external peripheral cables.',
      'Unplug internal power and data cables (GPU PCIe, SATA, 24-pin ATX, 8-pin EPS).',
      'Remove expansion cards/GPU, unlatch RAM modules, detach the storage drive and CPU cooler, and unscrew the motherboard carefully.',
    ],
    realExample:
      'Disassembling a lab PC to clear dust buildup from the heatsink fan and replace dried thermal paste when the system begins throttling during heavy spreadsheet calculations.',
    sourceDocId: 'doc-part-a-hardware',
    sourcePage: 2,
  },
  {
    id: 'guide-a4',
    group: 'part-a',
    number: '4',
    title: 'Operating System Installation — Windows 7',
    aim: 'Perform a clean installation of Windows 7 including partitioning, setup, and driver installation.',
    steps: [
      'Prepare a bootable USB drive or DVD containing the Windows 7 installer.',
      'Enter BIOS/UEFI setup and set the USB/Optical drive as the first boot device.',
      'Select language, time format, and keyboard layout, then click Install now.',
      'Accept license terms and select Custom (advanced) installation.',
      'Partition and format the target drive (Windows 7 automatically creates a ~100 MB System Reserved partition).',
      'Wait for file copying, expansion, and restarts; complete OOBE (username, computer name, product key, time zone).',
      'Install chipset, LAN, audio, and display drivers.',
    ],
    realExample:
      'Clean installation of Windows 7 Professional (64-bit) on a 120 GB C: partition of a 500 GB HDD in a lab environment, followed by essential motherboard and display drivers.',
    sourceDocId: 'doc-part-a-hardware',
    sourcePage: 2,
  },
  {
    id: 'guide-a5',
    group: 'part-a',
    number: '5',
    title: 'Installation and Uninstallation of Software',
    aim: 'Properly install and cleanly uninstall office tools, system utilities, and antivirus software.',
    steps: [
      'Installation: Run the verified installer (setup.exe or .msi) from a trusted source.',
      'Accept the license agreement, choose typical or custom installation path, complete setup, and restart if prompted.',
      'Uninstallation: Open Control Panel → Programs and Features (or Settings → Apps).',
      'Select the software, click Uninstall, and remove leftover temporary folders if needed.',
    ],
    realExample:
      'Installing Microsoft Office 2016/2019 (Office Tools), 7-Zip or TreeSize (Utility), and Windows Defender / Kaspersky / Bitdefender (Anti-Virus). Always uninstall conflicting third-party antivirus before installing a new one.',
    sourceDocId: 'doc-part-a-hardware',
    sourcePage: 2,
  },

  // B1: MS-Word Practicals
  {
    id: 'guide-b1-1',
    group: 'b1-word',
    number: '1',
    title: 'Creation of Project Report Cover Page in MS-Word',
    aim: 'Design a formatted project report cover page with balanced typography and borders.',
    steps: [
      'Open MS-Word and go to Insert → Cover Page (or start with a blank page and add a page border via Design → Page Borders).',
      'Insert centered text boxes or formatted paragraphs for the Project Title, Subtitle, Student Name, Roll Number, Department, Guide Name, Institution, and Date.',
      'Apply consistent font sizes (24 pt bold title, 14 pt subtitle, 12 pt details) and add a college logo if required.',
    ],
    realExample:
      'PROJECT REPORT — Inventory & Payroll Automation Using Office Suites | Submitted by: Sameer Kumar (Roll No: 24CS018) | Department of Computer Science | December 2026.',
    sourceDocId: 'doc-part-b-practicals',
    sourcePage: 1,
  },
  {
    id: 'guide-b1-2',
    group: 'b1-word',
    number: '2',
    title: 'Creating Border and Shading in MS-Word',
    aim: 'Apply custom borders and background shading to a paragraph or text block.',
    steps: [
      'Select the target text or paragraph.',
      'Go to Home → Borders → Borders and Shading.',
      'Under Borders, choose Box, Shadow, or 3D, then select line style, color, and width.',
      'Switch to the Shading tab, pick a fill color, and click OK.',
    ],
    realExample:
      'Wrapping a Lab Notice box in a 1.5 pt navy-blue border with light ice-blue shading (#E8F1FA).',
    sourceDocId: 'doc-part-b-practicals',
    sourcePage: 1,
  },
  {
    id: 'guide-b1-3',
    group: 'b1-word',
    number: '3',
    title: 'Create Columns for Data in MS-Word',
    aim: 'Split text into newspaper-style multi-column layouts.',
    steps: [
      'Select the paragraphs you want to format.',
      'Go to Layout → Columns and choose Two, Three, or More Columns.',
      'Check Line between for a vertical divider if desired.',
      'Use Layout → Breaks → Column to force text into the next column.',
    ],
    realExample:
      '2-Column Lab Bulletin — Column 1: Lab Timings: Mon–Fri, 9:30 AM – 4:30 PM. | Column 2: Rules: Carry ID card; scan USB drives before use.',
    sourceDocId: 'doc-part-b-practicals',
    sourcePage: 2,
  },
  {
    id: 'guide-b1-4',
    group: 'b1-word',
    number: '4',
    title: 'Creating WordArt in MS-Word',
    aim: 'Insert stylized decorative text for headings or banners.',
    steps: [
      'Go to Insert → WordArt and pick a preset style.',
      'Type the headline text inside the box.',
      'Use the Shape Format tab to customize Text Fill, Text Outline, and Text Effects (Shadow, Glow, Transform).',
    ],
    realExample:
      'Banner heading "ANNUAL TECH FEST 2026" with a blue gradient fill, thin outline, and arch transform.',
    sourceDocId: 'doc-part-b-practicals',
    sourcePage: 2,
  },
  {
    id: 'guide-b1-5',
    group: 'b1-word',
    number: '5',
    title: 'Create a Drop Cap in MS-Word',
    aim: 'Enlarge the first letter of a paragraph for editorial styling.',
    steps: [
      'Place the cursor inside the first paragraph.',
      'Go to Insert → Drop Cap.',
      'Select Dropped or In margin (default spans 3 lines).',
    ],
    realExample:
      '"The rapid adoption of cloud computing has transformed how modern businesses store data, collaborate remotely, and scale software services."',
    sourceDocId: 'doc-part-b-practicals',
    sourcePage: 2,
  },
  {
    id: 'guide-b1-6',
    group: 'b1-word',
    number: '6',
    title: 'Change Case in MS-Word',
    aim: 'Convert text capitalization without retyping.',
    steps: [
      'Select the text.',
      'Go to Home → Change Case (Aa) or press Shift + F3 repeatedly to cycle through options.',
    ],
    table: {
      headers: ['Case Option', 'Example Output'],
      rows: [
        ['Original Input', 'computer networks lab manual'],
        ['UPPERCASE', 'COMPUTER NETWORKS LAB MANUAL'],
        ['Capitalize Each Word', 'Computer Networks Lab Manual'],
        ['tOGGLE cASE', 'cOMPUTER nETWORKS lAB mANUAL'],
      ],
    },
    sourceDocId: 'doc-part-b-practicals',
    sourcePage: 3,
  },
  {
    id: 'guide-b1-7',
    group: 'b1-word',
    number: '7',
    title: 'Creation of Tables in MS-Word',
    aim: 'Organize structured data into rows and columns.',
    steps: [
      'Go to Insert → Table and select the required rows and columns.',
      'Enter headers and data.',
      'Use Table Design for shading/styles and Layout for merging cells or aligning text.',
    ],
    table: {
      headers: ['Item Code', 'Component', 'Qty', 'Status'],
      rows: [
        ['HW-01', 'DDR4 8GB RAM', '20', 'OK'],
        ['HW-02', 'Optical Mouse', '25', 'OK'],
        ['HW-03', '512GB NVMe SSD', '15', 'OK'],
      ],
      numericCols: [2],
    },
    sourceDocId: 'doc-part-b-practicals',
    sourcePage: 3,
  },
  {
    id: 'guide-b1-8',
    group: 'b1-word',
    number: '8',
    title: 'Insert Bullets & Numbering in MS-Word',
    aim: 'Format unordered and ordered lists cleanly.',
    steps: [
      'Select the list items.',
      'Click Home → Bullets for unordered items or Home → Numbering for sequential steps.',
      'Press Tab to indent sub-items or Shift + Tab to outdent.',
    ],
    bullets: [
      { heading: 'Bullets (Lab Requirements)', text: 'ID Card, Observation Book, Practical Record.' },
      { heading: 'Numbering (Login Steps)', text: '1. Switch on the CPU → 2. Enter student credentials → 3. Open MS-Word.' },
    ],
    sourceDocId: 'doc-part-b-practicals',
    sourcePage: 3,
  },
  {
    id: 'guide-b1-9',
    group: 'b1-word',
    number: '9',
    title: 'Add Header and Footer in MS-Word',
    aim: 'Display consistent titles and page numbers across every page.',
    steps: [
      'Go to Insert → Header (or double-click the top margin) and type the document title.',
      'Go to Insert → Footer (or double-click the bottom margin) and insert Page Number → Bottom of Page.',
      'Close Header and Footer view.',
    ],
    realExample: 'Header: CS-102: Computer Fundamentals Lab  |  Footer: Page 1 of 12',
    sourceDocId: 'doc-part-b-practicals',
    sourcePage: 3,
  },
  {
    id: 'guide-b1-10',
    group: 'b1-word',
    number: '10',
    title: 'Insert Different Flowchart Shapes in MS-Word',
    aim: 'Visually represent an algorithm using standard flowchart symbols.',
    steps: [
      'Go to Insert → Shapes → Flowchart.',
      'Draw Terminator (oval), Process (rectangle), Input/Output (parallelogram), Decision (diamond), and Arrow connectors.',
      'Right-click each shape and choose Add Text.',
    ],
    realExample:
      'Login Validation: [Start] → <Password valid?> → Yes: [Grant Access] → [End] / No: [Show Error & Retry]',
    sourceDocId: 'doc-part-b-practicals',
    sourcePage: 4,
  },

  // B2: MS-Excel Practicals
  {
    id: 'guide-b2-1',
    group: 'b2-excel',
    number: '1',
    title: 'Create a Marks Card in MS-Excel',
    aim: 'Calculate total marks, percentage, grade, and pass/fail result using Excel formulas.',
    steps: [
      'Enter column headers: Roll No, Student, Math, Physics, CS, Total, %, Grade, Result.',
      'Apply the SUM, percentage, nested IF grade, and MIN pass/fail formulas to Row 2.',
      'Drag the fill handle down to calculate rows for all students.',
    ],
    formulas: [
      { label: 'Total', code: '=SUM(C2:E2)' },
      { label: 'Percentage', code: '=F2/300*100' },
      { label: 'Grade', code: '=IF(G2>=85,"A+",IF(G2>=75,"A",IF(G2>=60,"B","C")))' },
      { label: 'Result', code: '=IF(MIN(C2:E2)>=35,"PASS","FAIL")' },
    ],
    table: {
      headers: ['Roll No', 'Student', 'Math', 'Physics', 'CS', 'Total', '%', 'Grade', 'Result'],
      rows: [
        ['101', 'Rohan', '88', '81', '94', '263', '87.67', 'A+', 'PASS'],
        ['102', 'Meera', '72', '68', '79', '219', '73.00', 'B', 'PASS'],
        ['103', 'Vikram', '58', '62', '65', '185', '61.67', 'B', 'PASS'],
      ],
      numericCols: [0, 2, 3, 4, 5, 6],
    },
    sourceDocId: 'doc-part-b-practicals',
    sourcePage: 4,
    launchLabTab: 'excel',
  },
  {
    id: 'guide-b2-2',
    group: 'b2-excel',
    number: '2',
    title: 'Create a Salary Report in MS-Excel',
    aim: 'Compute HRA, DA, Gross salary, PF deduction, and Net Salary automatically.',
    steps: [
      'Enter Emp ID, Name, and Basic salary columns.',
      'Compute HRA at 20%, DA at 10%, and Gross as Basic + HRA + DA.',
      'Compute PF deduction at 12% of Basic and subtract from Gross for Net Salary.',
    ],
    formulas: [
      { label: 'HRA (20%)', code: '=C2*0.20' },
      { label: 'DA (10%)', code: '=C2*0.10' },
      { label: 'Gross', code: '=C2+D2+E2' },
      { label: 'PF (12%)', code: '=C2*0.12' },
      { label: 'Net Salary', code: '=F2-G2' },
    ],
    table: {
      headers: ['Emp ID', 'Name', 'Basic', 'HRA (20%)', 'DA (10%)', 'Gross', 'PF (12%)', 'Net Salary'],
      rows: [
        ['E01', 'Kavita', '30,000', '6,000', '3,000', '39,000', '3,600', '35,400'],
        ['E02', 'Suresh', '25,000', '5,000', '2,500', '32,500', '3,000', '29,500'],
      ],
      numericCols: [2, 3, 4, 5, 6, 7],
    },
    sourceDocId: 'doc-part-b-practicals',
    sourcePage: 4,
    launchLabTab: 'excel',
  },
  {
    id: 'guide-b2-3',
    group: 'b2-excel',
    number: '3',
    title: 'Create a Simple Payroll Report in MS-Excel',
    aim: 'Calculate attendance-based earned basic pay, full-attendance bonus, tax, and payable amount.',
    steps: [
      'Enter Emp ID, Name, Monthly Basic, Days Worked, and Total Days.',
      'Calculate Earned Basic proportionally using =(C2/E2)*D2.',
      'Award a 1,500 attendance bonus when Days Worked >= 26, deduct 5% tax, and compute Payable.',
    ],
    formulas: [
      { label: 'Earned Basic', code: '=(C2/E2)*D2' },
      { label: 'Bonus', code: '=IF(D2>=26,1500,0)' },
      { label: 'Tax (5%)', code: '=F2*0.05' },
      { label: 'Payable', code: '=F2+G2-H2' },
    ],
    table: {
      headers: ['Emp ID', 'Name', 'Monthly Basic', 'Days Worked', 'Total Days', 'Earned Basic', 'Bonus', 'Tax (5%)', 'Payable'],
      rows: [
        ['P11', 'Arun', '26,000', '26', '26', '26,000', '1,500', '1,375', '26,125'],
        ['P12', 'Priya', '24,000', '24', '26', '22,154', '0', '1,108', '21,046'],
      ],
      numericCols: [2, 3, 4, 5, 6, 7, 8],
    },
    sourceDocId: 'doc-part-b-practicals',
    sourcePage: 5,
    launchLabTab: 'excel',
  },
  {
    id: 'guide-b2-4',
    group: 'b2-excel',
    number: '4',
    title: 'Insert Different Types of Charts in MS-Excel',
    aim: 'Turn tabular data into visual comparisons, trends, and proportions.',
    steps: [
      'Select the table data range (including headers).',
      'Go to Insert → Charts.',
      'Choose Clustered Column (for comparisons), Line (for trends), or Pie (for proportions).',
      'Add a Chart Title, Axis Titles, and Data Labels using the + button next to the chart.',
    ],
    realExample: 'Plotting Student vs Total Marks as a Column chart, and Department Expenses as a Pie chart.',
    sourceDocId: 'doc-part-b-practicals',
    sourcePage: 5,
  },

  // B3: MS-PowerPoint Practicals
  {
    id: 'guide-b3-1',
    group: 'b3-ppt',
    number: '1',
    title: 'Create a SmartArt Diagram in MS-PowerPoint',
    aim: 'Represent workflows and hierarchies clearly using SmartArt graphics.',
    steps: [
      'Go to Insert → SmartArt.',
      'Choose Process, Hierarchy, or Cycle layout.',
      'Type text into each node.',
      'Apply a color palette from SmartArt Design.',
    ],
    realExample: 'SDLC Process Flow: Requirement → Design → Implementation → Testing → Deployment.',
    sourceDocId: 'doc-part-b-practicals',
    sourcePage: 5,
  },
  {
    id: 'guide-b3-2',
    group: 'b3-ppt',
    number: '2',
    title: 'Adding and Creating Custom Animations in MS-PowerPoint',
    aim: 'Choreograph slide element entrances, emphasis, and exits smoothly.',
    steps: [
      'Select an object on the slide.',
      'Open Animations → Add Animation and pick an Entrance, Emphasis, or Exit effect.',
      'Adjust Start (On Click / With Previous / After Previous), Duration, and Delay.',
      'Refine the sequence order inside Animation Pane.',
    ],
    realExample: 'Three bullet cards entering sequentially with Fade (0.5s, After Previous), followed by a Pulse emphasis on the final summary metric.',
    sourceDocId: 'doc-part-b-practicals',
    sourcePage: 5,
  },
  {
    id: 'guide-b3-3',
    group: 'b3-ppt',
    number: '3',
    title: 'Adding Different Background Layouts in MS-PowerPoint',
    aim: 'Apply consistent visual hierarchy across title and content slides.',
    steps: [
      'Go to Design → Format Background.',
      'Choose Solid fill, Gradient fill, Picture or texture fill, or Pattern fill.',
      'Click Apply to All or customize individual section slides.',
    ],
    realExample: 'Title slide using a dark slate gradient (#0F172A to #1E293B) and content slides using a clean off-white background (#F8FAFC).',
    sourceDocId: 'doc-part-b-practicals',
    sourcePage: 6,
  },
  {
    id: 'guide-b3-4',
    group: 'b3-ppt',
    number: '4',
    title: 'Inserting Bullets & Numbering in MS-PowerPoint',
    aim: 'Structure slide talking points with clear indentation levels.',
    steps: [
      'Select text inside a placeholder.',
      'Click Home → Bullets or Numbering.',
      'Press Tab / Shift + Tab for sub-levels.',
    ],
    bullets: [
      { heading: '1. Prepare agenda', text: 'Top-level numbered talking point.' },
      { heading: '2. Review KPIs', text: 'Sub-items indented with Tab: Revenue growth, Retention rate.' },
    ],
    sourceDocId: 'doc-part-b-practicals',
    sourcePage: 6,
  },

  // B4: Internet Practicals
  {
    id: 'guide-b4-1',
    group: 'b4-internet',
    number: '1',
    title: 'Task Involving Internet Browsing — How to Search the Web',
    aim: 'Use search operators to filter authoritative study PDFs and exclude clutter.',
    steps: [
      'Wrap exact phrases in quotes, e.g., "operating system".',
      'Restrict results to academic domains with site:edu.in.',
      'Filter specifically for documents using filetype:pdf.',
      'Exclude unwanted terms using a minus sign, e.g., -advertisement.',
    ],
    formulas: [
      { label: 'Exact phrase', code: '"operating system"' },
      { label: 'Site filter', code: 'site:edu.in' },
      { label: 'File type', code: 'filetype:pdf' },
      { label: 'Exclude word', code: '-advertisement' },
    ],
    realExample: 'Searching site:ncert.nic.in "computer networks" filetype:pdf to retrieve official textbook PDFs directly.',
    sourceDocId: 'doc-part-b-practicals',
    sourcePage: 6,
    launchLabTab: 'search',
  },

  // B5: Flowgorithm Practicals
  {
    id: 'guide-b5-1',
    group: 'b5-flowgorithm',
    number: '1',
    title: 'Flowchart to Find Sum and Difference of Two Integers',
    aim: 'Read two integers and output their sum and difference.',
    variables: 'a, b, sum, diff (Integer)',
    steps: [
      'Declare integer variables a, b, sum, and diff.',
      'Read input values for a and b.',
      'Compute sum = a + b and diff = a - b.',
      'Output sum and diff, then End.',
    ],
    codeBlock: `Start
  Input a, b
  sum = a + b
  diff = a - b
  Output sum, diff
End`,
    realExample: 'Sample Run: Input a = 15, b = 6 → sum = 21, diff = 9.',
    sourceDocId: 'doc-part-b-practicals',
    sourcePage: 6,
    launchLabTab: 'flowgorithm',
  },
  {
    id: 'guide-b5-2',
    group: 'b5-flowgorithm',
    number: '2',
    title: 'Flowchart to Find Product, Quotient, and Remainder',
    aim: 'Compute multiplication, integer division, and modulo with a division-by-zero safeguard.',
    variables: 'a, b, prod, quot, rem (Integer)',
    steps: [
      'Declare integer variables a, b, prod, quot, and rem.',
      'Read input values for a and b.',
      'Check if b == 0; if true, output "Division by zero error".',
      'Otherwise compute prod = a * b, quot = a / b, rem = a % b, and output the results.',
    ],
    codeBlock: `Start
  Input a, b
  If b == 0 Then
    Output "Division by zero error"
  Else
    prod = a * b
    quot = a / b   // integer division
    rem = a % b
    Output prod, quot, rem
  End If
End`,
    realExample: 'Sample Run: Input a = 23, b = 5 → prod = 115, quot = 4, rem = 3.',
    sourceDocId: 'doc-part-b-practicals',
    sourcePage: 7,
    launchLabTab: 'flowgorithm',
  },
  {
    id: 'guide-b5-3',
    group: 'b5-flowgorithm',
    number: '3',
    title: 'Flowchart to Find Area of a Circle',
    aim: 'Calculate the area of a circle from its radius using PI = 3.14159.',
    variables: 'r (Real), area (Real), PI = 3.14159',
    steps: [
      'Declare real variables r and area, and constant PI = 3.14159.',
      'Read radius r from the user.',
      'Compute area = PI * r * r.',
      'Output area and End.',
    ],
    codeBlock: `Start
  Input r
  area = PI * r * r
  Output area
End`,
    realExample: 'Sample Run: Input r = 7 → area ≈ 153.94 (using 3.14: 153.86).',
    sourceDocId: 'doc-part-b-practicals',
    sourcePage: 7,
    launchLabTab: 'flowgorithm',
  },
];
