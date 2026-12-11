// All content lives here so it is easy to update as IMSA publishes new info.
// Facts were gathered 2026-12-11 from IMSA's 2027 schedule announcement and
// coverage of the preliminary entry list for the season opener. Entry lists
// change right up to race week — see DATA_NOTES for what is incomplete.

export type ClassId = 'GTP' | 'LMP2' | 'GTDPRO' | 'GTD'

export const DATA_AS_OF = 'Dec 11, 2026'

export interface ClassInfo {
  id: ClassId
  name: string
  short: string
  color: string
  kind: 'Prototype' | 'GT'
  tagline: string
  what: string
  cars: string
  drivers: string
  spot: string[]
  rolexCount: number
  pace: number // rough relative lap pace, 100 = fastest
}

export const CLASSES: ClassInfo[] = [
  {
    id: 'GTP',
    name: 'Grand Touring Prototype',
    short: 'GTP',
    color: '#e8e8ea',
    kind: 'Prototype',
    tagline: 'The headline class. These cars fight for the overall win.',
    what: 'Purpose-built hybrid prototypes from major manufacturers. Whoever wins GTP almost always wins the race outright.',
    cars: 'Porsche 963, Cadillac V-Series.R, BMW M Hybrid V8 (all LMDh hybrids) and the Aston Martin Valkyrie (a V12 "LMH" hypercar). Acura left after 2026.',
    drivers: 'All-professional. Factory aces, ex-F1 and IndyCar drivers. No amateur requirement.',
    spot: ['Black number panel', 'Closed-cockpit prototype with a big shark fin', 'Clearly the fastest thing on track, especially on the banking'],
    rolexCount: 9,
    pace: 100,
  },
  {
    id: 'LMP2',
    name: 'Le Mans Prototype 2',
    short: 'LMP2',
    color: '#3b82f6',
    kind: 'Prototype',
    tagline: 'Identical prototypes, so it comes down to team and drivers.',
    what: 'A spec prototype class: every car is the same ORECA 07 chassis with the same Gibson V8. No hybrid, no manufacturer war.',
    cars: 'ORECA 07-Gibson for everyone.',
    drivers: 'Pro-Am. Each lineup must include a Bronze-rated (amateur) driver, often the person funding the car, paired with quick pros and rising stars.',
    spot: ['Blue number panel', 'Looks like a GTP car at a glance but all are the same shape', 'A bit slower than GTP, much faster than the GT cars'],
    rolexCount: 14,
    pace: 96,
  },
  {
    id: 'GTDPRO',
    name: 'GT Daytona Pro',
    short: 'GTD Pro',
    color: '#ef4444',
    kind: 'GT',
    tagline: 'Factory-level GT racing with all-pro lineups.',
    what: 'GT3 cars — race versions of road cars you recognise — with all-professional driver lineups. Manufacturers care a lot about winning here.',
    cars: 'Mercedes-AMG GT3, Corvette Z06 GT3.R, Ford Mustang GT3, Porsche 911 GT3 R, Ferrari 296 GT3, BMW M4 GT3, Lamborghini Temerario GT3, Toyota GR GT3 and more.',
    drivers: 'No rating restrictions: usually all Platinum/Gold pros and factory drivers.',
    spot: ['Red number panel', 'Looks like a road car with a big wing', 'Same cars as GTD — only the number panel colour and the drivers differ'],
    rolexCount: 15,
    pace: 86,
  },
  {
    id: 'GTD',
    name: 'GT Daytona',
    short: 'GTD',
    color: '#22c55e',
    kind: 'GT',
    tagline: 'The same GT3 cars, with amateur drivers in the mix.',
    what: 'Technically identical GT3 machinery to GTD Pro, but lineups must include amateur-rated drivers. The biggest class on the grid.',
    cars: 'Same GT3 cars as GTD Pro.',
    drivers: 'Pro-Am. Lineups must include Bronze or Silver-rated drivers alongside the pros.',
    spot: ['Green number panel', 'Mixed in on track with GTD Pro — they often race each other for position', 'Pace varies a lot depending on which driver is in the car'],
    rolexCount: 23,
    pace: 85,
  },
]

export const classById = (id: ClassId) => CLASSES.find((c) => c.id === id)!

export interface Entry {
  num: string
  cls: ClassId
  team: string
  car: string
  drivers: string[]
  note?: string
}

