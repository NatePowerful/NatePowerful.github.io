// All the words and photos on the site live here. Edit this file to update it.
const files = import.meta.glob('./photos/*.webp', { eager: true, import: 'default' })
const photo = (name, alt, caption = alt) => ({ src: files[`./photos/${name}.webp`], alt, caption })

// Put the amplifier video at src/video/class-d.mp4 and it appears on the Class-D project.
const clips = import.meta.glob('./video/class-d.mp4', { eager: true, import: 'default' })
export const amplifierVideo = clips['./video/class-d.mp4'] ?? null

// A clip saved as src/video/opening.mp4 plays behind the opening of the site.
const openings = import.meta.glob('./video/opening.mp4', { eager: true, import: 'default' })
export const openingVideo = openings['./video/opening.mp4'] ?? null

export const photos = {
  headshot: photo('headshot', 'Nathaniel Crosse'),
  portrait: photo('portrait', 'Nathaniel Crosse in a black suit, seated outdoors', 'Running for freshman council at Howard.'),
  panel: photo('panel', 'Three panelists seated on a stage', 'A panel discussion on stage.'),
  beyaGroup: photo('beya-group', 'Four students in business attire', 'With fellow students at BEYA, 2026.'),
  pepcoField: photo('pepco-field', 'Nathaniel in a hard hat and safety glasses beside large electrical equipment', 'On site during my PEPCO internship.'),
  pepcoIntern: photo('pepco-intern', 'Nathaniel in front of a PEPCO Holdings internship banner', 'The PEPCO Holdings internship program, 2025.'),
  gskTeam: photo('gsk-team', 'Nine coworkers standing together in an office', 'With the team at GSK, 2024.'),
  poster: photo('class-d-poster', 'Class-D amplifier and speaker on a table'),
  pepcoFuel: photo('pepco-fuel', 'Nathaniel beside a Pepco Holdings FUEL Engineer Fair welcome sign', 'At the 2025 Pepco Holdings FUEL Engineer Fair.'),
  regulator3d: photo('regulator-3d', '3D view of a small green voltage regulator board', '3D view of the regulator board in Altium.'),
  regulatorLayout: photo('regulator-layout', 'Circuit board layout with red traces on black', 'The board layout in Altium, done with my lab partner.'),
  regulatorSchematic: photo('regulator-schematic', 'Schematic of a 5 volt regulator with capacitors and an LED', 'The schematic: a 5 V regulator, filter capacitors and a power light.'),
  norSketch: photo('nor-sketch', 'Handwritten truth table and transistor drawing for a three-input NOR gate', 'My hand design and transistor sizing for a three-input NOR gate.'),
  nandWave: photo('nand-wave', 'Green simulated waveform on black', 'Simulated output of my NAND gate in Cadence.'),
  built: photo('switch-built', 'Assembled green floating-switch circuit board', 'The finished floating-switch board. I soldered every part on three of these.'),
  bare: photo('switch-bare', 'Bare green circuit board before assembly', 'The board before assembly, with 3 oz copper for high current.'),
  bench: photo('switch-bench', 'Circuit board wired to probes and gold power resistors', 'Testing the board with a current probe and power resistors.'),
  scope: photo('switch-scope', 'Oscilloscope screen showing switching waveforms', 'The switch turning on. Current is pink and gate voltage is blue.'),
  schematic: photo('switch-schematic', 'Printed schematic with handwritten notes', 'My working schematic, marked up during assembly.'),
  chip: photo('chip', 'Silicon chip wired into its package, seen through a microscope', "Our team's neural-network chip under the microscope."),
  chipFloorplan: photo('chip-floorplan', 'Chip outline with connection pads around an empty center', 'Our chip’s floor plan, with its connections around the edge.'),
  chipPower: photo('chip-power', 'Chip layout with a grid of orange power lines', 'The power grid that feeds every part of the chip.'),
  chipRouted: photo('chip-routed', 'Chip layout filled with colored wiring', 'The chip with its wiring in place.'),
  chipBench: photo('chip-bench', 'Chip socket on a breadboard with probes attached', 'The chip test setup, with a socket, Arduino Nano and scope probes.'),
  chipPin24: photo('chip-pin24', 'Microscope view of the chip and its tiny wires, with one circled corner contact', 'The circled contact is the debug clock pin. It has no wire.'),
  chipScope: photo('chip-scope', 'Oscilloscope decoding a serial signal', "Reading the chip's serial output."),
  classD: photo('class-d', '3D render of the Class-D amplifier circuit board', '3D render of my Class-D amplifier layout in KiCad.'),
  classDBuilt: photo('class-d-built', 'Purple amplifier circuit board wired to a speaker', 'The built amplifier on the bench, wired to its speaker.'),
  classDScope: photo('class-d-scope', 'Oscilloscope showing a row of pulses', "Checking the amplifier's signals on an oscilloscope."),
  beyaSign: photo('beya-sign', 'Group beside large BEYA letters and balloons', 'BEYA conference, 2026.'),
  beyaTeam: photo('beya-team', 'Seven students in business attire', 'With Howard students at BEYA, 2026.'),
  beyaAmie: photo('beya-amie', 'Group holding an AMIE Design Challenge sign', 'AMIE Design Challenge at BEYA, 2026.'),
  nsbeConference: photo('nsbe-conference', 'Large group in matching black shirts', 'Howard NSBE at conference.'),
  nsbeRegional: photo('nsbe-regional', 'Group in business attire in a wood-paneled room', 'Howard NSBE at the 2025 regional conference.'),
  ieeeFair: photo('ieee-fair', 'Three students behind an IEEE table outdoors', 'The IEEE table at the student organization fair.'),
  sensorNode: photo('sensor-node', 'Microcontroller, red sensor board and breadboard with a lit green LED', 'My sensor node. The green light is on because it received an “on” message.'),
  sensorHub: photo('sensor-hub', 'Microcontroller wired to a red sensor board beside a laptop', 'Reading my first temperature over four wires.'),
  sensorButtons: photo('sensor-buttons', 'A finger pressing a breadboard button that lights a blue LED', 'Early practice: each button controls its own light.'),
  sensorTraffic: photo('sensor-traffic', 'Breadboard with red, yellow and green LEDs', 'Where it started: a tiny traffic light.'),
  classDBreadboard: photo('class-d-breadboard', 'Comparator chip on a breadboard with jumper wires', 'Our early breadboard test of the pulse stage.'),
  classDPwm: photo('class-d-pwm', 'Orange sine wave with blue pulses of changing width', 'Our breadboard turning a smooth wave into pulses.'),
  vlsiTransistor: photo('vlsi-transistor', 'Families of transistor current curves on black', 'Current through my simulated NMOS transistor at different voltages.'),
  vlsiNand: photo('vlsi-nand', 'Stacked digital waveforms on black', 'My NAND gate’s inputs and outputs in HSPICE.'),
  vlsiLogic: photo('vlsi-logic', 'Digital waveforms with timing cursors', 'Measuring the delay of my three-input logic circuit.'),
  signalsFilter: photo('signals-filter', 'Two graphs: a rippling signal above and a flat signal below', 'The power supply signal before and after our filter.'),
  powerAngle: photo('power-angle', 'Curve rising to a peak at 90 degrees and falling again', 'Power peaks when the two ends are 90 degrees apart.'),
  semiconductor: photo('semiconductor', 'Graph of temperature against doping with a curved boundary', 'My map of where silicon stops behaving normally.'),
  riscvDesign: photo('riscv-design', 'Block diagram of the processor generated by Vivado', 'My processor as Vivado sees it: control unit, memory and datapath.'),
  riscvWave: photo('riscv-wave', 'Dense green simulation waveforms on black', 'The simulation after my fixes, with the registers finally updating.'),
  riscvSketch: photo('riscv-sketch', 'Hand-drawn block diagram on paper', 'My first sketch of how the pieces connect.'),
  vlsiStages: photo('vlsi-stages', 'Curve dropping sharply after one stage and then flattening', 'Delay for one to five stages, plotted in the simulator.'),
  vlsiAdder: photo('vlsi-adder', 'Line graph of delay falling as transistor size grows', 'Delay falls as every transistor gets wider.'),
  vlsiAdderWave: photo('vlsi-adder-wave', 'Stacked waveforms from the adder simulation', 'Our adder’s signals during its slowest case.'),
  classDSchematic: photo('class-d-schematic', 'Colored circuit schematic of the Class-D amplifier', 'The full amplifier schematic in KiCad.'),
  vrPoster: photo('vr-poster', 'Research poster titled VR-Enhanced Utility Safety Training: A PEPCO Case Study', 'My research poster on VR safety training.'),
}
const p = photos

