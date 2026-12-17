/* ==========================================================================
   SITE SETTINGS — your name, about text, links and contact details.
   Leave a value as "" to hide it on the page.
   ========================================================================== */
window.SITE = {
  name: "Srujan Kulkarni",
  tagline: "Vehicle Controls & Model-Based Development",
  siteTitle: "Srujan Kulkarni – Vehicle Controls Engineer",   // browser tab title
  location: "Greenville, South Carolina",
  headshot: "assets/img/headshot.webp",

  // Visitor counter: your GoatCounter code, the "xxx" in xxx.goatcounter.com. "" turns it off.
  goatcounter: "srujankul",

  // "Outside work" tiles under the About text. icon: soccer | racecar | football | plane | mountain
  // "Toolbox" row in the intro, above Outside work: the main tools, in order.
  // icon: python, matlab, rust, carsim or gtsuite (official logos in assets/img/tools), or c (drawn in js/main.js)
  toolbox: [
    { label: "Python", icon: "python" },
    { label: "C", icon: "c" },
    { label: "MATLAB / Simulink / Stateflow", icon: "matlab" },
    { label: "Rust", icon: "rust" },
    { label: "CarSim", icon: "carsim" },
    { label: "GT-SUITE", icon: "gtsuite" }
  ],

  interests: [
    { label: "Soccer", icon: "soccer" },
    { label: "Formula 1", icon: "racecar" },
    { label: "CFB", icon: "football", tip: "Go Tigers!" },
    { label: "Travel", icon: "plane" }
  ],

  // About me: one short paragraph per line. Emojis are fine.
  // **text** = bold, !!text!! = bold in Clemson orange, {go-tigers} = the paw
  about: [
    "I'm a Master's student in **Automotive Engineering** at !!Clemson University (CU\u2011ICAR)!!\u00a0{go-tigers}. I build vehicle and powertrain models and design the controllers and estimators that run on them. My research areas are **Vehicle Controls and Model-Based Analysis** and **Vehicle Dynamics and Powertrain Control Methods**.",
    "Before Clemson, I spent two years at **Tata Motors** in E&E product development, working on ECU development for Auto Park Assist (APA) and Smart Access Smart Safety (SASS) on the Harrier.ev. During End-of-Line testing, I traced ECU integration problems through Diagnostic Trouble Codes (DTCs) in CANalyzer and CANoe, found the root causes and worked with suppliers to fix them. I did my undergraduate degree in **Mechatronics Engineering** at Manipal Institute of Technology, India."
  ],

  // Current-info box under the About text (three cells side by side). Delete a line to hide it.
  facts: [
    { icon: "🎓", k: "Currently", v: "MS in AuE at Clemson", sub: "Graduation in Aug 2027" },
    { icon: "💼", k: "Previously", v: "Tata Motors, India", sub: "2 years of OEM experience" },
    { icon: "📍", k: "Based in", v: "Greenville, SC, USA" }
  ],
  // The two groups in the Projects section (projects pick one with group: "sim" | "hw")
  projectGroups: [
    { id: "sim", name: "Software simulation", sub: "Controllers and models developed in simulation, some correlated with measured data." },
    { id: "hw", name: "Hardware validation", sub: "Built and tested on hardware." }
  ],
  // "Engineering achievements" under the photo: one number and one sentence per project (each links to it)
  highlightsTitle: "Engineering achievements",
  highlights: [
    { value: "< 0.5 m", label: "Racing line generated online by a **nonlinear MPC**, within 0.5 m of the optimal line at every Monza apex.", color: "#4263eb", project: "nmpc-monza" },
    { value: "75%", label: "Reduced peak sideslip by 75% in a 100\u00a0km/h sine steer, using **differential torque allocation** to improve vehicle stability.", color: "#7048e8", project: "yaw-stability-control" },
    { value: "10%", label: "Simulated hybrid fuel economy under **rule-based supervisory control** came within about 10% of the EPA rating.", color: "#0c8599", project: "hybrid-supervisory-control" },
    { value: "40–70%", label: "Real-time NOx conversion from urea dosing with a **temperature-scheduled LPV\u2011MPC** controller.", color: "#2f9e44", project: "urea-scr-dosing" }
  ],
  // Closing line at the end of the page
  closing: "**Thank you for visiting my website!**",
  openTo: "Open to full-time opportunities in the US",

  // Photos for the "Beyond the lab" section (assets/img/life/). Remove a line to hide it.
  life: [
    { src: "assets/img/life/memorial-stadium.webp", caption: "Memorial Stadium, Clemson 🏈", alt: "Srujan at Memorial Stadium in Clemson" },
    { src: "assets/img/life/greenville.webp", caption: "Downtown Greenville, SC 🌳", alt: "Waterfall and downtown buildings in Greenville" },
    { src: "assets/img/life/california.webp", caption: "California coast 🌊", alt: "Srujan on a seaside walkway in California" },
    { src: "assets/img/life/chicago.webp", caption: "Chicago ☀️", alt: "Srujan in front of the Chicago skyline" },
    { src: "assets/img/life/new-york.webp", caption: "New York City 🗽", alt: "Srujan above the Manhattan skyline" },
    { src: "assets/img/life/pittsburgh.webp", caption: "Pittsburgh 🌉", alt: "Srujan above downtown Pittsburgh and its rivers" }
  ],

  // ---- Contact & links (empty = hidden) ----------------------------------
  email: "srujan@clemson.edu",                  // main email, shown at the top
  emails: [
    { label: "Clemson", value: "srujan@clemson.edu", color: "#f56600", logo: "paw" },
    { label: "Personal", value: "kulkarnisrujan77@gmail.com", color: "#7048e8", logo: "user" }
  ],
  phones: [                                       // remove a line to hide that number
    { label: "US", value: "+1 (821) 203-1238", tel: "+18212031238", color: "#1c7ed6", logo: "flag-us" },
    { label: "India", value: "+91 91723 17085", tel: "+919172317085", color: "#2f9e44", logo: "flag-in" }
  ],
  linkedin: "https://www.linkedin.com/in/srujan-kulkarni-3378351b2/",
  instagram: "https://www.instagram.com/srujan.kulkarni7/",
  facebook: "https://www.facebook.com/srujan.kulkarni.7",
  github: "https://github.com/SrujanKul",
  resume: "assets/docs/Srujan_Kulkarni_Resume.pdf",   // put the PDF in assets/docs/ and write e.g. "assets/docs/Srujan_Kulkarni_Resume.pdf"

  // ---- Draft mode ----------------------------------------------------------
  // true  = shows yellow "to add" notes where something is missing.
  // false = hides them. Set to false before you share the site.
  showDrafts: false
};

