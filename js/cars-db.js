/**
 * Comprehensive catalog of car brands, models (including European/Greek generations),
 * and real engine variants, plus offline SVG silhouettes & Wikipedia photo lookup.
 */

const B = 'Βενζίνη';
const D = 'Diesel';
const L = 'LPG';

const E = {
  vwCompact: [
    { name: '1.0 TSI (95-115hp)', fuel: B },
    { name: '1.2 TSI (85-110hp)', fuel: B },
    { name: '1.4 TSI / 1.5 TSI / eTSI (122-150hp)', fuel: B },
    { name: '1.4 / 1.6 Ατμοσφαιρικός (75-105hp)', fuel: B },
    { name: '2.0 TSI GTI/R (200-320hp)', fuel: B },
    { name: '1.6 TDI (90-115hp)', fuel: D },
    { name: '1.9 / 2.0 TDI (105-200hp)', fuel: D }
  ],
  vwPremium: [
    { name: '1.4 / 1.5 TSI / TFSI (125-150hp)', fuel: B },
    { name: '1.8 / 2.0 TSI / TFSI (160-265hp)', fuel: B },
    { name: 'Plug-in Hybrid (TFSI e / GTE)', fuel: B },
    { name: '1.6 TDI (105-116hp)', fuel: D },
    { name: '2.0 TDI (140-204hp)', fuel: D },
    { name: '3.0 V6 TDI', fuel: D }
  ],
  bmwSmall: [
    { name: '1.5 / 1.6 Βενζίνη (114i/116i/118i)', fuel: B },
    { name: '2.0 Βενζίνη (120i/125i/M135i)', fuel: B },
    { name: '1.5 Diesel (114d/116d)', fuel: D },
    { name: '2.0 Diesel (118d/120d/125d)', fuel: D }
  ],
  bmwMid: [
    { name: '1.6 / 2.0 Βενζίνη (316i/318i/320i)', fuel: B },
    { name: '2.0 / 3.0 Βενζίνη (328i/330i/340i)', fuel: B },
    { name: 'Plug-in Hybrid (320e/330e)', fuel: B },
    { name: '2.0 Diesel (316d/318d/320d)', fuel: D },
    { name: '3.0 Diesel (330d/335d)', fuel: D }
  ],
  mercCompact: [
    { name: '1.3 / 1.6 Turbo Βενζίνη (A160/A180/A200)', fuel: B },
    { name: '1.5 / 1.7 / 2.0 Βενζίνη (Παλαιότερα)', fuel: B },
    { name: '2.0 Turbo (A250/AMG)', fuel: B },
    { name: 'Plug-in Hybrid (A250e)', fuel: B },
    { name: '1.5 Diesel (A160d/A180d)', fuel: D },
    { name: '1.8 / 2.0 / 2.1 Diesel (A200d/A220d)', fuel: D }
  ],
  mercMid: [
    { name: '1.5 / 1.6 / 1.8 Kompressor-Turbo (C180/C200)', fuel: B },
    { name: '2.0 Turbo (C250/C300)', fuel: B },
    { name: 'Plug-in Hybrid (C300e/C300de)', fuel: B },
    { name: '1.6 / 2.0 / 2.1 Diesel (C180d/C200d/C220d)', fuel: D },
    { name: '3.0 V6 Diesel', fuel: D }
  ],
  pickup: [
    { name: '2.0 / 2.2 Diesel', fuel: D },
    { name: '2.4 / 2.5 / 2.8 Diesel', fuel: D },
    { name: '3.0 V6 Diesel', fuel: D },
    { name: 'Βενζίνη', fuel: B }
  ],
  fiatPunto: [
    { name: '1.2 8V (65/69hp)', fuel: B },
    { name: '1.4 8V (77hp)', fuel: B },
    { name: '1.4 16V / StarJet (95hp)', fuel: B },
    { name: '1.4 MultiAir (105/135hp)', fuel: B },
    { name: '1.4 T-Jet Turbo (120hp)', fuel: B },
    { name: '0.9 TwinAir Turbo (85/105hp)', fuel: B },
    { name: '1.3 MultiJet Diesel (75/85/95hp)', fuel: D },
    { name: '1.6 / 1.9 MultiJet Diesel (120-130hp)', fuel: D },
    { name: '1.4 EasyPower LPG (77hp)', fuel: L }
  ]
};

export const CAR_COLORS = [
  { name: 'Λευκό', hex: '#e2e8f0' },
  { name: 'Μαύρο', hex: '#334155' },
  { name: 'Ασημί', hex: '#94a3b8' },
  { name: 'Γκρι', hex: '#64748b' },
  { name: 'Μπλε', hex: '#3b82f6' },
  { name: 'Κόκκινο', hex: '#ef4444' },
  { name: 'Πράσινο', hex: '#10b981' },
  { name: 'Πορτοκαλί', hex: '#f97316' }
];