// Preliminary entry list for round 1, the 2027 Rolex 24 (61 cars: 9 GTP, 14 LMP2, 15 GTD Pro, 23 GTD).
// Only entries confirmed in coverage are listed; "TBA" = seat not announced.
export const ENTRIES: Entry[] = [
  // GTP
  { num: '5', cls: 'GTP', team: 'JDC-Miller MotorSports', car: 'Porsche 963', drivers: ['Sébastien Bourdais', 'Pietro Fittipaldi', 'Enzo Trulli', 'Bryce Aron'], note: 'Privateer Porsche' },
  { num: '6', cls: 'GTP', team: 'Porsche Penske Motorsport', car: 'Porsche 963', drivers: ['Kevin Estre', 'Laurin Heinrich', 'Laurens Vanthoor'], note: 'Won the 2026 season finale at Petit Le Mans' },
  { num: '7', cls: 'GTP', team: 'Porsche Penske Motorsport', car: 'Porsche 963', drivers: ['Felipe Nasr', 'Julien Andlauer', 'TBA'], note: 'Nasr is chasing a record fourth straight overall Rolex 24 win' },
  { num: '10', cls: 'GTP', team: 'Cadillac Wayne Taylor Racing', car: 'Cadillac V-Series.R', drivers: ['Ricky Taylor', 'Filipe Albuquerque', 'Will Stevens'], note: 'Chasing a first overall win since 2021' },
  { num: '40', cls: 'GTP', team: 'Cadillac Wayne Taylor Racing', car: 'Cadillac V-Series.R', drivers: ['TBA'], note: 'Second WTR car — number and lineup not confirmed' },
  { num: '23', cls: 'GTP', team: 'Aston Martin THOR Team', car: 'Aston Martin Valkyrie', drivers: ['Ross Gunn', 'Roman De Angelis', 'Alex Riberas'], note: 'The only non-hybrid: a screaming V12' },
  { num: '24', cls: 'GTP', team: 'BMW M Team WRT', car: 'BMW M Hybrid V8', drivers: ['Dan Harper', 'Dries Vanthoor', 'Kevin Magnussen', 'Raffaele Marciello'], note: 'Ex-F1 driver Magnussen' },
  { num: '25', cls: 'GTP', team: 'BMW M Team WRT', car: 'BMW M Hybrid V8', drivers: ['Marco Wittmann', 'Sheldon van der Linde', 'Robin Frijns'] },
  { num: '31', cls: 'GTP', team: 'Cadillac Whelen', car: 'Cadillac V-Series.R', drivers: ['Jack Aitken', 'Earl Bamber', 'Frederik Vesti', 'Luke Browning'], note: 'Aitken is the reigning GTP champion' },

  // LMP2 (all ORECA 07-Gibson)
  { num: '04', cls: 'LMP2', team: 'CrowdStrike Racing by APR', car: 'ORECA 07-Gibson', drivers: ['George Kurtz', 'Alex Quinn', 'TBA'], note: 'Kurtz & Quinn are the reigning LMP2 champions' },
  { num: '2', cls: 'LMP2', team: 'United Autosports USA', car: 'ORECA 07-Gibson', drivers: ['Phil Fayer', 'Mikkel Jensen', 'Hunter McElrea', 'Ben Hanley'] },
  { num: '22', cls: 'LMP2', team: 'United Autosports USA', car: 'ORECA 07-Gibson', drivers: ['Nick Boulle', 'Paul Di Resta', 'Ian Aguilera', 'Doriane Pin'], note: 'Ex-F1 driver Di Resta' },
  { num: '8', cls: 'LMP2', team: 'Tower Motorsports', car: 'ORECA 07-Gibson', drivers: ['Renger van der Zande', 'Tristan Vautier', 'TBA'] },
  { num: '9', cls: 'LMP2', team: 'Proton Competition', car: 'ORECA 07-Gibson', drivers: ['TBA'] },
  { num: '11', cls: 'LMP2', team: 'Shopify Rebellion by TDS', car: 'ORECA 07-Gibson', drivers: ['Tobi Lütke', 'TBA'], note: 'Lütke is the Shopify CEO' },
  { num: '29', cls: 'LMP2', team: 'Shopify Rebellion by TDS', car: 'ORECA 07-Gibson', drivers: ['Tom Blomqvist', 'David Heinemeier Hansson', 'TBA'] },
  { num: '18', cls: 'LMP2', team: 'Era Motorsport', car: 'ORECA 07-Gibson', drivers: ['Ben Keating', 'Ryan Dalziel', 'TBA'] },
  { num: '37', cls: 'LMP2', team: 'Intersport Racing', car: 'ORECA 07-Gibson', drivers: ['TBA'] },
  { num: '43', cls: 'LMP2', team: 'Inter Europol Competition', car: 'ORECA 07-Gibson', drivers: ['TBA'] },
  { num: '343', cls: 'LMP2', team: 'Inter Europol Competition', car: 'ORECA 07-Gibson', drivers: ['TBA'] },
  { num: '52', cls: 'LMP2', team: 'Bryan Herta Autosport with PR1 Mathiasen', car: 'ORECA 07-Gibson', drivers: ['Callum Ilott', 'TBA'] },
  { num: '73', cls: 'LMP2', team: 'Unconventional Racing', car: 'ORECA 07-Gibson', drivers: ['Ferdinand Habsburg', 'TBA'] },
  { num: '99', cls: 'LMP2', team: 'AO Racing', car: 'ORECA 07-Gibson', drivers: ['Connor Zilisch', 'TBA'], note: 'NASCAR Cup driver Zilisch won LMP2 here in 2024' },

  // GTD Pro
  { num: '03', cls: 'GTDPRO', team: 'Verstappen Racing (run by Lone Star Racing)', car: 'Mercedes-AMG GT3', drivers: ['Max Verstappen', 'Jules Gounon', 'Daniel Juncadella'], note: 'One-off entry: four-time F1 champion Verstappen makes his Rolex 24 debut' },
  { num: '3', cls: 'GTDPRO', team: 'Corvette Racing by Pratt Miller', car: 'Corvette Z06 GT3.R', drivers: ['Antonio García', 'Alexander Sims', 'Charlie Eastwood'] },
  { num: '4', cls: 'GTDPRO', team: 'Corvette Racing by Pratt Miller', car: 'Corvette Z06 GT3.R', drivers: ['Tommy Milner', 'Nicky Catsburg', 'Nico Varrone'] },
  { num: '14', cls: 'GTDPRO', team: 'Gazoo Racing with Vasser Sullivan', car: 'Toyota GR GT3', drivers: ['Jack Hawksworth', 'Ben Barnicoat', 'Kyle Kirkwood'], note: 'IndyCar race-winner Kirkwood' },
  { num: '21', cls: 'GTDPRO', team: 'AF Corse USA', car: 'Ferrari 296 GT3', drivers: ['Simon Mann', 'Alec Udell', 'Tommaso Mosca', 'Alessio Rovera'] },
  { num: '033', cls: 'GTDPRO', team: 'Triarsi Competizione', car: 'Ferrari 296 GT3', drivers: ['Davide Rigon', 'Daniel Serra', 'Alessandro Pier Guidi', 'TBA'] },
  { num: '46', cls: 'GTDPRO', team: 'Hanley Motorsports', car: 'BMW M4 GT3 EVO', drivers: ['Neil Verhagen', 'Connor De Phillippi', 'Max Hesse', 'Jordan Pepper'], note: 'De Phillippi & Verhagen are the reigning GTD Pro champions' },
  { num: '63', cls: 'GTDPRO', team: 'TR3 Racing', car: 'Lamborghini Temerario GT3', drivers: ['Marcus Ericsson', 'Daniel Morad', 'Hampus Ericsson', 'TBA'], note: 'Ex-F1 driver and Indy 500 winner Marcus Ericsson' },
  { num: '64', cls: 'GTDPRO', team: 'Ford Racing', car: 'Ford Mustang GT3', drivers: ['Ben Barker', 'Dennis Olsen', 'Mike Rockenfeller'] },
  { num: '65', cls: 'GTDPRO', team: 'Ford Racing', car: 'Ford Mustang GT3', drivers: ['Christopher Mies', 'Frédéric Vervisch', 'Sebastian Priaulx'] },
  { num: '69', cls: 'GTDPRO', team: 'Bartone Bros by GetSpeed', car: 'Mercedes-AMG GT3', drivers: ['Anthony Bartone', 'Maximilian Götz', 'Maxime Martin', 'Fabian Schiller'] },
  { num: '75', cls: 'GTDPRO', team: '75 Express', car: 'Mercedes-AMG GT3', drivers: ['Kenny Habul', 'Matteo Cairoli', 'Maro Engel', 'Mikaël Grenier'] },
  { num: '77', cls: 'GTDPRO', team: 'AO Racing', car: 'Porsche 911 GT3 R', drivers: ['TBA'], note: 'The fan-favourite "Rexy" dinosaur Porsche' },
  { num: '911', cls: 'GTDPRO', team: 'Manthey', car: 'Porsche 911 GT3 R', drivers: ['TBA'] },

  // GTD
  { num: '27', cls: 'GTD', team: 'Heart of Racing Team', car: 'Aston Martin Vantage GT3 Evo', drivers: ['TBA'] },
  { num: '44', cls: 'GTD', team: 'Magnus Racing', car: 'Aston Martin Vantage GT3 Evo', drivers: ['John Potter', 'Spencer Pumpelly', 'Mario Farnbacher', 'Harry Tincknell'] },
  { num: '57', cls: 'GTD', team: 'Winward Racing', car: 'Mercedes-AMG GT3', drivers: ['Russell Ward', 'Philip Ellis', 'TBA'], note: 'Ward & Ellis have won three straight GTD titles' },
  { num: '96', cls: 'GTD', team: 'Turner Motorsport', car: 'BMW M4 GT3 EVO', drivers: ['Jake Walker', 'Robby Foley', 'Jens Klingmann', 'TBA'] },
  { num: '120', cls: 'GTD', team: 'Wright Motorsports', car: 'Porsche 911 GT3 R', drivers: ['TBA'], note: 'Car number reported as 120 or 72' },
  { num: '—', cls: 'GTD', team: 'RLL Team McLaren', car: 'McLaren 720S GT3 EVO', drivers: ['TBA'], note: 'Moved down from GTD Pro; the only McLaren' },
  { num: '—', cls: 'GTD', team: 'Gradient Racing', car: 'Ford Mustang GT3', drivers: ['TBA'] },
  { num: '—', cls: 'GTD', team: '13 Autosport', car: 'Corvette Z06 GT3.R', drivers: ['TBA'] },
  { num: '—', cls: 'GTD', team: 'Conquest Racing', car: 'Ferrari 296 GT3', drivers: ['TBA'] },
]