/* Project areas. The keys are used by `area` in projects.js. */
window.AREAS = {
  dynamics:   { name: "Vehicle Dynamics and Controls", color: "#4263eb" },
  powertrain: { name: "Powertrain and Energy",         color: "#0c8599" },
  autonomy:   { name: "Autonomy and Robotics",         color: "#e8890c" }
};

/* Experience & education timeline, newest first.
   Shown briefly; clicking an entry opens the details below it.
   details: bullet list · image / imageAlt / imageCaption: optional photo
   project: id of a related project in projects.js (adds a link)
   logo: organisation logo (assets/img/logos/) · logoDark: true for a logo on black
   color: accent color of the stop · tags: short skill chips · hidden: true = not shown
   kind: "edu" puts the entry in the Education column (right); everything else goes under Experience (left) */
window.JOURNEY = [
  {
    when: "Aug 2025 – Aug 2027 (expected)",
    kind: "edu",
    title: "M.S. in Automotive Engineering",
    org: "Clemson University (CU-ICAR)",
    location: "Greenville, SC, USA",
    gpa: "GPA 3.94 / 4.00",
    brief: "Vehicle dynamics, powertrain controls, optimal control and model-based development.",
    logo: "assets/img/logos/cu-icar.png",
    color: "#f56600",
    tags: ["Optimal control", "Vehicle dynamics", "Model-based design"],
    details: [
      "Coursework: Applied Optimal Control, Automotive Control Systems, Autonomous Driving Technology, Vehicle Safety and Stability.",
      "Graduate projects in nonlinear MPC for minimum-lap-time driving, yaw stability control, hybrid supervisory control, SCR dosing control, battery fault diagnosis and vision-based autonomy."
    ]
  },
  {
    id: "tata",
    when: "Jul 2023 – Jul 2025",
    title: "Senior Manager, E&E Product Development",
    org: "TATA.ev (Tata Passenger Electric Mobility)",
    location: "Pune, India",
    brief: "ECU development and vehicle integration for the Harrier.ev.",
    logo: "assets/img/logos/tata-ev.png",
    logoDark: true,
    color: "#0e8a7d",
    tags: ["CAN / LIN", "CANalyzer", "DTC analysis", "End-of-Line validation"],
    details: [
      "Managed ECU-development deliverables and vehicle-level integration for the Harrier.ev across supplier development, system integration, diagnostic validation and End-of-Line deployment.",
      "Led supplier-driven integration of Smart Access Smart Safety and Auto Park Assist with the platform E&E architecture, including CAN/LIN interfaces, feature dependencies and safety-critical integration requirements.",
      "Validated ECU communication and diagnostics during End-of-Line testing with CANalyzer: signal monitoring, frame analysis and DTC extraction.",
      "Diagnosed root causes including CAN bus-arbitration errors, missing parameter IDs, interface inconsistencies and calibration mismatches across body, chassis and powertrain ECUs."
    ],
    image: "assets/img/tata-harrier-ev-launch.webp",
    imageAlt: "Srujan standing beside the Tata Harrier.ev at its launch event",
    imageCaption: "At the launch of the Harrier.ev."
  },
  {
    when: "Jan – Jun 2023",
    title: "Powertrain Intern",
    org: "Stiger EV (Speedloop Auto)",
    location: "Pune, India",
    brief: "Powertrain model of an electric cargo three-wheeler, correlated with field-test data (my undergraduate thesis).",
    logo: "assets/img/logos/stiger-ev.png",
    color: "#f08c00",
    tags: ["Simulink", "EKF", "VBOX", "HIOKI"],
    image: "assets/img/croc-ev.webp",
    imageAlt: "White CROC EV cargo three-wheeler with its front box open and parcels inside",
    imageCaption: "CROC EV, the electric cargo three-wheeler Speedloop Auto has launched.",
    details: [
      "Built a Simulink powertrain model: PI driver, mapped 6 kW PMSM motor, 8:1 reduction, 48 V LiFePO₄ battery and a 1-DOF longitudinal vehicle model.",
      "Implemented an extended Kalman filter to estimate battery state of charge online.",
      "Correlated the model with a field-test program logged with a VBOX GNSS/IMU unit and a HIOKI battery logger: range within 8.15%, speed within 8.62% and voltage drop within 10.12%."
    ],
    project: "ev-three-wheeler"
  },
  {
    when: "Jun – Jul 2022",
    title: "Robotics Intern",
    org: "e-Yantra, IIT Bombay",
    location: "Mumbai, India",
    brief: "Bunnybot: a self-balancing robot with height-adjustable legs.",
    logo: "assets/img/logos/iitb-eyantra.png",
    color: "#e5383b",
    tags: ["LQR", "ROS", "Fusion 360"],
    details: [
      "Designed and modeled a two-wheeled, legged, self-balancing robot controlled with LQR.",
      "Worked on the design and mechanics of the five-bar linkage that lets the robot change height while moving."
    ],
    image: "assets/img/eyantra-exhibition-team.webp",
    imageAlt: "Three team members at an exhibition booth with the Bunnybot poster, two laptops and the robot",
    imageCaption: "Presenting Bunnybot at the EYSIP exhibition, IIT Bombay.",
    project: "bunnybot"
  },
  {
    when: "Jul 2019 – Aug 2023",
    kind: "edu",
    title: "B.Tech in Mechatronics Engineering",
    org: "Manipal Institute of Technology (MAHE)",
    location: "Manipal, India",
    gpa: "GPA 8.39 / 10",
    brief: "Undergraduate degree in mechatronics; thesis completed at Stiger EV.",
    logo: "assets/img/logos/mit-manipal.png",
    color: "#c96a2b",
    tags: ["Robotics", "BEV modeling", "Mechanical design"],
    details: [
      "Coursework: Heat Transfer and Thermodynamics, Linear Control Theory, Vehicle Dynamics, Electric and Hybrid Vehicles."
    ],
    extras: [
      "Project MANAS: design head of the mechanical team for the autonomous hexacopter and ground robot built for AUVSI SUAS 2022."
    ],
    project: "project-manas-suas"
  }
];

