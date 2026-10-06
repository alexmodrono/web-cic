// Transcribed from the CIC 2026–27 presentation. Source pages and decisions are
// documented in source/presentation-2026/README.md; no personal URLs are inferred.
export const membershipHistory = [
  { period: '2019', members: 15 },
  { period: '2020', members: 40 },
  { period: '2021', members: 180 },
  { period: '2022', members: 375 },
  { period: '2023', members: 562 },
  { period: '2024', members: 811 },
  { period: '2025', members: 894 },
  { period: '2026', members: 1060 },
  { period: 'Sep 2026', members: 1417 },
];

export const presentationAbout = {
  lead: 'Comillas Investment Club is the first financial society at Universidad Pontificia Comillas: a student community sharing a passion for finance.',
  body: 'Founded in 2019 with 15 members, CIC grew to 1,417 by September 2026. Open to all students, the club connects its community through conferences, competitions, alumni mentoring and internship opportunities.',
  stats: [
    { value: '1,417', label: 'Members · Sep 2026' },
    { value: '15', label: 'Founding members' },
    { value: '5', label: 'Fund sectors' },
    { value: '2019', label: 'Our founding year' },
  ],
  membershipHistory,
};

export const presentationFund = {
  lead: 'The CIC–Azvalor fund gives students a path from financial training to managing real capital. Analysts and associates join through a selection process, developing valuation skills and investment theses with guidance from sector teams.',
  body: 'Industry heads supervise research and training. An investment committee of industry heads and invited alumni evaluates associates’ theses, within a structure overseen by the Heads of the Fund.',
  steps: [
    { title: 'Analysts', text: 'Learn valuation, modelling and investment research.' },
    { title: 'Associates', text: 'Develop and defend theses for the fund’s real capital.' },
    { title: 'Industry heads', text: 'Supervise sector research and train the team.' },
    { title: 'Committee', text: 'Evaluate and approve investment theses with alumni.' },
  ],
};

// Membership comes first: it is open to all, and the two selective programmes lead into the fund.
// `previousTitles` lets a re-import rename the earlier rows instead of duplicating them.
export const revisedProgrammes = [
  { title: 'Membership', previousTitles: ['Mentoring Programme'], audience: 'Any Comillas student, in any degree or year', description: 'Conferences, competitions, alumni mentoring and internship opportunities.', selection: 'Open to all students' },
  { title: 'Analyst Programme', audience: 'First and second years, and third years on five-year degrees', description: 'Learn valuation, financial modelling and thesis development, with a path to associate. No prior finance knowledge is required.', selection: 'Motivation questions\nShort finance pitch\nInterviews' },
  { title: 'Associate Programme', audience: 'Promoted analysts, or direct applicants with advanced finance knowledge', description: 'Specialise in a sector, defend investment theses before the committee for the fund’s real capital, and help train analysts.', selection: 'Direct applicants: CV and stock pitch\nTechnical and personal interviews' },
];

export const presentationWhatWeDo = {
  tagline: 'Membership is open to every Comillas student. Two selective programmes lead into the CIC–Azvalor fund.',
  enquireLabel: 'Become a member',
};

type PresentationPerson = {
  name: string;
  aliases?: string[];
  role?: string;
  group: 'presidency' | 'board' | 'alumni';
  studies: string;
  companies: string[];
  portrait: string;
};