export interface Round {
  n: number
  name: string
  track: string
  where: string
  date: string // race day, ISO
  dates: string // display
  length: string
  classes: ClassId[]
  endurance: boolean
  start?: string // green flag, ISO with offset, when published
  end?: string
  note?: string
}

const ALL: ClassId[] = ['GTP', 'LMP2', 'GTDPRO', 'GTD']

export const ROUNDS: Round[] = [
  { n: 1, name: 'Rolex 24 At Daytona', track: 'Daytona International Speedway', where: 'Daytona Beach, FL', date: '2027-01-30', dates: 'Jan 28–31', length: '24 hours', classes: ALL, endurance: true, start: '2027-01-30T13:40:00-05:00', end: '2027-01-31T13:40:00-05:00', note: '65th running. Green flag Sat 1:40 pm ET.' },
  { n: 2, name: 'Mobil 1 Twelve Hours of Sebring', track: 'Sebring International Raceway', where: 'Sebring, FL', date: '2027-03-20', dates: 'Mar 17–20', length: '12 hours', classes: ALL, endurance: true, note: '75th running. Famously bumpy old airfield.' },
  { n: 3, name: 'Acura Grand Prix of Long Beach', track: 'Long Beach street circuit', where: 'Long Beach, CA', date: '2027-04-17', dates: 'Apr 16–17', length: '100 minutes', classes: ['GTP', 'GTD'], endurance: false, note: 'Shortest race of the year, on city streets.' },
  { n: 4, name: 'Monterey SportsCar Championship', track: 'WeatherTech Raceway Laguna Seca', where: 'Monterey, CA', date: '2027-05-02', dates: 'Apr 30–May 2', length: '2 h 40 min', classes: ['GTP', 'GTDPRO', 'GTD'], endurance: false, note: 'Home of the Corkscrew.' },
  { n: 5, name: 'Chevrolet Detroit Grand Prix', track: 'Detroit street circuit', where: 'Detroit, MI', date: '2027-06-05', dates: 'Jun 4–5', length: '100 minutes', classes: ['GTP', 'GTDPRO'], endurance: false },
  { n: 6, name: "Sahlen's Six Hours of The Glen", track: 'Watkins Glen International', where: 'Watkins Glen, NY', date: '2027-06-27', dates: 'Jun 24–27', length: '6 hours', classes: ALL, endurance: true },
  { n: 7, name: 'Chevrolet Grand Prix', track: 'Canadian Tire Motorsport Park', where: 'Bowmanville, ON', date: '2027-07-11', dates: 'Jul 9–11', length: '2 h 40 min', classes: ['LMP2', 'GTDPRO', 'GTD'], endurance: false, note: 'No GTP — LMP2 races for the overall win.' },
  { n: 8, name: 'Motul SportsCar Endurance Grand Prix', track: 'Road America', where: 'Elkhart Lake, WI', date: '2027-08-01', dates: 'Jul 29–Aug 1', length: '6 hours', classes: ALL, endurance: true, note: 'Some sources say this moved a week later to Aug 8 — check imsa.com.' },
  { n: 9, name: 'Michelin GT Challenge at VIR', track: 'Virginia International Raceway', where: 'Alton, VA', date: '2027-08-22', dates: 'Aug 20–22', length: '2 h 40 min', classes: ['GTDPRO', 'GTD'], endurance: false, note: 'GT cars only — a GTD Pro car wins overall.' },
  { n: 10, name: 'TireRack.com Battle on the Bricks', track: 'Indianapolis Motor Speedway', where: 'Indianapolis, IN', date: '2027-09-19', dates: 'Sep 17–19', length: '2 h 40 min', classes: ALL, endurance: false },
  { n: 11, name: 'Motul Petit Le Mans', track: 'Michelin Raceway Road Atlanta', where: 'Braselton, GA', date: '2027-10-09', dates: 'Oct 6–9', length: '10 hours', classes: ALL, endurance: true, note: '30th running. Season finale, finishing in the dark.' },
]