// Slide decks, one picture per slide.
const deck = (name, title, count) => Array.from({ length: count }, (_, i) => photo(`slides-${name}-${i + 1}`, `Slide ${i + 1} of ${title}`, `${title}, slide ${i + 1} of ${count}`))
export const talks = {
  vr: deck('pit10', 'VR training for underground safety', 5),
  chip: deck('ic', 'Our chip’s final presentation', 6),
  traffic: deck('reps', 'Traffic signal cyberattack research', 7),
  vrCheckIn: deck('pit2', 'VR safety research check-in', 5),
}

// Photos that fade behind the opening.
export const heroSlides = [
  { ...p.classDBuilt, label: 'Class-D amplifier', focus: '70% 60%' },
  { ...p.built, label: 'Floating switch, The Aerospace Corporation', focus: '50% 50%' },
  { ...p.chip, label: 'Our neural-network chip', focus: '50% 50%' },
  { ...p.sensorNode, label: 'Wireless sensor node', focus: '50% 45%' },
]

// size: "big" fills both rows, "tall" is a narrow full-height tile, "small" stacks in pairs.
export const collage = [
  [p.pepcoFuel, 'tall'], [p.built, 'big'], [p.pepcoField, 'tall'], [p.beyaTeam, 'small'], [p.scope, 'small'],
  [p.gskTeam, 'big'], [p.chip, 'tall'], [p.portrait, 'tall'], [p.beyaGroup, 'big'], [p.bench, 'small'], [p.beyaSign, 'small'],
  [p.ieeeFair, 'tall'], [p.classDBuilt, 'big'], [p.pepcoIntern, 'tall'], [p.panel, 'big'],
  [p.chipBench, 'small'], [p.nsbeRegional, 'small'], [p.beyaAmie, 'small'], [p.nsbeConference, 'small'],
].map(([item, size]) => ({ ...item, size }))

