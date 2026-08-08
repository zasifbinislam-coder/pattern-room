/* Kit catalogue. Every jersey is drawn from these values — no image files. */
const KITS = [
  {
    id: 'k01', name: 'Midnight Reign', team: 'Northgate FC', category: 'Football',
    season: '25/26', kitType: 'Home', pattern: 'stripes',
    colors: { primary: '#0d1b3e', secondary: '#e8eaf2', accent: '#f2b134', collar: '#f2b134', text: '#ffffff' },
    number: 10, player: 'ADEYEMI', sponsor: 'AURIC',
    fabric: 'Recycled poly knit', weight: '148 gsm', fit: 'Athletic',
    sizes: ['S', 'M', 'L', 'XL', '2XL'], price: 89,
    badge: 'Flagship',
    story: 'Cathedral stripes in deep navy, cut with a single gold seam — the club colours as they were first stitched in 1904.'
  },
  {
    id: 'k02', name: 'Solar Flare', team: 'Vega United', category: 'Football',
    season: '25/26', kitType: 'Away', pattern: 'gradient',
    colors: { primary: '#ff5f1f', secondary: '#ffd166', accent: '#1a1423', collar: '#1a1423', text: '#1a1423' },
    number: 7, player: 'OKONKWO', sponsor: 'HELION',
    fabric: 'Dry-mesh engineered', weight: '132 gsm', fit: 'Slim',
    sizes: ['XS', 'S', 'M', 'L', 'XL'], price: 84,
    badge: 'New',
    story: 'A sunrise gradient burning from ember to amber, mapped to the body so the heat rises as you do.'
  },
  {
    id: 'k03', name: 'Ashgrove', team: 'Ashgrove Rovers', category: 'Football',
    season: '25/26', kitType: 'Third', pattern: 'sash',
    colors: { primary: '#f4f1ea', secondary: '#7b2d26', accent: '#2f4739', collar: '#7b2d26', text: '#2f4739' },
    number: 4, player: 'HALVORSEN', sponsor: 'MERIDIAN',
    fabric: 'Brushed cotton blend', weight: '210 gsm', fit: 'Relaxed',
    sizes: ['S', 'M', 'L', 'XL', '2XL', '3XL'], price: 95,
    badge: 'Heritage',
    story: 'Bone-white with a claret sash — a straight quotation of the 1957 cup run, right down to the flat woven collar.'
  },
  {
    id: 'k04', name: 'Deep Current', team: 'Harbour City', category: 'Football',
    season: '25/26', kitType: 'Home', pattern: 'hoops',
    colors: { primary: '#0b3c5d', secondary: '#39a0a8', accent: '#ffffff', collar: '#ffffff', text: '#ffffff' },
    number: 6, player: 'LINDQVIST', sponsor: 'TIDEWORKS',
    fabric: 'Recycled poly knit', weight: '145 gsm', fit: 'Athletic',
    sizes: ['S', 'M', 'L', 'XL', '2XL'], price: 82,
    badge: null,
    story: 'Hooped in two depths of harbour blue, the bands narrowing toward the hem like water reading shallower.'
  },
  {
    id: 'k05', name: 'Split Decision', team: 'Kessler Athletic', category: 'Football',
    season: '25/26', kitType: 'Away', pattern: 'halves',
    colors: { primary: '#1f1f1f', secondary: '#c9184a', accent: '#f7f7f7', collar: '#f7f7f7', text: '#ffffff' },
    number: 9, player: 'MARCHETTI', sponsor: 'KESSLER',
    fabric: 'Dry-mesh engineered', weight: '138 gsm', fit: 'Slim',
    sizes: ['XS', 'S', 'M', 'L', 'XL'], price: 88,
    badge: null,
    story: 'Halved down the placket — black on the left, a hard crimson on the right. No gradient, no apology.'
  },
  {
    id: 'k06', name: 'Pine Line', team: 'Elderwood', category: 'Football',
    season: '25/26', kitType: 'Home', pattern: 'pinstripe',
    colors: { primary: '#12352a', secondary: '#a8c686', accent: '#e6ddc4', collar: '#e6ddc4', text: '#e6ddc4' },
    number: 8, player: 'ROUSSEAU', sponsor: 'FORESTRY CO',
    fabric: 'Brushed cotton blend', weight: '195 gsm', fit: 'Relaxed',
    sizes: ['S', 'M', 'L', 'XL', '2XL'], price: 92,
    badge: 'Heritage',
    story: 'Forest green under sage pinstripes, spaced wide enough to read from the terraces.'
  },
  {
    id: 'k07', name: 'Powder Break', team: 'Cove Cricket Club', category: 'Cricket',
    season: '2026', kitType: 'ODI', pattern: 'chevron',
    colors: { primary: '#1d3557', secondary: '#a8dadc', accent: '#f1faee', collar: '#f1faee', text: '#f1faee' },
    number: 24, player: 'PERERA', sponsor: 'COVE ENERGY',
    fabric: 'Ventilated poly-spandex', weight: '128 gsm', fit: 'Athletic',
    sizes: ['S', 'M', 'L', 'XL', '2XL'], price: 76,
    badge: null,
    story: 'A single chevron across the chest, angled to the seam line so it stays true when the arm comes over.'
  },
  {
    id: 'k08', name: 'Tiger Season', team: 'Bengal XI', category: 'Cricket',
    season: '2026', kitType: 'T20', pattern: 'splash',
    colors: { primary: '#046a38', secondary: '#f4b400', accent: '#d62828', collar: '#f4b400', text: '#ffffff' },
    number: 11, player: 'RAHMAN', sponsor: 'PADMA',
    fabric: 'Ventilated poly-spandex', weight: '125 gsm', fit: 'Slim',
    sizes: ['S', 'M', 'L', 'XL'], price: 79,
    badge: 'Limited',
    story: 'Emerald ground with gold breaking across the ribs — printed high so it reads under floodlights.'
  },
  {
    id: 'k09', name: 'Whites, Modern', team: 'Cove Cricket Club', category: 'Cricket',
    season: '2026', kitType: 'Test', pattern: 'solid',
    colors: { primary: '#f6f5f1', secondary: '#dcd8cd', accent: '#1d3557', collar: '#1d3557', text: '#1d3557' },
    number: 1, player: 'ELLIOTT', sponsor: '',
    fabric: 'Combed cotton pique', weight: '220 gsm', fit: 'Relaxed',
    sizes: ['S', 'M', 'L', 'XL', '2XL', '3XL'], price: 98,
    badge: 'Heritage',
    story: 'Cream, not white. A ribbed placket, a navy tipped collar, and nothing else asking for attention.'
  },
  {
    id: 'k10', name: 'Court Voltage', team: 'Atlas Nine', category: 'Basketball',
    season: '25/26', kitType: 'Statement', pattern: 'gradient',
    colors: { primary: '#3a0ca3', secondary: '#4cc9f0', accent: '#f72585', collar: '#f72585', text: '#ffffff' },
    number: 23, player: 'DUVALL', sponsor: 'ATLAS',
    fabric: 'Perforated mesh', weight: '118 gsm', fit: 'Loose',
    sizes: ['S', 'M', 'L', 'XL', '2XL'], price: 105,
    badge: 'Flagship',
    story: 'Ultraviolet fading into cyan, with a magenta trim that only shows when the arms are up.'
  },
  {
    id: 'k11', name: 'Blacktop', team: 'Ninth Street', category: 'Basketball',
    season: '25/26', kitType: 'City', pattern: 'grid',
    colors: { primary: '#101010', secondary: '#2b2b2b', accent: '#ffb703', collar: '#ffb703', text: '#ffb703' },
    number: 3, player: 'CARRINGTON', sponsor: 'NINTH ST',
    fabric: 'Perforated mesh', weight: '120 gsm', fit: 'Loose',
    sizes: ['S', 'M', 'L', 'XL', '2XL'], price: 99,
    badge: null,
    story: 'Court-line grid tonal on black, amber numbers borrowed from the cage lights on Ninth.'
  },
  {
    id: 'k12', name: 'Ivory Run', team: 'Atlas Nine', category: 'Basketball',
    season: '25/26', kitType: 'Association', pattern: 'yoke',
    colors: { primary: '#faf7f2', secondary: '#3a0ca3', accent: '#f72585', collar: '#3a0ca3', text: '#3a0ca3' },
    number: 12, player: 'IBE', sponsor: 'ATLAS',
    fabric: 'Perforated mesh', weight: '118 gsm', fit: 'Athletic',
    sizes: ['S', 'M', 'L', 'XL'], price: 99,
    badge: null,
    story: 'A violet shoulder yoke on ivory — the home kit stripped back to two shapes.'
  },
  {
    id: 'k13', name: 'Peloton', team: 'Team Corvid', category: 'Cycling',
    season: '2026', kitType: 'Road', pattern: 'chevron',
    colors: { primary: '#111418', secondary: '#00b4d8', accent: '#e0fbfc', collar: '#00b4d8', text: '#e0fbfc' },
    number: 5, player: 'VAN DIJK', sponsor: 'CORVID',
    fabric: 'Aero lycra weave', weight: '145 gsm', fit: 'Race',
    sizes: ['XS', 'S', 'M', 'L', 'XL'], price: 132,
    badge: 'Limited',
    story: 'Aero-cut with a cyan chevron that lines up across the shoulder blades when you get low.'
  },
  {
    id: 'k14', name: 'Alpine Dawn', team: 'Team Corvid', category: 'Cycling',
    season: '2026', kitType: 'Climb', pattern: 'gradient',
    colors: { primary: '#ff8fab', secondary: '#ffd6e0', accent: '#3d348b', collar: '#3d348b', text: '#3d348b' },
    number: 14, player: 'BRUNI', sponsor: 'CORVID',
    fabric: 'Aero lycra weave', weight: '138 gsm', fit: 'Race',
    sizes: ['XS', 'S', 'M', 'L'], price: 128,
    badge: null,
    story: 'The colour of six a.m. on a col — rose lifting to blush, weighted with an indigo hem.'
  },
  {
    id: 'k15', name: 'Neon Ping', team: 'Vector Esports', category: 'Esports',
    season: '2026', kitType: 'Pro', pattern: 'grid',
    colors: { primary: '#0a0f1c', secondary: '#16213e', accent: '#00ff9f', collar: '#00ff9f', text: '#00ff9f' },
    number: 0, player: 'GH0ST', sponsor: 'VECTOR',
    fabric: 'Anti-static tricot', weight: '160 gsm', fit: 'Relaxed',
    sizes: ['S', 'M', 'L', 'XL', '2XL', '3XL'], price: 72,
    badge: 'New',
    story: 'A dark circuit grid with acid-green callouts. Cut long in the body for eight hours in a chair.'
  },
  {
    id: 'k16', name: 'Redline', team: 'Vector Esports', category: 'Esports',
    season: '2026', kitType: 'Alt', pattern: 'sash',
    colors: { primary: '#f5f5f7', secondary: '#e63946', accent: '#0a0f1c', collar: '#0a0f1c', text: '#0a0f1c' },
    number: 77, player: 'KAZE', sponsor: 'VECTOR',
    fabric: 'Anti-static tricot', weight: '158 gsm', fit: 'Relaxed',
    sizes: ['S', 'M', 'L', 'XL', '2XL'], price: 72,
    badge: null,
    story: 'Bright white with one red diagonal — the only kit in the room that photographs clean on stream.'
  },
  {
    id: 'k17', name: 'Ironside', team: 'Foundry RC', category: 'Rugby',
    season: '25/26', kitType: 'Home', pattern: 'hoops',
    colors: { primary: '#2b2d42', secondary: '#8d99ae', accent: '#edf2f4', collar: '#edf2f4', text: '#edf2f4' },
    number: 15, player: 'TUILAGI', sponsor: 'FOUNDRY',
    fabric: 'Reinforced twill', weight: '280 gsm', fit: 'Athletic',
    sizes: ['M', 'L', 'XL', '2XL', '3XL'], price: 110,
    badge: null,
    story: 'Heavy twill, bar-tacked seams, and slate hoops wide enough to survive being grabbed.'
  },
  {
    id: 'k18', name: 'Quarry', team: 'Foundry RC', category: 'Rugby',
    season: '25/26', kitType: 'Away', pattern: 'halves',
    colors: { primary: '#e5e0d8', secondary: '#bc6c25', accent: '#283618', collar: '#283618', text: '#283618' },
    number: 2, player: 'OKAFOR', sponsor: 'FOUNDRY',
    fabric: 'Reinforced twill', weight: '285 gsm', fit: 'Athletic',
    sizes: ['M', 'L', 'XL', '2XL', '3XL'], price: 110,
    badge: 'Heritage',
    story: 'Limestone and rust, halved — the two colours you actually see standing in the quarry the club is named for.'
  },
  {
    id: 'k19', name: 'Grand Prix', team: 'Circuit 12', category: 'Motorsport',
    season: '2026', kitType: 'Team', pattern: 'splash',
    colors: { primary: '#e63946', secondary: '#1d1d1d', accent: '#ffffff', collar: '#1d1d1d', text: '#ffffff' },
    number: 12, player: 'SILVA', sponsor: 'CIRCUIT 12',
    fabric: 'Fire-retardant blend', weight: '190 gsm', fit: 'Slim',
    sizes: ['S', 'M', 'L', 'XL', '2XL'], price: 118,
    badge: 'Limited',
    story: 'Race red broken by a hard black shard across the ribs, sized to sit clear of the harness.'
  },
  {
    id: 'k20', name: 'Pit Wall', team: 'Circuit 12', category: 'Motorsport',
    season: '2026', kitType: 'Crew', pattern: 'yoke',
    colors: { primary: '#1d1d1d', secondary: '#e63946', accent: '#f2f2f2', collar: '#e63946', text: '#f2f2f2' },
    number: 21, player: 'CREW', sponsor: 'CIRCUIT 12',
    fabric: 'Fire-retardant blend', weight: '195 gsm', fit: 'Relaxed',
    sizes: ['S', 'M', 'L', 'XL', '2XL', '3XL'], price: 96,
    badge: null,
    story: 'Crew spec: black body, red yoke, reflective trim on the sleeve so you are seen in the box.'
  },
  {
    id: 'k21', name: 'Baseline', team: 'Meridian Volley', category: 'Volleyball',
    season: '2026', kitType: 'Home', pattern: 'chevron',
    colors: { primary: '#ffb703', secondary: '#fb8500', accent: '#023047', collar: '#023047', text: '#023047' },
    number: 18, player: 'NAKAMURA', sponsor: 'MERIDIAN',
    fabric: 'Four-way stretch', weight: '135 gsm', fit: 'Slim',
    sizes: ['XS', 'S', 'M', 'L', 'XL'], price: 74,
    badge: null,
    story: 'Amber into orange with a deep navy chevron, cut high at the arm for a clean swing.'
  },
  {
    id: 'k22', name: 'Night Serve', team: 'Meridian Volley', category: 'Volleyball',
    season: '2026', kitType: 'Away', pattern: 'pinstripe',
    colors: { primary: '#023047', secondary: '#219ebc', accent: '#ffb703', collar: '#ffb703', text: '#ffffff' },
    number: 9, player: 'ANDERSEN', sponsor: 'MERIDIAN',
    fabric: 'Four-way stretch', weight: '135 gsm', fit: 'Slim',
    sizes: ['XS', 'S', 'M', 'L', 'XL'], price: 74,
    badge: null,
    story: 'Petrol blue with teal pinstripes and an amber collar — the home kit inverted after dark.'
  },
  {
    id: 'k23', name: 'Old Gold', team: 'Northgate FC', category: 'Football',
    season: '25/26', kitType: 'Keeper', pattern: 'solid',
    colors: { primary: '#f2b134', secondary: '#d99a1f', accent: '#0d1b3e', collar: '#0d1b3e', text: '#0d1b3e' },
    number: 1, player: 'VASQUEZ', sponsor: 'AURIC',
    fabric: 'Padded poly knit', weight: '175 gsm', fit: 'Athletic',
    sizes: ['M', 'L', 'XL', '2XL'], price: 89,
    badge: null,
    story: 'Keeper gold, elbow padding sunk into the sleeve, navy tipping lifted straight off the outfield shirt.'
  },
  {
    id: 'k24', name: 'Static', team: 'Ninth Street', category: 'Basketball',
    season: '25/26', kitType: 'Practice', pattern: 'splash',
    colors: { primary: '#5c677d', secondary: '#7d8597', accent: '#ffb703', collar: '#ffb703', text: '#ffffff' },
    number: 44, player: 'BOATENG', sponsor: 'NINTH ST',
    fabric: 'Perforated mesh', weight: '122 gsm', fit: 'Loose',
    sizes: ['S', 'M', 'L', 'XL', '2XL'], price: 64,
    badge: null,
    story: 'Practice grey with tonal noise across the chest — designed to hide a hard session.'
  }
];