export interface KeyDate {
  when: string
  date: string // ISO, for "past" styling
  what: string
  detail?: string
}

// Session schedule for the next event. Replace as each race weekend approaches.
export const NEXT_EVENT_DATES: KeyDate[] = [
  { when: 'Jan 22–24', date: '2027-01-24', what: 'Roar Before the Rolex 24', detail: 'Three days of official testing at Daytona. First real look at who is quick.' },
  { when: 'Thu Jan 28', date: '2027-01-28', what: 'Practice and qualifying begin', detail: 'Race-week sessions run Thursday and Friday. Session times not yet published.' },
  { when: 'Sat Jan 30 · 1:00 pm ET', date: '2027-01-30', what: 'Pre-race show', detail: 'NBC and Peacock.' },
  { when: 'Sat Jan 30 · 1:40 pm ET', date: '2027-01-30', what: 'Green flag', detail: '61 cars, four classes, 24 hours.' },
  { when: 'Sun Jan 31 · 1:40 pm ET', date: '2027-01-31', what: 'Checkered flag', detail: 'Class winners each get a Rolex Daytona watch.' },
]

export interface Storyline {
  title: string
  cls?: ClassId
  text: string
}

export const STORYLINES: Storyline[] = [
  { title: 'Acura is gone from GTP', cls: 'GTP', text: 'Acura left the top class after 2026, taking Meyer Shank Racing with it. GTP is now Porsche, Cadillac, BMW and Aston Martin, with nine cars at Daytona.' },
  { title: 'Can anyone stop Porsche Penske at Daytona?', cls: 'GTP', text: 'Felipe Nasr is going for a record fourth straight overall Rolex 24 win, and Porsche won the 2026 finale at Petit Le Mans.' },
  { title: 'Cadillac defends the title', cls: 'GTP', text: 'Jack Aitken won the 2026 GTP drivers\' championship in the #31 Whelen Cadillac. Wayne Taylor Racing is chasing its first overall Daytona win since 2021.' },
  { title: 'A record-equalling GTD Pro field', cls: 'GTDPRO', text: 'Fifteen cars at Daytona, with Corvette, Ford, Porsche, BMW, Ferrari, Lamborghini, Mercedes-AMG and Toyota all represented. Reigning champions De Phillippi and Verhagen return in the #46 BMW.' },
  { title: 'New GT3 machinery', cls: 'GTDPRO', text: 'The Toyota GR GT3 (Vasser Sullivan) and Lamborghini Temerario GT3 (TR3 Racing) are on the entry list in place of the Lexus RC F and Huracán.' },
  { title: 'Big names at the opener', text: 'Max Verstappen makes his Rolex 24 debut in a GTD Pro Mercedes. Also entered: Kevin Magnussen (BMW GTP), Marcus Ericsson (Lamborghini), Kyle Kirkwood (Toyota), Connor Zilisch (LMP2) and Sébastien Bourdais (JDC-Miller Porsche).' },
  { title: 'Winward going for four in a row', cls: 'GTD', text: 'Russell Ward and Philip Ellis have won three straight GTD titles in the #57 Mercedes-AMG.' },
  { title: 'Less testing for everyone', text: 'IMSA cut private testing sharply for 2027, especially in GTP and GTD Pro. Expect the official tests and early races to matter more.' },
]