const pdf = (name) => `./reports/${name}.pdf`
export const reports = {
  vlsi1: pdf('VLSI_Lab_1_Transistors'), vlsi2: pdf('VLSI_Lab_2_NAND_Gate'), vlsi4: pdf('VLSI_Lab_4_Subcircuits'),
  vlsi5: pdf('VLSI_Lab_5_Energy_vs_Delay'), adder: pdf('VLSI_Final_Project_Adder'), riscv: pdf('RISC-V_Final_Report'),
  devices: pdf('Semiconductor_Device_Equations'), signals: pdf('Low_Pass_Filter_Final_Project'), power: pdf('Power_Flow_Between_Two_Sources'),
  regulator: pdf('Altium_Voltage_Regulator'), journal: pdf('Embedded_Systems_Research_Journal'), vr: pdf('VR_Safety_Training_Poster'),
  chip: pdf('Chip_Bring-Up_Final_Paper'),
}

// Original reports and presentations. `file` opens a PDF and `slides` opens the slide viewer.
export const library = [
  { topic: 'Chip design', title: 'Testing and debugging our chip', about: 'Team final paper, 54 pages, fall 2026', image: p.chipPin24, file: reports.chip },
  { topic: 'Research', title: 'Catching cyberattacks on traffic signals', about: 'Team presentation, REPS showcase, 7 slides, fall 2026', image: talks.traffic[0], slides: talks.traffic },
  { topic: 'Research', title: 'VR safety training at PEPCO', about: 'Research poster, 2025', image: p.vrPoster, file: reports.vr },
  { topic: 'Chip design', title: 'Our neural-network chip', about: 'IC design team presentation, 6 slides, spring 2026', image: talks.chip[4], slides: talks.chip },
  { topic: 'Chip design', title: 'RISC-V processor', about: 'Final report, fall 2025', image: p.riscvDesign, file: reports.riscv },
  { topic: 'Circuits and systems', title: 'Low-pass filter design', about: 'Final project with Chase Adams, spring 2026', image: p.signalsFilter, file: reports.signals },
  { topic: 'Research', title: 'VR training for underground safety', about: 'Presentation, 5 slides, 2025', image: talks.vr[0], slides: talks.vr },
  { topic: 'Chip design', title: 'Four-bit adder', about: 'VLSI final project with Jalen Royal, fall 2025', image: p.vlsiAdder, file: reports.adder },
  { topic: 'Research', title: 'Embedded systems journal', about: 'Research journal, fall 2026', image: p.sensorNode, file: reports.journal },
  { topic: 'Chip design', title: 'Energy versus delay', about: 'VLSI lab 5, fall 2025', image: p.vlsiStages, file: reports.vlsi5 },
  { topic: 'Circuits and systems', title: 'Power flow between two sources', about: 'Energy systems lab 6, spring 2026', image: p.powerAngle, file: reports.power },
  { topic: 'Research', title: 'VR research check-in', about: 'Presentation, 5 slides, 2025', image: talks.vrCheckIn[0], slides: talks.vrCheckIn },
  { topic: 'Chip design', title: 'Circuits from subcircuits', about: 'VLSI lab 4, fall 2025', image: p.vlsiLogic, file: reports.vlsi4 },
  { topic: 'Chip design', title: 'NAND gate timing', about: 'VLSI lab 2, fall 2025', image: p.vlsiNand, file: reports.vlsi2 },
  { topic: 'Chip design', title: 'NMOS and PMOS transistors', about: 'VLSI lab 1, fall 2025', image: p.vlsiTransistor, file: reports.vlsi1 },
  { topic: 'Circuits and systems', title: 'Semiconductor device equations', about: 'Python project with Chase Adams, fall 2025', image: p.semiconductor, file: reports.devices },
  { topic: 'Circuits and systems', title: 'Altium voltage regulator', about: 'Lab with Chase, fall 2026', image: p.regulator3d, file: reports.regulator },
]

