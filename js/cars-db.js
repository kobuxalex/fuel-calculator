/**
 * Built-in catalog of global car brands, models, body styles, and real engine types,
 * plus offline SVG vehicle illustrations and online Wikipedia car photo lookup.
 */

const B = 'Βενζίνη';
const D = 'Diesel';
const L = 'LPG';

const E = {
  petrolSmall: [
    { name: '1.0 Ατμοσφαιρικός (65-75hp)', fuel: B },
    { name: '1.0 Turbo (90-115hp)', fuel: B },
    { name: '1.2 / 1.4 Βενζίνη (80-110hp)', fuel: B },
    { name: '1.0 / 1.2 LPG (Εργοστασιακό)', fuel: L }
  ],
  compactMix: [
    { name: '1.0 Turbo (100-115hp)', fuel: B },
    { name: '1.2 Turbo (100-130hp)', fuel: B },
    { name: '1.5 / 1.6 Hybrid (116-140hp)', fuel: B },
    { name: '1.5 / 1.6 Diesel (100-130hp)', fuel: D },
    { name: 'LPG / Υγραέριο', fuel: L }
  ],
  vwGroupCompact: [
    { name: '1.0 TSI (95-115hp)', fuel: B },
    { name: '1.5 TSI / eTSI (130-150hp)', fuel: B },
    { name: '2.0 TSI GTI/R (200-320hp)', fuel: B },
    { name: '1.6 TDI (115hp)', fuel: D },
    { name: '2.0 TDI (150-200hp)', fuel: D }
  ],
  suvMix: [
    { name: '1.2 / 1.3 Turbo (130-160hp)', fuel: B },
    { name: '1.5 / 1.6 Turbo (150-190hp)', fuel: B },
    { name: '1.6 / 2.0 Hybrid / PHEV', fuel: B },
    { name: '1.5 / 1.6 Diesel (115-136hp)', fuel: D },
    { name: '2.0 Diesel (150-200hp)', fuel: D }
  ],
  premiumSedanSuv: [
    { name: '1.5 / 1.6 Turbo Βενζίνη', fuel: B },
    { name: '2.0 Turbo Βενζίνη', fuel: B },
    { name: 'Plug-in Hybrid (Βενζίνη)', fuel: B },
    { name: '2.0 Diesel (150-200hp)', fuel: D },
    { name: '3.0 Diesel / Βενζίνη', fuel: D }
  ],
  pickup: [
    { name: '2.0 / 2.2 Diesel', fuel: D },
    { name: '2.4 / 2.8 Diesel', fuel: D },
    { name: '3.0 V6 Diesel', fuel: D },
    { name: 'Βενζίνη / V6', fuel: B }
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
    brand: 'Toyota',
    country: 'Ιαπωνία',
    accent: '#ef4444',
    models: [
      { name: 'Aygo / Aygo X', body: 'city', engines: [{ name: '1.0 VVT-i (72hp)', fuel: B }] },
      {
        name: 'Yaris',
        body: 'hatchback',
        engines: [
          { name: '1.0 VVT-i (72hp)', fuel: B },
          { name: '1.5 VVT-i (125hp)', fuel: B },
          { name: '1.5 Hybrid (116/130hp)', fuel: B },
          { name: '1.4 D-4D (90hp)', fuel: D },
          { name: '1.6 GR Yaris (261hp)', fuel: B }
        ]
      },
      { name: 'Yaris Cross', body: 'suv', engines: [{ name: '1.5 VVT-i (125hp)', fuel: B }, { name: '1.5 Hybrid (116/130hp)', fuel: B }] },
      {
        name: 'Corolla',
        body: 'hatchback',
        engines: [
          { name: '1.2 Turbo (116hp)', fuel: B },
          { name: '1.6 Valvematic (132hp)', fuel: B },
          { name: '1.8 / 2.0 Hybrid (140/196hp)', fuel: B },
          { name: '1.4 / 2.0 D-4D', fuel: D }
        ]
      },
      { name: 'C-HR', body: 'suv', engines: [{ name: '1.2 Turbo (116hp)', fuel: B }, { name: '1.8 / 2.0 Hybrid / PHEV', fuel: B }] },
      { name: 'RAV4', body: 'suv', engines: [{ name: '2.0 Βενζίνη', fuel: B }, { name: '2.5 Hybrid / PHEV', fuel: B }, { name: '2.0 / 2.2 D-4D', fuel: D }] },
      { name: 'Auris', body: 'hatchback', engines: [{ name: '1.2 Turbo / 1.6 Βενζίνη', fuel: B }, { name: '1.8 Hybrid', fuel: B }, { name: '1.4 / 1.6 D-4D', fuel: D }] },
      { name: 'Avensis', body: 'sedan', engines: [{ name: '1.6 / 1.8 Βενζίνη', fuel: B }, { name: '1.6 / 2.0 D-4D', fuel: D }] },
      { name: 'Camry', body: 'sedan', engines: [{ name: '2.5 Hybrid', fuel: B }, { name: '2.0 / 2.5 Βενζίνη', fuel: B }] },
      { name: 'Land Cruiser', body: 'suv', engines: [{ name: '2.8 / 3.0 D-4D Diesel', fuel: D }, { name: 'V6 / V8 Βενζίνη', fuel: B }] },
      { name: 'Hilux', body: 'pickup', engines: E.pickup }
    ]
  },
  {
    brand: 'Volkswagen',
    country: 'Γερμανία',
    accent: '#2563eb',
    models: [
      { name: 'up!', body: 'city', engines: [{ name: '1.0 MPI (60-75hp)', fuel: B }, { name: '1.0 TSI GTI (115hp)', fuel: B }] },
      { name: 'Polo', body: 'hatchback', engines: [{ name: '1.0 MPI (80hp)', fuel: B }, { name: '1.0 TSI (95-115hp)', fuel: B }, { name: '2.0 TSI GTI (207hp)', fuel: B }, { name: '1.6 TDI (95hp)', fuel: D }] },
      { name: 'Golf', body: 'hatchback', engines: E.vwGroupCompact },
      { name: 'T-Cross', body: 'suv', engines: [{ name: '1.0 TSI (95-115hp)', fuel: B }, { name: '1.5 TSI (150hp)', fuel: B }, { name: '1.6 TDI (95hp)', fuel: D }] },
      { name: 'T-Roc', body: 'suv', engines: E.vwGroupCompact },
      { name: 'Taigo', body: 'suv', engines: [{ name: '1.0 TSI (95-115hp)', fuel: B }, { name: '1.5 TSI (150hp)', fuel: B }] },
      { name: 'Tiguan', body: 'suv', engines: [{ name: '1.5 TSI / eTSI (130-150hp)', fuel: B }, { name: '1.4 / 1.5 eHybrid', fuel: B }, { name: '2.0 TSI', fuel: B }, { name: '2.0 TDI (150-200hp)', fuel: D }] },
      { name: 'Passat', body: 'sedan', engines: [{ name: '1.5 TSI / eTSI', fuel: B }, { name: '1.4 / 1.5 GTE eHybrid', fuel: B }, { name: '1.6 / 2.0 TDI', fuel: D }] },
      { name: 'Arteon', body: 'sedan', engines: [{ name: '1.5 / 2.0 TSI', fuel: B }, { name: '2.0 TDI', fuel: D }] },
      { name: 'Touareg', body: 'suv', engines: [{ name: '3.0 V6 TDI', fuel: D }, { name: '3.0 V6 TSI / eHybrid', fuel: B }] },
      { name: 'Amarok', body: 'pickup', engines: E.pickup }
    ]
  },
  {
    brand: 'Peugeot',
    country: 'Γαλλία',
    accent: '#38bdf8',
    models: [
      { name: '108', body: 'city', engines: [{ name: '1.0 VTi (72hp)', fuel: B }, { name: '1.2 PureTech (82hp)', fuel: B }] },
      { name: '208', body: 'hatchback', engines: [{ name: '1.2 PureTech (75-130hp)', fuel: B }, { name: '1.2 Hybrid (100-136hp)', fuel: B }, { name: '1.5 / 1.6 BlueHDi (100hp)', fuel: D }] },
      { name: '2008', body: 'suv', engines: [{ name: '1.2 PureTech (100-130hp)', fuel: B }, { name: '1.2 Hybrid (136hp)', fuel: B }, { name: '1.5 BlueHDi (110-130hp)', fuel: D }] },
      { name: '308', body: 'hatchback', engines: [{ name: '1.2 PureTech (130hp)', fuel: B }, { name: '1.6 Hybrid / PHEV', fuel: B }, { name: '1.5 / 1.6 BlueHDi', fuel: D }] },
      { name: '3008', body: 'suv', engines: [{ name: '1.2 PureTech / Hybrid', fuel: B }, { name: '1.6 PureTech / PHEV', fuel: B }, { name: '1.5 / 2.0 BlueHDi', fuel: D }] },
      { name: '408', body: 'coupe', engines: [{ name: '1.2 PureTech / Hybrid', fuel: B }, { name: '1.6 Plug-in Hybrid', fuel: B }] },
      { name: '5008', body: 'suv', engines: [{ name: '1.2 PureTech / Hybrid', fuel: B }, { name: '1.5 / 2.0 BlueHDi', fuel: D }] },
      { name: '508', body: 'sedan', engines: [{ name: '1.6 PureTech / Hybrid', fuel: B }, { name: '1.5 / 2.0 BlueHDi', fuel: D }] }
    ]
  },
  {
    brand: 'Hyundai',
    country: 'Ν. Κορέα',
    accent: '#0ea5e9',
    models: [
      { name: 'i10', body: 'city', engines: [{ name: '1.0 MPI (67hp)', fuel: B }, { name: '1.0 T-GDi (100hp)', fuel: B }, { name: '1.2 MPI (84hp)', fuel: B }] },
      { name: 'i20', body: 'hatchback', engines: [{ name: '1.2 MPI (84hp)', fuel: B }, { name: '1.0 T-GDi (100-120hp)', fuel: B }, { name: '1.6 T-GDi N (204hp)', fuel: B }, { name: '1.1 / 1.4 CRDi', fuel: D }] },
      { name: 'i30', body: 'hatchback', engines: [{ name: '1.0 / 1.5 T-GDi', fuel: B }, { name: '2.0 T-GDi N (280hp)', fuel: B }, { name: '1.6 CRDi (115-136hp)', fuel: D }] },
      { name: 'Bayon', body: 'suv', engines: [{ name: '1.2 MPI (84hp)', fuel: B }, { name: '1.0 T-GDi (100-120hp)', fuel: B }] },
      { name: 'Kona', body: 'suv', engines: [{ name: '1.0 T-GDi (120hp)', fuel: B }, { name: '1.6 T-GDi (198hp)', fuel: B }, { name: '1.6 Hybrid (141hp)', fuel: B }, { name: '1.6 CRDi', fuel: D }] },
      { name: 'Tucson', body: 'suv', engines: [{ name: '1.6 T-GDi (150-180hp)', fuel: B }, { name: '1.6 T-GDi Hybrid / PHEV', fuel: B }, { name: '1.6 CRDi (136hp)', fuel: D }] },
      { name: 'Santa Fe', body: 'suv', engines: [{ name: '1.6 T-GDi Hybrid / PHEV', fuel: B }, { name: '2.2 CRDi Diesel', fuel: D }] }
    ]
  },
  {
    brand: 'Kia',
    country: 'Ν. Κορέα',
    accent: '#dc2626',
    models: [
      { name: 'Picanto', body: 'city', engines: [{ name: '1.0 MPI (67hp)', fuel: B }, { name: '1.0 T-GDi (100hp)', fuel: B }, { name: '1.2 MPI (84hp)', fuel: B }] },
      { name: 'Rio', body: 'hatchback', engines: [{ name: '1.2 MPI (84hp)', fuel: B }, { name: '1.0 T-GDi (100-120hp)', fuel: B }, { name: '1.4 CRDi', fuel: D }] },
      { name: 'Stonic', body: 'suv', engines: [{ name: '1.2 MPI (84hp)', fuel: B }, { name: '1.0 T-GDi (100-120hp)', fuel: B }] },
      { name: 'Ceed / XCeed', body: 'hatchback', engines: [{ name: '1.0 / 1.5 T-GDi', fuel: B }, { name: '1.6 Plug-in Hybrid', fuel: B }, { name: '1.6 CRDi', fuel: D }] },
      { name: 'Niro', body: 'suv', engines: [{ name: '1.6 GDi Hybrid / PHEV', fuel: B }] },
      { name: 'Sportage', body: 'suv', engines: [{ name: '1.6 T-GDi (150-180hp)', fuel: B }, { name: '1.6 T-GDi Hybrid / PHEV', fuel: B }, { name: '1.6 CRDi (136hp)', fuel: D }] },
      { name: 'Sorento', body: 'suv', engines: [{ name: '1.6 T-GDi Hybrid / PHEV', fuel: B }, { name: '2.2 CRDi', fuel: D }] }
    ]
  },
  {
    brand: 'Opel',
    country: 'Γερμανία',
    accent: '#eab308',
    models: [
      { name: 'Corsa', body: 'hatchback', engines: [{ name: '1.2 Ατμοσφαιρικός (75hp)', fuel: B }, { name: '1.2 Turbo (100-130hp)', fuel: B }, { name: '1.2 Hybrid (100-136hp)', fuel: B }, { name: '1.3 / 1.5 Diesel', fuel: D }, { name: '1.4 LPG', fuel: L }] },
      { name: 'Astra', body: 'hatchback', engines: [{ name: '1.2 Turbo (110-130hp)', fuel: B }, { name: '1.6 Plug-in Hybrid', fuel: B }, { name: '1.5 / 1.6 Diesel', fuel: D }] },
      { name: 'Crossland', body: 'suv', engines: [{ name: '1.2 Turbo (110-130hp)', fuel: B }, { name: '1.5 Diesel (110hp)', fuel: D }] },
      { name: 'Mokka', body: 'suv', engines: [{ name: '1.2 Turbo (100-136hp)', fuel: B }, { name: '1.5 Diesel (110hp)', fuel: D }] },
      { name: 'Grandland', body: 'suv', engines: [{ name: '1.2 Turbo / Hybrid', fuel: B }, { name: '1.6 PHEV', fuel: B }, { name: '1.5 Diesel', fuel: D }] },
      { name: 'Insignia', body: 'sedan', engines: [{ name: '1.5 / 2.0 Turbo Βενζίνη', fuel: B }, { name: '1.6 / 2.0 CDTi', fuel: D }] }
    ]
  },
  {
    brand: 'Citroën',
    country: 'Γαλλία',
    accent: '#e11d48',
    models: [
      { name: 'C1', body: 'city', engines: [{ name: '1.0 VTi (72hp)', fuel: B }] },
      { name: 'C3', body: 'hatchback', engines: [{ name: '1.2 PureTech (83-110hp)', fuel: B }, { name: '1.2 Hybrid (100hp)', fuel: B }, { name: '1.5 / 1.6 BlueHDi', fuel: D }] },
      { name: 'C3 Aircross', body: 'suv', engines: [{ name: '1.2 PureTech (110-130hp)', fuel: B }, { name: '1.5 BlueHDi', fuel: D }] },
      { name: 'C4 / C4 X', body: 'coupe', engines: [{ name: '1.2 PureTech (100-130hp)', fuel: B }, { name: '1.2 Hybrid (136hp)', fuel: B }, { name: '1.5 BlueHDi (130hp)', fuel: D }] },
      { name: 'C5 Aircross', body: 'suv', engines: [{ name: '1.2 PureTech / Hybrid', fuel: B }, { name: '1.6 PHEV', fuel: B }, { name: '1.5 BlueHDi', fuel: D }] }
    ]
  },
  {
    brand: 'Renault',
    country: 'Γαλλία',
    accent: '#f59e0b',
    models: [
      { name: 'Twingo', body: 'city', engines: [{ name: '1.0 SCe (65hp)', fuel: B }, { name: '0.9 TCe (90hp)', fuel: B }] },
      { name: 'Clio', body: 'hatchback', engines: [{ name: '1.0 SCe (65hp)', fuel: B }, { name: '1.0 TCe (90-100hp)', fuel: B }, { name: '1.0 TCe LPG (100hp)', fuel: L }, { name: '1.6 E-Tech Hybrid (145hp)', fuel: B }, { name: '1.5 Blue dCi', fuel: D }] },
      { name: 'Captur', body: 'suv', engines: [{ name: '1.0 TCe (90hp)', fuel: B }, { name: '1.0 TCe LPG (100hp)', fuel: L }, { name: '1.3 TCe (140-160hp)', fuel: B }, { name: '1.6 E-Tech Hybrid', fuel: B }, { name: '1.5 dCi', fuel: D }] },
      { name: 'Megane', body: 'hatchback', engines: [{ name: '1.3 TCe (140hp)', fuel: B }, { name: '1.5 dCi / Blue dCi', fuel: D }] },
      { name: 'Arkana', body: 'coupe', engines: [{ name: '1.3 TCe Mild Hybrid', fuel: B }, { name: '1.6 E-Tech Hybrid', fuel: B }] },
      { name: 'Austral', body: 'suv', engines: [{ name: '1.3 Mild Hybrid', fuel: B }, { name: '1.2 E-Tech Full Hybrid', fuel: B }] },
      { name: 'Kadjar', body: 'suv', engines: [{ name: '1.3 TCe', fuel: B }, { name: '1.5 / 1.7 dCi', fuel: D }] }
    ]
  },
  {
    brand: 'Suzuki',
    country: 'Ιαπωνία',
    accent: '#2563eb',
    models: [
      { name: 'Ignis', body: 'city', engines: [{ name: '1.2 Dualjet Hybrid (83hp)', fuel: B }] },
      { name: 'Swift', body: 'hatchback', engines: [{ name: '1.2 Dualjet Hybrid (83hp)', fuel: B }, { name: '1.0 Boosterjet (112hp)', fuel: B }, { name: '1.4 Boosterjet Sport', fuel: B }] },
      { name: 'Vitara', body: 'suv', engines: [{ name: '1.4 Boosterjet Hybrid (129hp)', fuel: B }, { name: '1.5 Strong Hybrid (116hp)', fuel: B }, { name: '1.6 DDiS', fuel: D }] },
      { name: 'S-Cross', body: 'suv', engines: [{ name: '1.4 Boosterjet Hybrid (129hp)', fuel: B }, { name: '1.5 Strong Hybrid (116hp)', fuel: B }, { name: '1.6 DDiS', fuel: D }] },
      { name: 'Jimny', body: 'suv', engines: [{ name: '1.5 VVT (102hp)', fuel: B }, { name: '1.3 VVT', fuel: B }] }
    ]
  },
  {
    brand: 'Nissan',
    country: 'Ιαπωνία',
    accent: '#ef4444',
    models: [
      { name: 'Micra', body: 'hatchback', engines: [{ name: '1.0 IG-T (92hp)', fuel: B }, { name: '1.2 / 0.9 IG-T', fuel: B }, { name: '1.5 dCi', fuel: D }] },
      { name: 'Juke', body: 'suv', engines: [{ name: '1.0 DIG-T (114hp)', fuel: B }, { name: '1.6 Hybrid (143hp)', fuel: B }, { name: '1.5 dCi', fuel: D }] },
      { name: 'Qashqai', body: 'suv', engines: [{ name: '1.3 DIG-T Mild Hybrid (140-158hp)', fuel: B }, { name: '1.5 e-Power Hybrid (190hp)', fuel: B }, { name: '1.5 / 1.6 / 1.7 dCi', fuel: D }] },
      { name: 'X-Trail', body: 'suv', engines: [{ name: '1.5 VC-T / e-Power Hybrid', fuel: B }, { name: '1.6 / 1.7 / 2.0 dCi', fuel: D }] },
      { name: 'Navara', body: 'pickup', engines: E.pickup }
    ]
  },
  {
    brand: 'Dacia',
    country: 'Ρουμανία',
    accent: '#10b981',
    models: [
      { name: 'Sandero / Stepway', body: 'hatchback', engines: [{ name: '1.0 SCe (65hp)', fuel: B }, { name: '1.0 TCe (90-110hp)', fuel: B }, { name: '1.0 ECO-G LPG (100hp)', fuel: L }, { name: '1.5 dCi', fuel: D }] },
      { name: 'Duster', body: 'suv', engines: [{ name: '1.0 / 1.2 TCe', fuel: B }, { name: '1.0 ECO-G LPG (100hp)', fuel: L }, { name: '1.6 Hybrid (140hp)', fuel: B }, { name: '1.5 Blue dCi (115hp)', fuel: D }] },
      { name: 'Jogger', body: 'wagon', engines: [{ name: '1.0 TCe (110hp)', fuel: B }, { name: '1.0 ECO-G LPG (100hp)', fuel: L }, { name: '1.6 Hybrid (140hp)', fuel: B }] }
    ]
  },
  {
    brand: 'Fiat',
    country: 'Ιταλία',
    accent: '#dc2626',
    models: [
      { name: 'Panda', body: 'city', engines: [{ name: '1.0 Hybrid (70hp)', fuel: B }, { name: '1.2 Βενζίνη (69hp)', fuel: B }, { name: '1.2 LPG', fuel: L }, { name: '1.3 MultiJet', fuel: D }] },
      { name: '500', body: 'city', engines: [{ name: '1.0 Hybrid (70hp)', fuel: B }, { name: '1.2 Βενζίνη (69hp)', fuel: B }, { name: '0.9 TwinAir', fuel: B }, { name: '1.3 MultiJet', fuel: D }] },
      { name: '500X', body: 'suv', engines: [{ name: '1.0 / 1.3 FireFly', fuel: B }, { name: '1.5 Hybrid (130hp)', fuel: B }, { name: '1.3 / 1.6 MultiJet', fuel: D }] },
      { name: 'Tipo', body: 'hatchback', engines: [{ name: '1.0 FireFly (100hp)', fuel: B }, { name: '1.5 Hybrid (130hp)', fuel: B }, { name: '1.3 / 1.6 MultiJet', fuel: D }] },
      { name: 'Punto', body: 'hatchback', engines: E.compactMix }
    ]
  },
  {
    brand: 'Ford',
    country: 'ΗΠΑ / Ευρώπη',
    accent: '#1d4ed8',
    models: [
      { name: 'Fiesta', body: 'hatchback', engines: [{ name: '1.1 Ti-VCT (75hp)', fuel: B }, { name: '1.0 EcoBoost (100-155hp)', fuel: B }, { name: '1.5 EcoBoost ST (200hp)', fuel: B }, { name: '1.5 TDCi', fuel: D }] },
      { name: 'Puma', body: 'suv', engines: [{ name: '1.0 EcoBoost Hybrid (125-170hp)', fuel: B }, { name: '1.5 EcoBlue', fuel: D }] },
      { name: 'Focus', body: 'hatchback', engines: [{ name: '1.0 EcoBoost Hybrid (125-155hp)', fuel: B }, { name: '2.3 EcoBoost ST (280hp)', fuel: B }, { name: '1.5 EcoBlue (115hp)', fuel: D }] },
      { name: 'Kuga', body: 'suv', engines: [{ name: '1.5 EcoBoost (150hp)', fuel: B }, { name: '2.5 Hybrid / PHEV', fuel: B }, { name: '1.5 / 2.0 EcoBlue', fuel: D }] },
      { name: 'Mustang', body: 'coupe', engines: [{ name: '2.3 EcoBoost', fuel: B }, { name: '5.0 V8 GT', fuel: B }] },
      { name: 'Ranger', body: 'pickup', engines: E.pickup }
    ]
  },
  {
    brand: 'BMW',
    country: 'Γερμανία',
    accent: '#3b82f6',
    models: [
      { name: 'Σειρά 1 (116i/118i/120i/116d)', body: 'hatchback', engines: E.premiumSedanSuv },
      { name: 'Σειρά 2 / Active Tourer', body: 'coupe', engines: E.premiumSedanSuv },
      { name: 'Σειρά 3 (318i/320i/320d/330e)', body: 'sedan', engines: E.premiumSedanSuv },
      { name: 'Σειρά 4 / Gran Coupé', body: 'coupe', engines: E.premiumSedanSuv },
      { name: 'Σειρά 5', body: 'sedan', engines: E.premiumSedanSuv },
      { name: 'X1', body: 'suv', engines: E.premiumSedanSuv },
      { name: 'X2', body: 'suv', engines: E.premiumSedanSuv },
      { name: 'X3', body: 'suv', engines: E.premiumSedanSuv },
      { name: 'X5', body: 'suv', engines: E.premiumSedanSuv }
    ]
  },
  {
    brand: 'Mercedes-Benz',
    country: 'Γερμανία',
    accent: '#94a3b8',
    models: [
      { name: 'A-Class (A180/A200/A180d)', body: 'hatchback', engines: E.premiumSedanSuv },
      { name: 'B-Class', body: 'hatchback', engines: E.premiumSedanSuv },
      { name: 'CLA', body: 'coupe', engines: E.premiumSedanSuv },
      { name: 'C-Class (C180/C200/C220d/C300e)', body: 'sedan', engines: E.premiumSedanSuv },
      { name: 'E-Class', body: 'sedan', engines: E.premiumSedanSuv },
      { name: 'GLA', body: 'suv', engines: E.premiumSedanSuv },
      { name: 'GLB', body: 'suv', engines: E.premiumSedanSuv },
      { name: 'GLC', body: 'suv', engines: E.premiumSedanSuv },
      { name: 'GLE', body: 'suv', engines: E.premiumSedanSuv }
    ]
  },
  {
    brand: 'Audi',
    country: 'Γερμανία',
    accent: '#ef4444',
    models: [
      { name: 'A1', body: 'hatchback', engines: [{ name: '25 / 30 TFSI (95-115hp)', fuel: B }, { name: '35 / 40 TFSI (150-207hp)', fuel: B }] },
      { name: 'A3', body: 'hatchback', engines: E.vwGroupCompact },
      { name: 'A4', body: 'sedan', engines: E.premiumSedanSuv },
      { name: 'A5', body: 'coupe', engines: E.premiumSedanSuv },
      { name: 'A6', body: 'sedan', engines: E.premiumSedanSuv },
      { name: 'Q2', body: 'suv', engines: E.vwGroupCompact },
      { name: 'Q3', body: 'suv', engines: E.vwGroupCompact },
      { name: 'Q5', body: 'suv', engines: E.premiumSedanSuv }
    ]
  },
  {
    brand: 'Škoda',
    country: 'Τσεχία',
    accent: '#10b981',
    models: [
      { name: 'Fabia', body: 'hatchback', engines: [{ name: '1.0 MPI (80hp)', fuel: B }, { name: '1.0 TSI (95-115hp)', fuel: B }, { name: '1.5 TSI (150hp)', fuel: B }] },
      { name: 'Scala', body: 'hatchback', engines: E.vwGroupCompact },
      { name: 'Kamiq', body: 'suv', engines: [{ name: '1.0 TSI (95-115hp)', fuel: B }, { name: '1.5 TSI (150hp)', fuel: B }] },
      { name: 'Octavia', body: 'sedan', engines: E.vwGroupCompact },
      { name: 'Karoq', body: 'suv', engines: E.vwGroupCompact },
      { name: 'Kodiaq', body: 'suv', engines: [{ name: '1.5 TSI / PHEV', fuel: B }, { name: '2.0 TSI', fuel: B }, { name: '2.0 TDI', fuel: D }] },
      { name: 'Superb', body: 'sedan', engines: E.premiumSedanSuv }
    ]
  },
  {
    brand: 'SEAT',
    country: 'Ισπανία',
    accent: '#f97316',
    models: [
      { name: 'Ibiza', body: 'hatchback', engines: [{ name: '1.0 MPI (80hp)', fuel: B }, { name: '1.0 TSI (95-115hp)', fuel: B }, { name: '1.5 TSI (150hp)', fuel: B }] },
      { name: 'Arona', body: 'suv', engines: [{ name: '1.0 TSI (95-115hp)', fuel: B }, { name: '1.5 TSI (150hp)', fuel: B }, { name: '1.6 TDI', fuel: D }] },
      { name: 'Leon', body: 'hatchback', engines: E.vwGroupCompact },
      { name: 'Ateca', body: 'suv', engines: E.vwGroupCompact }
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
    brand: 'Mazda',
    country: 'Ιαπωνία',
    accent: '#ef4444',
    models: [
      { name: 'Mazda2', body: 'hatchback', engines: [{ name: '1.5 Skyactiv-G (75-115hp)', fuel: B }, { name: '1.5 Hybrid (116hp)', fuel: B }] },
      { name: 'Mazda3', body: 'hatchback', engines: [{ name: '2.0 / 2.5 e-Skyactiv G/X', fuel: B }, { name: '1.5 / 1.8 / 2.2 Skyactiv-D', fuel: D }] },
      { name: 'CX-3', body: 'suv', engines: [{ name: '2.0 Skyactiv-G', fuel: B }, { name: '1.5 / 1.8 Skyactiv-D', fuel: D }] },
      { name: 'CX-30', body: 'suv', engines: [{ name: '2.0 / 2.5 e-Skyactiv G/X', fuel: B }, { name: '1.8 Skyactiv-D', fuel: D }] },
      { name: 'CX-5', body: 'suv', engines: [{ name: '2.0 / 2.5 e-Skyactiv G', fuel: B }, { name: '2.2 Skyactiv-D', fuel: D }] },
      { name: 'MX-5', body: 'coupe', engines: [{ name: '1.5 Skyactiv-G (132hp)', fuel: B }, { name: '2.0 Skyactiv-G (184hp)', fuel: B }] }
    ]
  },
  {
    brand: 'Honda',
    country: 'Ιαπωνία',
    accent: '#dc2626',
    models: [
      { name: 'Jazz', body: 'hatchback', engines: [{ name: '1.3 / 1.5 i-VTEC', fuel: B }, { name: '1.5 e:HEV Hybrid', fuel: B }] },
      { name: 'Civic', body: 'hatchback', engines: [{ name: '1.0 / 1.5 VTEC Turbo', fuel: B }, { name: '2.0 e:HEV Hybrid', fuel: B }, { name: '2.0 Type R', fuel: B }, { name: '1.6 i-DTEC', fuel: D }] },
      { name: 'HR-V', body: 'suv', engines: [{ name: '1.5 i-VTEC / e:HEV Hybrid', fuel: B }, { name: '1.6 i-DTEC', fuel: D }] },
      { name: 'ZR-V', body: 'suv', engines: [{ name: '2.0 e:HEV Hybrid', fuel: B }] },
      { name: 'CR-V', body: 'suv', engines: [{ name: '1.5 VTEC Turbo', fuel: B }, { name: '2.0 e:HEV / e:PHEV Hybrid', fuel: B }, { name: '1.6 / 2.2 i-DTEC', fuel: D }] }
    ]
  },
  {
    brand: 'Volvo',
    country: 'Σουηδία',
    accent: '#38bdf8',
    models: [
      { name: 'V40', body: 'hatchback', engines: E.premiumSedanSuv },
      { name: 'S60 / V60', body: 'wagon', engines: E.premiumSedanSuv },
      { name: 'XC40', body: 'suv', engines: [{ name: '1.5 T2/T3/B3 Βενζίνη', fuel: B }, { name: '2.0 B4/B5 Mild Hybrid', fuel: B }, { name: 'T4/T5 Plug-in Hybrid', fuel: B }, { name: '2.0 D3/D4 Diesel', fuel: D }] },
      { name: 'XC60', body: 'suv', engines: E.premiumSedanSuv },
      { name: 'XC90', body: 'suv', engines: E.premiumSedanSuv }
    ]
  },
  {
    brand: 'MINI',
    country: 'Ην. Βασίλειο',
    accent: '#10b981',
    models: [
      { name: 'Cooper / 3-Door / 5-Door', body: 'hatchback', engines: [{ name: '1.5 TwinPower Turbo (102-156hp)', fuel: B }, { name: '2.0 Cooper S / JCW (178-231hp)', fuel: B }, { name: '1.5 / 2.0 Diesel', fuel: D }] },
      { name: 'Countryman', body: 'suv', engines: [{ name: '1.5 / 2.0 TwinPower Turbo', fuel: B }, { name: '1.5 Plug-in Hybrid', fuel: B }, { name: '2.0 Diesel', fuel: D }] },
      { name: 'Clubman', body: 'wagon', engines: E.premiumSedanSuv }
    ]
  },
  {
    brand: 'Jeep',
    country: 'ΗΠΑ',
    accent: '#22c55e',
    models: [
      { name: 'Avenger', body: 'suv', engines: [{ name: '1.2 Turbo (100hp)', fuel: B }, { name: '1.2 e-Hybrid (100hp)', fuel: B }] },
      { name: 'Renegade', body: 'suv', engines: [{ name: '1.0 / 1.3 Turbo', fuel: B }, { name: '1.5 e-Hybrid / 4xe PHEV', fuel: B }, { name: '1.6 / 2.0 MultiJet', fuel: D }] },
      { name: 'Compass', body: 'suv', engines: [{ name: '1.3 Turbo / 1.5 e-Hybrid / 4xe', fuel: B }, { name: '1.6 / 2.0 MultiJet', fuel: D }] },
      { name: 'Wrangler', body: 'suv', engines: [{ name: '2.0 Turbo / 4xe PHEV', fuel: B }, { name: '2.2 CRD / 2.8 CRD', fuel: D }] }
    ]
  },
  {
    brand: 'Alfa Romeo',
    country: 'Ιταλία',
    accent: '#dc2626',
    models: [
      { name: 'MiTo', body: 'hatchback', engines: E.compactMix },
      { name: 'Giulietta', body: 'hatchback', engines: [{ name: '1.4 TB / MultiAir (120-170hp)', fuel: B }, { name: '1.6 / 2.0 JTDm', fuel: D }] },
      { name: 'Junior', body: 'suv', engines: [{ name: '1.2 Ibrida (136hp)', fuel: B }] },
      { name: 'Tonale', body: 'suv', engines: [{ name: '1.5 Hybrid (130-160hp)', fuel: B }, { name: '1.3 PHEV Q4', fuel: B }, { name: '1.6 Diesel (130hp)', fuel: D }] },
      { name: 'Giulia', body: 'sedan', engines: [{ name: '2.0 Turbo (200-280hp)', fuel: B }, { name: '2.9 V6 Quadrifoglio', fuel: B }, { name: '2.2 JTDm', fuel: D }] },
      { name: 'Stelvio', body: 'suv', engines: [{ name: '2.0 Turbo (280hp)', fuel: B }, { name: '2.2 JTDm', fuel: D }] }
    ]
  },
  {
    brand: 'Mitsubishi',
    country: 'Ιαπωνία',
    accent: '#ef4444',
    models: [
      { name: 'Space Star', body: 'city', engines: [{ name: '1.2 MIVEC (71hp)', fuel: B }] },
      { name: 'Colt', body: 'hatchback', engines: [{ name: '1.0 MPI / Turbo', fuel: B }, { name: '1.6 Hybrid', fuel: B }] },
      { name: 'ASX', body: 'suv', engines: E.suvMix },
      { name: 'Eclipse Cross', body: 'suv', engines: [{ name: '1.5 Turbo', fuel: B }, { name: '2.4 PHEV', fuel: B }] },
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
      { name: 'Impreza', body: 'hatchback', engines: [{ name: '1.6 / 2.0 Boxer Βενζίνη', fuel: B }] },
      { name: 'XV / Crosstrek', body: 'suv', engines: [{ name: '1.6 / 2.0 e-Boxer Hybrid', fuel: B }, { name: '2.0D Boxer Diesel', fuel: D }] },
      { name: 'Forester', body: 'suv', engines: [{ name: '2.0 e-Boxer Hybrid', fuel: B }, { name: '2.0D Boxer Diesel', fuel: D }] }
    ]
  },
  {
    brand: 'Lexus',
    country: 'Ιαπωνία',
    accent: '#94a3b8',
    models: [
      { name: 'LBX', body: 'suv', engines: [{ name: '1.5 Hybrid (136hp)', fuel: B }] },
      { name: 'UX', body: 'suv', engines: [{ name: '2.0 Hybrid (250h/300h)', fuel: B }] },
      { name: 'NX', body: 'suv', engines: [{ name: '2.5 Hybrid / PHEV (350h/450h+)', fuel: B }] },
      { name: 'RX', body: 'suv', engines: [{ name: '2.5 / 3.5 Hybrid', fuel: B }] }
    ]
  },
  {
    brand: 'Land Rover',
    country: 'Ην. Βασίλειο',
    accent: '#10b981',
    models: [
      { name: 'Range Rover Evoque', body: 'suv', engines: E.premiumSedanSuv },
      { name: 'Discovery Sport', body: 'suv', engines: E.premiumSedanSuv },
      { name: 'Defender', body: 'suv', engines: E.premiumSedanSuv },
      { name: 'Range Rover / Sport', body: 'suv', engines: E.premiumSedanSuv }
    ]
  },
  {
    brand: 'Porsche',
    country: 'Γερμανία',
    accent: '#eab308',
    models: [
      { name: 'Macan', body: 'suv', engines: [{ name: '2.0 Turbo Βενζίνη', fuel: B }, { name: '2.9 / 3.0 V6 Turbo', fuel: B }, { name: '3.0 V6 Diesel', fuel: D }] },
      { name: 'Cayenne', body: 'suv', engines: [{ name: '3.0 / 4.0 V6/V8 Βενζίνη / E-Hybrid', fuel: B }, { name: '3.0 / 4.2 Diesel', fuel: D }] },
      { name: '911', body: 'coupe', engines: [{ name: '3.0 / 3.8 / 4.0 Boxer Βενζίνη', fuel: B }] },
      { name: 'Panamera', body: 'sedan', engines: [{ name: '2.9 / 4.0 Turbo / E-Hybrid', fuel: B }, { name: 'Diesel', fuel: D }] }
    ]
  },
  {
    brand: 'Smart',
    country: 'Γερμανία',
    accent: '#f59e0b',
    models: [
      { name: 'Fortwo', body: 'city', engines: [{ name: '1.0 Βενζίνη (71hp)', fuel: B }, { name: '0.9 Turbo (90hp)', fuel: B }, { name: '0.8 cdi Diesel', fuel: D }] },
      { name: 'Forfour', body: 'city', engines: [{ name: '1.0 Βενζίνη (71hp)', fuel: B }, { name: '0.9 Turbo (90hp)', fuel: B }] }
    ]
  },
  {
    brand: 'DS Automobiles',
    country: 'Γαλλία',
    accent: '#a855f7',
    models: [
      { name: 'DS 3', body: 'suv', engines: [{ name: '1.2 PureTech (100-130hp)', fuel: B }, { name: '1.5 BlueHDi', fuel: D }] },
      { name: 'DS 4', body: 'hatchback', engines: [{ name: '1.2 PureTech / 1.6 Hybrid', fuel: B }, { name: '1.5 BlueHDi', fuel: D }] },
      { name: 'DS 7', body: 'suv', engines: [{ name: '1.6 PHEV E-Tense', fuel: B }, { name: '1.5 / 2.0 BlueHDi', fuel: D }] }
    ]
  },
  {
    brand: 'Abarth',
    country: 'Ιταλία',
    accent: '#ef4444',
    models: [
      { name: '595 / 695', body: 'city', engines: [{ name: '1.4 T-Jet (145-180hp)', fuel: B }] }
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
      { name: 'XE / XF', body: 'sedan', engines: E.premiumSedanSuv },
      { name: 'E-PACE / F-PACE', body: 'suv', engines: E.premiumSedanSuv }
    ]
  },
  {
    brand: 'Chevrolet',
    country: 'ΗΠΑ',
    accent: '#eab308',
    models: [
      { name: 'Spark / Matiz', body: 'city', engines: E.petrolSmall },
      { name: 'Aveo / Cruze', body: 'hatchback', engines: E.compactMix },
      { name: 'Captiva / Trax', body: 'suv', engines: E.suvMix }
    ]
  },
  {
    brand: 'Isuzu',
    country: 'Ιαπωνία',
    accent: '#dc2626',
    models: [
      { name: 'D-Max', body: 'pickup', engines: E.pickup }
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