export const CAR_CATALOG = [
  {
    brand: 'Fiat',
    country: 'Ιταλία',
    accent: '#dc2626',
    models: [
      {
        name: 'Panda',
        body: 'city',
        engines: [
          { name: '1.0 FireFly Mild Hybrid (70hp)', fuel: B },
          { name: '1.1 / 1.2 8V Fire (54-69hp)', fuel: B },
          { name: '0.9 TwinAir (85hp)', fuel: B },
          { name: '1.3 MultiJet Diesel (75/95hp)', fuel: D },
          { name: '1.2 EasyPower LPG (69hp)', fuel: L }
        ]
      },
      {
        name: '500',
        body: 'city',
        engines: [
          { name: '1.0 Mild Hybrid (70hp)', fuel: B },
          { name: '1.2 8V (69hp)', fuel: B },
          { name: '0.9 TwinAir (85/105hp)', fuel: B },
          { name: '1.4 16V (100hp)', fuel: B },
          { name: '1.3 MultiJet Diesel (75/95hp)', fuel: D },
          { name: '1.2 EasyPower LPG (69hp)', fuel: L }
        ]
      },
      { name: 'Punto Evo', body: 'hatchback', engines: E.fiatPunto },
      { name: 'Grande Punto', body: 'hatchback', engines: E.fiatPunto },
      { name: 'Punto (Mk1/Mk2/2012+)', body: 'hatchback', engines: E.fiatPunto },
      {
        name: 'Tipo',
        body: 'hatchback',
        engines: [
          { name: '1.4 16V (95hp)', fuel: B },
          { name: '1.4 T-Jet (120hp)', fuel: B },
          { name: '1.0 FireFly Turbo (100hp)', fuel: B },
          { name: '1.5 Hybrid (130hp)', fuel: B },
          { name: '1.3 MultiJet (95hp)', fuel: D },
          { name: '1.6 MultiJet (120/130hp)', fuel: D },
          { name: '1.4 T-Jet LPG (120hp)', fuel: L }
        ]
      },
      {
        name: '500X',
        body: 'suv',
        engines: [
          { name: '1.0 / 1.3 FireFly Turbo (120/150hp)', fuel: B },
          { name: '1.4 MultiAir (140/170hp)', fuel: B },
          { name: '1.6 E-Torq (110hp)', fuel: B },
          { name: '1.5 Hybrid (130hp)', fuel: B },
          { name: '1.3 MultiJet (95hp)', fuel: D },
          { name: '1.6 / 2.0 MultiJet (120/140hp)', fuel: D }
        ]
      },
      {
        name: '500L',
        body: 'wagon',
        engines: [
          { name: '1.4 16V / T-Jet (95/120hp)', fuel: B },
          { name: '0.9 TwinAir (105hp)', fuel: B },
          { name: '1.3 MultiJet (85/95hp)', fuel: D },
          { name: '1.6 MultiJet (105/120hp)', fuel: D }
        ]
      },
      {
        name: 'Bravo',
        body: 'hatchback',
        engines: [
          { name: '1.4 16V (90hp)', fuel: B },
          { name: '1.4 T-Jet (120/150hp)', fuel: B },
          { name: '1.4 MultiAir (140hp)', fuel: B },
          { name: '1.6 / 1.9 / 2.0 MultiJet', fuel: D }
        ]
      },
      {
        name: '600',
        body: 'suv',
        engines: [{ name: '1.2 Hybrid (100/136hp)', fuel: B }]
      },
      {
        name: 'Qubo / Fiorino',
        body: 'wagon',
        engines: [
          { name: '1.4 8V (73-77hp)', fuel: B },
          { name: '1.3 MultiJet (75/80/95hp)', fuel: D }
        ]
      },
      {
        name: 'Doblò',
        body: 'wagon',
        engines: [
          { name: '1.4 8V / T-Jet (95/120hp)', fuel: B },
          { name: '1.3 / 1.6 / 2.0 MultiJet', fuel: D }
        ]
      },
      {
        name: 'Seicento / Cinquecento',
        body: 'city',
        engines: [{ name: '0.9 / 1.1 Fire (39-54hp)', fuel: B }]
      },
      {
        name: 'Stilo',
        body: 'hatchback',
        engines: [
          { name: '1.2 / 1.4 / 1.6 / 1.8 Βενζίνη', fuel: B },
          { name: '1.9 JTD / MultiJet Diesel', fuel: D }
        ]
      }
    ]
  },
  {
    brand: 'Toyota',
    country: 'Ιαπωνία',
    accent: '#ef4444',
    models: [
      { name: 'Aygo / Aygo X', body: 'city', engines: [{ name: '1.0 VVT-i (68-72hp)', fuel: B }, { name: '1.4 D-4D (54hp)', fuel: D }] },
      {
        name: 'Yaris',
        body: 'hatchback',
        engines: [
          { name: '1.0 VVT-i (69-72hp)', fuel: B },
          { name: '1.3 / 1.33 VVT-i (87-99hp)', fuel: B },
          { name: '1.5 VVT-i (111-125hp)', fuel: B },
          { name: '1.5 Hybrid (100/116/130hp)', fuel: B },
          { name: '1.4 D-4D (75/90hp)', fuel: D },
          { name: '1.6 GR Yaris (261/280hp)', fuel: B }
        ]
      },
      { name: 'Yaris Cross', body: 'suv', engines: [{ name: '1.5 VVT-i (125hp)', fuel: B }, { name: '1.5 Hybrid (116/130hp)', fuel: B }] },
      {
        name: 'Corolla',
        body: 'hatchback',
        engines: [
          { name: '1.2 Turbo (116hp)', fuel: B },
          { name: '1.33 / 1.4 / 1.6 VVT-i (97-132hp)', fuel: B },
          { name: '1.8 / 2.0 Hybrid (122/140/196hp)', fuel: B },
          { name: '1.4 / 2.0 D-4D (90-126hp)', fuel: D }
        ]
      },
      { name: 'Corolla Cross', body: 'suv', engines: [{ name: '1.8 / 2.0 Hybrid (140/197hp)', fuel: B }] },
      { name: 'C-HR', body: 'suv', engines: [{ name: '1.2 Turbo (116hp)', fuel: B }, { name: '1.8 / 2.0 Hybrid / PHEV', fuel: B }] },
      { name: 'Auris', body: 'hatchback', engines: [{ name: '1.2 Turbo / 1.33 / 1.6 Βενζίνη', fuel: B }, { name: '1.8 Hybrid (136hp)', fuel: B }, { name: '1.4 / 1.6 / 2.0 D-4D', fuel: D }] },
      { name: 'RAV4', body: 'suv', engines: [{ name: '2.0 VVT-i / Valvematic', fuel: B }, { name: '2.5 Hybrid / PHEV', fuel: B }, { name: '2.0 / 2.2 D-4D', fuel: D }] },
      { name: 'Avensis', body: 'sedan', engines: [{ name: '1.6 / 1.8 / 2.0 VVT-i', fuel: B }, { name: '1.6 / 2.0 / 2.2 D-4D', fuel: D }] },
      { name: 'Camry', body: 'sedan', engines: [{ name: '2.5 Hybrid', fuel: B }, { name: '2.0 / 2.4 / 2.5 Βενζίνη', fuel: B }] },
      { name: 'Land Cruiser', body: 'suv', engines: [{ name: '2.8 / 3.0 D-4D Diesel', fuel: D }, { name: 'V6 / V8 Βενζίνη', fuel: B }] },
      { name: 'Hilux', body: 'pickup', engines: E.pickup }
    ]
  },
  {
    brand: 'Volkswagen',
    country: 'Γερμανία',
    accent: '#2563eb',
    models: [
      { name: 'up!', body: 'city', engines: [{ name: '1.0 MPI (60-75hp)', fuel: B }, { name: '1.0 TSI (90/115hp)', fuel: B }] },
      {
        name: 'Polo',
        body: 'hatchback',
        engines: [
          { name: '1.0 MPI (65-80hp)', fuel: B },
          { name: '1.0 TSI (95-115hp)', fuel: B },
          { name: '1.2 / 1.4 Ατμοσφαιρικός (70-85hp)', fuel: B },
          { name: '1.2 / 1.4 TSI (90-150hp)', fuel: B },
          { name: '1.8 / 2.0 TSI GTI', fuel: B },
          { name: '1.2 / 1.4 / 1.6 TDI (75-105hp)', fuel: D }
        ]
      },
      { name: 'Golf', body: 'hatchback', engines: E.vwCompact },
      { name: 'T-Cross', body: 'suv', engines: [{ name: '1.0 TSI (95-115hp)', fuel: B }, { name: '1.5 TSI (150hp)', fuel: B }, { name: '1.6 TDI (95hp)', fuel: D }] },
      { name: 'T-Roc', body: 'suv', engines: E.vwCompact },
      { name: 'Taigo', body: 'suv', engines: [{ name: '1.0 TSI (95-115hp)', fuel: B }, { name: '1.5 TSI (150hp)', fuel: B }] },
      { name: 'Tiguan', body: 'suv', engines: [{ name: '1.4 / 1.5 TSI / eTSI', fuel: B }, { name: '1.4 / 1.5 eHybrid', fuel: B }, { name: '2.0 TSI', fuel: B }, { name: '2.0 TDI (115-240hp)', fuel: D }] },
      { name: 'Passat', body: 'sedan', engines: E.vwPremium },
      { name: 'Scirocco', body: 'coupe', engines: [{ name: '1.4 TSI (122-160hp)', fuel: B }, { name: '2.0 TSI (200-280hp)', fuel: B }, { name: '2.0 TDI', fuel: D }] },
      { name: 'Arteon', body: 'sedan', engines: [{ name: '1.5 / 2.0 TSI / eHybrid', fuel: B }, { name: '2.0 TDI', fuel: D }] },
      { name: 'Touareg', body: 'suv', engines: [{ name: '3.0 V6 TDI', fuel: D }, { name: '3.0 V6 TSI / eHybrid', fuel: B }] },
      { name: 'Caddy', body: 'wagon', engines: [{ name: '1.0 / 1.2 / 1.5 TSI', fuel: B }, { name: '1.6 / 2.0 TDI', fuel: D }] },
      { name: 'Amarok', body: 'pickup', engines: E.pickup }
    ]
  },
  {
    brand: 'Peugeot',
    country: 'Γαλλία',
    accent: '#38bdf8',
    models: [
      { name: '107 / 108', body: 'city', engines: [{ name: '1.0 VTi / 1.0i (68-72hp)', fuel: B }, { name: '1.2 PureTech (82hp)', fuel: B }, { name: '1.4 HDi (54hp)', fuel: D }] },
      {
        name: '206 / 206+',
        body: 'hatchback',
        engines: [
          { name: '1.1i (60hp)', fuel: B },
          { name: '1.4 8V/16V (75-90hp)', fuel: B },
          { name: '1.6 16V / 2.0 GTI (110-177hp)', fuel: B },
          { name: '1.4 / 1.6 HDi (68-110hp)', fuel: D }
        ]
      },
      {
        name: '207',
        body: 'hatchback',
        engines: [
          { name: '1.4 8V/16V / VTi (75-95hp)', fuel: B },
          { name: '1.6 VTi / THP (120-175hp)', fuel: B },
          { name: '1.4 / 1.6 HDi (68-112hp)', fuel: D }
        ]
      },
      {
        name: '208',
        body: 'hatchback',
        engines: [
          { name: '1.0 / 1.2 PureTech / VTi (68-130hp)', fuel: B },
          { name: '1.2 Hybrid (100-136hp)', fuel: B },
          { name: '1.4 / 1.6 VTi / THP', fuel: B },
          { name: '1.4 / 1.5 / 1.6 HDi / BlueHDi (68-120hp)', fuel: D }
        ]
      },
      { name: '2008', body: 'suv', engines: [{ name: '1.2 PureTech (82-155hp)', fuel: B }, { name: '1.2 Hybrid (136hp)', fuel: B }, { name: '1.5 / 1.6 BlueHDi (100-130hp)', fuel: D }] },
      { name: '307 / 308', body: 'hatchback', engines: [{ name: '1.2 PureTech (110-130hp)', fuel: B }, { name: '1.4 / 1.6 VTi / THP', fuel: B }, { name: '1.6 Hybrid / PHEV', fuel: B }, { name: '1.5 / 1.6 / 2.0 HDi / BlueHDi', fuel: D }] },
      { name: '3008', body: 'suv', engines: [{ name: '1.2 PureTech / Hybrid', fuel: B }, { name: '1.6 PureTech / THP / PHEV', fuel: B }, { name: '1.5 / 1.6 / 2.0 HDi / BlueHDi', fuel: D }] },
      { name: '408', body: 'coupe', engines: [{ name: '1.2 PureTech / Hybrid', fuel: B }, { name: '1.6 Plug-in Hybrid', fuel: B }] },
      { name: '5008', body: 'suv', engines: [{ name: '1.2 PureTech / Hybrid', fuel: B }, { name: '1.6 THP / PureTech', fuel: B }, { name: '1.5 / 1.6 / 2.0 BlueHDi', fuel: D }] },
      { name: '508', body: 'sedan', engines: [{ name: '1.6 PureTech / THP / Hybrid', fuel: B }, { name: '1.5 / 1.6 / 2.0 BlueHDi', fuel: D }] },
      { name: 'Partner / Rifter', body: 'wagon', engines: [{ name: '1.2 PureTech / 1.6 VTi', fuel: B }, { name: '1.5 / 1.6 HDi / BlueHDi', fuel: D }] }
    ]
  },
  {
    brand: 'Opel',
    country: 'Γερμανία',
    accent: '#eab308',
    models: [
      { name: 'Adam / Karl', body: 'city', engines: [{ name: '1.0 / 1.2 / 1.4 Βενζίνη', fuel: B }, { name: '1.4 LPG', fuel: L }] },
      {
        name: 'Corsa',
        body: 'hatchback',
        engines: [
          { name: '1.0 / 1.2 / 1.4 Ατμοσφαιρικός (65-100hp)', fuel: B },
          { name: '1.2 Turbo (100-130hp)', fuel: B },
          { name: '1.2 Hybrid (100-136hp)', fuel: B },
          { name: '1.4 / 1.6 Turbo (OPC)', fuel: B },
          { name: '1.3 CDTi (75/95hp)', fuel: D },
          { name: '1.5 Diesel (102hp)', fuel: D },
          { name: '1.2 / 1.4 LPG', fuel: L }
        ]
      },
      {
        name: 'Astra',
        body: 'hatchback',
        engines: [
          { name: '1.2 / 1.4 / 1.6 Ατμοσφαιρικός', fuel: B },
          { name: '1.0 / 1.2 / 1.4 / 1.6 Turbo', fuel: B },
          { name: '1.6 Plug-in Hybrid', fuel: B },
          { name: '1.3 / 1.5 / 1.6 / 1.7 CDTi / Diesel', fuel: D },
          { name: '1.4 Turbo LPG', fuel: L }
        ]
      },
      { name: 'Crossland / Meriva', body: 'suv', engines: [{ name: '1.2 Turbo / 1.4 Βενζίνη', fuel: B }, { name: '1.3 / 1.5 / 1.6 Diesel', fuel: D }] },
      { name: 'Mokka', body: 'suv', engines: [{ name: '1.2 Turbo / Hybrid', fuel: B }, { name: '1.4 Turbo / 1.6 Βενζίνη', fuel: B }, { name: '1.5 / 1.6 / 1.7 Diesel', fuel: D }, { name: '1.4 Turbo LPG', fuel: L }] },
      { name: 'Grandland', body: 'suv', engines: [{ name: '1.2 Turbo / Hybrid', fuel: B }, { name: '1.6 PHEV', fuel: B }, { name: '1.5 / 1.6 / 2.0 Diesel', fuel: D }] },
      { name: 'Insignia', body: 'sedan', engines: [{ name: '1.4 / 1.5 / 1.6 / 2.0 Turbo Βενζίνη', fuel: B }, { name: '1.6 / 2.0 CDTi', fuel: D }] }
    ]
  },
  {
    brand: 'Hyundai',
    country: 'Ν. Κορέα',
    accent: '#0ea5e9',
    models: [
      { name: 'Atos / i10', body: 'city', engines: [{ name: '1.0 / 1.1 / 1.2 MPI (66-87hp)', fuel: B }, { name: '1.0 T-GDi (100hp)', fuel: B }] },
      { name: 'Getz / Accent', body: 'hatchback', engines: [{ name: '1.1 / 1.3 / 1.4 / 1.6 Βενζίνη', fuel: B }, { name: '1.5 CRDi Diesel', fuel: D }] },
      { name: 'i20', body: 'hatchback', engines: [{ name: '1.2 MPI (75-84hp)', fuel: B }, { name: '1.0 T-GDi (100-120hp)', fuel: B }, { name: '1.4 Βενζίνη (100hp)', fuel: B }, { name: '1.6 T-GDi N (204hp)', fuel: B }, { name: '1.1 / 1.4 CRDi', fuel: D }] },
      { name: 'i30', body: 'hatchback', engines: [{ name: '1.0 / 1.4 / 1.5 T-GDi', fuel: B }, { name: '1.4 / 1.6 MPI', fuel: B }, { name: '2.0 T-GDi N (250-280hp)', fuel: B }, { name: '1.6 CRDi (90-136hp)', fuel: D }] },
      { name: 'Bayon', body: 'suv', engines: [{ name: '1.2 MPI (84hp)', fuel: B }, { name: '1.0 T-GDi (100-120hp)', fuel: B }] },
      { name: 'Kona', body: 'suv', engines: [{ name: '1.0 T-GDi (120hp)', fuel: B }, { name: '1.6 T-GDi (198hp)', fuel: B }, { name: '1.6 Hybrid (141hp)', fuel: B }, { name: '1.6 CRDi', fuel: D }] },
      { name: 'Tucson', body: 'suv', engines: [{ name: '1.6 GDi / T-GDi (132-180hp)', fuel: B }, { name: '1.6 T-GDi Hybrid / PHEV', fuel: B }, { name: '1.6 / 1.7 / 2.0 CRDi', fuel: D }] },
      { name: 'Santa Fe', body: 'suv', engines: [{ name: '1.6 T-GDi Hybrid / PHEV', fuel: B }, { name: '2.0 / 2.2 CRDi Diesel', fuel: D }] }
    ]
  },
  {
    brand: 'Kia',
    country: 'Ν. Κορέα',
    accent: '#dc2626',
    models: [
      { name: 'Picanto', body: 'city', engines: [{ name: '1.0 / 1.1 / 1.2 MPI (65-85hp)', fuel: B }, { name: '1.0 T-GDi (100hp)', fuel: B }] },
      { name: 'Rio', body: 'hatchback', engines: [{ name: '1.2 / 1.4 MPI (84-109hp)', fuel: B }, { name: '1.0 T-GDi (100-120hp)', fuel: B }, { name: '1.1 / 1.4 CRDi', fuel: D }] },
      { name: 'Stonic', body: 'suv', engines: [{ name: '1.2 / 1.4 MPI (84-100hp)', fuel: B }, { name: '1.0 T-GDi (100-120hp)', fuel: B }, { name: '1.6 CRDi', fuel: D }] },
      { name: 'Ceed / ProCeed / XCeed', body: 'hatchback', engines: [{ name: '1.0 / 1.4 / 1.5 T-GDi', fuel: B }, { name: '1.4 / 1.6 MPI/GDi', fuel: B }, { name: '1.6 Plug-in Hybrid', fuel: B }, { name: '1.6 CRDi', fuel: D }] },
      { name: 'Niro', body: 'suv', engines: [{ name: '1.6 GDi Hybrid / PHEV', fuel: B }] },
      { name: 'Sportage', body: 'suv', engines: [{ name: '1.6 GDi / T-GDi (132-180hp)', fuel: B }, { name: '1.6 T-GDi Hybrid / PHEV', fuel: B }, { name: '1.6 / 1.7 / 2.0 CRDi', fuel: D }] },
      { name: 'Sorento', body: 'suv', engines: [{ name: '1.6 T-GDi Hybrid / PHEV', fuel: B }, { name: '2.2 CRDi', fuel: D }] }
    ]
  },
  {
    brand: 'Citroën',
    country: 'Γαλλία',
    accent: '#e11d48',
    models: [
      { name: 'C1', body: 'city', engines: [{ name: '1.0 VTi / 1.0i (68-72hp)', fuel: B }, { name: '1.2 PureTech (82hp)', fuel: B }, { name: '1.4 HDi (54hp)', fuel: D }] },
      { name: 'Saxo / C2', body: 'city', engines: [{ name: '1.1 / 1.4 / 1.6 16V VTS', fuel: B }, { name: '1.4 HDi / 1.5 D', fuel: D }] },
      { name: 'C3', body: 'hatchback', engines: [{ name: '1.1 / 1.4 8V/16V', fuel: B }, { name: '1.0 / 1.2 PureTech (68-110hp)', fuel: B }, { name: '1.2 Hybrid (100hp)', fuel: B }, { name: '1.4 / 1.5 / 1.6 HDi / BlueHDi', fuel: D }] },
      { name: 'C3 Aircross', body: 'suv', engines: [{ name: '1.2 PureTech (82-130hp)', fuel: B }, { name: '1.5 / 1.6 BlueHDi', fuel: D }] },
      { name: 'Xsara / C4 / C4 Cactus', body: 'hatchback', engines: [{ name: '1.2 PureTech (82-130hp)', fuel: B }, { name: '1.4 / 1.6 VTi / THP', fuel: B }, { name: '1.2 Hybrid (136hp)', fuel: B }, { name: '1.5 / 1.6 HDi / BlueHDi', fuel: D }] },
      { name: 'C5 Aircross', body: 'suv', engines: [{ name: '1.2 PureTech / Hybrid', fuel: B }, { name: '1.6 PHEV', fuel: B }, { name: '1.5 / 2.0 BlueHDi', fuel: D }] }
    ]
  },
  {
    brand: 'Renault',
    country: 'Γαλλία',
    accent: '#f59e0b',
    models: [
      { name: 'Twingo', body: 'city', engines: [{ name: '1.0 SCe / 1.2 16V (65-75hp)', fuel: B }, { name: '0.9 / 1.2 TCe (90-110hp)', fuel: B }, { name: '1.5 dCi', fuel: D }] },
      { name: 'Clio', body: 'hatchback', engines: [{ name: '1.0 SCe / 1.2 16V (65-75hp)', fuel: B }, { name: '0.9 / 1.0 / 1.3 TCe (90-140hp)', fuel: B }, { name: '1.0 TCe LPG (100hp)', fuel: L }, { name: '1.6 E-Tech Hybrid (145hp)', fuel: B }, { name: '1.5 dCi / Blue dCi', fuel: D }] },
      { name: 'Captur', body: 'suv', engines: [{ name: '0.9 / 1.0 / 1.2 / 1.3 TCe', fuel: B }, { name: '1.0 TCe LPG (100hp)', fuel: L }, { name: '1.6 E-Tech Hybrid / PHEV', fuel: B }, { name: '1.5 dCi', fuel: D }] },
      { name: 'Megane', body: 'hatchback', engines: [{ name: '1.2 / 1.3 TCe / 1.4 / 1.6 16V', fuel: B }, { name: '1.5 / 1.6 / 1.7 dCi', fuel: D }] },
      { name: 'Arkana', body: 'coupe', engines: [{ name: '1.3 TCe Mild Hybrid', fuel: B }, { name: '1.6 E-Tech Hybrid', fuel: B }] },
      { name: 'Austral / Kadjar', body: 'suv', engines: [{ name: '1.2 / 1.3 TCe / E-Tech Hybrid', fuel: B }, { name: '1.5 / 1.6 / 1.7 dCi', fuel: D }] }
    ]
  },
  {
    brand: 'Suzuki',
    country: 'Ιαπωνία',
    accent: '#2563eb',
    models: [
      { name: 'Alto / Celerio / Ignis', body: 'city', engines: [{ name: '1.0 / 1.2 Dualjet / Hybrid (68-90hp)', fuel: B }] },
      { name: 'Swift', body: 'hatchback', engines: [{ name: '1.2 Dualjet / Hybrid (83-94hp)', fuel: B }, { name: '1.3 / 1.5 / 1.6 Βενζίνη', fuel: B }, { name: '1.0 / 1.4 Boosterjet', fuel: B }, { name: '1.3 DDiS Diesel', fuel: D }] },
      { name: 'SX4 / S-Cross', body: 'suv', engines: [{ name: '1.0 / 1.4 Boosterjet Hybrid', fuel: B }, { name: '1.5 Strong Hybrid', fuel: B }, { name: '1.6 Βενζίνη', fuel: B }, { name: '1.6 / 1.9 / 2.0 DDiS', fuel: D }] },
      { name: 'Vitara / Grand Vitara', body: 'suv', engines: [{ name: '1.4 Boosterjet Hybrid (129-140hp)', fuel: B }, { name: '1.5 Strong Hybrid', fuel: B }, { name: '1.6 / 2.0 Βενζίνη', fuel: B }, { name: '1.6 / 1.9 DDiS Diesel', fuel: D }] },
      { name: 'Jimny', body: 'suv', engines: [{ name: '1.3 / 1.5 VVT (85-102hp)', fuel: B }] }
    ]
  },
  {
    brand: 'Nissan',
    country: 'Ιαπωνία',
    accent: '#ef4444',
    models: [
      { name: 'Micra', body: 'hatchback', engines: [{ name: '1.0 / 1.2 / 1.4 Βενζίνη', fuel: B }, { name: '0.9 / 1.0 IG-T (90-117hp)', fuel: B }, { name: '1.5 dCi', fuel: D }] },
      { name: 'Note / Almera', body: 'hatchback', engines: [{ name: '1.2 / 1.4 / 1.5 / 1.6 Βενζίνη', fuel: B }, { name: '1.5 dCi', fuel: D }] },
      { name: 'Juke', body: 'suv', engines: [{ name: '1.0 / 1.2 DIG-T / 1.6 Βενζίνη', fuel: B }, { name: '1.6 Hybrid (143hp)', fuel: B }, { name: '1.5 dCi', fuel: D }] },
      { name: 'Qashqai', body: 'suv', engines: [{ name: '1.2 / 1.3 DIG-T / Mild Hybrid', fuel: B }, { name: '1.6 / 2.0 Βενζίνη', fuel: B }, { name: '1.5 e-Power Hybrid (190hp)', fuel: B }, { name: '1.5 / 1.6 / 1.7 / 2.0 dCi', fuel: D }] },
      { name: 'X-Trail', body: 'suv', engines: [{ name: '1.5 VC-T / e-Power Hybrid', fuel: B }, { name: '1.6 / 1.7 / 2.0 dCi', fuel: D }] },
      { name: 'Navara', body: 'pickup', engines: E.pickup }
    ]
  },
  {
    brand: 'Dacia',
    country: 'Ρουμανία',
    accent: '#10b981',
    models: [
      { name: 'Sandero / Stepway', body: 'hatchback', engines: [{ name: '1.0 SCe / 1.2 16V', fuel: B }, { name: '0.9 / 1.0 TCe (90-110hp)', fuel: B }, { name: '1.0 ECO-G LPG (100hp)', fuel: L }, { name: '1.5 dCi / Blue dCi', fuel: D }] },
      { name: 'Duster', body: 'suv', engines: [{ name: '1.0 / 1.2 / 1.3 TCe / 1.6 SCe', fuel: B }, { name: '1.0 ECO-G LPG (100hp)', fuel: L }, { name: '1.6 Hybrid (140hp)', fuel: B }, { name: '1.5 dCi / Blue dCi', fuel: D }] },
      { name: 'Jogger', body: 'wagon', engines: [{ name: '1.0 TCe (110hp)', fuel: B }, { name: '1.0 ECO-G LPG (100hp)', fuel: L }, { name: '1.6 Hybrid (140hp)', fuel: B }] },
      { name: 'Logan', body: 'sedan', engines: [{ name: '0.9 / 1.0 TCe / 1.4 / 1.6 MPI', fuel: B }, { name: '1.0 ECO-G LPG', fuel: L }, { name: '1.5 dCi', fuel: D }] }
    ]
  },
  {
    brand: 'Ford',
    country: 'ΗΠΑ / Ευρώπη',
    accent: '#1d4ed8',
    models: [
      { name: 'Ka / Ka+', body: 'city', engines: [{ name: '1.2 Duratec / Ti-VCT (69-85hp)', fuel: B }, { name: '1.3 TDCi', fuel: D }] },
      { name: 'Fiesta', body: 'hatchback', engines: [{ name: '1.1 / 1.25 / 1.4 / 1.6 Βενζίνη', fuel: B }, { name: '1.0 EcoBoost (100-155hp)', fuel: B }, { name: '1.5 / 1.6 EcoBoost ST', fuel: B }, { name: '1.4 / 1.5 / 1.6 TDCi', fuel: D }] },
      { name: 'Puma', body: 'suv', engines: [{ name: '1.0 EcoBoost Hybrid (125-170hp)', fuel: B }, { name: '1.5 EcoBlue', fuel: D }] },
      { name: 'Focus', body: 'hatchback', engines: [{ name: '1.0 / 1.5 / 1.6 EcoBoost', fuel: B }, { name: '1.4 / 1.6 / 1.8 / 2.0 Duratec', fuel: B }, { name: '2.3 EcoBoost ST/RS', fuel: B }, { name: '1.5 / 1.6 / 2.0 TDCi / EcoBlue', fuel: D }] },
      { name: 'Mondeo', body: 'sedan', engines: [{ name: '1.5 / 1.6 / 2.0 EcoBoost / Hybrid', fuel: B }, { name: '1.6 / 2.0 TDCi', fuel: D }] },
      { name: 'Kuga', body: 'suv', engines: [{ name: '1.5 EcoBoost', fuel: B }, { name: '2.5 Hybrid / PHEV', fuel: B }, { name: '1.5 / 2.0 TDCi / EcoBlue', fuel: D }] },
      { name: 'Mustang', body: 'coupe', engines: [{ name: '2.3 EcoBoost', fuel: B }, { name: '5.0 V8 GT', fuel: B }] },
      { name: 'Ranger', body: 'pickup', engines: E.pickup }
    ]
  },
  {
    brand: 'Alfa Romeo',
    country: 'Ιταλία',
    accent: '#dc2626',
    models: [
      {
        name: 'MiTo',
        body: 'hatchback',
        engines: [
          { name: '1.4 8V/16V (70/78/95hp)', fuel: B },
          { name: '1.4 MultiAir (105/135/170hp)', fuel: B },
          { name: '1.4 T-Jet (120/155hp)', fuel: B },
          { name: '0.9 TwinAir (85/105hp)', fuel: B },
          { name: '1.3 JTDm (85/95hp)', fuel: D },
          { name: '1.6 JTDm (120hp)', fuel: D },
          { name: '1.4 T-Jet LPG (120hp)', fuel: L }
        ]
      },
      { name: '147 / 156 / 159', body: 'hatchback', engines: [{ name: '1.6 / 1.8 / 2.0 Twin Spark / JTS', fuel: B }, { name: '1.9 / 2.4 JTDm Diesel', fuel: D }] },
      { name: 'Giulietta', body: 'hatchback', engines: [{ name: '1.4 TB / MultiAir (105-170hp)', fuel: B }, { name: '1.75 TBi QV (235-240hp)', fuel: B }, { name: '1.6 / 2.0 JTDm', fuel: D }, { name: '1.4 TB LPG (120hp)', fuel: L }] },
      { name: 'Junior', body: 'suv', engines: [{ name: '1.2 Ibrida (136hp)', fuel: B }] },
      { name: 'Tonale', body: 'suv', engines: [{ name: '1.5 Hybrid (130-160hp)', fuel: B }, { name: '1.3 PHEV Q4 (280hp)', fuel: B }, { name: '1.6 Diesel (130hp)', fuel: D }] },
      { name: 'Giulia', body: 'sedan', engines: [{ name: '2.0 Turbo (200-280hp)', fuel: B }, { name: '2.9 V6 Quadrifoglio', fuel: B }, { name: '2.2 JTDm', fuel: D }] },
      { name: 'Stelvio', body: 'suv', engines: [{ name: '2.0 Turbo (200-280hp)', fuel: B }, { name: '2.2 JTDm', fuel: D }] }
    ]
  },
  {
    brand: 'BMW',
    country: 'Γερμανία',
    accent: '#3b82f6',
    models: [
      { name: 'Σειρά 1 (E87/F20/F40)', body: 'hatchback', engines: E.bmwSmall },
      { name: 'Σειρά 2 / Active Tourer', body: 'coupe', engines: E.bmwSmall },
      { name: 'Σειρά 3 (E46/E90/F30/G20)', body: 'sedan', engines: E.bmwMid },
      { name: 'Σειρά 4 / Gran Coupé', body: 'coupe', engines: E.bmwMid },
      { name: 'Σειρά 5', body: 'sedan', engines: E.bmwMid },
      { name: 'X1 / X2', body: 'suv', engines: E.bmwSmall },
      { name: 'X3 / X4 / X5', body: 'suv', engines: E.bmwMid }
    ]
  },
  {
    brand: 'Mercedes-Benz',
    country: 'Γερμανία',
    accent: '#94a3b8',
    models: [
      { name: 'A-Class', body: 'hatchback', engines: E.mercCompact },
      { name: 'B-Class', body: 'hatchback', engines: E.mercCompact },
      { name: 'CLA', body: 'coupe', engines: E.mercCompact },
      { name: 'C-Class', body: 'sedan', engines: E.mercMid },
      { name: 'E-Class', body: 'sedan', engines: E.mercMid },
      { name: 'GLA / GLB', body: 'suv', engines: E.mercCompact },
      { name: 'GLC / GLE', body: 'suv', engines: E.mercMid }
    ]
  },
  {
    brand: 'Audi',
    country: 'Γερμανία',
    accent: '#ef4444',
    models: [
      { name: 'A1', body: 'hatchback', engines: [{ name: '1.0 / 25 / 30 TFSI (95-116hp)', fuel: B }, { name: '1.4 / 1.5 / 35 / 40 TFSI', fuel: B }, { name: '1.6 TDI (90-116hp)', fuel: D }] },
      { name: 'A3', body: 'hatchback', engines: E.vwCompact },
      { name: 'A4 / A5 / A6', body: 'sedan', engines: E.vwPremium },
      { name: 'Q2 / Q3', body: 'suv', engines: E.vwCompact },
      { name: 'Q5 / Q7', body: 'suv', engines: E.vwPremium }
    ]
  },
  {
    brand: 'Škoda',
    country: 'Τσεχία',
    accent: '#10b981',
    models: [
      { name: 'Citigo', body: 'city', engines: [{ name: '1.0 MPI (60/75hp)', fuel: B }] },
      { name: 'Fabia', body: 'hatchback', engines: [{ name: '1.0 / 1.2 / 1.4 MPI/16V', fuel: B }, { name: '1.0 / 1.2 / 1.5 TSI', fuel: B }, { name: '1.4 / 1.6 TDI', fuel: D }] },
      { name: 'Rapid / Scala', body: 'hatchback', engines: E.vwCompact },
      { name: 'Kamiq', body: 'suv', engines: [{ name: '1.0 TSI (95-115hp)', fuel: B }, { name: '1.5 TSI (150hp)', fuel: B }, { name: '1.6 TDI', fuel: D }] },
      { name: 'Octavia', body: 'sedan', engines: E.vwCompact },
      { name: 'Karoq / Yeti', body: 'suv', engines: E.vwCompact },
      { name: 'Kodiaq / Superb', body: 'suv', engines: E.vwPremium }
    ]
  },
  {
    brand: 'SEAT',
    country: 'Ισπανία',
    accent: '#f97316',
    models: [
      { name: 'Mii', body: 'city', engines: [{ name: '1.0 MPI (60/75hp)', fuel: B }] },
      { name: 'Ibiza / Cordoba', body: 'hatchback', engines: [{ name: '1.0 / 1.2 / 1.4 MPI/16V', fuel: B }, { name: '1.0 / 1.2 / 1.4 / 1.5 TSI', fuel: B }, { name: '1.4 / 1.6 TDI', fuel: D }] },
      { name: 'Arona', body: 'suv', engines: [{ name: '1.0 TSI (95-115hp)', fuel: B }, { name: '1.5 TSI (150hp)', fuel: B }, { name: '1.6 TDI', fuel: D }] },
      { name: 'Leon', body: 'hatchback', engines: E.vwCompact },
      { name: 'Ateca / Altea', body: 'suv', engines: E.vwCompact }
    ]
  },
  {
    brand: 'Cupra',
    country: 'Ισπανία',
    accent: '#d97706',
    models: [
      { name: 'Leon', body: 'hatchback', engines: [{ name: '1.5 eTSI (150hp)', fuel: B }, { name: '2.0 TSI (245-300hp)', fuel: B }, { name: '1.4 / 1.5 eHybrid', fuel: B }] },
      { name: 'Formentor', body: 'suv', engines: [{ name: '1.5 TSI / eTSI (150hp)', fuel: B }, { name: '2.0 TSI (190-333hp)', fuel: B }, { name: '1.4 / 1.5 eHybrid', fuel: B }, { name: '2.0 TDI (150hp)', fuel: D }] },
      { name: 'Terramar', body: 'suv', engines: [{ name: '1.5 eTSI (150hp)', fuel: B }, { name: '2.0 TSI / eHybrid', fuel: B }] }
    ]
  },
  {
    brand: 'Lancia',
    country: 'Ιταλία',
    accent: '#3b82f6',
    models: [
      {
        name: 'Ypsilon',
        body: 'city',
        engines: [
          { name: '1.2 8V/16V (60/69/80hp)', fuel: B },
          { name: '0.9 TwinAir / 1.0 Hybrid', fuel: B },
          { name: '1.3 MultiJet Diesel (75/95hp)', fuel: D },
          { name: '1.2 LPG', fuel: L }
        ]
      },
      {
        name: 'Delta / Musa',
        body: 'hatchback',
        engines: [
          { name: '1.4 T-Jet / MultiAir (120-150hp)', fuel: B },
          { name: '1.3 / 1.6 / 1.9 / 2.0 MultiJet', fuel: D }
        ]
      }
    ]
  },
  {
    brand: 'Mazda',
    country: 'Ιαπωνία',
    accent: '#ef4444',
    models: [
      { name: 'Mazda2', body: 'hatchback', engines: [{ name: '1.3 / 1.5 Skyactiv-G (75-115hp)', fuel: B }, { name: '1.5 Hybrid (116hp)', fuel: B }, { name: '1.4 / 1.5 Diesel', fuel: D }] },
      { name: 'Mazda3', body: 'hatchback', engines: [{ name: '1.6 / 2.0 / 2.5 Skyactiv-G/X', fuel: B }, { name: '1.5 / 1.8 / 2.2 Skyactiv-D', fuel: D }] },
      { name: 'CX-3 / CX-30', body: 'suv', engines: [{ name: '2.0 / 2.5 Skyactiv-G/X', fuel: B }, { name: '1.5 / 1.8 Skyactiv-D', fuel: D }] },
      { name: 'CX-5 / CX-60', body: 'suv', engines: [{ name: '2.0 / 2.5 Skyactiv-G / PHEV', fuel: B }, { name: '2.2 / 3.3 Skyactiv-D', fuel: D }] },
      { name: 'MX-5', body: 'coupe', engines: [{ name: '1.5 / 1.6 / 1.8 / 2.0 Βενζίνη', fuel: B }] }
    ]
  },
  {
    brand: 'Honda',
    country: 'Ιαπωνία',
    accent: '#dc2626',
    models: [
      { name: 'Jazz', body: 'hatchback', engines: [{ name: '1.2 / 1.3 / 1.4 / 1.5 i-VTEC', fuel: B }, { name: '1.5 e:HEV Hybrid', fuel: B }] },
      { name: 'Civic', body: 'hatchback', engines: [{ name: '1.0 / 1.5 VTEC Turbo / 1.8 i-VTEC', fuel: B }, { name: '2.0 e:HEV Hybrid', fuel: B }, { name: '2.0 Type R', fuel: B }, { name: '1.6 / 2.2 i-DTEC/i-CTDi', fuel: D }] },
      { name: 'HR-V / ZR-V', body: 'suv', engines: [{ name: '1.5 i-VTEC / 2.0 e:HEV Hybrid', fuel: B }, { name: '1.6 i-DTEC', fuel: D }] },
      { name: 'CR-V', body: 'suv', engines: [{ name: '1.5 / 2.0 / 2.4 Βενζίνη / e:HEV', fuel: B }, { name: '1.6 / 2.2 i-DTEC', fuel: D }] }
    ]
  },
  {
    brand: 'Volvo',
    country: 'Σουηδία',
    accent: '#38bdf8',
    models: [
      { name: 'C30 / S40 / V40', body: 'hatchback', engines: [{ name: '1.5 / 1.6 / 2.0 T2/T3/T4/T5', fuel: B }, { name: '1.6 / 2.0 D2/D3/D4', fuel: D }] },
      { name: 'S60 / V60', body: 'wagon', engines: [{ name: '2.0 T4/T5/B4/PHEV', fuel: B }, { name: '1.6 / 2.0 D2/D3/D4', fuel: D }] },
      { name: 'XC40', body: 'suv', engines: [{ name: '1.5 T2/T3/B3 / 2.0 B4/PHEV', fuel: B }, { name: '2.0 D3/D4 Diesel', fuel: D }] },
      { name: 'XC60 / XC90', body: 'suv', engines: [{ name: '2.0 B5/T6/T8 Plug-in Hybrid', fuel: B }, { name: '2.0 / 2.4 D4/D5 Diesel', fuel: D }] }
    ]
  },
  {
    brand: 'MINI',
    country: 'Ην. Βασίλειο',
    accent: '#10b981',
    models: [
      { name: 'One / Cooper / Cooper S', body: 'hatchback', engines: [{ name: '1.2 / 1.5 / 1.6 Βενζίνη', fuel: B }, { name: '1.6 / 2.0 Turbo (Cooper S/JCW)', fuel: B }, { name: '1.5 / 1.6 / 2.0 Diesel', fuel: D }] },
      { name: 'Countryman', body: 'suv', engines: [{ name: '1.5 / 1.6 / 2.0 Βενζίνη / PHEV', fuel: B }, { name: '1.5 / 1.6 / 2.0 Diesel', fuel: D }] },
      { name: 'Clubman', body: 'wagon', engines: [{ name: '1.5 / 2.0 Turbo Βενζίνη', fuel: B }, { name: '1.5 / 2.0 Diesel', fuel: D }] }
    ]
  },
  {
    brand: 'Jeep',
    country: 'ΗΠΑ',
    accent: '#22c55e',
    models: [
      { name: 'Avenger', body: 'suv', engines: [{ name: '1.2 Turbo / e-Hybrid (100hp)', fuel: B }] },
      { name: 'Renegade', body: 'suv', engines: [{ name: '1.0 / 1.3 / 1.4 Turbo / 4xe', fuel: B }, { name: '1.6 / 2.0 MultiJet', fuel: D }] },
      { name: 'Compass', body: 'suv', engines: [{ name: '1.3 / 1.4 / 1.5 e-Hybrid / 4xe', fuel: B }, { name: '1.6 / 2.0 MultiJet', fuel: D }] },
      { name: 'Wrangler / Cherokee', body: 'suv', engines: [{ name: '2.0 Turbo / 4xe / V6', fuel: B }, { name: '2.2 / 2.8 / 3.0 CRD', fuel: D }] }
    ]
  },
  {
    brand: 'Mitsubishi',
    country: 'Ιαπωνία',
    accent: '#ef4444',
    models: [
      { name: 'Space Star / Colt', body: 'city', engines: [{ name: '1.0 / 1.2 / 1.3 / 1.5 Βενζίνη', fuel: B }, { name: '1.6 Hybrid', fuel: B }, { name: '1.5 DI-D', fuel: D }] },
      { name: 'Lancer', body: 'sedan', engines: [{ name: '1.5 / 1.6 / 1.8 / 2.0 Βενζίνη', fuel: B }, { name: '1.8 / 2.0 DI-D', fuel: D }] },
      { name: 'ASX / Eclipse Cross', body: 'suv', engines: [{ name: '1.5 / 1.6 / 2.0 Βενζίνη / PHEV', fuel: B }, { name: '1.6 / 1.8 / 2.2 DI-D', fuel: D }] },
      { name: 'L200', body: 'pickup', engines: E.pickup }
    ]
  },
  {
    brand: 'MG',
    country: 'Ην. Βασίλειο / Κίνα',
    accent: '#ef4444',
    models: [
      { name: 'MG3', body: 'hatchback', engines: [{ name: '1.5 Hybrid+ (195hp)', fuel: B }, { name: '1.5 Βενζίνη', fuel: B }] },
      { name: 'ZS', body: 'suv', engines: [{ name: '1.5 VTi-Tech (106hp)', fuel: B }, { name: '1.0 T-GDI (111hp)', fuel: B }, { name: '1.5 Hybrid+ (196hp)', fuel: B }] },
      { name: 'HS', body: 'suv', engines: [{ name: '1.5 T-GDI (162hp)', fuel: B }, { name: '1.5 PHEV', fuel: B }] }
    ]
  },
  {
    brand: 'Subaru',
    country: 'Ιαπωνία',
    accent: '#2563eb',
    models: [
      { name: 'Impreza / XV / Crosstrek', body: 'suv', engines: [{ name: '1.5 / 1.6 / 2.0 Boxer / e-Boxer', fuel: B }, { name: '2.0D Boxer Diesel', fuel: D }] },
      { name: 'Forester', body: 'suv', engines: [{ name: '2.0 / 2.5 Boxer / e-Boxer', fuel: B }, { name: '2.0D Boxer Diesel', fuel: D }] }
    ]
  },
  {
    brand: 'Lexus',
    country: 'Ιαπωνία',
    accent: '#94a3b8',
    models: [
      { name: 'LBX', body: 'suv', engines: [{ name: '1.5 Hybrid (136hp)', fuel: B }] },
      { name: 'CT 200h / UX', body: 'suv', engines: [{ name: '1.8 / 2.0 Hybrid', fuel: B }] },
      { name: 'NX / RX', body: 'suv', engines: [{ name: '2.5 / 3.5 Hybrid / PHEV', fuel: B }] }
    ]
  },
  {
    brand: 'Land Rover',
    country: 'Ην. Βασίλειο',
    accent: '#10b981',
    models: [
      { name: 'Range Rover Evoque', body: 'suv', engines: [{ name: '1.5 / 2.0 Turbo / PHEV', fuel: B }, { name: '2.0 / 2.2 Diesel', fuel: D }] },
      { name: 'Discovery Sport / Freelander', body: 'suv', engines: [{ name: '1.5 / 2.0 Turbo / PHEV', fuel: B }, { name: '2.0 / 2.2 Diesel', fuel: D }] },
      { name: 'Defender / Range Rover', body: 'suv', engines: [{ name: '2.0 / 3.0 / 4.4 Βενζίνη / PHEV', fuel: B }, { name: '3.0 Diesel', fuel: D }] }
    ]
  },
  {
    brand: 'Porsche',
    country: 'Γερμανία',
    accent: '#eab308',
    models: [
      { name: 'Macan', body: 'suv', engines: [{ name: '2.0 / 2.9 / 3.0 Turbo Βενζίνη', fuel: B }, { name: '3.0 V6 Diesel', fuel: D }] },
      { name: 'Cayenne', body: 'suv', engines: [{ name: '3.0 / 4.0 V6/V8 Βενζίνη / E-Hybrid', fuel: B }, { name: '3.0 / 4.2 Diesel', fuel: D }] },
      { name: '911 / Boxster / Cayman', body: 'coupe', engines: [{ name: '2.0 / 2.5 / 3.0 / 3.8 / 4.0 Boxer', fuel: B }] },
      { name: 'Panamera', body: 'sedan', engines: [{ name: '2.9 / 4.0 Turbo / E-Hybrid', fuel: B }, { name: '3.0 / 4.0 Diesel', fuel: D }] }
    ]
  },
  {
    brand: 'Smart',
    country: 'Γερμανία',
    accent: '#f59e0b',
    models: [
      { name: 'Fortwo', body: 'city', engines: [{ name: '0.7 / 1.0 Βενζίνη (61-71hp)', fuel: B }, { name: '0.9 / 1.0 Turbo (84-109hp)', fuel: B }, { name: '0.8 cdi Diesel', fuel: D }] },
      { name: 'Forfour', body: 'city', engines: [{ name: '1.0 / 1.1 / 1.3 Βενζίνη', fuel: B }, { name: '0.9 Turbo (90hp)', fuel: B }, { name: '1.5 cdi Diesel', fuel: D }] }
    ]
  },
  {
    brand: 'DS Automobiles',
    country: 'Γαλλία',
    accent: '#a855f7',
    models: [
      { name: 'DS 3', body: 'suv', engines: [{ name: '1.2 PureTech (100-130hp)', fuel: B }, { name: '1.5 / 1.6 BlueHDi', fuel: D }] },
      { name: 'DS 4', body: 'hatchback', engines: [{ name: '1.2 PureTech / 1.6 Hybrid', fuel: B }, { name: '1.5 / 1.6 BlueHDi', fuel: D }] },
      { name: 'DS 7', body: 'suv', engines: [{ name: '1.6 PHEV E-Tense', fuel: B }, { name: '1.5 / 2.0 BlueHDi', fuel: D }] }
    ]
  },
  {
    brand: 'Abarth',
    country: 'Ιταλία',
    accent: '#ef4444',
    models: [
      { name: '500 / 595 / 695', body: 'city', engines: [{ name: '1.4 T-Jet (135-180hp)', fuel: B }] },
      { name: 'Punto Evo / Grande Punto', body: 'hatchback', engines: [{ name: '1.4 T-Jet / MultiAir (155-180hp)', fuel: B }] }
    ]
  },
  {
    brand: 'BYD',
    country: 'Κίνα',
    accent: '#38bdf8',
    models: [
      { name: 'Seal U DM-i', body: 'suv', engines: [{ name: '1.5 Plug-in Hybrid (DM-i)', fuel: B }] }
    ]
  },
  {
    brand: 'Jaguar',
    country: 'Ην. Βασίλειο',
    accent: '#94a3b8',
    models: [
      { name: 'XE / XF', body: 'sedan', engines: [{ name: '2.0 Turbo Βενζίνη', fuel: B }, { name: '2.0 / 2.2 / 3.0 Diesel', fuel: D }] },
      { name: 'E-PACE / F-PACE', body: 'suv', engines: [{ name: '1.5 / 2.0 Turbo / PHEV', fuel: B }, { name: '2.0 Diesel', fuel: D }] }
    ]
  },
  {
    brand: 'Chevrolet',
    country: 'ΗΠΑ',
    accent: '#eab308',
    models: [
      { name: 'Spark / Matiz', body: 'city', engines: [{ name: '0.8 / 1.0 / 1.2 Βενζίνη', fuel: B }, { name: '1.0 / 1.2 LPG', fuel: L }] },
      { name: 'Aveo / Lacetti / Cruze', body: 'hatchback', engines: [{ name: '1.2 / 1.4 / 1.6 / 1.8 Βενζίνη', fuel: B }, { name: '1.3 / 1.7 / 2.0 Diesel', fuel: D }, { name: '1.2 / 1.4 LPG', fuel: L }] },
      { name: 'Captiva / Trax', body: 'suv', engines: [{ name: '1.4 Turbo / 2.4 Βενζίνη', fuel: B }, { name: '1.7 / 2.0 / 2.2 Diesel', fuel: D }] }
    ]
  },
  {
    brand: 'Isuzu',
    country: 'Ιαπωνία',
    accent: '#dc2626',
    models: [
      { name: 'D-Max', body: 'pickup', engines: E.pickup }
    ]
  },
  {
    brand: 'Daihatsu',
    country: 'Ιαπωνία',
    accent: '#ef4444',
    models: [
      { name: 'Cuore / Charade', body: 'city', engines: [{ name: '1.0 Βενζίνη (58-70hp)', fuel: B }] },
      { name: 'Sirion / Materia', body: 'hatchback', engines: [{ name: '1.0 / 1.3 / 1.5 Βενζίνη (70-103hp)', fuel: B }] },
      { name: 'Terios', body: 'suv', engines: [{ name: '1.3 / 1.5 VVT-i (86-105hp)', fuel: B }] }
    ]
  },
  {
    brand: 'Daewoo',
    country: 'Ν. Κορέα',
    accent: '#2563eb',
    models: [
      { name: 'Matiz / Tico', body: 'city', engines: [{ name: '0.8 / 1.0 Βενζίνη (51-64hp)', fuel: B }] },
      { name: 'Kalos / Lanos', body: 'hatchback', engines: [{ name: '1.2 / 1.4 / 1.5 / 1.6 Βενζίνη', fuel: B }] },
      { name: 'Nubira / Lacetti', body: 'sedan', engines: [{ name: '1.4 / 1.6 / 1.8 / 2.0 Βενζίνη', fuel: B }] }
    ]
  },
  {
    brand: 'Saab',
    country: 'Σουηδία',
    accent: '#3b82f6',
    models: [
      { name: '9-3', body: 'sedan', engines: [{ name: '1.8t / 2.0t / 2.0T Turbo (150-210hp)', fuel: B }, { name: '1.9 TiD / TTiD Diesel (120-180hp)', fuel: D }] },
      { name: '9-5', body: 'sedan', engines: [{ name: '2.0t / 2.3t / 2.3T Aero', fuel: B }, { name: '1.9 / 2.0 / 2.2 / 3.0 TiD', fuel: D }] }
    ]
  },
  {
    brand: 'Rover',
    country: 'Ην. Βασίλειο',
    accent: '#10b981',
    models: [
      { name: '25 / 200', body: 'hatchback', engines: [{ name: '1.1 / 1.4 / 1.6 / 1.8 Βενζίνη', fuel: B }, { name: '2.0 TD Diesel', fuel: D }] },
      { name: '45 / 400 / 75', body: 'sedan', engines: [{ name: '1.4 / 1.6 / 1.8 / 2.0 V6 Βενζίνη', fuel: B }, { name: '2.0 CDT / CDTi Diesel', fuel: D }] }
    ]
  },
  {
    brand: 'SsangYong / KGM',
    country: 'Ν. Κορέα',
    accent: '#0ea5e9',
    models: [
      { name: 'Tivoli / XLV', body: 'suv', engines: [{ name: '1.2 / 1.5 / 1.6 Βενζίνη', fuel: B }, { name: '1.6 e-XDi Diesel', fuel: D }] },
      { name: 'Korando / Torres', body: 'suv', engines: [{ name: '1.5 T-GDi (163hp)', fuel: B }, { name: '1.6 / 2.0 / 2.2 Diesel', fuel: D }] },
      { name: 'Rexton / Musso', body: 'pickup', engines: [{ name: '2.2 / 2.7 XDi Diesel', fuel: D }] }
    ]
  },
  {
    brand: 'Dodge',
    country: 'ΗΠΑ',
    accent: '#dc2626',
    models: [
      { name: 'Caliber / Avenger', body: 'hatchback', engines: [{ name: '1.8 / 2.0 / 2.4 Βενζίνη', fuel: B }, { name: '2.0 CRD Diesel', fuel: D }] },
      { name: 'Nitro / Journey', body: 'suv', engines: [{ name: '2.4 / 3.7 / 4.0 V6 Βενζίνη', fuel: B }, { name: '2.0 / 2.8 CRD Diesel', fuel: D }] },
      { name: 'Charger / Challenger / RAM', body: 'coupe', engines: [{ name: '3.6 V6 / 5.7 / 6.4 HEMI V8', fuel: B }] }
    ]
  },
  {
    brand: 'Chrysler',
    country: 'ΗΠΑ',
    accent: '#64748b',
    models: [
      { name: 'PT Cruiser', body: 'hatchback', engines: [{ name: '1.6 / 2.0 / 2.4 Βενζίνη', fuel: B }, { name: '2.2 CRD Diesel', fuel: D }] },
      { name: '300C / Voyager', body: 'sedan', engines: [{ name: '2.7 / 3.5 / 5.7 HEMI V8', fuel: B }, { name: '2.5 / 2.8 / 3.0 CRD Diesel', fuel: D }] }
    ]
  },
  {
    brand: 'Infiniti',
    country: 'Ιαπωνία',
    accent: '#94a3b8',
    models: [
      { name: 'Q30 / QX30', body: 'hatchback', engines: [{ name: '1.6t / 2.0t Βενζίνη', fuel: B }, { name: '1.5d / 2.2d Diesel', fuel: D }] },
      { name: 'Q50 / FX / QX70', body: 'suv', engines: [{ name: '2.0t / 3.5 Hybrid / 3.7 V6', fuel: B }, { name: '2.2d / 3.0d Diesel', fuel: D }] }
    ]
  },
  {
    brand: 'Chery / Omoda',
    country: 'Κίνα',
    accent: '#38bdf8',
    models: [
      { name: 'Omoda 5 / Jaecoo 7', body: 'suv', engines: [{ name: '1.6 T-GDI Βενζίνη', fuel: B }, { name: '1.5 Hybrid / PHEV', fuel: B }] },
      { name: 'Tiggo 4 / 7 / 8', body: 'suv', engines: [{ name: '1.5 / 1.6 Turbo / PHEV', fuel: B }] }
    ]
  },
  {
    brand: 'Lada',
    country: 'Ρωσία',
    accent: '#ef4444',
    models: [
      { name: 'Niva', body: 'suv', engines: [{ name: '1.7i Βενζίνη (83hp)', fuel: B }, { name: '1.7 LPG', fuel: L }] }
    ]
  }
];