export const presentationPeople: PresentationPerson[] = [
  { name: 'Irene Vinuesa', role: 'Co-President', group: 'presidency', studies: 'BBA & Business Analytics ’27 · Wharton / SMU', companies: ['Evercore', 'Goldman Sachs'], portrait: 'irene-vinuesa' },
  { name: 'Juan José Jorganes Torres', aliases: ['Juanjo Jorganes'], role: 'Co-President', group: 'presidency', studies: 'BBA & Law ’28 · UPenn Law / Wharton', companies: ['Trigo Capital', 'Renta 4'], portrait: 'juanjo-jorganes' },
  { name: 'Alfonso Guzmán de Lázaro', aliases: ['Alfonso Guzmán', 'Alfonso Guzmán de Lázaro Ramallal'], role: 'Vice President', group: 'presidency', studies: 'BBA ’28 · SMU', companies: ['A&G', 'JB Capital Markets'], portrait: 'alfonso-guzman' },
  { name: 'Salma El Hammoud', role: 'Senior Board Member', group: 'board', studies: 'BBA ’27 · Wharton', companies: ['Best House Marbella'], portrait: 'salma-el-hammoud' },
  { name: 'Beatriz Díaz', role: 'Senior Board Member', group: 'board', studies: 'BBA & Business Analytics ’27 · UT Austin / SMU', companies: ['Santander', 'Andbank'], portrait: 'beatriz-diaz' },
  { name: 'Lola García-Guzmán Ruiz', aliases: ['Lola García-Guzmán'], role: 'Senior Board Member', group: 'board', studies: 'BBA & Business Analytics ’28 · SMU / Wharton', companies: ['Atitlan', 'Namib Investments'], portrait: 'lola-garcia-guzman' },
  { name: 'Andrea García', role: 'Senior Board Member', group: 'board', studies: 'BBA ’28 · SSE', companies: ['Merlin', 'J.P. Morgan'], portrait: 'andrea-garcia' },
  { name: 'Sergio Ruiz', role: 'Senior Board Member', group: 'board', studies: 'BBA & Business Analytics ’27 · Wharton', companies: [], portrait: 'sergio-ruiz' },
  { name: 'David Cózar', role: 'Junior Board Member · Fund Analyst', group: 'board', studies: 'GITI + ADE ’31', companies: [], portrait: 'david-cozar' },
  { name: 'Alejandro Modroño Vara', aliases: ['Alejandro Modroño'], role: 'Junior Board Member', group: 'board', studies: 'Telecommunications Engineering & Business Analytics ’30', companies: ['Esker', 'Acciona'], portrait: 'alejandro-modrono' },
  { name: 'Juan Pablo de la Guardia', role: 'Junior Board Member', group: 'board', studies: 'BBA & Law ’29', companies: ['Medan Asset Management'], portrait: 'juan-pablo-de-la-guardia' },
  { name: 'Juan García Gutiérrez', role: 'Junior Board Member', group: 'board', studies: 'BBA & Law ’29', companies: ['CEWE', 'EBA', 'Global Social Impact Investments'], portrait: 'juan-garcia-gutierrez' },
  { name: 'Gonzalo Insunza', role: 'Junior Board Member · Fund Analyst', group: 'board', studies: 'E2–Business Analytics ’28', companies: ['Iberdrola'], portrait: 'gonzalo-insunza' },
  { name: 'Guillermo Benéytez', group: 'alumni', studies: 'Law & Business Analytics ’25', companies: ['Blackstone'], portrait: 'guillermo-beneytez' },
  { name: 'Aquilino Peña', group: 'alumni', studies: 'BBA ’22', companies: ['Blackstone', 'HappyRobot'], portrait: 'aquilino-pena' },
  { name: 'Jorge Poza', aliases: ['Jorge Martín Poza'], group: 'alumni', studies: 'MEng, BEng & BBA ’21', companies: ['McKinsey & Company'], portrait: 'jorge-poza' },
  { name: 'Gustavo Álvarez', group: 'alumni', studies: 'MEng, BEng & BBA ’24', companies: ['J.P. Morgan'], portrait: 'gustavo-alvarez' },
  { name: 'Fernando Romero', group: 'alumni', studies: 'MEng, BEng & BBA ’21', companies: ['Ábaco Capital'], portrait: 'fernando-romero' },
  { name: 'Carlos Andreu', group: 'alumni', studies: 'MEng, BEng & BBA ’23', companies: ['Silver Lake'], portrait: 'carlos-andreu' },
  { name: 'Javier Reyzabal', group: 'alumni', studies: 'MEng, BEng & BBA ’23', companies: ['Morgan Stanley'], portrait: 'javier-reyzabal' },
  { name: 'Pedro Fontanilla', group: 'alumni', studies: 'MEng, BEng & BBA ’21', companies: ['Evercore'], portrait: 'pedro-fontanilla' },
];

export const presentationEvents = [
  { title: 'Investment banking series: Recruiting 2027', text: 'A September 2026 investment banking series featuring Goldman Sachs, Morgan Stanley and J.P. Morgan, announced in the club’s 2026–27 presentation. Individual session dates were not specified.', tag: 'INVESTMENT BANKING / SEPTEMBER 2026', year: 2026, image: 'investment-banking' },
  { title: 'In conversation with Juan Flames', text: 'A club event with Juan Flames, CEO of Bolsas y Mercados Españoles, announced for 28 September 2026.', tag: 'MARKETS / BME', date: '2026-09-28T12:00:00.000Z', year: 2026, image: 'juan-flames' },
  { title: 'McKinsey × CIC: the Spanish economy', text: 'An exclusive event with McKinsey & Company on the Spanish economy, announced for October 2026. The exact date is to be confirmed.', tag: 'ECONOMIC OUTLOOK / OCTOBER 2026', year: 2026, image: 'mckinsey' },
];
