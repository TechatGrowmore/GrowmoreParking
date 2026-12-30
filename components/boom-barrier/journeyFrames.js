// Boom barrier journey data, shared by the page (server) and the scrollytelling (client).

// Sample vehicle used throughout the journey and the log (illustrative data).
export const PLATE = 'MH 02 GP 1408'

// One frame per step, in real-world order: entry → parked → exit.
// objectPosition is used on desktop; mobilePosition keeps the subject in view on portrait phones.
export const FRAMES = [
  {
    key: 'approach',
    step: 'Entry',
    title: 'Vehicle arrives at the gate.',
    line: 'The car stops at the entry lane. The barrier stays closed until the vehicle is checked.',
    image: '/boom-barrier/journey/b1-approach.webp',
    alt: 'White SUV approaching a closed boom barrier at a corporate campus entry lane',
    objectPosition: '55% 50%',
    mobilePosition: '50% 50%',
  },
  {
    key: 'scan',
    step: 'Entry',
    title: 'Number plate read in under a second.',
    line: 'The ANPR camera captures the plate and checks it against the site’s access list.',
    image: '/boom-barrier/journey/b2-scan.webp',
    alt: 'ANPR camera reading the front number plate of a car stopped at the barrier',
    objectPosition: '45% 50%',
    mobilePosition: '70% 50%',
  },
  {
    key: 'verified',
    step: 'Entry',
    title: 'Vehicle verified.',
    line: 'A registered vehicle is confirmed, the signal turns green and the barrier starts to lift.',
    image: '/boom-barrier/journey/b3-verified.webp',
    alt: 'Barrier signal turned green as the arm begins to lift for a verified car',
    objectPosition: '55% 50%',
    mobilePosition: '58% 50%',
  },
  {
    key: 'open',
    step: 'Entry',
    title: 'Gate opens. Entry logged.',
    line: 'The arm opens in 1.5 seconds and the entry time is recorded automatically.',
    image: '/boom-barrier/journey/b4-gate-open.webp',
    alt: 'Boom barrier arm fully raised as the car drives into the campus',
    objectPosition: '55% 50%',
    mobilePosition: '42% 50%',
  },
  {
    key: 'parked',
    step: 'On site',
    title: 'Parked inside.',
    line: 'Time on site is tracked against the entry record while the car is parked.',
    image: '/boom-barrier/journey/b5-parked.webp',
    alt: 'The same car parked in a marked bay in the campus basement car park',
    objectPosition: '50% 50%',
    mobilePosition: '58% 50%',
  },
  {
    key: 'exit-scan',
    step: 'Exit',
    title: 'Read again at the exit.',
    line: 'The exit camera matches the plate to its entry record. No ticket or card needed.',
    image: '/boom-barrier/journey/b6-exit-approach.webp',
    alt: 'Car approaching the closed exit barrier with an ANPR camera facing it',
    objectPosition: '55% 50%',
    mobilePosition: '70% 50%',
  },
  {
    key: 'exit',
    step: 'Exit',
    title: 'Exit time logged.',
    line: 'The barrier opens and the exit time and total duration are saved to the gate log.',
    image: '/boom-barrier/journey/b7-exit-open.webp',
    alt: 'Car driving out through the raised exit barrier onto the street',
    objectPosition: '50% 50%',
    mobilePosition: '63% 50%',
  },
]