export const BODY_LABELS = {
  city: 'Πόλης',
  hatchback: 'Hatchback',
  sedan: 'Sedan',
  suv: 'SUV / Crossover',
  wagon: 'Station Wagon',
  coupe: 'Coupé / Sport',
  pickup: 'Pickup 4x4'
};

export function getCarIllustrationSvg(bodyType = 'hatchback', color = '#10b981') {
  const shapes = {
    city: {
      body: 'M24 54 L28 36 C31 28 40 24 54 24 L82 24 C95 24 103 33 108 44 L120 47 C124 48 126 51 126 56 L126 62 L22 62 Z',
      win: 'M36 37 L42 28 L76 28 L86 38 Z',
      w1: 42,
      w2: 105
    },
    hatchback: {
      body: 'M18 54 L24 37 C28 28 38 23 54 23 L88 23 C101 23 111 33 117 44 L134 48 C138 49 140 53 140 57 L140 62 L18 62 Z',
      win: 'M34 38 L42 27 L84 27 L98 39 Z',
      w1: 40,
      w2: 116
    },
    sedan: {
      body: 'M14 55 L19 42 L38 25 C44 21 56 21 76 21 C92 21 104 28 114 40 L138 44 C143 45 146 49 146 55 L146 62 L14 62 Z',
      win: 'M42 38 L50 25 L82 25 L98 38 Z',
      w1: 38,
      w2: 120
    },
    suv: {
      body: 'M16 55 L20 34 C23 23 32 19 48 19 L98 19 C110 19 118 27 123 38 L140 42 C144 43 146 48 146 54 L146 62 L16 62 Z',
      win: 'M30 35 L36 24 L94 24 L106 36 Z',
      w1: 40,
      w2: 118
    },
    wagon: {
      body: 'M14 55 L18 35 C21 24 30 20 44 20 L92 20 C104 20 113 29 120 40 L140 44 C144 45 146 50 146 56 L146 62 L14 62 Z',
      win: 'M26 36 L34 25 L90 25 L104 37 Z',
      w1: 39,
      w2: 119
    },
    coupe: {
      body: 'M14 55 L20 43 L44 24 C52 20 72 20 88 22 C102 24 114 34 122 41 L142 45 C146 46 147 50 147 56 L147 62 L14 62 Z',
      win: 'M46 39 L56 25 L88 26 L104 39 Z',
      w1: 39,
      w2: 121
    },
    pickup: {
      body: 'M14 55 L14 40 L54 40 L58 21 L94 21 C104 21 112 28 118 39 L140 43 C144 44 146 49 146 55 L146 62 L14 62 Z',
      win: 'M62 37 L65 25 L92 25 L103 37 Z',
      w1: 38,
      w2: 118
    }
  };

  const s = shapes[bodyType] || shapes.hatchback;
  return `
    <svg viewBox="0 0 160 80" class="car-svg" aria-hidden="true">
      <ellipse cx="80" cy="68" rx="64" ry="5" fill="rgba(0,0,0,0.28)"/>
      <path d="${s.body}" fill="${color}" stroke="rgba(255,255,255,0.22)" stroke-width="1.4" stroke-linejoin="round"/>
      <path d="${s.win}" fill="#0f172a" opacity="0.78"/>
      <circle cx="${s.w1}" cy="61" r="11" fill="#0f172a" stroke="#64748b" stroke-width="2.2"/>
      <circle cx="${s.w1}" cy="61" r="4.5" fill="#cbd5e1"/>
      <circle cx="${s.w2}" cy="61" r="11" fill="#0f172a" stroke="#64748b" stroke-width="2.2"/>
      <circle cx="${s.w2}" cy="61" r="4.5" fill="#cbd5e1"/>
    </svg>
  `;
}

