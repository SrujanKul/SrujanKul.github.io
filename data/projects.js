/* ==========================================================================
   PROJECTS — one block per project, shown in this order.

   To add a project: copy a block, give it a new `id` (letters, digits,
   hyphens), put pictures in assets/img/ and videos/GIFs in assets/video/.

   area        "dynamics" | "powertrain" | "autonomy"  (named in site.js)
   featured    true = large row at the top; false = smaller card below
   label       short line above the title (course, internship, team…)
   summary     2–3 sentences for the project list
   preview     picture on the project list. Use a short silent .mp4 or a .gif
               for movement: { type: "video" | "image" | "gif", src, poster, alt, fit }
   meta        facts under the title on the project page
   overview    first paragraph on the project page
   highlights  three short cards: [{ title, text }]
   figures     key numbers: [{ value, label }]
   results     bullet list
   role        what you did
   next        limitations / next steps (one paragraph)
   media       pick 3–4; the first is shown large at the top of the project page.
               [{ type: "image" | "video" | "gif", src, poster, caption, alt, fit }]
               fit: "cover" for photos (fills the frame); leave out for plots
   todo        notes shown only in draft mode
   hidden      true = not shown anywhere (keeps the text for later)
   ========================================================================== */
window.PROJECTS = [

  /* ---------------------------------------------------------------------- */
  {
    id: "nmpc-monza",
    featured: true,
    area: "dynamics",
    label: "Clemson University · Fall 2026",
    title: "Minimum-Lap-Time Racing with Nonlinear MPC",
    summary: "A nonlinear model predictive controller that plans the racing line and speed profile online. In closed loop with a separate Simulink vehicle model, it drove a full lap of Monza in 91.2 s.",
    result: "91.2 s lap of Monza in closed loop, with a racing line that emerged from the optimization",
    preview: { type: "video", src: "assets/video/nmpc-preview.mp4", poster: "assets/video/nmpc-monza-lap-poster.jpg", alt: "Chase-camera animation of the simulated car at Monza" },
    tags: ["Nonlinear MPC", "CasADi + IPOPT", "Simulink"],
    meta: [
      ["Type", "Simulation study, co-authored paper"],
      ["Team", "Srujan Kulkarni, Shaleen Jayraj"],
      ["Tools", "MATLAB, Simulink, CasADi, IPOPT"]
    ],
    overview: "Lap time depends on the line a car takes through each corner and how it brakes and accelerates along that line. Instead of fixing a racing line offline and tracking it, this controller chooses the line itself by maximizing progress along the track, re-planning every 0.1 s.",
    highlights: [
      { icon: "track", title: "Track-aware vehicle model", text: "Six-state dynamic bicycle model in Frenet–Serret coordinates, with Pacejka tires, a friction circle, downforce and an engine force map. Track limits become simple bounds on lateral offset." },
      { icon: "flag", title: "Progress as the objective", text: "The cost rewards distance covered along the track over a 4 s horizon. There is no penalty on lateral offset, so the racing line comes out of the optimization." },
      { icon: "horizon", title: "Looking past the horizon", text: "A braking-feasible terminal speed limit and a distance-to-go terminal cost account for the track ahead. A non-uniform 25-interval grid keeps the problem small." }
    ],
    figures: [
      { value: "91.2 s", label: "Monza lap in closed loop" },
      { value: "3.6 g", label: "peak lateral acceleration" },
      { value: "98.4%", label: "solver updates converged" }
    ],
    results: [
      "An outside–inside–outside line emerged at every major corner without a reference line; the driven path was 32 m shorter than the center line.",
      "Average speed 229 km/h, top speed 285 km/h; the car never came closer than 0.28 m to the track edge.",
      "Median solve time 1.33 s per update, so the controller does not yet run in real time."
    ],
    role: "I developed the NMPC formulation and controller: the prediction model, cost and constraints, terminal speed limit and terminal cost, the non-uniform horizon, the CasADi/IPOPT implementation and its link to the Simulink plant, and the closed-loop analysis. Shaleen Jayraj built the Simulink vehicle plant.",
    next: "Next steps: code generation and real-time iteration for real-time execution, a higher-fidelity plant with model mismatch and noisy measurements, and a comparison with a whole-lap minimum-time solution.",
    media: [
      { type: "video", src: "assets/video/nmpc-monza-lap.mp4", poster: "assets/video/nmpc-monza-lap-poster.jpg", caption: "Closed-loop lap, played about 2× faster than real time. The inset map is colored by speed.", alt: "Animation of the simulated lap of Monza" },
      { type: "image", src: "assets/img/nmpc-monza-trajectory.webp", caption: "Driven line colored by speed, with six corners enlarged.", alt: "Monza trajectory colored by speed with corner insets" },
      { type: "image", src: "assets/img/nmpc-architecture.webp", caption: "Closed-loop simulation architecture.", alt: "Block diagram of the NMPC and Simulink plant" },
      { type: "image", src: "assets/img/nmpc-gg-diagram.webp", caption: "g-g diagram: grip grows with speed because of downforce.", alt: "Longitudinal versus lateral acceleration colored by speed" }
    ],
    todo: ["Confirm the paper's status (manuscript, submitted, accepted) and add a link if it is published."]
  },

  /* ---------------------------------------------------------------------- */
  {
    id: "yaw-stability-control",
    featured: true,
    area: "dynamics",
    label: "Clemson University · Spring 2026",
    title: "Yaw Stability Control with MPC Torque Allocation",
    summary: "A two-layer stability controller for a four-wheel-independent-drive EV: a fuzzy controller sets the corrective yaw moment and a constrained MPC splits it across the four in-wheel motors.",
    result: "About 75% lower peak sideslip in a 100 km/h sine steer; no spin-out on a low-grip lane change",
    preview: { type: "video", src: "assets/video/vsc-preview.mp4", poster: "assets/video/vsc-lowmu-dlc-poster.jpg", alt: "CarSim animation of the low-friction double lane change" },
    tags: ["Yaw-moment control", "MPC", "CarSim"],
    meta: [
      ["Type", "Simulation (Simulink + CarSim)"],
      ["Team", "Srujan Kulkarni, Abhishek Kedage, Shantanu More"],
      ["Tools", "MATLAB, Simulink, CarSim"]
    ],
    overview: "With a motor at each wheel, a car can create a corrective yaw moment directly. The controller has to decide how much moment is needed and split it across four wheels without exceeding motor limits or saturating tire grip.",
    highlights: [
      { icon: "sliders", title: "Fuzzy yaw-moment layer", text: "A 2-DOF reference model gives the target yaw rate; a Mamdani fuzzy controller maps yaw-rate and sideslip errors to a corrective yaw moment." },
      { icon: "torque", title: "MPC torque allocation", text: "Wheel slip ratios as states, torque increments as inputs, with motor-torque, torque-rate, yaw-moment and slip limits. Solved with Hildreth's QP method every 25 ms." },
      { icon: "car", title: "CarSim co-simulation", text: "Tested on a CarSim SUV in a double lane change on dry and low-friction roads and a sine steer, with the controller on and off." }
    ],
    figures: [
      { value: "≈75%", label: "lower peak sideslip in a sine steer at 100 km/h" },
      { value: "±12°/s", label: "yaw rate held on μ = 0.3, vs ≈70°/s uncontrolled" }
    ],
    results: [
      "Sine steer at 100 km/h: peak yaw rate fell from about ±23°/s to ±13–16°/s, and sideslip stayed within about ±1.5°.",
      "Low-friction lane change: the uncontrolled car neared a spin-out (sideslip about −140°); with control, sideslip stayed close to zero.",
      "Wheel torques stayed within the 500 N·m motor limit."
    ],
    role: "Shantanu More and I integrated the Simulink–CarSim co-simulation, the 2-DOF reference model and the fuzzy upper layer, and I led the report. Abhishek Kedage led the MPC allocation layer.",
    next: "Simulation only; the MPC prediction model assumes linear tire stiffness, which degrades on low friction.",
    media: [
      { type: "video", src: "assets/video/vsc-lowmu-dlc.mp4", poster: "assets/video/vsc-lowmu-dlc-poster.jpg", caption: "CarSim: double lane change at 80 km/h on a low-friction road (μ = 0.3), runs with and without the controller overlaid. The car that spins out is the run without the controller.", alt: "CarSim animation of two cars in a low-friction lane change" },
      { type: "video", src: "assets/video/vsc-tight-dlc.mp4", poster: "assets/video/vsc-tight-dlc-poster.jpg", caption: "CarSim: tight double lane change at 120 km/h on dry asphalt (μ = 0.85), with and without the controller.", alt: "CarSim animation of two cars in a high-speed lane change" },
      { type: "image", src: "assets/img/vsc-sine-sideslip.webp", caption: "Sine steer at 100 km/h: sideslip with control (blue) and without (red).", alt: "Sideslip versus time, controlled and uncontrolled" },
      { type: "image", src: "assets/img/vsc-block-diagram.webp", caption: "Two-layer control architecture.", alt: "Block diagram of the stability controller" }
    ],
    todo: ["Confirm which car is which in the CarSim videos (the captions assume the car that leaves the path is the run without the controller)."]
  },

  /* ---------------------------------------------------------------------- */
  {
    id: "hybrid-supervisory-control",
    featured: true,
    area: "powertrain",
    label: "Clemson University · Fall 2026",
    title: "Supervisory Control for a Plug-in Hybrid Vehicle",
    summary: "A Simulink model of a P2 plug-in hybrid based on the BMW 330e, with a rule-based supervisory controller for engine start/stop, clutch, torque split, gear selection and regenerative braking, benchmarked against a battery-electric BMW i4.",
    result: "848 km range on a full battery and tank and 42 mpg when charge-sustaining (FTP-75, simulated)",
    preview: {
      type: "diagram", src: "assets/diagrams/phev-supervisor.svg",
      alt: "P2 hybrid powertrain with the supervisory controller; power flow shown for each operating mode",
      caption: "P2 powertrain layout of the modeled 330e. Pick a mode to see which components carry power and how the K0 clutch is set; the rules come from the supervisory controller.",
      modesLabel: "Supervisor mode",
      modes: [
        { id: "ev", label: "Electric only", color: "#1c7ed6" },
        { id: "chg", label: "Engine + charging", color: "#2f9e44" },
        { id: "eng", label: "Engine only", color: "#e8590c" },
        { id: "boost", label: "Boost", color: "#e03131" },
        { id: "brake", label: "Braking", color: "#9c36b5" }
      ]
    },
    tags: ["Hybrid supervisory control", "P2 plug-in hybrid", "Simulink"],
    meta: [
      ["Type", "Simulation"],
      ["Team", "Srujan Kulkarni, Rathin Jaikol, Andrei Ambalov, Anoop Kumar"],
      ["Tools", "MATLAB, Simulink"]
    ],
    overview: "A plug-in hybrid has two power sources and a clutch between them, so a supervisory controller has to decide, every 10 ms, which source drives the car, when the engine runs, how hard it works and which gear to use. This project modeled a P2 plug-in hybrid based on the BMW 330e, designed that control logic, and compared the result with a battery-electric BMW i4 on the same daily commute.",
    highlights: [
      { icon: "engine", title: "P2 hybrid powertrain model", text: "2.0 L turbo engine fuel map, an 80 kW motor between the K0 clutch and an 8-speed gearbox, a 22.7 kWh battery model, and forward-facing driver and vehicle models." },
      { icon: "branch", title: "Rule-based supervisor", text: "Electric driving by default. The engine starts above 15 kW of demand or 70 km/h, runs on its best-efficiency line and charges the battery, with motor boost near full load. Hysteresis on every threshold stops the engine cycling." },
      { icon: "gear", title: "Gears and charge sustaining", text: "An offline shift map picks the gear with the least battery power in EV mode or the least fuel per kWh with the engine on. Below 20% SOC the controller holds the battery near 22%." }
    ],
    figures: [
      { value: "42 mpg", label: "charge-sustaining fuel economy on FTP-75 (simulated)" },
      { value: "41%", label: "of the time on electricity alone above 20% SOC" },
      { value: "22.7%", label: "SOC returned to at the end of every charge-sustaining cycle" }
    ],
    results: [
      "On FTP-75 repeated until empty, the hybrid covered 848 km on a full battery and a 40 L tank (48 MPGe overall), against 660 km and 192 MPGe for the battery-electric i4.",
      "The engine ran on or just above its best-efficiency line but still averaged 30% efficiency, the main reason the hybrid used about four times the energy per kilometre of the i4.",
      "Regenerative braking recovered 92% of braking energy; disabling it raised fuel use by 7.2% in an extra FTP-75 run.",
      "0–100 km/h in 6.1 s, against BMW's published 5.9 s."
    ],
    role: "I built the plug-in hybrid powertrain model and designed its supervisory control logic. The battery-electric i4 model was the team's comparison case.",
    next: "Engine charging above 20% SOC moves fuel energy into the battery at about 25% efficiency; turning it off, or replacing the rules with an optimized strategy such as dynamic programming, is the next step. Engine start losses, clutch slip and shift transients are not modeled yet.",
    media: [
      { type: "image", src: "assets/img/hybrid-supervisor-logic.webp", caption: "Supervisory control logic, evaluated every 10 ms.", alt: "Flowchart of the hybrid supervisory controller" },
      { type: "image", src: "assets/img/hybrid-supervisor-modes.webp", caption: "Mode chosen by the supervisor at each point of the FTP-75, above and below 20% SOC.", alt: "Scatter plots of supervisor modes against speed and wheel power" },
      { type: "image", src: "assets/img/hybrid-330e-torque.webp", caption: "Engine and motor torque over one FTP-75, above and below 20% SOC.", alt: "Speed, engine torque and motor torque over the drive cycle" },
      { type: "image", src: "assets/img/bmw-operating-points.webp", caption: "FTP-75 operating points on the i4 motor map, the hybrid's motor map and its engine fuel map; the engine runs on its best-efficiency line.", alt: "Efficiency maps with operating points" }
    ],
    todo: []
  },

  /* ---------------------------------------------------------------------- */
  {
    id: "urea-scr-dosing",
    featured: true,
    area: "powertrain",
    label: "Clemson University",
    title: "Urea Dosing Control for SCR Aftertreatment",
    summary: "A temperature-scheduled LPV model predictive controller for urea dosing, with a Kalman filter estimating ammonia storage on the catalyst, benchmarked in simulation against published controllers.",
    result: "NOx conversion mostly 40–70%, with ammonia slip held near the 10 ppm limit",
    preview: {
      type: "diagram", src: "assets/diagrams/scr-system.svg",
      alt: "Urea-SCR aftertreatment system with the LPV-MPC dosing controller and the extended Kalman filter",
      caption: "How the system fits together. Engine-out NOx, exhaust temperature and flow come from GT-SUITE engine data. The Kalman filter estimates how much ammonia is stored on the catalyst, which no sensor can measure."
    },
    tags: ["LPV-MPC", "Kalman filter", "Aftertreatment"],
    meta: [
      ["Type", "Simulation"],
      ["Team", "Srujan Kulkarni, Ricardo Vaz, Ram Shankar, Scotty Silver"],
      ["Tools", "MATLAB, Simulink"]
    ],
    overview: "Too little urea lets NOx through; too much lets ammonia slip out of the tailpipe. The key state, ammonia stored on the catalyst, can't be measured on board and its best value changes with temperature.",
    highlights: [
      { icon: "thermo", title: "Temperature-scheduled model", text: "Three-state catalyst model with Arrhenius kinetics, linearized at 180, 300 and 500 °C and scheduled as an LPV model." },
      { icon: "horizon", title: "Predictive dosing", text: "MPC balances storage tracking, dosing effort and an asymmetric penalty above 10 ppm ammonia slip." },
      { icon: "target", title: "Estimation and benchmark", text: "An EKF estimates ammonia storage; the controller is compared with three published designs under noise, delay and parameter uncertainty." }
    ],
    results: [
      "NOx conversion stayed mostly between 40% and 70% over the test profile, with ammonia slip regulated around the 10 ppm limit.",
      "Similar NOx conversion to the published controllers in hot, low-storage conditions, with the fastest recovery of ammonia storage."
    ],
    tech: [
      ["Catalyst model", "Three states: x = [C_NOx, θ, C_NH3], where θ is the fraction of catalyst sites holding ammonia. Arrhenius rate terms for ammonia adsorption and desorption, the SCR reaction and ammonia oxidation."],
      ["LPV prediction model", "θ(k+1) = A(T) θ(k) + B(T) u(k), linearized at 180, 300 and 500 °C and scheduled on exhaust temperature T."],
      ["MPC cost and limits", "Tracks the temperature-dependent target θ_ref(T), penalizes dosing effort, and adds an asymmetric penalty when ammonia slip exceeds 10 ppm. Dose limited to 0.03 ≤ u ≤ 0.07."],
      ["Measurements", "y = C x + v with C = [1 0 0.05; 0 0 1]: the downstream NOx sensor also reads 5% of the ammonia, and a second sensor reads ammonia."],
      ["Estimator", "An extended Kalman filter propagates the nonlinear model and corrects it with y, giving the coverage estimate θ̂ used by the MPC."]
    ],
    role: "I did the control modeling: derived the state equations of the catalyst model, and formulated the LPV-MPC and the extended Kalman filter.",
    next: "Simulation only; storage tracking against the reference still shows an offset, and the weights are fixed.",
    media: [
      { type: "image", src: "assets/img/scr-architecture.webp", caption: "Controller and estimator structure in Simulink.", alt: "Block diagram of the SCR control system" },
      { type: "image", src: "assets/img/scr-nox.webp", caption: "NOx in and out of the catalyst.", alt: "NOx concentrations over time" },
      { type: "image", src: "assets/img/scr-nh3-slip.webp", caption: "Ammonia slip against the 10 ppm limit.", alt: "Ammonia slip over time" }
    ],
    todo: []
  },

  /* ---------------------------------------------------------------------- */
  {
    id: "rc-lane-keeping",
    featured: true,
    area: "autonomy",
    label: "Clemson University",
    title: "Vision-Based Autonomous RC Car",
    summary: "A scale RC car that keeps its lane from a roof camera, using Kalman-filtered lane estimates and a tuned Stanley controller, and reacts to STOP and school-zone signs detected by an R-CNN.",
    result: "Stable laps on the indoor lane; slowed for school zones and held a 3 s stop at STOP signs",
    preview: { type: "video", src: "assets/video/rc-preview.mp4", poster: "assets/video/rc-lane-keeping-poster.jpg", alt: "The RC car following a taped lane" },
    tags: ["Lane detection", "Stanley control", "Kalman filter"],
    meta: [
      ["Type", "Hardware and software"],
      ["Team", "Team project"],
      ["Tools", "MATLAB, Arduino, UDP"]
    ],
    overview: "The goal was a scale car that follows a marked indoor lane in real time and responds to road signs, using webcams, two laptops and an Arduino.",
    highlights: [
      { icon: "camera", title: "Lane perception", text: "Calibrated 1280 × 720 camera (0.17 px reprojection error), Canny edges in a region of interest and Hough-line lane fits." },
      { icon: "steer", title: "Filtering and control", text: "Two 1-D Kalman filters smooth the lane center; a Stanley-type law with damping and a recovery boost steers the car." },
      { icon: "stop", title: "Sign response", text: "An R-CNN on a second laptop sends STOP, SLOW and CLEAR commands over UDP; an Arduino drives the servo and motor controller." }
    ],
    results: [
      "Stable lane keeping on the indoor track with two smooth laps at the chosen speed setting.",
      "Recalibrating the image center and retuning reduced the straight-line offset by about 68% (team presentation).",
      "The car slowed for school-zone signs and held a 3 s stop at STOP signs."
    ],
    role: "",
    next: "Next steps: a larger sign dataset, acknowledged messages for critical commands, and tighter timing between the two computers.",
    media: [
      { type: "video", src: "assets/video/rc-lane-keeping-run.mp4", poster: "assets/video/rc-lane-keeping-poster.jpg", caption: "Track run on the indoor lane, played at 2.25× speed (with sound).", alt: "Video of the RC car driving the lane" },
      { type: "image", src: "assets/img/adt-lane-overlay.webp", caption: "Lane detection with the estimated lane center and image center.", alt: "Camera frame with detected lane lines" },
      { type: "image", src: "assets/img/adt-architecture.webp", caption: "System architecture.", alt: "Block diagram of the autonomy stack" }
    ],
    todo: ["Add your part of the team work.", "Confirm the video is from this project."]
  },

  /* ---------------------------------------------------------------------- */
  {
    id: "bunnybot",
    area: "autonomy",
    label: "e-Yantra, IIT Bombay · 2022",
    title: "Bunnybot: Self-Balancing Wheel-Legged Robot",
    summary: "A two-wheeled robot with five-bar-linkage legs that balances with LQR while changing its height, taken from CAD and simulation to working hardware.",
    result: "Balanced on hardware while changing height, and recovered from 10° tilt disturbances",
    preview: { type: "slides", alt: "Bunnybot: the fabricated robot, the exhibition and the CAD model", items: [
      { src: "assets/img/bunnybot-hardware.webp", fit: "cover" },
      { src: "assets/img/eyantra-exhibition-demo.webp", fit: "cover" },
      { src: "assets/img/bunnybot-cad.webp" }
    ] },
    tags: ["LQR", "ROS", "Five-bar linkage"],
    meta: [
      ["Type", "Hardware and simulation"],
      ["Team", "Team project"],
      ["Tools", "Fusion 360, CoppeliaSim, ROS, Raspberry Pi, Arduino"]
    ],
    overview: "Wheeled robots are fast on flat floors but stopped by tall obstacles; legged robots handle obstacles but move slowly. A wheel-legged robot, inspired by ETH Zürich's Ascento, aims for both.",
    highlights: [
      { icon: "linkage", title: "Five-bar leg", text: "One motor drives both legs through a custom 1:1 gearbox, giving a height range of 6–22 cm." },
      { icon: "monitor", title: "Simulation first", text: "Modeled in CoppeliaSim with a height-dependent LQR before building the hardware." },
      { icon: "chip", title: "ROS control stack", text: "IMU fusion and the LQR run on a Raspberry Pi; Arduino nodes run the wheel motors and a PID loop on the hips." }
    ],
    results: [
      "The robot held its balance on hardware while changing height and recovered from 10° tilt disturbances.",
      "Jumping was not achieved, limited by motor torque and time."
    ],
    role: "I worked on the design and mechanics of the five-bar linkage, and formulated and tuned the LQR controller in Python.",
    media: [
      { type: "image", src: "assets/img/bunnybot-hardware.webp", fit: "cover", caption: "The fabricated robot.", alt: "Photo of the robot" },
      { type: "image", src: "assets/img/bunnybot-cad.webp", caption: "CAD model with the five-bar legs and gearbox.", alt: "Labelled CAD rendering" },
      { type: "image", src: "assets/img/eyantra-exhibition-team.webp", fit: "cover", caption: "Presenting Bunnybot at the EYSIP exhibition, IIT Bombay.", alt: "Team at the exhibition booth with the robot" },
      { type: "image", src: "assets/img/eyantra-exhibition-demo.webp", fit: "cover", caption: "Explaining the robot to a senior Indian Navy officer at the exhibition.", alt: "The team showing the robot to a senior Indian Navy officer" }
    ],
    todo: []
  },

  /* ---------------------------------------------------------------------- */
  {
    id: "project-manas-suas",
    area: "autonomy",
    label: "Project MANAS, MIT Manipal · 2022",
    title: "Mechanical Design of an Autonomous UAV for AUVSI SUAS 2022",
    summary: "Airframe, structures and mechanisms of a carbon-fiber hexacopter built to fly autonomously, map an area and airdrop a small ground robot. I was design head of the mechanical team.",
    result: "3D-printed carbon-fiber nylon arm mounts matched milled aluminum at 0.7 lb less weight",
    preview: { type: "slides", alt: "The team's hexacopter, its frame stress analysis and its camera gimbal", items: [
      { src: "assets/img/manas-uav-wide.webp", fit: "cover" },
      { src: "assets/img/manas-frame-stress.webp" },
      { src: "assets/img/manas-gimbal.webp" },
      { src: "assets/img/manas-drop-mechanism.webp" }
    ] },
    tags: ["Mechanical design", "Carbon fiber", "Structural analysis", "UAV"],
    meta: [
      ["Type", "Mechanical design and hardware"],
      ["Role", "Design head, mechanical team"],
      ["Tools", "SimScale, 3D printing, carbon-fiber layup"]
    ],
    overview: "The SUAS mission asks a team to fly waypoints autonomously, avoid obstacles, find and classify ground targets, map an area and airdrop a ground vehicle that drives itself to a target. This page covers the mechanical side: the airframe, its structures and its mechanisms.",
    highlights: [
      { icon: "drone", title: "Airframe", text: "A hexacopter, chosen over quad, octo and VTOL layouts, with hand-laid, vacuum-bagged carbon-fiber plates, a thrust-to-weight ratio of 2.2 and about 25 minutes of flight time." },
      { icon: "beam", title: "Structural checks", text: "Static simulation at full lift load (111.3 lbf over six arms) kept the frame within its material limits; arm mounts in carbon-fiber nylon passed load tests at twice the maximum motor thrust." },
      { icon: "gear", title: "Mechanisms", text: "A servo-driven winch that lowers the ground robot, a two-axis camera gimbal with vibration dampers, and a two-axis antenna tracker for the ground station." }
    ],
    results: [
      "The 3D-printed carbon-fiber nylon arm mounts matched milled aluminum in testing while weighing 0.7 lb less.",
      "The landing gear was simulated at 60 lb and impact-tested at several angles.",
      "Summarized from the team's technical design report; competition results are not included."
    ],
    role: "I was design head of the mechanical team.",
    media: [
      { type: "image", src: "assets/img/manas-uav.webp", caption: "The team's hexacopter.", alt: "Photo of the hexacopter" },
      { type: "image", src: "assets/img/manas-frame-stress.webp", caption: "Static stress analysis of the frame at maximum lift load.", alt: "Frame colored by Tresca stress" },
      { type: "image", src: "assets/img/manas-drop-mechanism.webp", caption: "Winch drop mechanism for the ground robot.", alt: "Rendering of the drop mechanism" },
      { type: "image", src: "assets/img/manas-gimbal.webp", caption: "Two-axis camera gimbal.", alt: "Rendering of the camera gimbal" }
    ],
    todo: ["The images come from low-resolution screenshots of the report; replace them with originals if you have them."]
  },

  /* ---------------------------------------------------------------------- */
  {
    id: "ev-three-wheeler",
    area: "powertrain",
    label: "Stiger EV · 2023",
    title: "Powertrain Model and SOC Estimation for an Electric Cargo Three-Wheeler",
    summary: "A control-oriented Simulink powertrain model with EKF-based battery state-of-charge estimation, driven by a real Pune drive cycle and checked against on-road test data.",
    result: "About 130 km predicted range at full load, within 8.15% of the field test",
    preview: { type: "slides", alt: "Model layout, measured and simulated motor current, and road gradient", items: [
      { src: "assets/img/ev3w-model-layout.webp" },
      { src: "assets/img/ev3w-current-correlation.webp" },
      { src: "assets/img/ev3w-gradient.webp" }
    ] },
    tags: ["Simulink", "EKF", "Field correlation"],
    meta: [
      ["Type", "Simulation and field-test correlation"],
      ["Context", "Undergraduate thesis at Stiger EV (Speedloop Auto), Pune"],
      ["Tools", "MATLAB, Simulink, VBOX, HIOKI"]
    ],
    overview: "Drivers of electric delivery three-wheelers need to know how far they can go on a charge, and engineers need a model they can trust before building prototypes.",
    highlights: [
      { icon: "car", title: "Powertrain model", text: "A 3-DOF longitudinal vehicle model coupled with a mapped PMSM motor, transmission and an equivalent-circuit 48 V lithium-ion battery, with drag, rolling and grade resistance." },
      { icon: "battery", title: "SOC estimation", text: "An extended Kalman filter fuses terminal voltage, current and temperature to estimate battery state of charge online." },
      { icon: "gps", title: "Real-world correlation", text: "A 2455 s Pune city drive cycle and road gradient recorded with VBOX GPS, battery data logged with HIOKI instruments, payload drops and ECO/BOOST modes." }
    ],
    figures: [
      { value: "≈130 km", label: "predicted range at full load" },
      { value: "8.15%", label: "range error against field test" }
    ],
    results: [
      "Predicted range of about 159 km unladen and 130 km at full gross weight on this drive cycle.",
      "Correlation errors: range 8.15%, speed 8.62%, voltage drop 10.12%, motor current 22.76%."
    ],
    role: "My undergraduate thesis, done during my powertrain internship at Stiger EV: I built the model, implemented the EKF and correlated the results with test data.",
    next: "Current correlation was limited by instrument noise and the lack of a regenerative-braking model.",
    media: [
      { type: "image", src: "assets/img/ev3w-model-layout.webp", caption: "Model layout.", alt: "Block layout of the vehicle model" },
      { type: "image", src: "assets/img/ev3w-current-correlation.webp", caption: "Simulated (yellow) and measured (blue) motor current.", alt: "Overlaid current traces" },
      { type: "image", src: "assets/img/ev3w-gradient.webp", caption: "Road gradient from the VBOX recording.", alt: "Gradient over time" }
    ],
    todo: []
  },

  /* ---------------------------------------------------------------------- */
  {
    id: "battery-fault-diagnosis",
    area: "powertrain",
    label: "Clemson University",
    title: "Observer-Based Battery Fault Diagnosis",
    summary: "Observer residuals with data-driven quantile thresholds that detect and isolate sensor and cooling-fan faults in an electro-thermal lithium-ion battery model.",
    result: "All three observable faults detected and isolated, with no misses",
    preview: { type: "slides", alt: "Residuals with thresholds, fault logic and detection time", items: [
      { src: "assets/img/battery-faultfree-residuals.webp" },
      { src: "assets/img/battery-fan-fault-logic.webp" },
      { src: "assets/img/battery-detection-vs-current.webp" }
    ] },
    tags: ["Fault diagnosis", "Observer", "BMS"],
    meta: [
      ["Type", "Simulation"],
      ["Team", "Srujan Kulkarni, Abhay Harinarayanan, Grant C. Harley, Abdalrazeq Abu Al Kas"],
      ["Tools", "MATLAB, Simulink"]
    ],
    overview: "A battery management system depends on current, voltage and temperature sensors. Faults must be caught quickly without false alarms from normal load swings and model error.",
    highlights: [
      { icon: "waves", title: "Observer residuals", text: "A copy of the electro-thermal model runs beside the plant; residuals compare measured and estimated voltage and temperatures." },
      { icon: "bell", title: "Quantile thresholds", text: "Thresholds are the 99.8–99.9% quantiles of residuals from a long fault-free run, which absorbs a known SOC disturbance." },
      { icon: "alert", title: "Fault isolation", text: "A small logic block maps the alarm pattern to a fault, tested across current levels from 0.5× to 2× nominal." }
    ],
    figures: [
      { value: "0–7 s", label: "detection, voltage and temperature sensor faults" },
      { value: "53–95 s", label: "detection, cooling-fan fault" }
    ],
    results: [
      "All three observable faults were detected and correctly isolated, with no misses.",
      "The current-sensor fault is effectively unobservable with this sensor set (signal-to-noise below 0.7), so the scheme does not claim to detect it."
    ],
    role: "",
    next: "Next steps in the report: a Kalman-filter observer, scheduled thresholds and persistence logic to cut isolated false alarms.",
    media: [
      { type: "image", src: "assets/img/battery-faultfree-residuals.webp", caption: "Fault-free residuals with quantile thresholds.", alt: "Residual time series with thresholds" },
      { type: "image", src: "assets/img/battery-fan-fault-logic.webp", caption: "Fault logic during the fan fault (grey band: true fault window).", alt: "Fault ID over time" },
      { type: "image", src: "assets/img/battery-detection-vs-current.webp", caption: "Detection time against current scaling.", alt: "Detection time versus current scale" }
    ],
    todo: ["Add your part of this team project."]
  }

];
