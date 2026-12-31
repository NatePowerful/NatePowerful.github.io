// All the words and photos on the site live here. Edit this file to update it.
const files = import.meta.glob('./photos/*.webp', { eager: true, import: 'default' })
const photo = (name, alt, caption = alt) => ({ src: files[`./photos/${name}.webp`], alt, caption })

// Put the amplifier video at src/video/class-d.mp4 and it appears on the Class-D project.
const clips = import.meta.glob('./video/class-d.mp4', { eager: true, import: 'default' })
export const amplifierVideo = clips['./video/class-d.mp4'] ?? null

export const photos = {
  headshot: photo('headshot', 'Nathaniel Crosse'),
  portrait: photo('portrait', 'Nathaniel Crosse in a black suit, seated outdoors', 'Nathaniel Crosse.'),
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
  stageDelay: photo('stage-delay', 'Line graph dropping steeply and then flattening', 'Delay falls sharply after the first stage, then levels off.'),
  built: photo('switch-built', 'Assembled green floating-switch circuit board', 'The finished floating-switch board. I soldered every part on three of these.'),
  bare: photo('switch-bare', 'Bare green circuit board before assembly', 'The board before assembly, with 3 oz copper for high current.'),
  bench: photo('switch-bench', 'Circuit board wired to probes and gold power resistors', 'Testing the board with a current probe and power resistors.'),
  scope: photo('switch-scope', 'Oscilloscope screen showing switching waveforms', 'The switch turning on. Current is pink and gate voltage is blue.'),
  schematic: photo('switch-schematic', 'Printed schematic with handwritten notes', 'My working schematic, marked up during assembly.'),
  chip: photo('chip', 'Silicon chip wired into its package, seen through a microscope', "Our team's neural-network chip under the microscope."),
  chipBench: photo('chip-bench', 'Chip socket on a breadboard with probes attached', 'The chip test setup, with a socket, Arduino Nano and scope probes.'),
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
}
const p = photos

// size: "big" fills both rows, "tall" is a narrow full-height tile, "small" stacks in pairs.
export const collage = [
  [p.pepcoFuel, 'tall'], [p.built, 'big'], [p.pepcoField, 'tall'], [p.beyaTeam, 'small'], [p.scope, 'small'],
  [p.gskTeam, 'big'], [p.chip, 'tall'], [p.portrait, 'tall'], [p.beyaGroup, 'big'], [p.bench, 'small'], [p.beyaSign, 'small'],
  [p.ieeeFair, 'tall'], [p.classDBuilt, 'big'], [p.pepcoIntern, 'tall'], [p.panel, 'big'],
  [p.chipBench, 'small'], [p.nsbeRegional, 'small'], [p.beyaAmie, 'small'], [p.nsbeConference, 'small'],
].map(([item, size]) => ({ ...item, size }))

export const reports = {
  switch: './reports/Floating_Switch_Summary.pdf',
  vlsi: './reports/Chip_Driver_Study.pdf',
}

// Each project is a card. Clicking it opens the full story.
export const projects = [
  {
    id: 'switch', label: 'Power electronics', title: 'Floating switch', line: 'High power, on in a flash.', cover: p.built,
    where: 'The Aerospace Corporation, summer 2026',
    intro: 'A circuit board that turns high voltage or high current on in a fraction of a microsecond, so engineers can see how power circuits react.',
    facts: [['18.6 A', 'peak current measured'], ['242 ns', 'measured switching delay'], ['3 boards', 'soldered and tested by me']],
    points: [
      'Designed separate high-voltage and high-current sections, each sharing the load across four transistors.',
      'Kept the control input electrically separate from the power side by sending the signal as light.',
      'Tested it from 10 to 60 V, then presented the results to Aerospace engineers.',
    ],
    gallery: [p.built, p.bare, p.bench, p.scope, p.schematic],
    link: ['Read the one-page summary (PDF)', reports.switch],
  },
  {
    id: 'chip', label: 'Chip design', title: 'Neural-network chip', line: 'From code to silicon.', cover: p.chip,
    where: 'Howard University, 2026',
    intro: 'Our team designed a chip that runs one small step of a neural network, had it made, and tested it. I designed its debug port and led the bench testing.',
    facts: [['393 to 9', 'pins needed to see inside'], ['18 of 18', 'debug checks passed in simulation'], ['3 chips', 'tested on the bench']],
    points: [
      'Wrote the JTAG debug interface in SystemVerilog, so engineers can read the chip’s inner stages from outside.',
      'Found that the chips powered up and sent data, but didn’t return correct results.',
      'Ruled out the clock, supply, inputs and single bad chips. A timing problem in the final layout is our leading explanation, still to be confirmed.',
    ],
    gallery: [p.chip, p.chipBench, p.chipScope],
    link: ['See the team’s code', 'https://github.com/dimi11433/FPGA_FeedForwardNetwork'],
  },
  {
    id: 'classd', label: 'Audio', title: 'Class-D amplifier', line: 'Music, made of pulses.', cover: p.classDBuilt,
    where: 'Howard University with The Aerospace Corporation, 2025 to now',
    intro: 'I lead a four-person team designing an amplifier that turns music into fast on-off pulses, so it wastes far less power as heat.',
    points: [
      'Simulated the pulse stage in LTspice, then built it on a breadboard.',
      'Drew the schematic and laid out the board in KiCad, with about 90 parts.',
      'Now testing the built board with a speaker and an oscilloscope.',
    ],
    gallery: [p.classDBuilt, p.classDScope, p.classD],
    demo: true,
    video: amplifierVideo && { src: amplifierVideo, poster: p.poster.src },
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
    id: 'riscv', label: 'Digital design', title: 'RISC-V processor', line: 'One instruction, every cycle.',
    where: 'Howard University, 2025 to 2026',
    intro: 'A small processor that finishes each instruction in one clock cycle.',
    points: [
      'Designed and simulated its arithmetic unit, control logic, registers and datapath in Verilog and VHDL.',
      'Fixed timing and control bugs by reading simulated waveforms.',
      'Mentored students building the same processor.',
    ],
    link: ['See the RISC-V code', 'https://github.com/NatePowerful/RISC_V_64_single_cycle_processor'],
  },
]