const photoCache = new Map();

/**
 * Fetches a real car photo thumbnail from Wikipedia REST API when online.
 * Returns empty string gracefully if offline or unavailable.
 */
export async function fetchCarPhoto(make, model) {
  if (!make || !model || !navigator.onLine) return '';
  const cleanModel = model.split('(')[0].split('/')[0].trim();
  const key = `${make} ${cleanModel}`.toLowerCase();
  if (photoCache.has(key)) return photoCache.get(key);

  const trySummary = async (title) => {
    const url = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(
      title.replace(/\s+/g, '_')
    )}`;
    const res = await fetch(url);
    if (!res.ok) return '';
    const data = await res.json();
    return data?.thumbnail?.source || '';
  };

  try {
    let thumb = await trySummary(`${make} ${cleanModel}`);
    if (!thumb) {
      const searchUrl = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(
        `${make} ${cleanModel} car`
      )}&srlimit=1&format=json&origin=*`;
      const sRes = await fetch(searchUrl);
      if (sRes.ok) {
        const sData = await sRes.json();
        const firstTitle = sData?.query?.search?.[0]?.title;
        if (firstTitle) {
          thumb = await trySummary(firstTitle);
        }
      }
    }
    photoCache.set(key, thumb || '');
    return thumb || '';
  } catch {
    photoCache.set(key, '');
    return '';
  }
}

