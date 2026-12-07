import { CampusItem, ItemCategory } from '../types';

export const ATRIA_LOGO_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrBXvhk0yA6ZV4Q5RJI9kcQswoED4A3OIOe9s_WTyNo9EhQ8BGBrapsUS_GO0hDt-bDzM5xmVcoAMXwthXlqb7A1kJ4EN_Mxi39TG7bVs82uifFWzbqV9bbtakw9ZwOWJEzRlhJYnZqHWlUnPauKP_IugS8eMgdEdVFqCyw9XytWGVAldiG3syF6922832_JxF9g0I49L9u9L9OuJkTm49a2F4-pFb9zz-wD_-d2J1sy-ldYAZ_4MehBcIP-';

export const HERO_CAMPUS_IMAGE_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrBd6ie7zTPIZm8v2DEA7cpEvBTCnxdh-bCvDA0KMOj_d83SQKe2woLKWlpkVJxMb8lcr0a8iB1ZHYatJQrXkXYx9_dYdreuyqn5T9g6_tCysHyTbxIHOx0uU1DPGARjvf4SHuY3FRz4hsFWdKntoVyppcxjjU_J563D-6mjw33m_kyQt6dgzbqOczGFFBI1U4g9ng5hceYUx3jgOLoNIC-MCYAuyE4cw1FUoRI6HbEahRgOZCMc1UFOGHJ0R4A';

