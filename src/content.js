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
  ieeeLogo: photo('ieee-logo', 'IEEE Howard University logo'),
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
  [p.portrait, 'tall'], [p.built, 'big'], [p.pepcoField, 'tall'], [p.beyaTeam, 'small'], [p.scope, 'small'],
  [p.gskTeam, 'big'], [p.chip, 'tall'], [p.pepcoIntern, 'tall'], [p.beyaGroup, 'big'], [p.bench, 'small'], [p.beyaSign, 'small'],
  [p.ieeeFair, 'tall'], [p.classDBuilt, 'big'], [p.classDScope, 'small'], [p.classD, 'small'],
  [p.panel, 'big'], [p.chipBench, 'small'], [p.nsbeRegional, 'small'],
  [p.beyaAmie, 'small'], [p.nsbeConference, 'small'],
].map(([item, size]) => ({ ...item, size }))

export const projects = [
  {
    tab: 'Floating switch',
    title: 'High-speed floating switch',
    where: 'The Aerospace Corporation, summer 2026',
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
    tab: 'Neural-network chip',
    title: 'A neural-network chip, from code to silicon',
    where: 'Howard University, 2026 to now',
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
    tab: 'Class-D amplifier',
    title: 'Class-D audio amplifier',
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
    tab: 'RISC-V processor',
    title: 'Single-cycle RISC-V processor',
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

export const jobs = [
  { place: 'The Aerospace Corporation', role: 'Analog and Power Systems Intern', when: 'Summer 2026', city: 'El Segundo, CA', photos: [p.bench], points: [
    'Designed, built and tested a high-speed switching board that engineers can reuse.',
    'Wrote its theory of operation and test plan.',
    'Led the power system design for a satellite communications concept study.'] },
  { place: 'PEPCO / Exelon', role: 'Telecommunication and Relay Intern', when: 'Summer 2025', city: 'Washington, DC', photos: [p.pepcoField, p.pepcoIntern], points: [
    'Standardized substation equipment records, supporting an estimated $5,000 to $13,000 in yearly savings.',
    'Surveyed field technicians on virtual-reality safety training and found 87% support.'] },
  { place: 'GSK', role: 'Critical Utilities Engineering Intern', when: 'Summer 2024', city: 'Rockville, MD', photos: [p.gskTeam], points: [
    'Replaced a motor drive on a cleanroom heating system, reducing the risk of 4 to 8 hours of downtime.',
    'Built a parts list and spares inventory for the clean-steam generator.'] },
  { place: 'CodePath', role: 'Tech Fellow', when: '2025 to now', city: 'Howard University and remote', points: [
    'Help students debug projects and understand their code in AI and web development courses.',
    'Supported 80+ Bowie State University students through twice-weekly office hours.'] },
]

export const leadership = [
  ['President, IEEE at Howard', '2026 to now', 'I plan technical events and work with industry partners. Before this I ran PCB and FPGA workshops as a mentor.'],
  ['National Society of Black Engineers', '2023 to now', 'Senator, and previously Telecommunications Chair, running the website for 100+ members.'],
  ['Freshman council president', '2023 to 2024', 'Led eight events for more than 40 first-year engineering students.'],
]

export const skills = [
  ['Boards and circuits', 'KiCad, Altium, LTspice, soldering'],
  ['Chips and FPGAs', 'SystemVerilog, Verilog, VHDL, Vivado, Cadence'],
  ['Lab testing', 'Oscilloscopes, current probes, Analog Discovery 2, test plans'],
  ['Code', 'Python, Arduino, Git, HTML, CSS, JavaScript'],
]