const GREEK_TO_LATIN = {
  α: 'a', β: 'b', γ: 'g', δ: 'd', ε: 'e', ζ: 'z', η: 'i', θ: 'th',
  ι: 'i', κ: 'k', λ: 'l', μ: 'm', ν: 'n', ξ: 'x', ο: 'o', π: 'p',
  ρ: 'r', σ: 's', ς: 's', τ: 't', υ: 'y', φ: 'f', χ: 'ch', ψ: 'ps', ω: 'o'
};

const GREEK_PHONETIC_ALIASES = {
  φιατ: 'fiat',
  πουντο: 'punto',
  παντα: 'panda',
  πεζο: 'peugeot',
  ρενο: 'renault',
  ρενω: 'renault',
  σιτροεν: 'citroen',
  τογιοτα: 'toyota',
  γιαρις: 'yaris',
  κορολα: 'corolla',
  χουνται: 'hyundai',
  μερσεντες: 'mercedes',
  αουντι: 'audi',
  σκοντα: 'skoda',
  σεατ: 'seat',
  κουπρα: 'cupra',
  ντατσια: 'dacia',
  ντοτζ: 'dodge',
  φολκσβαγκεν: 'volkswagen',
  γκολφ: 'golf',
  πολο: 'polo',
  αλφα: 'alfa',
  ρομεο: 'romeo',
  μιτο: 'mito',
  τζουλιετα: 'giulietta',
  βολβο: 'volvo',
  τζιπ: 'jeep',
  σουζουκι: 'suzuki',
  μιτσουμπισι: 'mitsubishi',
  σουμπαρου: 'subaru',
  σμαρτ: 'smart',
  λαδα: 'lada',
  σεβρολετ: 'chevrolet',
  κια: 'kia',
  οπελ: 'opel',
  κορσα: 'corsa',
  αστρα: 'astra',
  φορντ: 'ford',
  φιεστα: 'fiesta',
  φοκους: 'focus',
  νισαν: 'nissan',
  μαζντα: 'mazda',
  χοντα: 'honda',
  μινι: 'mini',
  πορσε: 'porsche',
  λαντσια: 'lancia'
};