// Each project is a card. Clicking it opens the full story.
export const projects = [
  {
    id: 'switch', label: 'Power electronics', title: 'Floating switch', line: 'High power, on in a flash.', cover: p.built,
    where: 'The Aerospace Corporation, summer 2026',
    featured: {
      what: 'A circuit board that turns high voltage or high current on in a fraction of a microsecond, so engineers can see how power circuits react.',
      part: 'I designed the board, soldered three of them, and tested them from 10 to 60 V.',
      result: 'It handled an 18.6 A peak and switched with a 242 ns delay.',
    },
    intro: 'A circuit board that turns high voltage or high current on in a fraction of a microsecond, so engineers can see how power circuits react.',
    facts: [['18.6 A', 'peak current measured'], ['242 ns', 'measured switching delay'], ['3 boards', 'soldered and tested by me']],
    points: [
      'Designed separate high-voltage and high-current sections, each sharing the load across four transistors.',
      'Kept the control input electrically separate from the power side by sending the signal as light.',
      'Tested it from 10 to 60 V, then presented the results to Aerospace engineers.',
    ],
    gallery: [p.built, p.bare, p.bench, p.scope, p.schematic],
  },
  {
    id: 'chip', label: 'Chip design', title: 'Neural-network chip', line: 'From code to silicon.', cover: p.chip,
    where: 'Howard University, 2026',
    featured: {
      what: 'A chip our team designed and had made. It was built to run one small step of a neural network.',
      part: 'I designed the debug port that looks inside the chip, and led the bench testing.',
      result: 'Every chip powers up and talks, but the answers aren’t right yet. We traced the silent debug port to one unwired pin.',
    },
    intro: 'Our team designed a chip that runs one small step of a neural network, had it made, and tested it. I designed its debug port and led the bench testing.',
    facts: [['393 to 9', 'pins needed to see inside'], ['18 of 18', 'debug checks passed in simulation'], ['3 chips', 'tested on the bench']],
    points: [
      'Wrote the JTAG debug interface in SystemVerilog, so engineers can read the chip’s inner stages from outside.',
      'Found that every chip powers up and talks, but none has returned a correct answer in more than 130 tries.',
      'Traced the debug port’s silence to one pin that was never wired inside the package.',
      'Ruled out the clock, supply, inputs and single bad chips. We’re still narrowing down the main fault, which appears to be built into the design.',
    ],
    gallery: [p.chip, p.chipFloorplan, p.chipPower, p.chipRouted, p.chipBench, p.chipScope, p.chipPin24],
    slides: talks.chip,
    report: ['Read our final paper (PDF)', reports.chip],
    link: ['See the team’s code', 'https://github.com/dimi11433/FPGA_FeedForwardNetwork'],
  },
  {
    id: 'classd', label: 'Audio', title: 'Class-D amplifier', line: 'Music, made of pulses.', cover: p.classDBuilt,
    where: 'Howard University with The Aerospace Corporation, 2025 to now',
    featured: {
      what: 'An audio amplifier that turns music into fast on-off pulses, so far less power is wasted as heat.',
      part: 'I lead the four-person team, and I drew the schematic and laid out the board.',
      result: 'The board is built, with about 90 parts. I’m testing it now with a speaker and an oscilloscope.',
    },
    intro: 'I lead a four-person team designing an amplifier that turns music into fast on-off pulses, so it wastes far less power as heat.',
    points: [
      'Simulated the pulse stage in LTspice, then built it on a breadboard.',
      'Drew the schematic and laid out the board in KiCad, with about 90 parts.',
      'Now testing the built board with a speaker and an oscilloscope.',
    ],
    gallery: [p.classDBuilt, p.classDBreadboard, p.classDPwm, p.classDScope, p.classDSchematic, p.classD],
    demo: true,
    video: amplifierVideo && { src: amplifierVideo, poster: p.poster.src },
  },
  {
    id: 'sensors', label: 'Embedded systems', title: 'Sensor network', line: '1,108 readings. None missed.', cover: p.sensorNode,
    where: 'Howard University, fall 2026',
    intro: 'Five of us built a wireless network of four small computers and a laptop. My board measured temperature and switched its light when the laptop’s AI spotted something unusual.',
    facts: [['1,108', 'readings sent in 55 minutes'], ['0', 'readings lost'], ['33 ms', 'typical time to react']],
    points: [
      'Started in September with a blinking traffic light, then worked up to sensors, Wi-Fi and messaging.',
      'Confirmed the sensor was wired correctly by reading its ID and matching it to the datasheet.',
      'Helped solve connection problems, including two boards that kept knocking each other offline because they shared an ID.',
    ],
    quote: 'Building each lab on top of the last one made the final four-node system possible.',
    gallery: [p.sensorNode, p.sensorHub, p.sensorButtons, p.sensorTraffic],
    link: ['Read my research journal (PDF)', reports.journal],
  },
  {
    id: 'regulator', label: 'Altium Designer', title: 'Voltage regulator', line: 'Clean, steady 5 volts.', cover: p.regulator3d, fit: true,
    where: 'Howard University chip validation course, fall 2026',
    intro: 'A small board that turns a higher input voltage into a steady 5 V. A lab partner and I designed it in Altium while our chips were being made.',
    points: [
      'Took the design from schematic to board layout to 3D model.',
      'Used filter capacitors on both sides of the regulator to keep the output steady.',
      'Added a power light and labeled connectors for easy testing.',
    ],
    gallery: [p.regulator3d, p.regulatorLayout, p.regulatorSchematic],
    link: ['Read the lab (PDF)', reports.regulator],
  },
  {
    id: 'gates', label: 'Cadence Virtuoso', title: 'Logic gates', line: 'Built one transistor at a time.', cover: p.norSketch, fit: true,
    where: 'Howard University Advanced IC Design, spring 2026',
    intro: 'The building blocks of every digital chip, which I drew and simulated transistor by transistor.',
    points: [
      'Designed an inverter, a two-input NAND and a three-input NOR gate.',
      'Sized the NOR gate’s transistors by hand so it switches evenly in both directions.',
      'Simulated each gate and checked its output against the truth table.',
    ],
    gallery: [p.norSketch, p.nandWave],
  },
  {
    id: 'riscv', label: 'Digital design', title: 'RISC-V processor', line: 'One instruction, every cycle.', cover: p.riscvDesign, fit: true,
    where: 'Howard University, 2025 to 2026',
    intro: 'A small processor that finishes each instruction in one clock cycle.',
    points: [
      'Designed and simulated its arithmetic unit, control logic, registers and datapath in Verilog and VHDL.',
      'My registers wouldn’t update, so I compared waveforms line by line until I found a missing case and wiring typos.',
      'Mentored students building the same processor.',
    ],
    quote: 'I used to see a CPU as a magic black box. Now I understand it’s a coordinated sequence of steps.',
    gallery: [p.riscvDesign, p.riscvWave, p.riscvSketch],
    link: ['Read my final report (PDF)', reports.riscv],
    code: ['See the RISC-V code', 'https://github.com/NatePowerful/RISC_V_64_single_cycle_processor'],
  },
]