export interface Lesson {
  id: string
  title: string
  mins: number
  summary: string
  body: { h?: string; p?: string; list?: string[] }[]
  takeaway: string
}

export const LESSONS: Lesson[] = [
  {
    id: 'big-picture',
    title: 'Several races on one track',
    mins: 2,
    summary: 'The one idea that makes IMSA click.',
    body: [
      { p: 'The thing that makes IMSA confusing is also the whole point: several different kinds of car race on the same track at the same time, but each only competes against its own kind. These groups are called classes.' },
      { p: 'So an IMSA race is really up to four races happening at once. There is an overall winner (the first car across the line, normally a GTP car) and a winner in each class. A class win is a real win: it has its own podium, trophy and championship points.' },
      { p: 'Because the fast prototypes are constantly lapping the slower GT cars, traffic is a core skill. A prototype driver gains or loses seconds depending on where they catch GT cars; a GT driver has to race their rivals while being overtaken every few minutes.' },
      { h: 'How to watch it' },
      { p: "Don't try to follow every car. Pick one class, learn the handful of cars in it, and treat everything else as moving scenery. Add a second class once that feels comfortable. Starring cars on the Grid tab is a good way to choose who to follow." },
    ],
    takeaway: 'One track, several separate races. Follow one class at a time.',
  },
  {
    id: 'classes',
    title: 'The four classes',
    mins: 3,
    summary: 'GTP, LMP2, GTD Pro and GTD in plain English.',
    body: [
      { p: 'There are two families of car, and each family has a "pro" class and a "pro-am" class.' },
      { h: 'Prototypes — built only for racing' },
      { list: [
        'GTP: the top class. Hybrid prototypes built by Porsche, Cadillac, BMW and Aston Martin. All pro drivers. This is the fight for the overall win.',
        'LMP2: one step down. Everyone has the identical ORECA car, and every lineup must include an amateur (Bronze) driver.',
      ] },
      { h: 'GT cars — based on road cars' },
      { list: [
        'GTD Pro: GT3 cars with all-professional lineups.',
        'GTD: the exact same GT3 cars, but lineups must include amateur-rated drivers.',
      ] },
      { p: 'The cars in GTD Pro and GTD are the same and lap at nearly the same pace, so they are often fighting each other on track even though they score separately.' },
      { p: 'Not every class goes to every race. The Season tab shows who races where.' },
    ],
    takeaway: 'Two prototype classes, two GT classes. In each pair, one is all-pro and one mixes pros with amateurs.',
  },
  {
    id: 'spotting',
    title: 'Telling the cars apart',
    mins: 2,
    summary: 'Number panel colours and position lights.',
    body: [
      { p: 'Every car carries a coloured number panel that tells you its class instantly:' },
      { list: ['GTP — black', 'LMP2 — blue', 'GTD Pro — red', 'GTD — green'] },
      { p: 'The TV timing tower uses the same colours, and the broadcast will usually show one class at a time on the leaderboard.' },
      { h: 'Position lights' },
      { p: 'Each car has an LED panel on its side showing its current position in class. At night this is the easiest way to see who is running where — a red-panel car showing "1" is the GTD Pro leader.' },
      { h: 'Shape' },
      { p: 'Prototypes are low, wide, closed-cockpit cars with a fin down the back. GT cars look like a Porsche 911, Corvette or Mustang with a wing.' },
    ],
    takeaway: 'Black, blue, red, green = GTP, LMP2, GTD Pro, GTD.',
  },
  {
    id: 'drivers',
    title: 'Drivers, ratings and sharing a car',
    mins: 3,
    summary: 'Why there are several names on every car.',
    body: [
      { p: 'IMSA cars are shared. In the shorter races two drivers split the car; in the long endurance races a third and sometimes fourth driver is added. That is why the same car has a different lineup at Daytona than at Long Beach.' },
      { h: 'Driver ratings' },
      { p: 'The FIA rates every driver by career record: Platinum and Gold are professionals; Silver and Bronze are amateurs or young up-and-comers. Classes use these ratings to shape lineups:' },
      { list: [
        'GTP and GTD Pro: no restrictions — effectively all pros.',
        'LMP2: must include a Bronze driver.',
        'GTD: must include Bronze or Silver drivers.',
      ] },
      { h: 'Drive time' },
      { p: 'Rules stop a team from just leaving its fastest driver in. Each driver must complete a minimum amount of driving to score points, and nobody may drive more than a set maximum in any rolling window. In the pro-am classes, when the team chooses to run its amateur is a big part of the strategy.' },
      { p: 'A "stint" is one run between pit stops — roughly a tank of fuel, 45–60 minutes. Drivers typically do one to three stints before handing over.' },
    ],
    takeaway: 'Cars are shared. Ratings (Platinum → Bronze) decide who can drive in which class.',
  },
  {
    id: 'bop',
    title: 'Balance of Performance',
    mins: 2,
    summary: 'How a Mustang, a 911 and a Ferrari end up racing each other.',
    body: [
      { p: 'A front-engined V8 Mustang and a mid-engined turbo Ferrari are very different cars. To make them race fairly, IMSA adjusts each model\'s weight, power and fuel capacity. This is Balance of Performance, or BoP.' },
      { p: 'It applies to GTP and to the GT classes (LMP2 cars are identical, so it is not needed). IMSA sets the BoP before each event and can adjust it between races.' },
      { p: 'You will hear BoP mentioned constantly — usually by a team that thinks theirs is unfair. It also creates "sandbagging" suspicion: teams are accused of hiding their true pace in testing so they don\'t get slowed down before the race.' },
    ],
    takeaway: 'BoP = IMSA tuning weight and power so different cars are evenly matched. Expect complaints.',
  },
  {
    id: 'race-flow',
    title: 'Sprint races and endurance races',
    mins: 3,
    summary: 'A 100-minute race and a 24-hour race are different sports.',
    body: [
      { p: 'IMSA races range from 100 minutes to 24 hours, and the length changes how they are raced.' },
      { h: 'Sprints (100 minutes to 2 h 40 min)' },
      { p: 'Two drivers, one or two pit stops, and track position is everything. Qualifying matters, the single driver change is a key moment, and one badly timed caution can decide the result. Long Beach, Detroit, Laguna Seca, Mosport, VIR and Indianapolis are sprints.' },
      { h: 'Endurance races (6 to 24 hours)' },
      { p: 'These are rarely won early but are often lost early. The standard approach is to keep the car clean, stay on the lead lap, and be in position to fight in the last hour or two, when it turns into a sprint among whoever is left.' },
      { list: [
        'Daytona (24h): about 13 hours of darkness in January. Most mistakes happen at night.',
        'Sebring (12h): brutally bumpy; it breaks cars. Finishes in the dark.',
        'Watkins Glen and Road America (6h): fast, flowing circuits.',
        'Petit Le Mans (10h): the finale at Road Atlanta, narrow and busy, ending at night.',
      ] },
      { h: 'Pit stops' },
      { p: 'Cars stop roughly every 45–60 minutes for fuel, and take tyres and a new driver as needed. Teams often "double-stint" tyres to save time. Over a long race, pit crew speed adds up to real track position.' },
    ],
    takeaway: 'Sprints are about track position. Endurance races are about surviving, then sprinting at the end.',
  },
  {
    id: 'cautions',
    title: 'Yellows, wave-bys and staying on the lead lap',
    mins: 3,
    summary: 'Why the gaps keep resetting.',
    body: [
      { p: 'When there is a crash or a stopped car, IMSA calls a full course yellow: a safety car comes out, everyone slows and bunches up behind it. This erases the gaps — a one-minute lead becomes nothing.' },
      { p: 'That is why IMSA racing stays close. In a long race the real aim is simply to be on the lead lap of your class when the last caution comes.' },
      { h: 'Wave-by (pass-around)' },
      { p: 'During a yellow, cars that are trapped a lap down because of where the safety car picked up the field can be waved around to get their lap back. This is how a car that had a bad first half can be back in contention by the end.' },
      { h: 'Pit strategy under yellow' },
      { p: 'Pitting under yellow costs far less time than pitting at racing speed, so a caution at the right moment is a gift and at the wrong moment (just after you stopped) is a penalty. A lot of what looks like luck is teams gambling on when the next yellow will fall.' },
      { h: 'Penalties' },
      { p: 'The common ones are a drive-through (drive down pit lane at the limit without stopping) or a stop-and-hold, for things like contact, pit lane speeding or pit stop errors.' },
    ],
    takeaway: 'Yellows bunch the field back up. Being on the lead lap late is what counts.',
  },
  {
    id: 'points',
    title: 'Championships and the Endurance Cup',
    mins: 2,
    summary: 'What everyone is actually racing for.',
    body: [
      { p: 'The IMSA WeatherTech SportsCar Championship runs 11 rounds from January to October. Each class has its own drivers\', teams\' and manufacturers\' titles.' },
      { p: 'Points are big numbers: 350 for a class win, 320 for second, 300 for third and so on down, plus smaller points for qualifying. Because not every class races at every round, each class has a different number of scoring races.' },
      { h: 'Michelin Endurance Cup' },
      { p: 'The five long races — Daytona (24h), Sebring (12h), Watkins Glen (6h), Road America (6h) and Petit Le Mans (10h) — also form a championship within the championship. Points are handed out at set intervals during each race, not just at the end (at Daytona: 6, 12, 18 and 24 hours). That is why you see cars racing hard for position at seemingly random moments.' },
      { h: 'Full-season and one-off entries' },
      { p: 'Some cars run every round; others only do the endurance races or a single event. The big races, Daytona above all, attract guest drivers from F1, IndyCar and NASCAR, so the grid there is larger than at a typical round.' },
    ],
    takeaway: 'Eleven rounds, separate titles per class, plus an Endurance Cup across the five long races.',
  },
  {
    id: 'watch',
    title: 'How to watch',
    mins: 2,
    summary: 'TV, streaming and the second-screen setup.',
    body: [
      { h: 'In the US' },
      { list: [
        'Peacock streams every race flag to flag, plus qualifying.',
        'NBC and its channels carry selected races or portions of them on TV. For the Rolex 24 that is a pre-race show and 5½ hours of the race on NBC.',
      ] },
      { h: 'Outside the US' },
      { p: "Most international viewers can watch live on IMSA's official YouTube channel and IMSA.tv." },
      { h: 'Second screen' },
      { list: [
        'IMSA live timing (imsa.com/scoring) shows every car\'s position, gap, last lap and who is driving. Filter it to one class.',
        'IMSA Radio is free commentary for every session and is excellent at explaining what is going on.',
        'In-car cameras stream on IMSA\'s platforms during races.',
      ] },
      { h: 'Watching a long race' },
      { p: 'Nobody watches all of a 12 or 24-hour race. Watch the start, check in every few hours, and be back for the final two or three hours. That is where it is decided.' },
    ],
    takeaway: 'Peacock for all of it, live timing on your phone, IMSA Radio for context.',
  },
  {
    id: 'who',
    title: "Who's who in 2027",
    mins: 3,
    summary: 'The manufacturers, teams and names worth knowing.',
    body: [
      { h: 'GTP' },
      { list: [
        'Porsche 963 — Porsche Penske Motorsport (#6, #7), the benchmark team, plus privateer JDC-Miller (#5).',
        'Cadillac V-Series.R — Whelen/Action Express (#31, the reigning champions) and Wayne Taylor Racing (#10 and a second car).',
        'BMW M Hybrid V8 — BMW M Team WRT (#24, #25).',
        'Aston Martin Valkyrie — THOR Team (#23). The one with the V12 you can hear from the car park.',
      ] },
      { h: 'LMP2' },
      { p: 'Same car for all, so learn the teams: CrowdStrike Racing by APR (reigning champions), United Autosports, AO Racing, Tower, Era, TDS, Inter Europol.' },
      { h: 'GTD Pro and GTD' },
      { list: [
        'Corvette Racing by Pratt Miller (#3, #4) and Ford Racing (#64, #65): the American factory rivalry.',
        'BMW (#46, reigning GTD Pro champions), Porsche (AO Racing\'s "Rexy" #77, Manthey #911), Ferrari (AF Corse, Triarsi), Mercedes-AMG, Lamborghini, Toyota, Aston Martin, McLaren.',
        'In GTD, Winward Racing\'s #57 Mercedes has won three titles in a row.',
      ] },
      { h: 'Guest stars' },
      { p: 'The endurance races pull in drivers from other series. At the 2027 Rolex 24 that includes Max Verstappen (GTD Pro Mercedes), Kevin Magnussen, Marcus Ericsson, Kyle Kirkwood and Connor Zilisch.' },
    ],
    takeaway: 'Four GTP manufacturers, one LMP2 car, and nearly every sports car brand in GT.',
  },
]