/* Skill chips that link to the projects using them ("exp:<id>" opens an Experience entry instead). */
window.SKILL_LINKS = {
  "MPC / NMPC": ["nmpc-monza", "yaw-stability-control", "urea-scr-dosing"],
  "LQR": ["bunnybot"],
  "PID": ["bunnybot"],
  "State-space analysis": ["nmpc-monza", "urea-scr-dosing"],
  "Extended Kalman filter (EKF)": ["urea-scr-dosing", "ev-three-wheeler"],
  "Luenberger observer-based state estimation": ["battery-fault-diagnosis"],
  "Sensor fusion": ["bunnybot", "ev-three-wheeler"],
  "Bicycle & quarter-car models": ["nmpc-monza", "yaw-stability-control"],
  "Tire model analysis (Pacejka)": ["nmpc-monza"],
  "Ride & handling": ["yaw-stability-control"],
  "Direct yaw-moment control": ["yaw-stability-control"],
  "Hybrid powertrain modeling": ["hybrid-supervisory-control"],
  "Engine & battery modeling and analysis": ["hybrid-supervisory-control", "ev-three-wheeler", "battery-fault-diagnosis"],
  "Supervisory control": ["hybrid-supervisory-control"],
  "MATLAB": ["nmpc-monza", "yaw-stability-control", "hybrid-supervisory-control", "urea-scr-dosing", "battery-fault-diagnosis", "rc-lane-keeping", "ev-three-wheeler"],
  "Simulink": ["nmpc-monza", "yaw-stability-control", "hybrid-supervisory-control", "urea-scr-dosing", "battery-fault-diagnosis", "ev-three-wheeler"],
  "CarSim": ["yaw-stability-control"],
  "GT-SUITE": ["urea-scr-dosing"],
  "Python": ["bunnybot"],
  "ROS": ["bunnybot"],
  "CAN / LIN": "exp:tata",
  "DTC analysis": "exp:tata",
  "End-of-Line validation": "exp:tata",
  "CANalyzer": "exp:tata",
  "VBOX": ["ev-three-wheeler"],
  "HIOKI": ["ev-three-wheeler"]
};

/* Skills, grouped. */
window.SKILLS = [
  { group: "Control & estimation", color: "#1c7ed6", img: "assets/skills/control.svg",
    items: ["MPC / NMPC", "LQR", "PID", "Classical control", "Frequency-domain analysis (Bode plots)", "State-space analysis", "Feedback & feedforward control", "Extended Kalman filter (EKF)", "Luenberger observer-based state estimation", "Sensor fusion"] },
  { group: "Vehicle dynamics & powertrain", color: "#e8590c", img: "assets/skills/dynamics.svg",
    items: ["Bicycle & quarter-car models", "Tire model analysis (Pacejka)", "Ride & handling", "Direct yaw-moment control", "Hybrid powertrain modeling", "Engine & battery modeling and analysis", "Supervisory control"] },
  { group: "Software & simulation", color: "#0e8a7d", img: "assets/skills/software.svg",
    items: ["MATLAB", "Simulink", "Simscape", "Stateflow", "CarSim", "GT-SUITE", "Python", "C/C++", "ROS"] },
  { group: "Vehicle testing", color: "#7048e8", img: "assets/skills/testing.svg",
    items: ["CAN / LIN", "DTC analysis", "End-of-Line validation", "CANalyzer", "VBOX", "HIOKI"] }
];