// kind is Work, Project or Leadership. `project` links to a card above.
export const timeline = [
  { when: 'Fall 2023', short: 'Class council', kind: 'Leadership', title: 'Freshman council president', where: 'Howard College of Engineering and Architecture', text: 'My first leadership role at Howard. I led eight events for more than 40 first-year engineering students.', photos: [p.portrait] },
  { when: 'Summer 2024', short: 'GSK', kind: 'Work', title: 'GSK', where: 'Critical Utilities Engineering Intern, Rockville, MD', text: 'I replaced a motor drive on a cleanroom heating system, reducing the risk of 4 to 8 hours of downtime. I also built the parts list and spares inventory for the clean-steam generator.', photos: [p.gskTeam] },
  { when: 'Fall 2024', short: 'IEEE mentor', kind: 'Leadership', title: 'IEEE technical mentor', where: 'Howard University', text: 'I taught hands-on workshops in circuit board design and FPGAs, and organized a machine learning event for more than 25 people.' },
  { when: 'April 2025', short: 'FPGA game', kind: 'Project', title: 'An asteroid game in hardware', where: 'Howard University Advanced Digital Systems', text: 'I built an asteroid game on an FPGA in VHDL, with collision detection and live scoring, and presented how it works to more than 30 students.' },
  { when: 'Summer 2025', short: 'PEPCO', kind: 'Work', title: 'PEPCO / Exelon', where: 'Telecommunication and Relay Intern, Washington, DC', text: 'I standardized substation equipment records, supporting an estimated $5,000 to $13,000 in yearly savings. I also surveyed field technicians on virtual-reality safety training and found 87% support.', photos: [p.pepcoField, p.pepcoFuel, p.pepcoIntern] },
  { when: 'Fall 2025', short: 'VLSI lab', kind: 'Project', title: 'Finding a chip’s sweet spot', where: 'Howard University VLSI course', text: 'I simulated chains of one to five inverters driving a heavy load. Three stages were the best choice, cutting both delay and energy by about 75% compared with one.', photos: [p.vlsiStages], link: ['Read my lab report (PDF)', reports.vlsi5] },
  { when: 'Late 2025', short: 'Class-D amp', kind: 'Project', title: 'Class-D amplifier begins', where: 'Howard University with The Aerospace Corporation', text: 'I started leading a four-person team building an efficient audio amplifier from scratch.', photos: [p.classDBuilt], project: 'classd' },
  { when: 'Early 2026', short: 'Cadence', kind: 'Project', title: 'First circuits in Cadence', where: 'Howard University Advanced IC Design', text: 'I learned Cadence Virtuoso by designing and simulating logic gates from individual transistors.', photos: [p.norSketch], project: 'gates' },
  { when: 'Spring 2026', short: 'Our chip', kind: 'Project', title: 'Our chip goes to fabrication', where: 'Howard University', text: 'Our team finished its neural-network chip and sent it to be made. I designed the debug port that lets us see inside it.', photos: [p.chipRouted, p.chipFloorplan, p.chipPower], project: 'chip' },
  { when: 'Summer 2026', short: 'Aerospace', kind: 'Work', title: 'The Aerospace Corporation', where: 'Analog and Power Systems Intern, El Segundo, CA', text: 'I designed, built and tested a high-speed switching board that engineers can reuse. I also led the power system design for a satellite communications concept study.', photos: [p.built, p.bench, p.scope], project: 'switch' },
  { when: 'Fall 2026', short: 'Sky Bison', kind: 'Project', title: 'Sky Bison senior design', where: 'Howard University, RTX student competition', text: 'My five-person team is designing a drone and a ground robot that find and retrieve a target together without GPS. I’m on the ground robot team.' },
  { when: 'Fall 2026', short: 'Sensors', kind: 'Project', title: 'A sensor network that listens', where: 'Howard University', text: 'I went from blinking an LED to running one node of a wireless network that reacts to an AI’s decisions.', photos: [p.sensorNode, p.sensorHub, p.sensorTraffic], project: 'sensors' },
  { when: 'Fall 2026', short: 'IEEE president', kind: 'Leadership', title: 'IEEE president', where: 'Howard University', text: 'I plan technical events and work with industry partners. I’m also an NSBE senator and a CodePath Tech Fellow, helping students debug their projects.', photos: [p.ieeeFair, p.panel] },
  { when: 'Late 2026', short: 'Chip testing', kind: 'Project', title: 'Bringing our chip to life', where: 'Howard University', text: 'I led bench testing of three chips, and designed a voltage regulator board in Altium while we waited for them to arrive.', photos: [p.chipBench, p.chipScope, p.regulator3d], project: 'chip' },
  { when: 'May 2027', short: 'Graduation', kind: 'Next', title: 'Expected graduation', where: 'Howard University', text: 'I’m on track to earn my B.S. in Electrical Engineering, with a 3.79 GPA so far.' },
]