export interface Term {
  term: string
  def: string
}

export const GLOSSARY: Term[] = [
  { term: 'BoP', def: 'Balance of Performance. IMSA adjusts weight, power and fuel for each car model so different designs race evenly.' },
  { term: 'Stint', def: 'One run between pit stops — roughly a tank of fuel, 45–60 minutes at Daytona.' },
  { term: 'Double stint', def: 'Staying on the same tyres (or the same driver staying in) for two stints in a row to save time in the pits.' },
  { term: 'Full course yellow (FCY)', def: 'A caution period. The safety car leads the field at reduced speed while an incident is cleared.' },
  { term: 'Wave-by / pass-around', def: 'Under yellow, cars caught a lap down by the safety car\'s position are waved past it to regain their lap.' },
  { term: 'Lead lap', def: 'Being on the same lap as your class leader. If you are on the lead lap, one yellow can put you right back in the fight.' },
  { term: 'Drive-through', def: 'A penalty: the car must drive through pit lane at the speed limit without stopping.' },
  { term: 'LMDh', def: 'The rule set most GTP cars are built to: a manufacturer body and engine on a shared chassis with a spec hybrid system. Porsche, Cadillac, BMW.' },
  { term: 'LMH / Hypercar', def: 'The other rule set allowed in GTP, with more design freedom. The Aston Martin Valkyrie is the only one in IMSA.' },
  { term: 'GT3', def: 'The global rulebook for race cars based on road-going sports cars. GTD Pro and GTD both use GT3 cars.' },
  { term: 'Pro-Am', def: 'A lineup mixing professional and amateur drivers. Required in LMP2 and GTD.' },
  { term: 'Platinum / Gold / Silver / Bronze', def: 'FIA driver ratings from top professional (Platinum) to amateur (Bronze).' },
  { term: 'Michelin Endurance Cup', def: 'A sub-championship across the five long races, with points awarded at intervals during each race.' },
  { term: 'Roar Before the 24', def: 'The official test at Daytona the weekend before race week.' },
  { term: 'Bus Stop / Le Mans Chicane', def: 'The fast chicane on Daytona\'s back straight. A classic place for mistakes, especially at night.' },
  { term: 'The banking', def: 'The steeply tilted oval corners (31°) that the road course uses. Cars are flat-out here for long stretches.' },
  { term: 'Slipstream / draft', def: 'Following closely to reduce drag and gain speed. Very powerful on Daytona\'s long banked straights.' },
  { term: 'Factory team / privateer', def: 'A factory team is run or funded by the manufacturer; a privateer buys the car and runs it independently.' },
  { term: 'Overall vs class win', def: 'Overall = first car across the line (a GTP). Class win = first in your own category. Both are celebrated.' },
  { term: 'Energy / virtual tank', def: 'GTP cars are limited by total energy used per stint rather than just litres of fuel, which keeps different powertrains comparable.' },
]