// kind is Work, Project or Leadership. `project` links to a card above.
export const timeline = [
  { when: 'Fall 2023', short: 'Class council', kind: 'Leadership', title: 'Freshman council president', where: 'Howard College of Engineering and Architecture', text: 'My first leadership role at Howard. I led eight events for more than 40 first-year engineering students.' },
  { when: 'Summer 2024', short: 'GSK', kind: 'Work', title: 'GSK', where: 'Critical Utilities Engineering Intern, Rockville, MD', text: 'I replaced a motor drive on a cleanroom heating system, reducing the risk of 4 to 8 hours of downtime. I also built the parts list and spares inventory for the clean-steam generator.', photos: [p.gskTeam] },
  { when: 'Fall 2024', short: 'IEEE mentor', kind: 'Leadership', title: 'IEEE technical mentor', where: 'Howard University', text: 'I taught hands-on workshops in circuit board design and FPGAs, and organized a machine learning event for more than 25 people.' },
  { when: 'Summer 2025', short: 'PEPCO', kind: 'Work', title: 'PEPCO / Exelon', where: 'Telecommunication and Relay Intern, Washington, DC', text: 'I standardized substation equipment records, supporting an estimated $5,000 to $13,000 in yearly savings. I also surveyed field technicians on virtual-reality safety training and found 87% support.', photos: [p.pepcoField, p.pepcoFuel, p.pepcoIntern] },
  { when: 'Fall 2025', short: 'VLSI lab', kind: 'Project', title: 'Finding a chip’s sweet spot', where: 'Howard University VLSI course', text: 'I simulated chains of one to five inverters driving a heavy load. Three stages were fastest, but two used 44% less energy and were only 13% slower.', photos: [p.stageDelay], link: ['Read the one-page summary (PDF)', reports.vlsi] },
  { when: 'Late 2025', short: 'Class-D amp', kind: 'Project', title: 'Class-D amplifier begins', where: 'Howard University with The Aerospace Corporation', text: 'I started leading a four-person team building an efficient audio amplifier from scratch.', photos: [p.classDBuilt], project: 'classd' },
  { when: 'Early 2026', short: 'Cadence', kind: 'Project', title: 'First circuits in Cadence', where: 'Howard University Advanced IC Design', text: 'I learned Cadence Virtuoso by designing and simulating logic gates from individual transistors.', photos: [p.norSketch], project: 'gates' },
  { when: 'Spring 2026', short: 'Our chip', kind: 'Project', title: 'Our chip goes to fabrication', where: 'Howard University', text: 'Our team finished its neural-network chip and sent it to be made. I designed the debug port that lets us see inside it.', photos: [p.chip], project: 'chip' },
  { when: 'Summer 2026', short: 'Aerospace', kind: 'Work', title: 'The Aerospace Corporation', where: 'Analog and Power Systems Intern, El Segundo, CA', text: 'I designed, built and tested a high-speed switching board that engineers can reuse. I also led the power system design for a satellite communications concept study.', photos: [p.built, p.bench, p.scope], project: 'switch' },
  { when: 'Fall 2026', short: 'IEEE president', kind: 'Leadership', title: 'IEEE president', where: 'Howard University', text: 'I plan technical events and work with industry partners. I’m also an NSBE senator and a CodePath Tech Fellow, helping students debug their projects.', photos: [p.ieeeFair, p.panel] },
  { when: 'Late 2026', short: 'Chip testing', kind: 'Project', title: 'Bringing our chip to life', where: 'Howard University', text: 'I led bench testing of three chips, and designed a voltage regulator board in Altium while we waited for them to arrive.', photos: [p.chipBench, p.chipScope, p.regulator3d], project: 'chip' },
  { when: 'May 2027', short: 'Graduation', kind: 'Next', title: 'Graduation', where: 'Howard University', text: 'B.S. in Electrical Engineering, with a 3.79 GPA so far.', photos: [p.portrait] },
]

export const tools = [
  ['Altium Designer', 'Schematic, layout and 3D model of a voltage regulator board.'],
  ['Cadence Virtuoso', 'Logic gates drawn and simulated at the transistor level.'],
  ['KiCad', 'Two built boards: the floating switch and the Class-D amplifier.'],
  ['SystemVerilog and Vivado', 'A chip debug interface and a RISC-V processor.'],
  ['LTspice and HSPICE', 'Circuit simulation before anything gets built.'],
  ['The lab bench', 'Oscilloscopes, current probes, Analog Discovery 2 and soldering.'],
]