export const INITIAL_CAMPUS_ITEMS: CampusItem[] = [
  {
    id: 'macbook-air-m2',
    title: 'Silver MacBook Air M2',
    status: 'lost',
    originalStatus: 'lost',
    category: 'electronics',
    location: 'Central Library, 2nd Floor',
    shortLocation: 'Central Library',
    dateLabel: 'Today',
    reportedTimeLabel: 'Reported Today · 2:14 PM',
    reportedDateISO: '2026-12-07',
    shortDescription: 'Left in a navy felt sleeve near the 2nd floor reading tables.',
    fullDescription:
      'Left in a navy felt sleeve near the 2nd floor reading tables in the Central Library. Has an Atria Robotics Club sticker on the lid.',
    contactEmail: 'rohan.cs23@atria.edu.in',
    deskInfo: 'Student Welfare Desk · Ground Floor',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBFBX4O_MaiSZoGQ-nwCyz9nnhDcdzoWweO_14ZQd8dYYTKg9jauysfvowK0S_MAhkcAgk_lqeh981u25mEyxbFSX2aqKu3rdC3vRPzIXYRGqV9jIjWUkNdMGBh7GJbDf7GWYjnQNvhGhdbvJ3NPMJdPyjN_Ge1e1rCszi7PQGHQ68_tcPbbOzynWB4p06RSGWhP3fIOO8FTaYkH9JzDdJqA3vDJoANwauFsds070JXCjkK8Ombtg',
    imageAlt: 'Silver MacBook Air M2 in navy felt sleeve',
    fallbackIcon: 'laptop_mac',
  },
  {
    id: 'sony-wh-1000xm5',
    title: 'Sony WH-1000XM5',
    status: 'found',
    originalStatus: 'found',
    category: 'electronics',
    location: 'ASKB Auditorium, Main Entrance',
    shortLocation: 'ASKB Auditorium',
    dateLabel: 'Today',
    reportedTimeLabel: 'Reported Today · 1:30 PM',
    reportedDateISO: '2026-12-07',
    shortDescription: 'Found outside ASKB Auditorium after the afternoon seminar.',
    fullDescription:
      'Matte black Sony WH-1000XM5 wireless headphones in a grey zip hard case found on the seating bench outside ASKB Auditorium after the afternoon tech seminar.',
    contactEmail: 'ananya.ec24@atria.edu.in',
    deskInfo: 'ASKB Security Desk · Lobby',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrC_C8qeRU3-3_Zxy6ZIRNmxzBmGgrXemLMddgaOCqKX3LE5GPbPN1wQiVHG9rqZEcaize5S4Y17S6AjBSVJNGCY8bor-_NiJDtYCpUN0ZELepCukwLhg4zYUTESI97aFtHTHL5ogd3FJ-G1-QxyXUG9tokuX3MEArbxEL8sM8gDwdXTLvE038pwXj61geOGJLstXMzNunAPOkUiLIY9mS7B2D5_E5CueeSlQKx5phdkCJftZd1dh-HX8u4',
    imageAlt: 'Matte black Sony WH-1000XM5 wireless headphones',
    fallbackIcon: 'headphones',
  },
  {
    id: 'two-wheeler-keys-id',
    title: 'Two-Wheeler Keys & ID',
    status: 'found',
    originalStatus: 'found',
    category: 'id-keys',
    location: 'Main Canteen Billing Counter',
    shortLocation: 'Main Canteen',
    dateLabel: 'Yesterday',
    reportedTimeLabel: 'Reported Yesterday · 4:45 PM',
    reportedDateISO: '2026-12-06',
    shortDescription: 'Navy lanyard with bike key and student ID handed in at the counter.',
    fullDescription:
      'Navy Atria lanyard with a Honda two-wheeler key, brass hostel key, and student ID card (CSE department). Safely deposited at the Main Canteen billing counter.',
    contactEmail: 'canteen.desk@atria.edu.in',
    deskInfo: 'Main Canteen Counter · Block A',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrB139kBAjZwNuBgy-Vs8upZGiBcDANxoIrc0E9RTqE8zYDXO4kG3AjLyyjmJukhoC0YxSwFdtGhv9sVHsDmQNAk3PmmDJd7i2yYWJlYCe86fjOHXGFD1ldLl6KnfvB3oWFcrCZwKhSs2zMn-b82wCyNIu_4PitOtESKrB2FjgxH30vQdw8k1CMW7Jy3n99P1Dp1uZTzN-RrDdtqn5WY8kFrky9LUem2cAlwILbABXCuny0yvZJc4A',
    imageAlt: 'Navy lanyard with bike keys and student ID',
    fallbackIcon: 'key',
  },
  {
    id: 'navy-canvas-backpack',
    title: 'Navy Canvas Backpack',
    status: 'lost',
    originalStatus: 'lost',
    category: 'bags-bottles',
    location: 'CSE Block, Room 304',
    shortLocation: 'CSE Block, Room 304',
    dateLabel: '2d ago',
    reportedTimeLabel: 'Reported 2d ago · 11:20 AM',
    reportedDateISO: '2026-12-05',
    shortDescription: 'Contains engineering mathematics notebook and scientific calculator.',
    fullDescription:
      'Dark navy canvas backpack with tan leather straps left under the back row desk in CSE Block Room 304 after the morning lecture. Contains a blue spiral notebook and calculator.',
    contactEmail: 'karthik.cs22@atria.edu.in',
    deskInfo: 'CSE Department Office · 3rd Floor',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBj-G2aD3lSazaNUvyLKnUFW4incP_C7AUfVLCgT0dhIzRtlFjIfbr9nIUgiRw23JZTEGYD1wgFUdX-EZ1gwQRexfHDTtlAdM8I7O3Y7HJXP8szA-5QFBs0JqNFygfUWNkQdBmMs7yur0mx0wx83kN3SGKWIefXy9qv4RRcKrpTPXnAt_pEb9W-KXq1Ba6yScTwzcEjJfnQSNPN1Pv9J5uSLSXLRe_rcWzZdKSCw-io7_uOa4ikTNb3',
    imageAlt: 'Navy canvas backpack',
    fallbackIcon: 'backpack',
  },
  {
    id: 'amber-steel-bottle',
    title: 'Amber Steel Water Bottle',
    status: 'found',
    originalStatus: 'found',
    category: 'bags-bottles',
    location: 'ECE Seminar Hall',
    shortLocation: 'ECE Seminar Hall',
    dateLabel: '2d ago',
    reportedTimeLabel: 'Reported 2d ago · 10:05 AM',
    reportedDateISO: '2026-12-05',
    shortDescription: 'Left near the front row bench after morning lecture. Held at desk.',
    fullDescription:
      'Matte amber insulated stainless steel water bottle (750ml) left near the front row bench in ECE Seminar Hall. Kept at the ECE department front desk for collection.',
    contactEmail: 'ece.office@atria.edu.in',
    deskInfo: 'ECE Department Desk · 2nd Floor',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDwNbHVRXVnzWYbhaDzeGLxKs1hE0N2r4MMGDuvFaWtY66UEO0oMiW5wLS2QOQYcL2EEKnZzYqQtxbdnHh31QTfLR4KQQ-qwJDD1YurTRFBt5xY8IATwCMdyQrbTmmiW0GfBqs7RTy-mzKvvxE6xVJYF5zepXy6QWsrQFf8bYktV0grTHF1MVZYBzWnUjN_9sNfUqw8Nu9ANEQi_Xcu2ngJIjedN-SJyxOxnhJYrD6Z1igFb6Q',
    imageAlt: 'Amber insulated steel water bottle',
    fallbackIcon: 'water_bottle',
  },
  {
    id: 'casio-fx-991ex',
    title: 'Casio fx-991EX Calculator',
    status: 'returned',
    originalStatus: 'found',
    category: 'electronics',
    location: 'Mechanical Block, Lab 2',
    shortLocation: 'Mechanical Block',
    dateLabel: '3d ago',
    reportedTimeLabel: 'Reported 3d ago · 3:10 PM',
    reportedDateISO: '2026-12-04',
    shortDescription: 'Returned to owner after verification at the Mechanical Block desk.',
    fullDescription:
      'Casio fx-991EX ClassWiz scientific calculator found at the Thermodynamics lab bench. Verified via USN label inside the protective slide cover and returned to the owner.',
    contactEmail: 'mech.desk@atria.edu.in',
    deskInfo: 'Mechanical Block Desk · Ground Floor',
    fallbackIcon: 'calculate',
  },
];

export function getRelatedItems(current: CampusItem, allItems: CampusItem[]): CampusItem[] {
  const others = allItems.filter((item) => item.id !== current.id);

  // Score by smart match relevance: opposite status (lost<->found) + same category + location word overlap
  const currentWords = new Set(
    `${current.title} ${current.location} ${current.shortDescription}`
      .toLowerCase()
      .split(/\W+/)
      .filter((w) => w.length > 3)
  );

  const scored = others.map((item) => {
    let score = 0;
    if (item.category === current.category) score += 4;
    if (
      current.status !== 'returned' &&
      item.status !== 'returned' &&
      item.status !== current.status
    ) {
      score += 3;
    }
    const itemWords = `${item.title} ${item.location} ${item.shortDescription}`
      .toLowerCase()
      .split(/\W+/);
    for (const w of itemWords) {
      if (currentWords.has(w)) score += 1;
    }
    return { item, score };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, 3).map((entry) => entry.item);
}

export function getFallbackIconForCategory(category: ItemCategory): string {
  switch (category) {
    case 'electronics':
      return 'devices';
    case 'id-keys':
      return 'badge';
    case 'books-notes':
      return 'menu_book';
    case 'bags-bottles':
      return 'backpack';
    default:
      return 'inventory_2';
  }
}
