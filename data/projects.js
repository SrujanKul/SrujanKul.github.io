/* ==========================================================================
   PROJECTS — one block per project, shown in this order inside its group.

   To add a project: copy a block, give it a new `id` (letters, digits,
   hyphens), put pictures in assets/img/ and videos in assets/video/.

   group       "sim" (Software simulation) | "hw" (Hardware validation)
   area        "dynamics" | "powertrain" | "autonomy"  (named in site.js)
   label       time of the project, e.g. "Fall 2026"
   title       project name
   summary     card text, result first (about 35–45 words)
   keywords    4 short topics: animated under the title, and the card tags
   preview     picture on the card: { type: "video" | "image" | "slides" | "diagram" | "anim", ... }
   meta        facts under the title: [["Type", "..."], ["Team", "..."], ...]
   report      link to the full report (PDF in assets/docs/)
   overview    opening paragraph(s) on the project page (string or list)
   hero        optional big figure at the top of the page (default: a diagram
               or anim preview, otherwise the first entry of media)
   highlights  "How it works": three steps [{ icon, title, text }]
   howMedia    optional figure under "How it works"
   sections    extra sections: [{ title, text, eq, bullets, table, media, side }]
                 text    paragraph or list of paragraphs
                 eq      equations: "..." or ["label", "..."]
                 table   { head: [...], rows: [[...], ...], note }
                 media   one figure; side: true puts it beside the text
   tech        "Under the hood": [["title", "text"], ...]
   figures     key numbers in Results: [{ value, label }]
   table       results table(s): one table or a list of tables
   resultMedia figure in Results (resultSide: true puts it beside the bullets)
   results     bullet list in Results
   role        "My role": paragraph(s); roleBullets: list
   next        "Next steps" (paragraph or list)
   media       videos and figures; those not used above go to "Figures"
   todo        notes shown only in draft mode
   hidden      true = not shown anywhere

   Text formatting: **bold**, !!bold in accent colour!!, x_{sub}, x^{sup}
   ========================================================================== */