export function normalizeCarText(str) {
  let s = String(str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

  s = s.replace(/[α-ωάέήίόύώϊϋΐΰς]+/g, (word) => GREEK_PHONETIC_ALIASES[word] || word);

  // Common Greek digraphs & phonetic brand mappings before single-letter transliteration
  s = s
    .replace(/τζ/g, 'j')
    .replace(/ντ/g, 'd')
    .replace(/μπ/g, 'b')
    .replace(/γκ/g, 'g')
    .replace(/ου/g, 'u')
    .replace(/αι/g, 'e')
    .replace(/ει/g, 'i')
    .replace(/οι/g, 'i')
    .replace(/αυ/g, 'av')
    .replace(/ευ/g, 'ev');

  s = s.replace(/[α-ωάέήίόύώϊϋΐΰς]/g, (ch) => GREEK_TO_LATIN[ch] || ch);
  return s.replace(/[/\\\-_(),]+/g, ' ').replace(/\s+/g, ' ').trim();
}

function editDistance(a, b) {
  if (a === b) return 0;
  const la = a.length;
  const lb = b.length;
  if (Math.abs(la - lb) > 2) return 99;
  const prev = Array.from({ length: lb + 1 }, (_, j) => j);
  for (let i = 1; i <= la; i++) {
    let curr = [i];
    for (let j = 1; j <= lb; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(curr[j - 1] + 1, prev[j] + 1, prev[j - 1] + cost);
    }
    for (let j = 0; j <= lb; j++) prev[j] = curr[j];
  }
  return prev[lb];
}

function scoreTokenAgainstWords(token, fullHaystack, words) {
  if (!token) return 0;
  if (words.some((w) => w === token)) return 30;
  if (words.some((w) => w.startsWith(token))) return 22;
  if (fullHaystack.includes(token)) return 16;

  // Fuzzy match for typos on alphabetic tokens >= 4 chars
  if (token.length >= 4 && !/^\d/.test(token)) {
    const maxDist = token.length >= 6 ? 2 : 1;
    for (const w of words) {
      if (w.length < 3) continue;
      if (editDistance(token, w) <= maxDist) return 10;
    }
  }
  return 0;
}

export function searchCarCatalog(query) {
  const normQ = normalizeCarText(query);
  if (!normQ) {
    return { brands: CAR_CATALOG, models: [] };
  }

  const tokens = normQ.split(' ').filter(Boolean);
  const scoredBrands = [];
  const scoredModels = [];

  for (const b of CAR_CATALOG) {
    const brandHay = normalizeCarText(`${b.brand} ${b.country}`);
    const brandWords = brandHay.split(' ');
    let brandScore = 0;
    let brandAllMatch = true;
    for (const t of tokens) {
      const ts = scoreTokenAgainstWords(t, brandHay, brandWords);
      if (ts === 0) {
        brandAllMatch = false;
        break;
      }
      brandScore += ts;
    }
    if (brandAllMatch) {
      scoredBrands.push({ brandObj: b, score: brandScore });
    }

    for (const m of b.models) {
      const enginesText = m.engines.map((e) => `${e.name} ${e.fuel}`).join(' ');
      const modelPrimaryHay = normalizeCarText(`${b.brand} ${m.name} ${BODY_LABELS[m.body] || ''}`);
      const fullHay = normalizeCarText(`${b.brand} ${m.name} ${BODY_LABELS[m.body] || ''} ${enginesText}`);
      const fullWords = fullHay.split(' ');

      let totalScore = 0;
      let allMatch = true;
      for (const t of tokens) {
        const ts = scoreTokenAgainstWords(t, fullHay, fullWords);
        if (ts === 0) {
          allMatch = false;
          break;
        }
        // Bonus if the token matches brand/model name rather than only engine
        const primaryBonus = modelPrimaryHay.includes(t) ? 10 : 0;
        totalScore += ts + primaryBonus;
      }

      if (allMatch) {
        scoredModels.push({ brandObj: b, modelObj: m, score: totalScore });
      }
    }
  }

  scoredBrands.sort((a, b) => b.score - a.score);
  scoredModels.sort((a, b) => b.score - a.score);

  return {
    brands: scoredBrands.map((x) => x.brandObj),
    models: scoredModels.map((x) => ({ brandObj: x.brandObj, modelObj: x.modelObj }))
  };
}

export function searchBrandModels(brandObj, query) {
  const normQ = normalizeCarText(query);
  if (!normQ) return brandObj.models;
  const tokens = normQ.split(' ').filter(Boolean);

  return brandObj.models
    .map((m) => {
      const hay = normalizeCarText(
        `${m.name} ${BODY_LABELS[m.body] || ''} ${m.engines.map((e) => `${e.name} ${e.fuel}`).join(' ')}`
      );
      const words = hay.split(' ');
      let score = 0;
      for (const t of tokens) {
        const ts = scoreTokenAgainstWords(t, hay, words);
        if (ts === 0) return null;
        score += ts;
      }
      return { m, score };
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score)
    .map((x) => x.m);
}

export function findBestEngineIndex(engines, query) {
  const normQ = normalizeCarText(query);
  if (!normQ || !engines || engines.length === 0) return 0;
  const tokens = normQ.split(' ').filter(Boolean);

  let bestIdx = 0;
  let bestScore = 0;
  engines.forEach((eng, idx) => {
    const hay = normalizeCarText(`${eng.name} ${eng.fuel}`);
    const words = hay.split(' ');
    let score = 0;
    for (const t of tokens) {
      score += scoreTokenAgainstWords(t, hay, words);
    }
    if (score > bestScore) {
      bestScore = score;
      bestIdx = idx;
    }
  });
  return bestIdx;
}

// Keep brands sorted alphabetically A-Z for easy browsing
CAR_CATALOG.sort((a, b) => a.brand.localeCompare(b.brand, 'en'));

const BRAND_ICON_PATHS = {
  Abarth:
    '<path d="M5 4h14v7c0 5-7 9-7 9s-7-4-7-9V4Z"/><path d="M12 7v9M9 10c0-1.5 6-1.5 6 0M9 13.5l3-1.5 3 1.5"/>',
  'Alfa Romeo':
    '<circle cx="12" cy="12" r="9"/><path d="M12 3v18M8 9h4M10 7v4M14.5 7.5c2 2 0 4 2 6s-1.5 3-1.5 3"/>',
  Audi:
    '<circle cx="5.2" cy="12" r="2.9"/><circle cx="9.7" cy="12" r="2.9"/><circle cx="14.3" cy="12" r="2.9"/><circle cx="18.8" cy="12" r="2.9"/>',
  BMW:
    '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5.5"/><path d="M12 6.5V12h5.5M6.5 12H12v5.5"/>',
  BYD:
    '<ellipse cx="12" cy="12" rx="10" ry="6"/><path d="M6.5 9.5v5h2a1.3 1.3 0 0 0 0-2.5 1.2 1.2 0 0 0 0-2.5Zm4.5 0 1.5 2.5 1.5-2.5M12.5 12v2.5M16 9.5v5h1.5a2.5 2.5 0 0 0 0-5Z"/>',
  'Chery / Omoda':
    '<path d="m12 4 8 15H16l-4-7.5L8 19H4l8-15Z"/><ellipse cx="12" cy="13.5" rx="7" ry="4"/>',
  Chevrolet:
    '<path d="M3 10h5V7h8v3h5v4h-5v3H8v-3H3v-4Z"/>',
  Chrysler:
    '<path d="M2 10h20l-2 4H4l-2-4Zm6 2h8"/><circle cx="12" cy="12" r="3"/>',
  Citroën:
    '<path d="m5 11 7-6 7 6M5 17l7-6 7 6"/>',
  Cupra:
    '<path d="m5 5 7 9 7-9-3 14-4-3-4 3-3-14Z"/>',
  Dacia:
    '<path d="M4 8h5l3 4-3 4H4M20 8h-5l-3 4 3 4h5"/>',
  Daewoo:
    '<path d="M12 18c-5 0-8-3.5-8-7 2 0 4 1.5 5 3 0-4 1.5-7 3-9 1.5 2 3 5 3 9 1-1.5 3-3 5-3 0 3.5-3 7-8 7Z"/>',
  Daihatsu:
    '<path d="M12 4 21 12l-9 8-9-8 9-8Z"/><path d="M9.5 9v6h2.8a3 3 0 0 0 0-6Z"/>',
  Dodge:
    '<path d="m6 18 4.5-12h3L9 18H6Zm6.5 0 4.5-12h3L15.5 18h-3Z"/>',
  'DS Automobiles':
    '<path d="M5 6h4.5a4.5 4.5 0 0 1 0 9H5V6Zm9 0 5 3-5 3 5 3-5 3"/>',
  Fiat:
    '<path d="M5 4h14v11c0 3.5-7 5-7 5s-7-1.5-7-5V4Z"/><path d="M8 9h2.5M8 12h2M8 9v6M12.5 9v6M15.5 9v6M14.5 9h2.5"/>',
  Ford:
    '<ellipse cx="12" cy="12" rx="10" ry="5.5"/><path d="M8 14.5c1.5-4 3-6 5-6m-4 3h3.5m1.5 2c1-1.5 2.5-1.5 2.5 0s-1.5 1.5-2.5 0Z"/>',
  Honda:
    '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8.5 7.5 8 16.5M15.5 7.5l.5 9M8.5 12h7"/>',
  Hyundai:
    '<ellipse cx="12" cy="12" rx="10" ry="6"/><path d="m9.5 8.5-2 7m9-7-2 7M8.5 12.5c2-1 5 0 7-1"/>',
  Infiniti:
    '<ellipse cx="12" cy="12" rx="10" ry="6.5"/><path d="M4.5 15.5 12 7.5l7.5 8M12 7.5V16"/>',
  Isuzu:
    '<rect x="4" y="6" width="16" height="12" rx="2"/><path d="M9 9v6M15 9v6M9 12h6"/>',
  Jaguar:
    '<circle cx="12" cy="12" r="9"/><path d="M6 15c2-4 7-5 12-4-2 1.5-4 2.5-4 4"/>',
  Jeep:
    '<rect x="3" y="6" width="18" height="12" rx="3"/><path d="M6.5 9v6M8.8 9v6M11 9v6M13 9v6M15.2 9v6M17.5 9v6"/>',
  Kia:
    '<path d="M4 16V8l5 4-5 4Zm7-8v8m4-8 5 8m-5-8h5"/>',
  Lada:
    '<ellipse cx="12" cy="12" rx="10" ry="6"/><path d="M12 7v7m0-7c2.5 1 4 3 4 5.5H9.5M7 14.5h10"/>',
  Lancia:
    '<path d="M5 4h14v9c0 4.5-7 7-7 7s-7-2.5-7-7V4Z"/><circle cx="12" cy="11" r="4"/><path d="M12 5v12M8.5 9.5h7"/>',
  'Land Rover':
    '<ellipse cx="12" cy="12" rx="10" ry="6"/><path d="M7.5 10v4h2.5m3.5-4v4m0-4h2a1.2 1.2 0 0 1 0 2.2h-2l2 1.8"/>',
  Lexus:
    '<ellipse cx="12" cy="12" rx="10" ry="7"/><path d="M12.5 6.5 8 15h8"/>',
  Mazda:
    '<ellipse cx="12" cy="12" rx="9" ry="7.5"/><path d="M4.5 9.5 12 14l7.5-4.5"/>',
  'Mercedes-Benz':
    '<circle cx="12" cy="12" r="9"/><path d="M12 3v9l7.5 4.5M12 12 4.5 16.5"/>',
  MG:
    '<polygon points="8,3 16,3 21,8 21,16 16,21 8,21 3,16 3,8"/><path d="M7.5 15V9l2.5 3.5L12.5 9v6M17.5 11a2 2 0 1 0 0 2h-1.8"/>',
  MINI:
    '<circle cx="12" cy="12" r="4"/><path d="M2 9h6M2 12h6M2 15h5M16 9h6M16 12h6M17 15h5"/>',
  Mitsubishi:
    '<path d="m12 4 3 5.5-3 5-3-5L12 4ZM5.5 18.5l3-5 5.5.5-3 5-5.5-.5Zm13 0-3-5-5.5.5 3 5 5.5-.5Z"/>',
  Nissan:
    '<circle cx="12" cy="12" r="7.5"/><path d="M3 12h18"/>',
  Opel:
    '<circle cx="12" cy="12" r="8"/><path d="m3 12 8-1-2 2 12-1"/>',
  Peugeot:
    '<path d="M5 4h14v10c0 4-7 7-7 7s-7-3-7-7V4Z"/><path d="M9 15c0-4 2-7 5-7l1.5 2-2.5 1.5 2 3"/>',
  Porsche:
    '<path d="M6 4h12v10c0 4-6 7-6 7s-6-3-6-7V4Z"/><path d="M12 4v17M6 11h12"/>',
  Renault:
    '<path d="m12 3 7 9-7 9-7-9 7-9Zm0 5-3 4 3 4 3-4-3-4Z"/>',
  Rover:
    '<path d="M6 4h12v10c0 4-6 7-6 7s-6-3-6-7V4Z"/><path d="M12 7v8m0-8c3 1.5 3.5 4 3 6H8.5m0 2h7"/>',
  Saab:
    '<circle cx="12" cy="12" r="9"/><path d="M9 8.5 12 6l3 2.5M9.5 15c.5-3 2-5 4.5-4.5s2 3 .5 4.5"/>',
  SEAT:
    '<path d="M5 7h14M5 12h14M5 17h14M17 7l-10 5m10 0-10 5"/>',
  Škoda:
    '<circle cx="12" cy="12" r="9"/><path d="M5 12h10l3-2-3 2-2 3m0-7 5 1"/>',
  Smart:
    '<path d="M13 7a5 5 0 1 0 0 10M15 9l4 3-4 3V9Z"/>',
  'SsangYong / KGM':
    '<ellipse cx="12" cy="12" rx="9" ry="7"/><path d="m6.5 11 5.5 2.5 5.5-2.5M8.5 14l3.5 1.5L15.5 14"/>',
  Subaru:
    '<ellipse cx="12" cy="12" rx="10" ry="6.5"/><path d="M8.5 9.5v4m-2-2h4M15 9.5v2m-1-1h2M17 12.5v2m-1-1h2M14 13.5v2m-1-1h2"/>',
  Suzuki:
    '<path d="m6 8 9-4 3 3-9 5 9 4-9 4-3-3 9-5-9-4Z"/>',
  Toyota:
    '<ellipse cx="12" cy="12" rx="10" ry="6.5"/><ellipse cx="12" cy="12" rx="3.2" ry="6.2"/><ellipse cx="12" cy="9.5" rx="6.8" ry="2.6"/>',
  Volkswagen:
    '<circle cx="12" cy="12" r="9"/><path d="m8 6.5 4 6 4-6M7 10.5l5 7 5-7"/>',
  Volvo:
    '<circle cx="11" cy="13" r="6.5"/><path d="m15.5 8.5 4.5-4.5M16 4h4v4M6 13h10"/>'
};

export function getBrandLogoSvg(brandName) {
  const paths = BRAND_ICON_PATHS[brandName];
  if (!paths) return '';
  return `<svg viewBox="0 0 24 24" class="brand-logo-svg" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
}