export const tools = [
  ['Altium Designer', 'Schematic, layout and 3D model of a voltage regulator board.'],
  ['Cadence Virtuoso', 'Logic gates drawn and simulated at the transistor level.'],
  ['KiCad', 'Two built boards: the floating switch and the Class-D amplifier.'],
  ['SystemVerilog and Vivado', 'A chip debug interface and a RISC-V processor.'],
  ['LTspice and HSPICE', 'Circuit simulation before anything gets built.'],
  ['Python and MATLAB', 'Semiconductor models, sensor data and digital filters.'],
  ['Arduino and MQTT', 'A wireless temperature sensor that never dropped a reading.'],
  ['VHDL', 'An FPGA asteroid game and a processor.'],
  ['The lab bench', 'Oscilloscopes, current probes, Analog Discovery 2 and soldering.'],
]

// Coursework, using results from Nathaniel's own lab reports.
export const courses = [
  {
    name: 'Chip design', when: 'Fall 2025', title: 'From one transistor to an adder', where: 'VLSI labs and final project, each building on the last.',
    steps: [
      { name: 'Transistor', report: reports.vlsi1, image: p.vlsiTransistor, text: 'I simulated a single transistor and measured its current at different voltages. Then I made it twice as wide.', learned: 'Twice the width gave about twice the current. That one idea shapes every circuit after it.' },
      { name: 'Gate', report: reports.vlsi2, image: p.vlsiNand, text: 'I connected four transistors into a NAND gate, then switched its inputs together and one at a time.', learned: 'A gate doesn’t have one speed. How fast it responds depends on which input changes.' },
      { name: 'Logic', report: reports.vlsi4, image: p.vlsiLogic, text: 'I combined gates into a three-input circuit and measured its delay and peak power as the inputs changed.', learned: 'Building from tested blocks makes a bigger circuit much easier to check.' },
      { name: 'Driver', report: reports.vlsi5, image: p.vlsiStages, text: 'A tiny gate can’t push a heavy load quickly, so I tested chains of one to five inverters. Try each one.', learned: 'Three stages won on both speed and energy. Too few stages struggle with the load, and extra ones only add work.',
        compare: { label: 'Number of stages', start: 2, options: [[240, 11.1], [70.6, 3.25], [60.9, 2.92], [62.6, 3.07], [67.5, 3.34]].map((values, i) => ({ name: `${i + 1}`, unit: 'pJ', values })) } },
      { name: 'Adder', report: reports.adder, image: p.vlsiAdderWave, text: 'With a partner, I built a circuit that adds two four-bit numbers and tested 12 combinations of transistor sizes. Here are four of them.', learned: 'Making every transistor four times wider cut the delay by 19%, but used more than twice the energy.',
        compare: { label: 'Transistor size', start: 0, options: [[224, 207], [196, 287], [186, 374], [181, 461]].map((values, i) => ({ name: `${i + 1}×`, unit: 'fJ', values })) } },
    ],
  },
  { name: 'Power grids', when: 'Spring 2026', title: 'How power decides where to go', where: 'Energy Systems Lab', report: reports.power, image: p.powerAngle, text: 'I connected two power stations with a model transmission line, then changed their voltage and timing to see which way the power moved.', learned: 'Timing pushes the useful power, and voltage pushes the rest. Go past the 90-degree peak and the two stations can fall out of step.' },
  { name: 'Signals', when: 'Spring 2026', title: 'Cleaning up a noisy supply', where: 'Signals and Systems final project, with a partner', report: reports.signals, image: p.signalsFilter, text: 'We designed a digital filter in MATLAB to remove a 100 Hz ripple from a simulated 5 V power supply.', learned: 'The ripple disappeared, but the filter took a moment to settle. Cleaner signals cost a little time.' },
  { name: 'Semiconductors', when: 'Fall 2025', title: 'Three materials under pressure', where: 'Solid-State Devices project, with a partner', report: reports.devices, image: p.semiconductor, text: 'We used Python to compare silicon, silicon carbide and indium arsenide across a wide range of temperatures.', learned: 'Silicon carbide holds up best in heat, which is why it’s used in high-power electronics.' },
]

// The five parts of the "Power up the board" intro game, in any order the visitor likes.
export const intro = [
  { name: 'Learn', kind: 'Inductor', logic: 'Inductor: smooths out sudden changes in current.', photo: p.headshot, title: 'I’m always learning', text: 'I’m an electrical engineering senior at Howard University with a 3.79 GPA.' },
  { name: 'Build', kind: 'Capacitor', logic: 'Capacitor: stores energy for when it’s needed.', photo: p.built, title: 'I build real hardware', text: 'I designed and soldered this high-power switch board at The Aerospace Corporation.' },
  { name: 'Test', kind: 'AND chip', logic: 'AND gate chip: its output turns on only when every input checks out.', photo: p.chipBench, title: 'I find out what’s wrong', text: 'When my team’s own chip came back from the factory, I led the testing.' },
  { name: 'Lead', kind: 'Resistor', logic: 'Resistor: sets the right current so the next part can do its job.', photo: p.ieeeFair, title: 'I bring people along', text: 'I’m president of IEEE at Howard, and I lead a four-person amplifier team.' },
  { name: 'Serve', kind: 'LED', logic: 'LED: turns the current into light.', photo: p.portrait, title: 'I do it for others', text: 'My faith guides my work. I want what I build to do good for other people.' },
]