window.PROJECTS = [

  /* ====================================================================== */
  /* SOFTWARE SIMULATION                                                     */
  /* ====================================================================== */
  {
    id: "nmpc-monza",
    group: "sim",
    area: "dynamics",
    label: "Fall 2026",
    title: "Minimum Lap-Time Trajectory Optimization Using Nonlinear MPC",
    summary: "A racing line that comes out of the optimization: a nonlinear MPC re-plans every 0.1 s in closed-loop simulation and stays within 0.5 m of the offline optimal line at every Monza apex, 1.8% off the optimal lap time.",
    keywords: ["Nonlinear MPC", "CasADi + IPOPT", "3-DOF vehicle model", "MATLAB/Simulink"],
    preview: { type: "anim", name: "racing-lines", alt: "Animation: a race car weighs several possible lines through two corners, keeps the one with the most progress, and leaves its driven line behind, colored by speed",
      caption: "The idea in motion: at every update the controller looks ahead, compares possible plans and keeps the one that covers the most track within the limits. Schematic track, slowed down." },
    hero: { type: "video", src: "assets/video/nmpc-monza-lap.mp4", poster: "assets/video/nmpc-monza-lap-poster.jpg", caption: "Closed-loop lap of Monza, about 2× real time; the inset map is colored by speed.", alt: "Animation of the simulated lap of Monza" },
    meta: [
      ["Type", "Simulation and solver study"],
      ["Team", "Srujan Kulkarni, Shaleen Jayraj"],
      ["Tools", "MATLAB, Simulink, CasADi, IPOPT"]
    ],
    report: "assets/docs/nmpc-minimum-lap-time-report.pdf",
    overview: [
      "Lap time is won or lost on the racing line: where the car brakes, how it turns in and how much of the track it uses. The usual approach plans a line offline and tracks it onboard, so the line can't adapt to the car's real state.",
      "Here, in closed-loop simulation, the controller builds the line itself as the car drives. Every 0.1 s of simulated time it plans 4 s ahead and chooses the steering and drive/brake force that cover the **most distance along the track** without breaking a grip, engine or track limit. It does not run in real time yet (see the solver section)."
    ],
    highlights: [
      { icon: "track", title: "Describe the car on the track", text: "Frenet–Serret coordinates: distance along the track, lateral offset and heading error. Progress becomes a state and the track edge a simple bound." },
      { icon: "flag", title: "Maximize progress", text: "The cost rewards distance covered over the horizon. There is no penalty on lateral position, so the racing line comes out of the optimization." },
      { icon: "horizon", title: "Look past the horizon", text: "A braking-feasible speed limit and a distance-to-go terminal cost tell the controller about the corners beyond its 4 s horizon." }
    ],
    howMedia: { type: "image", src: "assets/img/nmpc-architecture.webp", caption: "Closed loop: the NMPC plans every 0.1 s and the Simulink plant feeds the measured state back.", alt: "Block diagram of the NMPC and the Simulink plant" },
    sections: [
      {
        title: "Frenet–Serret coordinates",
        side: true,
        text: [
          "The Monza centre line and track widths come from the TUM racetrack database and are parameterized by arc length s (5.79 km, resampled every 1 m). The car is then described by three track states: **s**, the distance travelled along the centre line; **e_{y}**, the lateral offset from it; and **e_{ψ}**, the heading error relative to the track direction.",
          "Progress is now simply the state s, and the track limit is the bound |e_{y}| ≤ w(s). The factor 1/(1 − κe_{y}) also shows why the inside of a corner pays: at equal speed it covers centre-line distance faster.",
          "These equations are combined with a **3-DOF dynamic bicycle model** (longitudinal and lateral velocity v_{x}, v_{y} and yaw rate r) with simplified Pacejka tires, a friction circle, aerodynamic drag and downforce, and an engine force map. That gives six states, with steering angle δ and drive/brake force F_{x} as inputs."
        ],
        eq: [
          ["Progress", "ṡ = (v_{x} cos e_{ψ} − v_{y} sin e_{ψ}) / (1 − κ(s) e_{y})"],
          ["Lateral offset", "ė_{y} = v_{x} sin e_{ψ} + v_{y} cos e_{ψ}"],
          ["Heading error", "ė_{ψ} = r − κ(s) ṡ"]
        ],
        media: { type: "image", src: "assets/img/nmpc-frenet.webp", caption: "Track states: distance s along the reference line, lateral offset e_{y} and heading error e_{ψ}.", alt: "Track segment with the car, its distance along the reference line, lateral offset and heading error" }
      },
      {
        title: "Cost function",
        side: true,
        text: "Lap time can't be evaluated over a 4 s horizon, so the controller maximizes the progress along the track instead and adds a terminal cost for the progress that remains possible after the horizon.",
        eq: ["J = − (s_{N} − s_{0}) − D_{tail}(s_{N}, v_{x,N}) + Σ ‖u_{k} − u_{k−1}‖²_{R} + q_{σ}(σ + 10σ²)"],
        bullets: [
          "**s_{N} − s_{0}**: distance covered along the centre line over the horizon, to be maximized.",
          "**D_{tail}**: terminal cost, the distance the car could still cover in 2 s after the horizon. Precomputed as a table over position and speed, it rewards terminal speed on a straight but not in a braking zone.",
          "**‖u_{k} − u_{k−1}‖²_{R}**: penalty on input changes, R = diag(400, 0.04), which keeps the plan smooth.",
          "**q_{σ}(σ + 10σ²)**: price on the slack of the soft track limit, so it is used only when no plan exists without it.",
          "No term on the lateral position e_{y}: the controller may use the full width of the track."
        ],
        media: { type: "image", src: "assets/img/nmpc-terminal.webp", caption: "Precomputed speed limit along the lap (top) and terminal cost against final speed (bottom).", alt: "Speed limit along Monza and terminal cost curves" }
      },
      {
        title: "Constraints",
        text: "The vehicle model enters as an equality constraint between consecutive nodes. On top of it, the plan has to respect these limits at every node:",
        table: {
          head: ["Limit", "Expression", "Why"],
          rows: [
            ["Track (soft)", "|e_{y,k}| ≤ (1 + σ) w(s_{k}) − 0.5 m", "Keeps 0.5 m from the edge; the slack σ keeps every problem solvable"],
            ["Tire slip", "|α_{i,k}| ≤ 0.9 α_{peak,i}", "Below 90% of the peak-force slip angle, where the tire model holds and the car stays controllable"],
            ["Engine force", "F_{x,k} ≤ F_{eng}(v_{x,k})", "From the engine torque curve, gear ratios and driveline efficiency"],
            ["Axle grip", "|F_{xi,k}| ≤ F_{max,i}(v_{x,k})", "Longitudinal force within the grip of each axle at the predicted speed"],
            ["Steering", "|δ_{k}| ≤ δ_{max}", "Road-wheel angle limit"],
            ["Terminal speed", "v_{x,N} ≤ v_{safe}(s_{N})", "At the end of the horizon the car must still be able to brake for the corners ahead (70% of braking grip)"],
            ["Slack", "0 ≤ σ ≤ 1", "Bounds the softened track limit"]
          ]
        },
        media: { type: "image", max: 680, src: "assets/img/nmpc-horizon-grid.webp", caption: "Non-uniform 4 s horizon: ten 0.1 s steps, then fifteen 0.2 s steps with mid-interval checks.", alt: "Time grid of the prediction horizon" }
      },
      {
        title: "Solver: CasADi + IPOPT",
        side: true,
        text: [
          "The problem is written with the CasADi Opti interface and solved by the interior-point solver **IPOPT** with exact derivatives. It is transcribed by **multiple shooting** (the states at all nodes are decision variables), integrated with 4 ms Euler steps, and warm-started from the previous plan. Non-smooth parts of the model are smoothed, and the track, engine map and speed limit enter as B-splines, so the solver sees continuous derivatives.",
          "In the final set-up, **98.4% of the 912 updates** in the lap converged, with a median of 10 iterations and a median solve time of 1.33 s. One iteration (0.135 s) already takes longer than the 0.1 s control period, so the controller is not yet real time.",
          "Getting here took three solvers. During development, with an earlier 2 s horizon, the same model and cost gave very different outcomes:"
        ],
        table: {
          head: ["Solver", "Formulation", "Outcome"],
          rows: [
            ["quadprog", "Linear MPC, model linearized every step", "QP became infeasible near the grip limit; stopped at 2155 m"],
            ["fmincon", "Nonlinear MPC, single shooting", "About 7 h for 60% of the lap; no feasible plan at Ascari"],
            ["CasADi + IPOPT", "Nonlinear MPC, multiple shooting", "Full lap, every update solved"]
          ]
        },
        media: { type: "image", src: "assets/img/nmpc-solve-time.webp", caption: "Solve time per update (top) and IPOPT iterations per update (bottom).", alt: "Solve time over the lap and histogram of iterations" }
      }
    ],
    figures: [
      { value: "< 0.5 m", label: "from the offline optimal racing line at every apex" },
      { value: "1.8%", label: "slower than the offline minimum-time lap (89.6 s)" },
      { value: "91.2 s", label: "closed-loop lap of Monza, in simulation" }
    ],
    resultMedia: { type: "image", src: "assets/img/nmpc-monza-trajectory.webp", caption: "Driven line over one lap, colored by speed, with six corners enlarged.", alt: "Monza trajectory colored by speed with corner insets" },
    results: [
      "**The racing line emerged on its own.** At Rettifilo the car moves to the left edge under braking from 285 km/h, clips the right-hand apex at 73 km/h, then the left-hand one, and runs out to the edge on exit.",
      "**Close to the optimum.** Against a whole-lap minimum-time solution of the same car model, computed offline, the lines differ by less than 0.5 m at every apex and the corner speeds by at most 4 km/h. About 0.7 s of the 1.6 s gap comes from starting at 60 m/s instead of a flying lap; the rest is more cautious braking.",
      "**Inside the limits.** The car stayed on track for the whole lap and never came closer than 0.28 m to the edge."
    ],
    role: "I developed the NMPC formulation and the controller, and ran the closed-loop study.",
    roleBullets: [
      "**3-DOF vehicle model** for prediction: a dynamic bicycle model in Frenet–Serret coordinates with Pacejka tires, a friction circle, downforce and load transfer in the axle loads, and an engine force map.",
      "**Cost function and constraints**: progress maximization, input-rate weights, the soft track limit, and the tire-slip, engine and axle-grip limits.",
      "**Terminal ingredients**: the braking-feasible speed limit v_{safe}(s) and the distance-to-go terminal cost D_{tail}, both precomputed over the lap.",
      "**Non-uniform horizon** of 25 intervals with mid-interval constraint checks.",
      "**Solver work**: the CasADi + IPOPT implementation with multiple shooting and warm starts, after the quadprog and fmincon attempts.",
      "**Integration with the Simulink plant**: the solver runs inside a MATLAB Function block every 0.1 s on the measured state; then the closed-loop simulations and their analysis."
    ],
    next: "Make it real time: C code generation for the model and its derivatives, a real-time iteration scheme with a structure-exploiting solver such as acados, and running the NMPC as a planner above a fast tracking controller. Then test it against a higher-fidelity plant with model mismatch and noisy measurements.",
    media: [
      { type: "video", src: "assets/video/nmpc-monza-lap.mp4", poster: "assets/video/nmpc-monza-lap-poster.jpg", caption: "Closed-loop lap of Monza, about 2× real time; the inset map is colored by speed.", alt: "Animation of the simulated lap of Monza" },
      { type: "image", src: "assets/img/nmpc-vs-offline.webp", caption: "NMPC lap against the offline minimum-time solutions: speed, time lost and lateral position.", alt: "Speed, time difference and lateral offset over the lap for the NMPC and offline solutions" },
      { type: "image", src: "assets/img/nmpc-gg-diagram.webp", caption: "g-g diagram: grip grows with speed because of downforce.", alt: "Longitudinal versus lateral acceleration colored by speed" }
    ],
    todo: ["Confirm the paper's status (manuscript, submitted, accepted) before keeping the PDF public."]
  },

  /* ---------------------------------------------------------------------- */
  {
    id: "yaw-stability-control",
    group: "sim",
    area: "dynamics",
    label: "Spring 2026",
    title: "Yaw Stability Control with MPC Torque Allocation",
    summary: "About 75% lower peak sideslip in a 100 km/h sine steer, and no spin-out on a low-friction lane change. A fuzzy yaw-moment controller with MPC torque allocation across four in-wheel motors, tested in CarSim–Simulink co-simulation.",
    keywords: ["Direct yaw-moment control", "MPC torque allocation", "Fuzzy logic", "CarSim + Simulink"],
    preview: { type: "video", src: "assets/video/vsc-preview.mp4", poster: "assets/video/vsc-lowmu-dlc-poster.jpg", alt: "CarSim animation of the low-friction double lane change" },
    meta: [
      ["Type", "Co-simulation (CarSim + Simulink)"],
      ["Team", "Srujan Kulkarni, Abhishek Kedage, Shantanu More"],
      ["Tools", "MATLAB, Simulink, CarSim"]
    ],
    report: "assets/docs/yaw-stability-control-report.pdf",
    overview: "We produce a **counter yaw moment** using **differential torque** across the four motors to keep the car stable. When the car starts to rotate more than the driver asked for, in an emergency lane change or on a slippery road, the controller pushes harder on one side and less on the other until the car is back under control.",
    highlights: [
      { icon: "car", title: "Compare with what the driver wants", text: "A 2-DOF reference model gives the yaw rate the driver is asking for, with zero sideslip. The gap to the measured yaw rate and sideslip shows how far the car is from stable." },
      { icon: "sliders", title: "Decide the counter yaw moment", text: "A Mamdani fuzzy controller with a 7 × 7 rule table maps the yaw-rate and sideslip errors to the corrective yaw moment." },
      { icon: "torque", title: "Split it across four motors", text: "An MPC finds the torque change at each wheel that delivers that moment within the motor and tire limits, solved as a QP every 25 ms." }
    ],
    howMedia: { type: "image", src: "assets/img/vsc-block-diagram.webp", caption: "Two-layer control architecture: fuzzy yaw-moment controller above, MPC torque allocation below.", alt: "Block diagram of the stability controller" },
    sections: [
      {
        title: "MPC torque allocation and its constraints",
        side: true,
        text: [
          "The lower layer uses the **wheel slip ratios as states** and the **four torque increments as inputs**. Over the prediction horizon it minimizes the error between the yaw moment it produces and the one the fuzzy layer asks for, plus a small penalty on torque changes (output weight 1000, control weight 0.01). The QP is solved with Hildreth's dual method every 25 ms.",
          "A torque split is only useful if the motors and tires can deliver it, so the limits sit inside the optimization:"
        ],
        bullets: [
          "**Motor torque**: −500 ≤ T_{i} ≤ 500 N·m at each wheel.",
          "**Torque rate**: at most 200 N·m change per step, so the motors are not asked for jumps they can't make.",
          "**Wheel slip**: −0.2 ≤ S_{i} ≤ 0.2, which keeps each tire inside its grip.",
          "**Yaw moment**: bounded to what the vehicle can safely use."
        ],
        media: { type: "image", src: "assets/img/vsc-wheel-torques.webp", caption: "Wheel torques in the tight lane change: left–right differences make the yaw moment, all within ±500 N·m.", alt: "Four wheel-torque time histories" }
      },
      {
        title: "CarSim–Simulink co-simulation",
        side: true,
        text: [
          "CarSim runs the vehicle: a D-class SUV model with its tires, suspension and steering, driven by CarSim's own driver model so that the controlled and uncontrolled runs see the same steering. Simulink runs the controller.",
          "Every step, Simulink sends the **four wheel torques** to CarSim, and CarSim returns the **yaw rate, sideslip, steering angle, speed, wheel speeds, wheel torques and wheel loads**. Three maneuvers were run with and without the controller: a tight double lane change at 120 km/h on dry asphalt, the same lane change at 80 km/h on a low-friction road (μ = 0.3), and a sine steer at 100 km/h."
        ],
        media: { type: "image", src: "assets/img/vsc-cosim-model.webp", caption: "Simulink side of the co-simulation, with the CarSim vehicle block.", alt: "Simulink model connecting the CarSim vehicle, reference model, fuzzy controller and MPC" }
      }
    ],
    figures: [
      { value: "≈75%", label: "lower peak sideslip in a sine steer at 100 km/h" },
      { value: "±12°/s", label: "yaw rate held on μ = 0.3, against ≈70°/s uncontrolled" },
      { value: "30–45%", label: "lower peak yaw rate in the sine steer" }
    ],
    resultMedia: { type: "image", src: "assets/img/vsc-sine-sideslip.webp", caption: "Sine steer at 100 km/h: sideslip with the controller (blue) and without (red).", alt: "Sideslip versus time, controlled and uncontrolled" },
    resultSide: true,
    results: [
      "**Sine steer, 100 km/h**: peak yaw rate fell from about ±23°/s to ±13–16°/s, and sideslip stayed within about ±1.5° instead of reaching +5.7° and −6.5°.",
      "**Low-friction lane change**: without control the car neared a spin-out (sideslip about −140°); with control, sideslip stayed close to zero and the car returned to its lane.",
      "**Tight lane change**: less path overshoot and faster recovery, with wheel torques inside the 500 N·m limit.",
      "The controller stays mostly passive in normal driving and acts as the car nears its limit, as a stability system should."
    ],
    role: "I set up the CarSim–Simulink co-simulation and worked on the stability controller.",
    roleBullets: [
      "**Co-simulation**: connected the CarSim vehicle to the Simulink controller, with the four wheel torques going in and the vehicle states coming back every step.",
      "**Reference model and fuzzy layer**: built the 2-DOF reference model for the desired yaw rate and refined the fuzzy yaw-moment controller.",
      "**MPC formulation**: worked on the torque-allocation MPC: the wheel-slip prediction model, the yaw-moment tracking cost, and the motor-torque, torque-rate and slip constraints.",
      "**Report**: led the write-up of the method and results."
    ],
    next: "The MPC prediction model assumes linear tire stiffness, which loses accuracy on low friction. The next step is a nonlinear tire model in the prediction, so the allocation stays accurate near the grip limit.",
    media: [
      { type: "video", src: "assets/video/vsc-lowmu-dlc.mp4", poster: "assets/video/vsc-lowmu-dlc-poster.jpg", caption: "Low-friction lane change at 80 km/h (μ = 0.3), with and without the controller.", alt: "CarSim animation of two cars in a low-friction lane change" },
      { type: "video", src: "assets/video/vsc-tight-dlc.mp4", poster: "assets/video/vsc-tight-dlc-poster.jpg", caption: "Tight lane change at 120 km/h on dry asphalt, with and without the controller.", alt: "CarSim animation of two cars in a high-speed lane change" }
    ],
    todo: ["Confirm which car is which in the CarSim videos."]
  },

  /* ---------------------------------------------------------------------- */
  {
    id: "urea-scr-dosing",
    group: "sim",
    area: "powertrain",
    label: "Fall 2025",
    title: "Urea Dosing Control for SCR Aftertreatment",
    summary: "40–70% NOx conversion with ammonia slip held at the 10 ppm limit, and the most robust of four controllers in a 50-run Monte Carlo study. A temperature-scheduled LPV-MPC doses urea using a Kalman-filter estimate of stored ammonia.",
    keywords: ["LPV-MPC", "Extended Kalman filter", "Diesel SCR aftertreatment", "MATLAB/Simulink"],
    preview: {
      type: "diagram", src: "assets/diagrams/scr-system.svg",
      alt: "Urea-SCR aftertreatment system with the LPV-MPC dosing controller and the extended Kalman filter",
      caption: "The Kalman filter estimates the ammonia stored on the catalyst, and the MPC doses urea against that estimate."
    },
    meta: [
      ["Type", "Simulation study"],
      ["Team", "Srujan Kulkarni, Ricardo Vaz, Ram Shankar, Scotty Silver"],
      ["Tools", "MATLAB, Simulink, GT-POWER"]
    ],
    report: "assets/docs/urea-scr-dosing-report.pdf",
    overview: [
      "Urea dosing in a diesel SCR catalyst is a balance: **too little lets NOx through, too much lets ammonia slip out of the tailpipe**. The right dose depends on how much ammonia is already stored on the catalyst, which no sensor measures and whose ideal level changes with exhaust temperature.",
      "This project doses urea with a temperature-scheduled model predictive controller that works from a Kalman-filter estimate of that stored ammonia."
    ],
    highlights: [
      { icon: "thermo", title: "Temperature-scheduled model", text: "A three-state catalyst model with Arrhenius kinetics, linearized at 180, 300 and 500 °C and scheduled on exhaust temperature as an LPV model." },
      { icon: "target", title: "Estimate the hidden state", text: "An extended Kalman filter estimates the ammonia coverage from the downstream sensors, including the NOx sensor's cross-sensitivity to ammonia." },
      { icon: "horizon", title: "Predictive dosing", text: "The MPC tracks a temperature-dependent storage target, penalizes dosing effort, and strongly penalizes ammonia slip above 10 ppm." }
    ],
    tech: [
      ["Catalyst model", "Three states x = [C_{NOx}, θ, C_{NH3}], where θ is the fraction of catalyst sites holding ammonia. Arrhenius rate terms for ammonia adsorption and desorption, the SCR reaction and ammonia oxidation."],
      ["LPV prediction model", "θ(k+1) = A(T) θ(k) + B(T) u(k), linearized at 180, 300 and 500 °C and scheduled on exhaust temperature T."],
      ["MPC cost and limits", "Tracks the temperature-dependent target θ_{ref}(T), penalizes dosing effort, and adds an asymmetric penalty when ammonia slip exceeds 10 ppm. Dose limited to 0.03 ≤ u ≤ 0.07."],
      ["Measurements", "y = C x + v with C = [1 0 0.05; 0 0 1]: the downstream NOx sensor also reads 5% of the ammonia, and a second sensor reads ammonia."],
      ["Estimator", "An extended Kalman filter propagates the nonlinear model and corrects it with y, giving the coverage estimate θ̂ used by the MPC."]
    ],
    figures: [
      { value: "40–70%", label: "real-time NOx conversion over the test profile" },
      { value: "≈10 ppm", label: "ammonia slip held at the safety limit" },
      { value: "0.025–0.055 g/s", label: "urea dosing range during the test" }
    ],
    resultMedia: { type: "image", src: "assets/img/scr-nox-conversion.webp", caption: "NOx entering and leaving the catalyst (left) and the resulting real-time conversion (right).", alt: "NOx concentration in and out of the catalyst, and NOx conversion over time" },
    results: [
      "**NOx conversion** stayed mostly between 40% and 70% with engine-out NOx peaking near 450 ppm; when conversion dipped below that range, the controller adjusted the dose and it recovered.",
      "**Ammonia slip** was regulated at the 10 ppm limit, with dosing kept between about 0.025 and 0.055 g/s.",
      "**Against three published controllers** under noise, delay, temperature steps, ±20% parameter error and a 50-run Monte Carlo study, the LPV-MPC had the highest combined robustness score, the smoothest dosing and the fastest recovery of ammonia storage, with similar conversion (about 48–50%) in hot, low-storage conditions."
    ],
    role: "I did the control modeling for the project.",
    roleBullets: [
      "**Catalyst model**: derived the nonlinear state equations of the three-state SCR model (gas-phase NOx, ammonia coverage θ and gas-phase ammonia) from mass balances, with Arrhenius rate terms for each reaction.",
      "**LPV model**: linearized the model at 180, 300 and 500 °C, checked that it is stable at each point, and scheduled the prediction model on exhaust temperature.",
      "**LPV-MPC**: formulated the dosing problem: storage tracking against a temperature-dependent target, a dosing-effort term, the asymmetric slip penalty above 10 ppm, and the dose limits.",
      "**Extended Kalman filter**: designed the estimator for the unmeasured ammonia coverage, with the NOx sensor's ammonia cross-sensitivity in the measurement model."
    ],
    next: "Storage tracking still shows an offset from the reference, and the weights and slip penalty are fixed. Next: adapt the weights to driving mode and catalyst temperature, and update the reaction-rate and storage parameters online, for example with recursive least squares or a dual EKF.",
    media: [
      { type: "image", src: "assets/img/scr-architecture.webp", caption: "Controller and estimator structure in Simulink.", alt: "Block diagram of the SCR control system" },
      { type: "image", src: "assets/img/scr-nh3-slip.webp", caption: "Ammonia slip against the 10 ppm limit.", alt: "Ammonia slip over time" }
    ],
    todo: []
  },

  /* ---------------------------------------------------------------------- */
  {
    id: "hybrid-supervisory-control",
    group: "sim",
    area: "powertrain",
    label: "Fall 2026",
    title: "Supervisory Control for a Plug-in Hybrid Vehicle",
    summary: "Rule-based supervisory control for a P2 plug-in hybrid that decides every 10 ms which power source drives the car and keeps the engine on its best-efficiency line. Simulated fuel economy came within about 10% of the EPA rating.",
    keywords: ["Supervisory control", "Rule-based energy management", "P2 plug-in hybrid", "MATLAB/Simulink"],
    preview: {
      type: "diagram", src: "assets/diagrams/phev-supervisor.svg",
      alt: "P2 hybrid powertrain with the supervisory controller; power flow shown for each operating mode",
      caption: "Pick a mode to see which components carry power and how the K0 clutch is set.",
      modesLabel: "Supervisor mode",
      modes: [
        { id: "ev", label: "Electric only", color: "#1c7ed6" },
        { id: "chg", label: "Engine + charging", color: "#2f9e44" },
        { id: "eng", label: "Engine only", color: "#e8590c" },
        { id: "boost", label: "Boost", color: "#e03131" },
        { id: "brake", label: "Braking", color: "#9c36b5" }
      ]
    },
    meta: [
      ["Type", "Simulation study"],
      ["Team", "Srujan Kulkarni, Rathin Jaikol, Andrei Ambalov, Anoop Kumar"],
      ["Tools", "MATLAB, Simulink"]
    ],
    report: "assets/docs/phev-supervisory-control-report.pdf",
    overview: "A plug-in hybrid has two power sources and a clutch between them. Every 10 ms, a **supervisory controller** has to decide which one drives the car, when the engine starts, how hard it works and where the braking energy goes. This project built that controller as a small set of explainable rules and tested it in a forward-facing Simulink model on repeated FTP-75 drive cycles.",
    highlights: [
      { icon: "branch", title: "Electric first", text: "The car drives on the motor alone unless the 5 s average power request is above 15 kW or the speed is above 70 km/h." },
      { icon: "engine", title: "Engine at its efficient load", text: "When the engine runs, it is raised to its best-efficiency line and the spare power charges the battery. The motor adds boost above 90% of engine torque." },
      { icon: "gear", title: "Regenerate, then sustain", text: "Braking goes to the motor first. Below 20% SOC the engine starts earlier (10 kW) and holds the battery near 22%." }
    ],
    howMedia: { type: "image", src: "assets/img/hybrid-supervisor-logic.webp", caption: "Supervisory control logic, evaluated every 10 ms.", alt: "Flowchart of the hybrid supervisory controller" },
    sections: [
      {
        title: "How the rules were chosen",
        text: "Each rule comes from the component maps, not from tuning by feel. The table gives the reason for each:",
        table: {
          head: ["Rule", "Why"],
          rows: [
            ["Engine starts above 15 kW (5 s average)", "At low power the engine is inefficient: 334 g/kWh (24.5%) at 2000 rpm and 50 Nm, while the motor is about 85% efficient there."],
            ["Engine starts above 70 km/h", "Road load is high and steady at speed; driving on the motor alone would drain the battery quickly."],
            ["Different start and stop limits (15/8 kW, 70/60 km/h, 15/17% SOC)", "The gap stops the engine from switching on and off every few seconds."],
            ["K0 closes only above 1200 rpm and opens when braking", "The engine can't run below idle, and with K0 open the braking energy goes to the motor instead of engine friction."],
            ["Regenerative braking before friction brakes", "Braking energy is stored for free; regen below 2 kW is skipped because the motor's ~1 kW fixed loss would use most of it."],
            ["Engine raised to its best-efficiency line", "Efficiency rises with load: 260 g/kWh (31.5%) at 2000 rpm and 170 Nm. The extra energy is stored and used later in electric mode."],
            ["Engine charging only below 95% SOC", "Leaves room in the battery for regenerative braking."],
            ["Charging fades out between 20% and 24% SOC", "Holds the battery near 22–23% without pushing extra energy through it; a round trip loses about 30%."],
            ["Boost above 90% of engine max torque", "The engine alone can't meet the request, so the motor adds the rest."]
          ]
        }
      }
    ],
    figures: [
      { value: "≈10%", label: "gap between simulated and EPA-rated fuel economy" },
      { value: "30%", label: "average engine efficiency, against a 32% peak" },
      { value: "92%", label: "of braking energy recovered" }
    ],
    table: [
      {
        head: ["Range test", "Battery + engine (above 20% SOC)", "Engine (below 20% SOC)", "Total"],
        rows: [
          ["Distance", "475 km", "373 km", "**848 km**"],
          ["Fuel used", "19.2 L", "20.8 L", "40.0 L"],
          ["Energy use", "39.7 kWh/100 km", "49.5 kWh/100 km", "43.9 kWh/100 km"],
          ["Fuel economy", "53 MPGe", "42 mpg", "**48 MPGe**"],
          ["Engine efficiency", "30.6%", "29.5%", "30.0%"]
        ]
      },
      {
        head: ["Correlation", "Model", "Published", "Difference"],
        rows: [
          ["Fuel economy on gasoline", "42.3 mpg raw, ≈ 30 mpg after the EPA label adjustment", "27 mpg (EPA label, combined)", "**about +10%**"],
          ["0–100 km/h", "6.1 s", "5.9 s (BMW)", "**3% slower**"],
          ["Energy-use ratio, battery-electric vs hybrid on gas", "4.5", "4.3 (EPA labels)", "**+5%**"]
        ],
        note: "Published values are for the BMW 330e the model is based on. EPA label values are about 30% lower than a raw city test, so the model is compared after that adjustment."
      }
    ],
    resultMedia: { type: "image", src: "assets/img/hybrid-bsfc-points.webp", caption: "Engine operating points over the FTP-75 on the BSFC map, with the best-efficiency line (dashed).", alt: "Engine BSFC map with operating points along the best-efficiency line" },
    resultSide: true,
    results: [
      "**Operating points on the BSFC map**: the engine runs on or just above its best-efficiency line, between about 1500 and 3000 rpm and 100–200 Nm, because the supervisor raises engine torque to that line and stores the extra energy in the battery.",
      "Even so, the engine averaged about 30% efficiency over the range test, just under the best point of its map (255 g/kWh, 32%). This is the main reason the hybrid uses about four times the energy per kilometre of a battery-electric car.",
      "Above 20% SOC the motor drove the car alone 41% of the time and the engine ran only for the faster parts of the cycle. Below 20% the battery returned to the same SOC (22.7%) at the end of every cycle, so the 42 mpg needs no SOC correction.",
      "Speed tracking stayed within 1.5 mph of the FTP-75 trace."
    ],
    role: "I built the plug-in hybrid powertrain model and defined its rule-based supervisory control.",
    roleBullets: [
      "**Hybrid powertrain model**: a forward-facing Simulink model of the P2 layout, with a 2.0 L turbo engine fuel map, an 80 kW motor with a torque–speed loss model, the K0 clutch, an 8-speed gearbox and a 110-cell battery built from cell voltage and resistance maps, driven by a speed-tracking driver model.",
      "**Supervisory logic**: a MATLAB Function block running every 10 ms that sets engine on/off, the K0 clutch, and engine, motor and friction-brake torques from the driver's request, its 5 s power average, speed, SOC and its own previous decisions.",
      "**Choosing the rules**: every threshold was set from the engine and motor maps (start the engine only where it is efficient, run it on its best-efficiency line, regenerate first) with hysteresis on each on/off limit.",
      "**Gear selection**: an offline shift map that picks the gear needing the least battery power in electric mode, or the least fuel per kWh with the engine on, with offset up/down maps and a 1 s minimum hold."
    ],
    next: "Turn off engine charging above 20% SOC (it moves fuel energy into the battery at about 25% efficiency, against 92% from the grid), then compare the rules with an optimized strategy such as dynamic programming. Engine start losses, clutch slip and shift transients are not modeled yet.",
    media: [
      { type: "image", src: "assets/img/hybrid-supervisor-modes.webp", caption: "Mode chosen at each point of the FTP-75, above and below 20% SOC.", alt: "Scatter plots of supervisor modes against speed and wheel power" },
      { type: "image", src: "assets/img/hybrid-330e-torque.webp", caption: "Engine and motor torque over one FTP-75, above and below 20% SOC.", alt: "Speed, engine torque and motor torque over the drive cycle" },
      { type: "image", src: "assets/img/bmw-operating-points.webp", caption: "Operating points on both motor maps and the engine BSFC map.", alt: "Efficiency maps with operating points" }
    ],
    todo: []
  },

  /* ---------------------------------------------------------------------- */
  {
    id: "battery-fault-diagnosis",
    group: "sim",
    area: "powertrain",
    label: "Fall 2025",
    title: "Observer-Based Battery Fault Diagnosis",
    summary: "Voltage and temperature sensor faults caught within 7 s and a cooling-fan fault within 95 s, with all three observable faults isolated. Observer residuals and data-driven quantile thresholds on an electro-thermal lithium-ion battery model.",
    keywords: ["Fault detection and isolation", "Luenberger observer", "Quantile thresholds", "Battery management"],
    preview: { type: "slides", alt: "Residuals with thresholds, fault logic and detection time", items: [
      { src: "assets/img/battery-faultfree-residuals.webp" },
      { src: "assets/img/battery-fan-fault-logic.webp" },
      { src: "assets/img/battery-detection-vs-current.webp" }
    ] },
    meta: [
      ["Type", "Simulation study"],
      ["Team", "Srujan Kulkarni, Abhay Harinarayanan, Grant C. Harley, Abdalrazeq Abu Al Kas"],
      ["Tools", "MATLAB, Simulink"]
    ],
    report: "assets/docs/battery-fault-diagnosis-report.pdf",
    overview: "A battery management system depends on its current, voltage and temperature sensors. Faults must be caught quickly, without false alarms from normal load swings and model error.",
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
    role: "I built the observer model and did the analysis.",
    roleBullets: [
      "**Observer model**: the Luenberger-type observer that runs the reduced-order electro-thermal battery model beside the plant and produces the voltage and temperature residuals.",
      "**Analysis**: the residuals and fault-detection results across the fault types and current levels."
    ],
    next: "A Kalman-filter observer, scheduled thresholds and persistence logic to cut isolated false alarms.",
    media: [
      { type: "image", src: "assets/img/battery-faultfree-residuals.webp", caption: "Fault-free residuals with quantile thresholds.", alt: "Residual time series with thresholds" },
      { type: "image", src: "assets/img/battery-fan-fault-logic.webp", caption: "Fault logic during the fan fault (grey band: true fault window).", alt: "Fault ID over time" },
      { type: "image", src: "assets/img/battery-detection-vs-current.webp", caption: "Detection time against current scaling.", alt: "Detection time versus current scale" }
    ],
    todo: []
  },

  /* ---------------------------------------------------------------------- */
  {
    id: "ev-three-wheeler",
    group: "sim",
    area: "powertrain",
    label: "2023",
    title: "Powertrain Model and Field-Test Correlation for an Electric Three\u2011Wheeler",
    summary: "Range predicted within 8.15% of on-road test data. A Simulink powertrain model of an electric cargo three-wheeler, correlated against a field-test program on the prototype logged with a VBOX GNSS/IMU unit and a HIOKI battery logger.",
    keywords: ["Field-test correlation", "VBOX and HIOKI data logging", "Simulink powertrain model", "EKF SOC estimation"],
    preview: {
      type: "diagram", src: "assets/diagrams/ev3w-system.svg",
      alt: "Field test with VBOX and HIOKI loggers, the Simulink powertrain model, and the correlation between simulated and logged data",
      caption: "Pick a step to follow the signals. On a computer, hover over a block for its details.",
      modesLabel: "Step",
      modes: [
        { id: "loop", label: "Model loop", color: "#4263eb" },
        { id: "test", label: "Field-test data", color: "#e8590c" },
        { id: "energy", label: "Battery and modes", color: "#2f9e44" },
        { id: "corr", label: "Correlation", color: "#0c8599" }
      ]
    },
    meta: [
      ["Type", "Simulation correlated with field-test data"],
      ["Where", "Undergraduate thesis at Stiger EV (Speedloop Auto), Pune"],
      ["Tools", "MATLAB, Simulink, VBOX, HIOKI logger"]
    ],
    overview: "A delivery driver needs to know how far an electric three-wheeler can go on a charge, and engineers need a model they can trust before building more prototypes. I built a Simulink powertrain model of the vehicle and checked it against a field-test program on the prototype, comparing **vehicle speed, motor current, voltage drop and range** for the same drive.",
    highlights: [
      { icon: "gps", title: "Data logging on the road", text: "The prototype was driven on a 45-minute Pune city route. A **VBOX** GNSS-aided inertial unit recorded speed and road gradient, and a **HIOKI** logger recorded battery voltage and current." },
      { icon: "car", title: "Powertrain model", text: "A PI driver follows the logged speed, a mapped 6 kW PMSM drives the wheels through an 8:1 reduction, and a 48 V LiFePO₄ pack supplies the current. An EKF estimates the battery state of charge." },
      { icon: "battery", title: "Correlation", text: "The logged speed and gradient are replayed through the model, and the simulated outputs are compared with the logged data for the same run." }
    ],
    sections: [
      {
        title: "Testing and data logging",
        text: [
          "The model is only as good as the data it is checked against, so the prototype went through a **field-testing program** on a real delivery-style route in Pune (2455 s, about 45 minutes of city driving, 19 km/h average speed).",
          "Two instruments were on the vehicle:"
        ],
        bullets: [
          "**VBOX**: a GNSS-aided inertial navigation system with a high-grade IMU. Its speed trace became the model's drive cycle, and its gyroscope gave the vehicle pitch, from which the road gradient was taken.",
          "**HIOKI logger**: an electrical logger on the battery, recording voltage and current through the same drive, which gave the measured side of the current and voltage comparison.",
          "**Signal processing**: the gyroscope pitch comes out in radians and is noisy, so it was filtered and smoothed into a gradient signal in degrees (up to about 7.5°) before it went into the model. Logger noise also had to be filtered before comparing currents."
        ],
        media: { type: "image", src: "assets/img/ev3w-drive-cycle.webp", caption: "Drive cycle recorded with the VBOX on the Pune test route (speed in mph).", alt: "Speed against time over the 2455 s test drive" },
        side: true
      },
      {
        title: "How the correlation was done",
        text: [
          "The logged drive cycle and gradient were fed into the model as inputs, so the simulation saw the same route as the prototype. The simulated outputs were then compared with the logged data.",
          "For motor current, the error was measured at **1000 randomly chosen time points** and averaged. Speed, battery voltage drop and range were compared the same way against the test results:"
        ],
        table: {
          head: ["Output", "Error against field test", "What it shows"],
          rows: [
            ["Range", "8.15%", "The model is usable for range prediction"],
            ["Vehicle speed", "8.62%", "The PI driver (Kp = 20, Ki = 1) follows the logged speed closely"],
            ["Voltage drop", "10.12%", "The battery model captures the voltage sag under load, including on steep sections"],
            ["Motor current", "22.76%", "Same trend as the logger, but noisy instruments and no regenerative-braking model limit the match"]
          ]
        },
        media: { type: "image", src: "assets/img/ev3w-current-correlation.webp", caption: "Simulated (yellow) and logged (blue) motor current over the same drive.", alt: "Overlaid simulated and measured current traces" }
      },
      {
        title: "Delivery scenarios and drive modes",
        text: "With the model correlated, it was used to predict range for delivery work. Payload drops were modeled as the vehicle mass falling from 400 kg to 300 kg, 20 kg every 25 minutes, and the drive cycle was repeated until the battery reached 5% SOC. An ECO/BOOST mode block switches to ECO (35 km/h, 30 Nm, 175 A limits instead of 65 km/h, 75 Nm, 250 A) when the SOC falls below 30% or the road goes downhill steeper than 10°.",
        media: { type: "image", src: "assets/img/ev3w-speed-tracking.webp", caption: "Reference speed from the VBOX (yellow) and simulated vehicle speed (blue).", alt: "Reference and simulated speed over the drive cycle" },
        side: true
      }
    ],
    figures: [
      { value: "8.15%", label: "range error against the field test" },
      { value: "8.62%", label: "vehicle speed error" },
      { value: "10.12%", label: "battery voltage-drop error" }
    ],
    results: [
      "Range within 8.15%, speed within 8.62% and voltage drop within 10.12% of the field-test data.",
      "Motor current followed the logged trend with a 22.76% average error; the gap comes mainly from instrument noise and the missing regenerative-braking model.",
      "Predicted range on this drive cycle: about 159 km unladen, 145 km with a 70 kg load and 130 km at full gross vehicle weight."
    ],
    role: "My undergraduate thesis, done during my powertrain internship at Stiger EV: I built the model, implemented the EKF, prepared the VBOX and logger data for the model and correlated the results with the field tests.",
    next: "Better correlation needs cleaner current logging and calibrated sensors, a regenerative-braking model (expected to add about 4–5% range), and more test runs to correlate against.",
    media: [
      { type: "image", src: "assets/img/ev3w-model-layout.webp", caption: "Model layout.", alt: "Block layout of the vehicle model" },
      { type: "image", src: "assets/img/ev3w-gradient.webp", caption: "Road gradient from the VBOX gyroscope, after filtering.", alt: "Gradient over time" }
    ],
    todo: ["The thesis PDF is not linked because it holds Stiger EV test data; add report: 'assets/docs/...' if the company is fine with it."]
  },

  /* ====================================================================== */
  /* HARDWARE VALIDATION                                                     */
  /* ====================================================================== */
  {
    id: "rc-lane-keeping",
    group: "hw",
    area: "autonomy",
    label: "Spring 2026",
    title: "Vision-Based Autonomous RC Car",
    summary: "Stable lane keeping on an indoor track and correct stops and slow-downs at STOP and school-zone signs. A scale RC car steered by a Kalman-filtered Stanley controller from a roof camera, with an R-CNN sign detector sending commands over UDP.",
    keywords: ["Stanley controller", "Kalman filter", "Lane detection", "R-CNN sign detection"],
    preview: { type: "video", src: "assets/video/rc-preview.mp4", poster: "assets/video/rc-lane-keeping-poster.jpg", alt: "The RC car following a taped lane" },
    meta: [
      ["Type", "Hardware build and track testing"],
      ["Team", "Srujan Kulkarni, Chaitanya K, Ranjith K"],
      ["Tools", "MATLAB, Arduino, UDP"]
    ],
    report: "assets/docs/autonomous-rc-car-report.pdf",
    overview: "An RC car that drives itself around a marked indoor lane and reacts to road signs in real time. Steering comes from classical computer vision, a **Kalman filter** and a **Stanley controller**, which keeps every quantity in the loop visible while debugging. A learned **R-CNN detector** handles the rarer sign events and tells the car what to do over UDP.",
    highlights: [
      { icon: "camera", title: "See the lane", text: "A calibrated 1280 × 720 roof camera, Canny edges in a region of interest and Hough-line lane fits. If only one line is visible, the other is inferred from the lane width." },
      { icon: "steer", title: "Filter and steer", text: "Two Kalman filters smooth the lane centre; a Stanley law turns the lateral and heading error into a steering command." },
      { icon: "stop", title: "Respond to signs", text: "An R-CNN on a second laptop spots STOP and school-zone signs and sends STOP, SLOW or CLEAR over UDP; an Arduino drives the servo and the ESC." }
    ],
    howMedia: { type: "image", src: "assets/img/adt-architecture.webp", caption: "Lane perception and control on one laptop, sign detection on another, Arduino actuation.", alt: "Block diagram of the autonomy stack" },
    sections: [
      {
        title: "Lane following: Kalman filter and Stanley control",
        side: true,
        text: [
          "Raw lane geometry jumps from frame to frame, so it never goes straight to the controller. **Two one-dimensional Kalman filters** track the lane centre near the bottom of the frame and near the top of the region of interest. Together they give a smooth lateral offset and heading estimate, even when one line drops out or the lighting changes.",
          "The **Stanley controller** combines the two errors, with a damping term on the change in heading error to calm oscillation:"
        ],
        eq: [
          ["Lateral error", "e_{fa} = (cx_{bot} − IMG_CX) / IMG_W"],
          ["Heading error", "θ_{e} = atan2(cx_{top} − cx_{bot}, H − H·mask)"],
          ["Steering", "δ = k_{1} θ_{e} + k_{2} e_{fa} − k_{damp} Δθ_{e}"]
        ],
        bullets: [
          "When only one line is visible and the offset is large, the lateral gain is boosted to pull the car back to the centre.",
          "The steering command goes through a measured servo calibration instead of nominal left/centre/right values, because a small neutral error made the car drift to one side."
        ],
        media: { type: "image", src: "assets/img/adt-lane-overlay.webp", caption: "Detected lane lines, the filtered lane centre and the calibrated image centre.", alt: "Camera frame with detected lane lines" }
      },
      {
        title: "Calibration on the track",
        text: [
          "The controller was calibrated on the car, one parameter group at a time. The **goal**: finish laps smoothly without oscillation, recover from an offset, and keep enough speed for the demonstration. The main **trade-off** was speed against stability: more speed meant more oscillation from the same gains.",
          "The image-centre reference mattered as much as the gains: a biased centre made the car track to one side. Recalibrating it and retuning cut the straight-line offset by about **68%** (team presentation)."
        ],
        table: {
          head: ["Parameter", "Range tried", "Final", "Why this value"],
          rows: [
            ["Heading gain k_{1}", "held fixed in later stages", "**0.4**", "Kept constant so the other gains could be tuned against it"],
            ["Lateral gain k_{2}", "0.9 → 0.7", "**0.7**", "0.9 was aggressive and oscillated; 0.7 balanced centring and smoothness"],
            ["Damping k_{damp}", "≈ 0.2 → 0.45", "**0.45**", "Removed most of the oscillation without losing recovery from an offset"],
            ["ESC speed command", "0.55 → 0.61", "**0.60**", "0.55 didn't move reliably, 0.57–0.59 didn't finish laps cleanly, 0.61 oscillated; 0.60 gave two smooth laps"],
            ["School-zone speed", "–", "**0.595**", "A small, reliable slow-down on the SLOW command"],
            ["Image-centre reference", "recalibrated", "**780 px**", "Removed the constant pull to one side"],
            ["Steering servo map", "nominal → measured", "**measured map**", "A small neutral error caused a steady turning bias"]
          ]
        },
        media: { type: "image", max: 760, src: "assets/img/adt-gain-tuning.webp", caption: "Lateral gain, damping and speed command across the calibration stages.", alt: "Bar chart of controller gains across tuning stages" }
      },
      {
        title: "Sign detection and UDP commands",
        side: true,
        text: [
          "Signs are handled by a separate MATLAB process on a second laptop. The **R-CNN detector** was built by transfer learning from a pretrained CIFAR-10 network on about 70–80 labeled photos of STOP and school-zone signs. It runs on side-camera frames resized to 120 × 160 and accepts a detection only above 0.90 confidence.",
          "Each sign sends one short message over **UDP**: SLOW for a school zone (speed command 0.60 → 0.595), STOP (motor to neutral, wheels centred, 3 s hold) and then CLEAR. The lane loop reads the latest message every tenth iteration, so a lag spike can't replay stale commands, and steering keeps running while the speed changes."
        ],
        media: { type: "image", src: "assets/img/adt-sign-pipeline.webp", caption: "Sign detector workflow: pretrained network, custom photos, transfer learning, live detection.", alt: "Flow from pretrained network to live sign detection" }
      }
    ],
    figures: [
      { value: "0.17 px", label: "mean camera calibration error" },
      { value: "≈68%", label: "less straight-line offset after recalibration and retuning" },
      { value: "2 laps", label: "smooth laps at the chosen speed command (0.60)" }
    ],
    resultMedia: { type: "image", src: "assets/img/adt-speed-stability.webp", caption: "Stability against ESC speed command: 0.60 gave two smooth laps, 0.61 brought oscillation back.", alt: "Stability score versus speed command" },
    resultSide: true,
    results: [
      "Stable lane keeping on the indoor track with both lines or only one line visible, recovering from small disturbances.",
      "The car slowed for school-zone signs and held a 3 s stop at STOP signs.",
      "Speed was a trade-off: 0.55 did not move reliably, 0.57–0.59 did not finish laps cleanly, and 0.61 reintroduced oscillation, so 0.60 was used for the demonstrations.",
      "Running the lane loop without its GUI made the loop noticeably more responsive."
    ],
    role: "I built the lane-keeping side of the car and tuned it on the track.",
    roleBullets: [
      "**Kalman filtering**: the two lane-centre filters that give a smooth lateral offset and heading error from noisy detections.",
      "**Stanley control**: the steering law with damping and the one-lane recovery boost, the servo calibration, and the gain and speed tuning on the car.",
      "**Lane perception**: camera calibration, the edge and Hough-line pipeline and the one-lane fallback.",
      "**Integration**: the UDP receiver in the lane loop and the Arduino link to the steering servo and ESC."
    ],
    next: "A larger sign dataset, repeated or acknowledged STOP messages so a lost packet can't be missed, message timestamps, and tighter timing between the two computers.",
    media: [
      { type: "video", src: "assets/video/rc-lane-keeping-run.mp4", poster: "assets/video/rc-lane-keeping-poster.jpg", caption: "Track run on the indoor lane, played at 2.25× speed (with sound).", alt: "Video of the RC car driving the lane" },
      { type: "image", src: "assets/img/adt-signs.webp", caption: "The two sign classes used in the demonstrations.", alt: "School-zone sign and STOP sign" }
    ],
    todo: ["Check the role split with Chaitanya and Ranjith."]
  },

  /* ---------------------------------------------------------------------- */
  {
    id: "bunnybot",
    group: "hw",
    area: "autonomy",
    label: "2022",
    title: "Bunnybot: Self-Balancing Wheel-Legged Robot",
    summary: "Balanced on hardware while changing height, and recovered from 10° tilt disturbances. A two-wheeled robot with five-bar-linkage legs, controlled by a height-scheduled LQR on a Raspberry Pi with Arduino motor nodes, from CAD and simulation to hardware.",
    keywords: ["LQR balancing", "Five-bar linkage", "ROS", "Raspberry Pi + Arduino"],
    preview: { type: "slides", alt: "Bunnybot: the fabricated robot, the exhibition and the CAD model", items: [
      { src: "assets/img/bunnybot-hardware.webp", fit: "cover" },
      { src: "assets/img/eyantra-exhibition-demo.webp", fit: "cover" },
      { src: "assets/img/bunnybot-cad.webp" }
    ] },
    meta: [
      ["Type", "Hardware and simulation"],
      ["Where", "e-Yantra Summer Internship, IIT Bombay"],
      ["Team", "Srujan Kulkarni, Shreyas S, Ayush K"],
      ["Tools", "Fusion 360, CoppeliaSim, ROS, Raspberry Pi, Arduino"]
    ],
    overview: "Wheeled robots are fast on flat floors but stopped by tall obstacles; legged robots handle obstacles but move slowly. A wheel-legged robot, inspired by ETH Zürich's Ascento, aims for both.",
    highlights: [
      { icon: "linkage", title: "Five-bar leg", text: "One motor drives both legs through a custom 1:1 gearbox, giving a height range of 6–22 cm." },
      { icon: "monitor", title: "Simulation first", text: "Modeled in CoppeliaSim with a height-dependent LQR before building the hardware." },
      { icon: "chip", title: "ROS control stack", text: "IMU fusion and the LQR run on a Raspberry Pi; Arduino nodes run the wheel motors and a PID loop on the hips." }
    ],
    sections: [
      {
        title: "Hardware architecture and connections",
        text: [
          "The **Raspberry Pi 3B+** runs ROS. It reads the GY-87 IMU over I²C, fuses the accelerometer and gyro with a complementary filter, and runs the **LQR balance loop at 150 Hz** with gains that change with the robot's height. A second node turns the desired height into a hip-motor angle.",
          "Two **Arduino Nanos** talk to the Pi over UART with rosserial. One drives the two brushless wheel motors and returns their encoder counts; the other runs a **PID loop on the hip angle** through two Hercules motor drivers and RHINO DC motors. The pin map follows the team's wiring table."
        ],
        media: { type: "image", src: "assets/img/bunnybot-architecture.svg", caption: "Hardware architecture, signal flow and Arduino pin connections.", alt: "Diagram of the IMU, Raspberry Pi, two Arduino Nanos, motor drivers and motors, with a pin table" }
      }
    ],
    figures: [
      { value: "10°", label: "tilt disturbances recovered on hardware" },
      { value: "6–22 cm", label: "height range of the five-bar legs" },
      { value: "150 Hz", label: "LQR balance loop on the Raspberry Pi" }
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
    group: "hw",
    area: "autonomy",
    label: "2022",
    title: "Mechanical Design of an Autonomous UAV for AUVSI SUAS 2022",
    summary: "3D-printed carbon-fiber nylon arm mounts that matched milled aluminum at 0.7 lb less weight. As mechanical design head, I supervised the airframe and mechanisms of a hexacopter built to fly an autonomous mapping and air-drop mission.",
    keywords: ["Mechanical design", "Carbon-fiber airframe", "Structural analysis", "Mechanisms"],
    preview: { type: "slides", alt: "The team's hexacopter, its frame stress analysis and its camera gimbal", items: [
      { src: "assets/img/manas-uav-wide.webp", fit: "cover" },
      { src: "assets/img/manas-frame-stress.webp" },
      { src: "assets/img/manas-gimbal.webp" },
      { src: "assets/img/manas-drop-mechanism.webp" }
    ] },
    meta: [
      ["Type", "Mechanical design and hardware"],
      ["Where", "Project MANAS, MIT Manipal"],
      ["Role", "Design head, mechanical team"],
      ["Tools", "SimScale, 3D printing, carbon-fiber layup"]
    ],
    overview: [
      "The AUVSI SUAS competition asks a student team for a drone that flies a mission on its own: follow waypoints, avoid obstacles, find and classify targets on the ground, map an area, and lower a small ground robot that then drives itself to a target.",
      "The airframe has to carry all of that hardware, stay light enough for a long flight and survive hard landings. This page covers that mechanical side: the frame, its structures and its mechanisms."
    ],
    highlights: [
      { icon: "drone", title: "Airframe", text: "A hexacopter, chosen over quad, octo and VTOL layouts, with hand-laid, vacuum-bagged carbon-fiber plates, a thrust-to-weight ratio of 2.2 and about 25 minutes of flight time." },
      { icon: "beam", title: "Structural checks", text: "Static simulation at full lift load (111.3 lbf over six arms) kept the frame within its material limits; arm mounts in carbon-fiber nylon passed load tests at twice the maximum motor thrust." },
      { icon: "gear", title: "Mechanisms", text: "A servo-driven winch that lowers the ground robot, a two-axis camera gimbal with vibration dampers, and a two-axis antenna tracker for the ground station." }
    ],
    figures: [
      { value: "0.7 lb", label: "lighter arm mounts than milled aluminum, same result in load tests" },
      { value: "2.2", label: "thrust-to-weight ratio" },
      { value: "≈25 min", label: "flight time" }
    ],
    results: [
      "The 3D-printed carbon-fiber nylon arm mounts matched milled aluminum in testing while weighing 0.7 lb less.",
      "The landing gear was simulated at 60 lb and impact-tested at several angles.",
      "Summarized from the team's technical design report; competition results are not included."
    ],
    role: "As design head of the mechanical team, I supervised the design of the airframe and its mechanisms.",
    roleBullets: [
      "**Design supervision**: guided the airframe layout and the design of the arm mounts, landing gear, drop mechanism, camera gimbal and antenna tracker.",
      "**Design reviews**: checked the structural simulations and the load and impact tests before parts were built.",
      "**Build**: oversaw the carbon-fiber plates and the 3D-printed carbon-fiber nylon parts."
    ],
    media: [
      { type: "image", src: "assets/img/manas-uav.webp", caption: "The team's hexacopter.", alt: "Photo of the hexacopter" },
      { type: "image", src: "assets/img/manas-frame-stress.webp", caption: "Static stress analysis of the frame at maximum lift load.", alt: "Frame colored by Tresca stress" },
      { type: "image", src: "assets/img/manas-drop-mechanism.webp", caption: "Winch drop mechanism for the ground robot.", alt: "Rendering of the drop mechanism" },
      { type: "image", src: "assets/img/manas-gimbal.webp", caption: "Two-axis camera gimbal.", alt: "Rendering of the camera gimbal" }
    ],
    todo: ["Check the role bullets.", "The images come from low-resolution screenshots of the report; replace them with originals if you have them."]
  }

];