export interface Question {
  q: string
  options: string[]
  answer: number
  why: string
}

export const QUIZ: Question[] = [
  { q: 'Which class fights for the overall win?', options: ['GTP', 'LMP2', 'GTD Pro', 'Any of them'], answer: 0, why: 'GTP cars are the fastest; the overall winner normally comes from this class.' },
  { q: 'What colour is a GTD Pro number panel?', options: ['Black', 'Blue', 'Red', 'Green'], answer: 2, why: 'Black = GTP, blue = LMP2, red = GTD Pro, green = GTD.' },
  { q: 'What is the difference between GTD Pro and GTD?', options: ['GTD Pro cars have more power', 'The driver lineups — the cars are the same', 'GTD cars are older models', 'GTD Pro uses different tyres'], answer: 1, why: 'Both use identical GT3 cars. GTD requires amateur-rated drivers in the lineup; GTD Pro does not.' },
  { q: 'Every LMP2 car is…', options: ['A hybrid', 'The same ORECA chassis and Gibson engine', 'Built by a different manufacturer', 'A GT3 car'], answer: 1, why: 'LMP2 is a spec class, so teams and drivers make the difference.' },
  { q: 'What does BoP do?', options: ['Penalises the race winner', 'Sets the starting grid', 'Equalises different car models using weight and power', 'Limits pit stops'], answer: 2, why: 'Balance of Performance is how a Mustang, a 911 and a Ferrari can race closely.' },
  { q: 'Why does a full course yellow matter so much?', options: ['It ends the race', 'It bunches the field and erases gaps', 'It gives bonus points', 'Cars must change drivers'], answer: 1, why: 'Everyone closes up behind the safety car, so a big lead disappears.' },
  { q: 'Which of these is NOT a Michelin Endurance Cup race?', options: ['Sebring', 'Long Beach', 'Watkins Glen', 'Petit Le Mans'], answer: 1, why: 'Long Beach is a 100-minute sprint. The Cup is Daytona, Sebring, Watkins Glen, Road America and Petit Le Mans.' },
  { q: 'When can a GTD Pro car win a race overall?', options: ['Never', 'When it rains', 'At rounds with no prototypes, like VIR', 'At Daytona'], answer: 2, why: 'VIR is GT-only, so the first car home is a GTD Pro or GTD car.' },
  { q: 'Which GTP car is NOT a hybrid?', options: ['Porsche 963', 'Cadillac V-Series.R', 'BMW M Hybrid V8', 'Aston Martin Valkyrie'], answer: 3, why: 'The Valkyrie is an LMH car with a naturally aspirated V12 and no hybrid system.' },
  { q: 'What is a "stint"?', options: ['A penalty', 'One run between pit stops', 'A qualifying lap', 'A driver rating'], answer: 1, why: 'Roughly one tank of fuel, about 45–60 minutes.' },
  { q: 'Which class must include a Bronze-rated driver?', options: ['GTP', 'LMP2', 'GTD Pro', 'None'], answer: 1, why: 'LMP2 is pro-am. GTD also requires amateur-rated (Bronze or Silver) drivers.' },
  { q: 'How many rounds are in the 2027 season?', options: ['8', '11', '16', '24'], answer: 1, why: 'Eleven, from Daytona in January to Petit Le Mans in October.' },
]

export const DATA_NOTES = [
  'The entry list is for the season-opening Rolex 24, and is preliminary and partial: 61 cars are entered, but only entries I could confirm from coverage are listed. Several GTD cars and one GTD Pro car are missing, and many seats are still TBA.',
  'Race-week practice and qualifying times had not been published when this was compiled.',
  'The Road America date may have moved from Aug 1 to Aug 8.',
  'Drive-time limits and some procedural rules are described in general terms; IMSA publishes the exact numbers in the event regulations.',
]
