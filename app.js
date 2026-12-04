/**
 * The 2027 5-Element Vibe Check (Standalone Playable Prototype)
 * Keeps UI calm, zero-friction, mobile-first, and supports dropping custom artwork into:
 *   ./assets/cards/r{1..7}-{element}.(png|jpg|webp)
 *   ./assets/wallpapers/{element}.(png|jpg|webp)
 */

const ELEMENTS = ['earth', 'water', 'fire', 'air', 'aether'];

const ELEMENT_RESULTS = {
  earth: {
    id: 'earth',
    label: 'EARTH',
    badge: '2027 · EARTH',
    paragraphs: [
      'Looks like you want something real under your feet. No big drama, no rushing to prove anything—just slow, solid things you can actually touch, tend and count on over time.',
      'You might be craving simpler routines, a calmer corner at home or work that builds brick by brick without burning you out. Keep that steady, unhurried feeling in mind as you jot down your 13 wishes.',
    ],
    cardLine: 'Build slowly. Tend what is real under your feet.',
    wallpaperVisual: 'Warm mossy stone and morning light filtering through leaves.',
    palette: { top: '#8c9b82', mid: '#596b53', bottom: '#232e22', accent: '#dfd2b5' },
  },
  water: {
    id: 'water',
    label: 'WATER',
    badge: '2027 · WATER',
    paragraphs: [
      'Looks like you are ready to unclench a bit. Less forcing, less gripping every outcome—and more room to move around things instead of pushing straight through them.',
      'You might be craving deeper honesty with yourself, gentler pacing or spaces where you do not have to hold everything together all the time. Notice what makes your chest soften when you write your 13 wishes.',
    ],
    cardLine: 'Unclench your grip. Let life meet you halfway.',
    wallpaperVisual: 'Calm twilight tide washing smoothly over dark sand.',
    palette: { top: '#7892a3', mid: '#3b586c', bottom: '#172531', accent: '#e7edf0' },
  },
  fire: {
    id: 'fire',
    label: 'FIRE',
    badge: '2027 · FIRE',
    paragraphs: [
      'Looks like you are craving real warmth and a clean spark—not frantic busyness for the sake of it, just caring deeply about what you give your energy to.',
      'You might be ready to bring back play, bold creative movement or the things that genuinely wake you up inside rather than running on obligation. Keep the wishes that make you feel alive, and leave the "shoulds" off the list.',
    ],
    cardLine: 'Follow what wakes you up from the inside.',
    wallpaperVisual: 'Soft golden candle flame glowing in a quiet evening room.',
    palette: { top: '#7e5543', mid: '#4b2d22', bottom: '#1d1311', accent: '#f3d18a' },
  },
  air: {
    id: 'air',
    label: 'AIR',
    badge: '2027 · AIR',
    paragraphs: [
      "Looks like you want some real breathing room. Lighter mornings, fresh perspective and a little less static in your head from everyone else's opinions.",
      'You might be craving new conversations, a change of scenery or simply space to think your own thoughts without rushing to a conclusion. Let your curiosity wander freely when you gather your 13 wishes.',
    ],
    cardLine: 'Leave room to breathe, wander and think your own thoughts.',
    wallpaperVisual: 'Sheer linen curtains moving in open morning breeze and light.',
    palette: { top: '#b8c9d6', mid: '#8ca3b5', bottom: '#4d6070', accent: '#fbf7ed' },
  },
  aether: {
    id: 'aether',
    label: 'AETHER',
    badge: '2027 · AETHER',
    paragraphs: [
      'Looks like you are asking for wide margins and quiet space. Permission to slow down, listen closely to your own timing and not have every single mile mapped out in advance.',
      'You might be craving more stillness between commitments, deeper trust in what is unfolding or room for unexpected grace to meet you halfway. Let that unhurried feeling guide your 13 wishes.',
    ],
    cardLine: 'Trust your own timing. Leave wide margins around your days.',
    wallpaperVisual: 'Vast indigo night sky with faint stars and wide horizon.',
    palette: { top: '#202b45', mid: '#151c2e', bottom: '#0b0f18', accent: '#f2e9d2' },
  },
};

const ROUNDS = [
  {
    round: 1,
    prompt: 'Which morning catches your eye first?',
    order: ['earth', 'water', 'fire', 'air', 'aether'],
    descriptions: {
      earth: 'Sunlit mossy forest floor with morning dew on ferns.',
      water: 'Soft blue mist drifting over a quiet lake at dawn.',
      fire: 'Warm golden sunbeams hitting terracotta tiles and a steaming cup.',
      air: 'Crisp white linen curtains billowing gently beside an open window.',
      aether: 'Deep indigo pre-dawn sky with a single faint star above a horizon.',
    },
  },
  {
    round: 2,
    prompt: 'Where do you want to drop into?',
    order: ['fire', 'air', 'earth', 'aether', 'water'],
    descriptions: {
      earth: 'Heavy weathered oak bench tucked under an old leafy tree.',
      water: 'Smooth wooden dock extending over calm, rippling water.',
      fire: 'Cozy woven armchair beside a glowing hearth fire.',
      air: 'Sunlit rooftop terrace overlooking wide open hills.',
      aether: 'Quiet cushioned window nook bathed in soft twilight.',
    },
  },
  {
    round: 3,
    prompt: 'Which light pulls you in?',
    order: ['water', 'fire', 'aether', 'earth', 'air'],
    descriptions: {
      earth: 'Dappled afternoon sunlight filtering through green leaves onto wood.',
      water: 'Cool silver-blue reflection of water dancing across a plaster wall.',
      fire: 'Rich amber candle glow warming a dim room at dusk.',
      air: 'Bright, airy morning daylight streaming across a clean wooden desk.',
      aether: 'Soft moonlight silvering the edges of dark clouds.',
    },
  },
  {
    round: 4,
    prompt: 'Which pace feels good right now?',
    order: ['air', 'aether', 'water', 'fire', 'earth'],
    descriptions: {
      earth: 'Hands shaping raw clay slowly on a wooden table.',
      water: 'Gentle ocean tide rolling unhurriedly onto wet sand.',
      fire: 'Tiny golden sparks rising softly from a campfire at dusk.',
      air: 'Tall wildflowers swaying in a brisk hilltop breeze.',
      aether: 'Still reflection of mountains in a mirror-calm lake.',
    },
  },
  {
    round: 5,
    prompt: 'Which quiet looks inviting?',
    order: ['aether', 'earth', 'air', 'water', 'fire'],
    descriptions: {
      earth: 'Secluded stone courtyard carpeted with green moss and ferns.',
      water: 'Soft coastal fog drifting quietly through tall pine trees.',
      fire: 'Dying warm embers glowing softly in the dark.',
      air: 'High open pale-blue sky above silent white sand dunes.',
      aether: 'Vast starry night sky far away from city lights.',
    },
  },
  {
    round: 6,
    prompt: 'Which doorway would you walk through?',
    order: ['water', 'earth', 'fire', 'aether', 'air'],
    descriptions: {
      earth: 'Moss-covered stone garden gate standing slightly ajar.',
      water: 'Flat river stones stepping across a shallow, clear stream.',
      fire: 'Sunlit terracotta archway opening onto a warm courtyard.',
      air: 'Open French balcony doors leading out to fresh wind and sky.',
      aether: 'Dark timber doorway opening onto a moonlit garden path.',
    },
  },
  {
    round: 7,
    prompt: 'What do you want in your hands right now?',
    order: ['fire', 'water', 'aether', 'earth', 'air'],
    descriptions: {
      earth: 'Heavy handmade ceramic mug held in both hands.',
      water: 'Smooth, water-worn river stone resting in an open palm.',
      fire: 'Small lit brass oil lamp or beeswax taper candle.',
      air: 'Crisp fountain pen resting on a fresh blank page.',
      aether: 'Smooth clear glass prism casting a faint rainbow on linen.',
    },
  },
];

// Film-postcard tactile SVG placeholder art (ZERO text on cards so selection stays purely visual)
function buildCardPlaceholderSvg(roundIndex, element) {
  const motifs = {
    earth: [
      // R1: Mossy ferns + dew
      `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#6b8059"/><stop offset="100%" stop-color="#223020"/></linearGradient></defs><rect width="400" height="400" fill="url(#g)"/><ellipse cx="290" cy="95" rx="110" ry="70" fill="#d9c68a" opacity="0.22"/><path d="M40 380 Q150 220 340 280 L400 400 Z" fill="#182217" opacity="0.55"/><circle cx="160" cy="210" r="8" fill="#e9f2df" opacity="0.7"/><circle cx="205" cy="235" r="5" fill="#e9f2df" opacity="0.55"/><circle cx="130" cy="248" r="4" fill="#e9f2df" opacity="0.5"/>`,
      // R2: Oak bench under tree
      `<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#8b9676"/><stop offset="100%" stop-color="#2d3326"/></linearGradient></defs><rect width="400" height="400" fill="url(#g)"/><circle cx="140" cy="90" r="130" fill="#46593b" opacity="0.6"/><rect x="115" y="255" width="170" height="16" rx="4" fill="#5b4331"/><rect x="135" y="271" width="12" height="58" fill="#3e2d20"/><rect x="253" y="271" width="12" height="58" fill="#3e2d20"/><rect x="125" y="232" width="150" height="14" rx="3" fill="#6b4f3a"/>`,
      // R3: Dappled leaves onto wood
      `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#a88b63"/><stop offset="100%" stop-color="#4e3d28"/></linearGradient></defs><rect width="400" height="400" fill="url(#g)"/><circle cx="140" cy="145" r="46" fill="#f3dfb0" opacity="0.38"/><circle cx="240" cy="205" r="58" fill="#f3dfb0" opacity="0.32"/><circle cx="185" cy="280" r="34" fill="#f3dfb0" opacity="0.28"/><path d="M0 0 Q120 75 70 170 Q20 110 0 0Z" fill="#2a3822" opacity="0.45"/>`,
      // R4: Raw clay on table
      `<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#7c6e5c"/><stop offset="100%" stop-color="#3f3329"/></linearGradient></defs><rect width="400" height="400" fill="url(#g)"/><rect x="0" y="280" width="400" height="120" fill="#2b211a" opacity="0.65"/><path d="M135 280 C135 210 165 185 200 185 C235 185 265 210 265 280 Z" fill="#b99375"/><ellipse cx="200" cy="190" rx="42" ry="12" fill="#8f6b50"/>`,
      // R5: Moss stone courtyard
      `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#6e7c6a"/><stop offset="100%" stop-color="#2a332b"/></linearGradient></defs><rect width="400" height="400" fill="url(#g)"/><rect x="55" y="210" width="120" height="75" rx="8" fill="#4f574e"/><rect x="195" y="220" width="145" height="68" rx="8" fill="#454d44"/><ellipse cx="145" cy="215" rx="68" ry="20" fill="#5e7d4f" opacity="0.75"/><ellipse cx="260" cy="285" rx="75" ry="22" fill="#4e6b40" opacity="0.7"/>`,
      // R6: Moss stone garden gate ajar
      `<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#5d6f58"/><stop offset="100%" stop-color="#222c20"/></linearGradient></defs><rect width="400" height="400" fill="url(#g)"/><path d="M110 380 L110 175 A90 90 0 0 1 290 175 L290 380 Z" fill="#171f16"/><path d="M128 380 L128 180 A72 72 0 0 1 235 126 L235 380 Z" fill="#544234"/><ellipse cx="245" cy="245" rx="28" ry="80" fill="#d9cca8" opacity="0.18"/>`,
      // R7: Ceramic mug held warmly
      `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#8b7764"/><stop offset="100%" stop-color="#3c3027"/></linearGradient></defs><rect width="400" height="400" fill="url(#g)"/><rect x="135" y="160" width="130" height="140" rx="20" fill="#d9cdb8"/><path d="M265 188 C302 188 302 258 265 258" fill="none" stroke="#d9cdb8" stroke-width="16"/><ellipse cx="200" cy="166" rx="56" ry="13" fill="#6b4b34"/>`,
    ],
    water: [
      `<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#9cb5c5"/><stop offset="55%" stop-color="#69899c"/><stop offset="100%" stop-color="#2b4557"/></linearGradient></defs><rect width="400" height="400" fill="url(#g)"/><ellipse cx="200" cy="225" rx="190" ry="38" fill="#dbe8ee" opacity="0.28"/><line x1="80" y1="295" x2="310" y2="295" stroke="#d6e5ec" stroke-width="2" opacity="0.35"/><line x1="120" y1="322" x2="275" y2="322" stroke="#d6e5ec" stroke-width="2" opacity="0.25"/>`,
      `<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#7690a0"/><stop offset="100%" stop-color="#213847"/></linearGradient></defs><rect width="400" height="400" fill="url(#g)"/><polygon points="150,400 185,215 215,215 250,400" fill="#6e5a49"/><line x1="162" y1="340" x2="238" y2="340" stroke="#45372b" stroke-width="3"/><line x1="172" y1="290" x2="228" y2="290" stroke="#45372b" stroke-width="3"/>`,
      `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#cbd8de"/><stop offset="100%" stop-color="#5d7b8c"/></linearGradient></defs><rect width="400" height="400" fill="url(#g)"/><path d="M20 140 Q120 95 210 150 T390 130" fill="none" stroke="#f0f7fa" stroke-width="18" opacity="0.28"/><path d="M10 230 Q140 185 240 245 T390 215" fill="none" stroke="#f0f7fa" stroke-width="14" opacity="0.24"/>`,
      `<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#6b899b"/><stop offset="65%" stop-color="#3c5e72"/><stop offset="100%" stop-color="#8b7d6b"/></linearGradient></defs><rect width="400" height="400" fill="url(#g)"/><path d="M0 265 Q120 240 240 270 T400 258 L400 315 Q240 295 0 320 Z" fill="#e5eff3" opacity="0.55"/>`,
      `<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#b4c4cc"/><stop offset="100%" stop-color="#3b4d54"/></linearGradient></defs><rect width="400" height="400" fill="url(#g)"/><polygon points="90,400 120,130 150,400" fill="#23332f" opacity="0.55"/><polygon points="220,400 260,105 300,400" fill="#23332f" opacity="0.65"/><rect y="200" width="400" height="120" fill="#d9e4e8" opacity="0.32"/>`,
      `<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#557586"/><stop offset="100%" stop-color="#223b49"/></linearGradient></defs><rect width="400" height="400" fill="url(#g)"/><ellipse cx="145" cy="315" rx="46" ry="22" fill="#8b9294"/><ellipse cx="215" cy="248" rx="42" ry="20" fill="#9ea5a6"/><ellipse cx="268" cy="185" rx="36" ry="16" fill="#878e90"/>`,
      `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#718c9c"/><stop offset="100%" stop-color="#263c4b"/></linearGradient></defs><rect width="400" height="400" fill="url(#g)"/><ellipse cx="200" cy="210" rx="76" ry="54" fill="#a8b4ba"/><ellipse cx="182" cy="192" rx="28" ry="14" fill="#dde5e8" opacity="0.38"/>`,
    ],
    fire: [
      `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#e3a968"/><stop offset="100%" stop-color="#7c3f28"/></linearGradient></defs><rect width="400" height="400" fill="url(#g)"/><polygon points="0,0 245,0 400,260 400,400 120,400" fill="#f7dca4" opacity="0.22"/><rect x="155" y="210" width="90" height="84" rx="14" fill="#f2e9d2"/><ellipse cx="200" cy="214" rx="38" ry="10" fill="#704026"/>`,
      `<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#4e3026"/><stop offset="100%" stop-color="#1c110e"/></linearGradient></defs><rect width="400" height="400" fill="url(#g)"/><circle cx="285" cy="255" r="95" fill="#e69445" opacity="0.25"/><path d="M285 215 Q320 265 285 295 Q250 265 285 215Z" fill="#f5c063"/><rect x="65" y="215" width="125" height="115" rx="22" fill="#855a41"/>`,
      `<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#3d241b"/><stop offset="100%" stop-color="#140c0a"/></linearGradient></defs><rect width="400" height="400" fill="url(#g)"/><circle cx="200" cy="175" r="115" fill="#efb459" opacity="0.28"/><path d="M200 118 Q228 166 200 194 Q172 166 200 118Z" fill="#f9d888"/><rect x="186" y="200" width="28" height="125" rx="6" fill="#ebe0ca"/>`,
      `<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#2c1d21"/><stop offset="100%" stop-color="#120d10"/></linearGradient></defs><rect width="400" height="400" fill="url(#g)"/><ellipse cx="200" cy="335" rx="115" ry="40" fill="#e07436" opacity="0.35"/><circle cx="170" cy="220" r="4" fill="#f6c76d"/><circle cx="222" cy="175" r="5" fill="#f6c76d"/><circle cx="195" cy="128" r="3.5" fill="#f6c76d"/><circle cx="248" cy="245" r="4" fill="#f6c76d"/>`,
      `<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#251614"/><stop offset="100%" stop-color="#0f0908"/></linearGradient></defs><rect width="400" height="400" fill="url(#g)"/><ellipse cx="200" cy="265" rx="130" ry="60" fill="#c75229" opacity="0.34"/><ellipse cx="185" cy="270" rx="58" ry="18" fill="#f29c4b" opacity="0.72"/><ellipse cx="225" cy="278" rx="44" ry="14" fill="#f5c66c" opacity="0.6"/>`,
      `<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#d89265"/><stop offset="100%" stop-color="#8b472d"/></linearGradient></defs><rect width="400" height="400" fill="url(#g)"/><path d="M105 400 L105 170 A95 95 0 0 1 295 170 L295 400 Z" fill="#f3dfc1"/><rect x="145" y="255" width="110" height="145" fill="#dfaa78" opacity="0.55"/>`,
      `<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#472d1f"/><stop offset="100%" stop-color="#1a110c"/></linearGradient></defs><rect width="400" height="400" fill="url(#g)"/><circle cx="200" cy="168" r="88" fill="#f2bf66" opacity="0.26"/><path d="M200 130 Q218 164 200 184 Q182 164 200 130Z" fill="#fae09b"/><rect x="172" y="192" width="56" height="110" rx="10" fill="#cfa253"/>`,
    ],
    air: [
      `<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#dde6ec"/><stop offset="100%" stop-color="#9cb0bf"/></linearGradient></defs><rect width="400" height="400" fill="url(#g)"/><path d="M55 0 Q145 190 90 400 L0 400 L0 0 Z" fill="#fbf8f0" opacity="0.86"/><path d="M315 0 Q245 195 320 400 L400 400 L400 0 Z" fill="#f4eee0" opacity="0.72"/>`,
      `<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#bed0dd"/><stop offset="65%" stop-color="#8fa6b8"/><stop offset="100%" stop-color="#5d727c"/></linearGradient></defs><rect width="400" height="400" fill="url(#g)"/><path d="M0 290 Q120 250 240 280 T400 265 L400 400 L0 400 Z" fill="#687a70" opacity="0.65"/><rect x="0" y="335" width="400" height="65" fill="#d9cdb8" opacity="0.45"/>`,
      `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f7f1e3"/><stop offset="100%" stop-color="#c9bba2"/></linearGradient></defs><rect width="400" height="400" fill="url(#g)"/><polygon points="0,0 280,0 400,290 120,400 0,210" fill="#ffffff" opacity="0.34"/><rect x="0" y="295" width="400" height="105" fill="#a88e6d" opacity="0.5"/>`,
      `<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#c3d7e4"/><stop offset="100%" stop-color="#7c967a"/></linearGradient></defs><rect width="400" height="400" fill="url(#g)"/><path d="M120 400 Q155 270 215 170" fill="none" stroke="#4d6346" stroke-width="3"/><circle cx="218" cy="166" r="14" fill="#f5eedc"/><path d="M220 400 Q260 285 315 195" fill="none" stroke="#4d6346" stroke-width="3"/><circle cx="318" cy="192" r="12" fill="#eed6a8"/>`,
      `<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#cde0ec"/><stop offset="65%" stop-color="#e9e2d3"/><stop offset="100%" stop-color="#d4c7b0"/></linearGradient></defs><rect width="400" height="400" fill="url(#g)"/><path d="M0 285 Q160 250 400 295 L400 400 L0 400 Z" fill="#efe7d6" opacity="0.8"/>`,
      `<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#d4e2ea"/><stop offset="100%" stop-color="#879faf"/></linearGradient></defs><rect width="400" height="400" fill="url(#g)"/><rect x="75" y="75" width="110" height="270" fill="none" stroke="#f8f3e7" stroke-width="8"/><rect x="215" y="75" width="110" height="270" fill="none" stroke="#f8f3e7" stroke-width="8"/>`,
      `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f7f2e6"/><stop offset="100%" stop-color="#dfd3ba"/></linearGradient></defs><rect width="400" height="400" fill="url(#g)"/><rect x="70" y="60" width="260" height="280" rx="6" fill="#fcfaf4"/><line x1="120" y1="275" x2="295" y2="105" stroke="#1e2a38" stroke-width="14" stroke-linecap="round"/><polygon points="104,291 128,282 113,267" fill="#dfb759"/>`,
    ],
    aether: [
      `<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#141c2f"/><stop offset="75%" stop-color="#283553"/><stop offset="100%" stop-color="#4e526b"/></linearGradient></defs><rect width="400" height="400" fill="url(#g)"/><circle cx="200" cy="135" r="4.5" fill="#f2e9d2"/><circle cx="200" cy="135" r="18" fill="#f2e9d2" opacity="0.16"/><rect y="330" width="400" height="70" fill="#0b0f18" opacity="0.72"/>`,
      `<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#26314a"/><stop offset="100%" stop-color="#121725"/></linearGradient></defs><rect width="400" height="400" fill="url(#g)"/><rect x="95" y="65" width="210" height="215" rx="10" fill="#3a4c70" opacity="0.45"/><rect x="75" y="280" width="250" height="42" rx="14" fill="#d8cbb4" opacity="0.78"/>`,
      `<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#182136"/><stop offset="100%" stop-color="#0b1018"/></linearGradient></defs><rect width="400" height="400" fill="url(#g)"/><circle cx="245" cy="115" r="34" fill="#f2e9d2" opacity="0.9"/><ellipse cx="195" cy="155" rx="145" ry="38" fill="#2c3952" opacity="0.88"/>`,
      `<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#222d44"/><stop offset="50%" stop-color="#475875"/><stop offset="100%" stop-color="#1a2234"/></linearGradient></defs><rect width="400" height="400" fill="url(#g)"/><polygon points="50,200 155,115 245,200" fill="#182032"/><polygon points="180,200 285,105 370,200" fill="#1e283d"/><polygon points="50,200 155,285 245,200" fill="#101624" opacity="0.68"/>`,
      `<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0a0e17"/><stop offset="100%" stop-color="#1b2640"/></linearGradient></defs><rect width="400" height="400" fill="url(#g)"/><circle cx="95" cy="90" r="2" fill="#f2e9d2"/><circle cx="170" cy="68" r="1.5" fill="#f2e9d2"/><circle cx="290" cy="108" r="2.5" fill="#dfb759"/><circle cx="325" cy="185" r="1.5" fill="#f2e9d2"/><circle cx="145" cy="215" r="2" fill="#f2e9d2"/><circle cx="235" cy="255" r="1.5" fill="#f2e9d2"/>`,
      `<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#151e31"/><stop offset="100%" stop-color="#0b1018"/></linearGradient></defs><rect width="400" height="400" fill="url(#g)"/><rect x="125" y="75" width="150" height="325" fill="#2c3b59" opacity="0.5"/><circle cx="215" cy="130" r="16" fill="#f2e9d2" opacity="0.85"/><path d="M165 400 L195 270 L235 270 L275 400 Z" fill="#9cb0c9" opacity="0.22"/>`,
      `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ede3ce"/><stop offset="100%" stop-color="#b9ab93"/></linearGradient></defs><rect width="400" height="400" fill="url(#g)"/><polygon points="150,245 200,130 255,245" fill="#ffffff" opacity="0.58" stroke="#ffffff" stroke-width="2"/><polygon points="225,188 370,225 355,252 232,202" fill="url(#prism)" opacity="0.45"/><defs><linearGradient id="prism" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#e59d8d"/><stop offset="50%" stop-color="#e8d084"/><stop offset="100%" stop-color="#87b2d4"/></linearGradient></defs>`,
    ],
  };

  const gradId = `g-${roundIndex}-${element}`;
  const prismId = `prism-${roundIndex}-${element}`;
  const rawSvg = motifs[element][roundIndex]
    .replace(/id="g"/g, `id="${gradId}"`)
    .replace(/url\(#g\)/g, `url(#${gradId})`)
    .replace(/id="prism"/g, `id="${prismId}"`)
    .replace(/url\(#prism\)/g, `url(#${prismId})`);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${ROUNDS[roundIndex].descriptions[element]}">${rawSvg}</svg>`;
}

// 9:16 Vertical Wallpaper SVG Placeholder (Top 30% intentionally calm for phone lock-screen clock)
function buildWallpaperSvg(elementId) {
  const res = ELEMENT_RESULTS[elementId];
  const p = res.palette;

  const sceneArt = {
    earth: `<ellipse cx="810" cy="460" rx="340" ry="220" fill="#e9dec3" opacity="0.16"/><path d="M0 1320 Q340 1080 760 1240 T1080 1180 L1080 1920 L0 1920 Z" fill="#172017" opacity="0.58"/><ellipse cx="420" cy="1360" rx="280" ry="95" fill="#5b7a4b" opacity="0.32"/>`,
    water: `<ellipse cx="540" cy="980" rx="620" ry="80" fill="#dceaf0" opacity="0.14"/><path d="M0 1260 Q320 1190 660 1255 T1080 1220 L1080 1920 L0 1920 Z" fill="#101c26" opacity="0.62"/><line x1="210" y1="1360" x2="860" y2="1360" stroke="#e7edf0" stroke-width="3" opacity="0.22"/>`,
    fire: `<circle cx="540" cy="1080" r="340" fill="#f3d18a" opacity="0.18"/><path d="M540 885 Q620 1020 540 1110 Q460 1020 540 885Z" fill="#f7d68d" opacity="0.9"/><rect x="506" y="1125" width="68" height="295" rx="14" fill="#efe3ca" opacity="0.88"/>`,
    air: `<path d="M80 0 Q300 760 150 1920 L0 1920 L0 0 Z" fill="#fbf7ed" opacity="0.45"/><path d="M970 0 Q820 790 990 1920 L1080 1920 L1080 0 Z" fill="#f4ecda" opacity="0.34"/><path d="M0 1380 Q540 1300 1080 1390 L1080 1920 L0 1920 Z" fill="#2d3c4a" opacity="0.45"/>`,
    aether: `<circle cx="240" cy="590" r="3.5" fill="#f2e9d2" opacity="0.8"/><circle cx="790" cy="640" r="4" fill="#dfb759" opacity="0.85"/><circle cx="630" cy="820" r="2.5" fill="#f2e9d2" opacity="0.6"/><circle cx="380" cy="960" r="3" fill="#f2e9d2" opacity="0.7"/><circle cx="540" cy="760" r="14" fill="#f2e9d2" opacity="0.16"/><path d="M0 1390 L1080 1390 L1080 1920 L0 1920 Z" fill="#070a10" opacity="0.72"/>`,
  }[elementId];

  const escapedLine = res.cardLine
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1920" role="img" aria-label="${res.badge} Wallpaper">
    <defs>
      <linearGradient id="wp-bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${p.top}"/>
        <stop offset="55%" stop-color="${p.mid}"/>
        <stop offset="100%" stop-color="${p.bottom}"/>
      </linearGradient>
    </defs>
    <rect width="1080" height="1920" fill="url(#wp-bg)"/>
    ${sceneArt}
    <rect x="0" y="1380" width="1080" height="540" fill="#0b1018" opacity="0.36"/>
    <text x="540" y="1565" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="28" letter-spacing="8" fill="${p.accent}" opacity="0.88">${res.badge}</text>
    <text x="540" y="1655" text-anchor="middle" font-family="Cormorant Garamond, Georgia, serif" font-style="italic" font-size="48" fill="#F2E9D2">${escapedLine}</text>
    <text x="540" y="1775" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="22" letter-spacing="5" fill="#F2E9D2" opacity="0.52">MOONLIGHT VOYAGES</text>
  </svg>`;
}

function triggerImageDownload(url, filename, revokeAfterMs = 0) {
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  if (window.location.protocol === 'file:' && !url.startsWith('blob:')) {
    link.target = '_blank';
  }
  link.rel = 'noopener';
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  setTimeout(() => {
    link.remove();
    if (revokeAfterMs > 0 && url.startsWith('blob:')) {
      URL.revokeObjectURL(url);
    }
  }, revokeAfterMs || 250);
}

// Export crisp 1080x1920 PNG postcard (compositing custom hero image + minimal bottom typography when available)
function downloadWallpaperPostcardPng(elementId, customImgEl) {
  const res = ELEMENT_RESULTS[elementId];
  const p = res.palette;
  const filename = `Moonlight-Voyages-2027-${res.label}.png`;
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1920;
  const ctx = canvas.getContext('2d');

  if (!ctx) {
    if (customImgEl && customImgEl.src) {
      triggerImageDownload(customImgEl.src, filename);
    }
    return;
  }

  const hasLoadedPhoto =
    customImgEl && customImgEl.complete && customImgEl.naturalWidth > 0;

  if (hasLoadedPhoto) {
    // Center-crop cover fit onto 1080x1920 canvas
    const imgW = customImgEl.naturalWidth;
    const imgH = customImgEl.naturalHeight;
    const scale = Math.max(1080 / imgW, 1920 / imgH);
    const drawW = imgW * scale;
    const drawH = imgH * scale;
    const offsetX = (1080 - drawW) / 2;
    const offsetY = (1920 - drawH) / 2;
    ctx.drawImage(customImgEl, offsetX, offsetY, drawW, drawH);

    // Subtle bottom readability gradient leaving top 30% lock-screen safe zone untouched
    const scrim = ctx.createLinearGradient(0, 1220, 0, 1920);
    scrim.addColorStop(0, 'rgba(11, 16, 24, 0)');
    scrim.addColorStop(0.45, 'rgba(11, 16, 24, 0.68)');
    scrim.addColorStop(1, 'rgba(11, 16, 24, 0.9)');
    ctx.fillStyle = scrim;
    ctx.fillRect(0, 1220, 1080, 700);
  } else {
    const grad = ctx.createLinearGradient(0, 0, 0, 1920);
    grad.addColorStop(0, p.top);
    grad.addColorStop(0.55, p.mid);
    grad.addColorStop(1, p.bottom);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1080, 1920);

    ctx.save();
    ctx.globalAlpha = 0.22;
    ctx.fillStyle = p.accent;
    ctx.beginPath();
    ctx.arc(540, 1020, 260, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.fillStyle = 'rgba(11, 16, 24, 0.38)';
    ctx.fillRect(0, 1380, 1080, 540);
  }

  ctx.textAlign = 'center';
  ctx.fillStyle = p.accent;
  ctx.font = '600 28px "DM Sans", sans-serif';
  ctx.fillText(res.badge, 540, 1555);

  ctx.fillStyle = '#F2E9D2';
  ctx.font = 'italic 500 50px "Cormorant Garamond", Georgia, serif';
  wrapCanvasText(ctx, res.cardLine, 540, 1640, 840, 58);

  ctx.fillStyle = 'rgba(242, 233, 210, 0.58)';
  ctx.font = '500 22px "DM Sans", sans-serif';
  ctx.fillText('MOONLIGHT VOYAGES', 540, 1805);

  try {
    canvas.toBlob((blob) => {
      if (blob) {
        const blobUrl = URL.createObjectURL(blob);
        triggerImageDownload(blobUrl, filename, 2500);
      } else if (hasLoadedPhoto && customImgEl.src) {
        triggerImageDownload(customImgEl.src, filename);
      }
    }, 'image/png');
  } catch {
    // Browser file:// security fallback: download the wallpaper file directly
    if (hasLoadedPhoto && customImgEl.src) {
      triggerImageDownload(customImgEl.src, filename);
    }
  }
}

function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let currY = y;
  for (let i = 0; i < words.length; i += 1) {
    const testLine = line + words[i] + ' ';
    if (ctx.measureText(testLine).width > maxWidth && i > 0) {
      ctx.fillText(line.trim(), x, currY);
      line = words[i] + ' ';
      currY += lineHeight;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line.trim(), x, currY);
}

// Compute winning element (with graceful recency tie-breaker toward later intuition picks)
function resolveWinningElement(selections) {
  const scores = { earth: 0, water: 0, fire: 0, air: 0, aether: 0 };
  selections.forEach((el) => {
    if (el && scores[el] !== undefined) scores[el] += 1;
  });

  let best = 'aether';
  let bestScore = -1;
  ELEMENTS.forEach((el) => {
    if (scores[el] > bestScore) {
      best = el;
      bestScore = scores[el];
    }
  });

  // If tied, favor the element tapped most recently (Rounds 7 -> 1)
  const tied = ELEMENTS.filter((el) => scores[el] === bestScore);
  if (tied.length > 1) {
    for (let i = selections.length - 1; i >= 0; i -= 1) {
      if (tied.includes(selections[i])) {
        return selections[i];
      }
    }
  }
  return best;
}

const state = {
  screen: 'welcome', // 'welcome' | 'quiz' | 'reveal'
  roundIndex: 0,
  selections: [],
};

const appRoot = document.getElementById('app');

function mountCardVisual(buttonEl, roundIndex, element) {
  const palette = ELEMENT_RESULTS[element].palette;
  buttonEl.style.background = `linear-gradient(160deg, ${palette.top} 0%, ${palette.mid} 55%, ${palette.bottom} 100%)`;

  const roundNum = roundIndex + 1;
  const candidates = [
    `./assets/cards/r${roundNum}%20${element}.png`,
    `./assets/cards/r${roundNum}%20${element}.jpg`,
    `./assets/cards/r${roundNum}-${element}.png`,
    `./assets/cards/r${roundNum}-${element}.jpg`,
    `./assets/cards/r${roundNum}%20${element}.jpeg`,
    `./assets/cards/r${roundNum}-${element}.jpeg`,
    `./assets/cards/r${roundNum}%20${element}.webp`,
    `./assets/cards/r${roundNum}-${element}.webp`,
  ];
  let idx = 0;

  const img = document.createElement('img');
  img.alt = ROUNDS[roundIndex].descriptions[element];
  img.src = candidates[idx];
  img.onerror = () => {
    idx += 1;
    if (idx < candidates.length) {
      img.src = candidates[idx];
    } else {
      buttonEl.innerHTML = buildCardPlaceholderSvg(roundIndex, element);
    }
  };
  buttonEl.appendChild(img);
}

function mountWallpaperVisual(containerEl, elementId) {
  const res = ELEMENT_RESULTS[elementId];
  const pngPath = `./assets/wallpapers/${elementId}.png`;
  const jpgPath = `./assets/wallpapers/${elementId}.jpg`;

  const img = document.createElement('img');
  img.alt = `${res.badge} Wallpaper`;
  img.src = pngPath;
  img.dataset.attempt = 'png';
  img.onerror = () => {
    if (img.dataset.attempt === 'png') {
      img.dataset.attempt = 'jpg';
      img.src = jpgPath;
    } else {
      containerEl.dataset.hasCustomFile = 'false';
      containerEl.innerHTML = buildWallpaperSvg(elementId);
    }
  };
  img.onload = () => {
    containerEl.dataset.hasCustomFile = 'true';
    containerEl.dataset.customSrc = img.src;
    const overlay = document.createElement('div');
    overlay.className = 'wallpaper-overlay';
    overlay.innerHTML = `
      <span class="wallpaper-overlay-badge">${res.badge}</span>
      <p class="wallpaper-overlay-line">${res.cardLine}</p>
      <span class="wallpaper-overlay-brand">Moonlight Voyages</span>
    `;
    containerEl.appendChild(overlay);
  };
  containerEl.appendChild(img);
}

function render() {
  if (!appRoot) return;
  appRoot.innerHTML = '';
  appRoot.classList.toggle('is-top-aligned', state.screen !== 'welcome');

  if (state.screen === 'welcome') {
    const section = document.createElement('section');
    section.className = 'welcome-card fade-enter';
    section.innerHTML = `
      <span class="archival-eyebrow"><span class="celestial-motif-moon" aria-hidden="true"></span><span>First Light 2027 · Sensory Check-In</span></span>
      <h1 class="welcome-title">Tap Your Way Into 2027</h1>
      <div class="celestial-divider" aria-hidden="true">
        <span class="celestial-divider-line"></span>
        <span class="celestial-motif-moon"></span>
        <span class="celestial-divider-line"></span>
      </div>
      <p class="welcome-copy">
        Let’s tap our way into 2027 and see what is beckoning to you. There are 7 screens ahead.
        On each one, just pick the very first card you spot—whatever catches your eye right away.
        Take no time, no analyzing. Go on, tap through and see what it shows you. Ready?
      </p>
      <button type="button" id="start-btn" class="btn-primary-gold">Let’s go</button>
    `;
    appRoot.appendChild(section);
    document.getElementById('start-btn').addEventListener('click', () => {
      state.screen = 'quiz';
      state.roundIndex = 0;
      state.selections = [];
      render();
    });
    return;
  }

  if (state.screen === 'quiz') {
    const current = ROUNDS[state.roundIndex];
    const progressPct = Math.round(((state.roundIndex + 1) / ROUNDS.length) * 100);

    const stage = document.createElement('section');
    stage.className = 'quiz-stage fade-enter';
    stage.innerHTML = `
      <div class="quiz-topbar">
        <button type="button" id="back-round-btn" class="btn-ghost">← ${
          state.roundIndex === 0 ? 'Welcome' : 'Back'
        }</button>
        <span class="progress-pill">${current.round} of ${ROUNDS.length}</span>
        <span aria-hidden="true"></span>
      </div>

      <div class="progress-track" aria-hidden="true">
        <div class="progress-fill" style="width: ${progressPct}%"></div>
      </div>

      <div>
        <h2 class="prompt-heading">${current.prompt}</h2>
        <p class="prompt-subhint">Pick the first card that catches your eye.</p>
      </div>

      <div id="cards-grid" class="cards-grid"></div>
    `;
    appRoot.appendChild(stage);

    document.getElementById('back-round-btn').addEventListener('click', () => {
      if (state.roundIndex === 0) {
        state.screen = 'welcome';
        state.selections = [];
      } else {
        state.roundIndex -= 1;
        state.selections.pop();
      }
      render();
    });

    const grid = document.getElementById('cards-grid');
    current.order.forEach((element, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `visual-card-btn${idx === 4 ? ' is-last-odd' : ''}`;
      btn.setAttribute('aria-label', current.descriptions[element]);
      mountCardVisual(btn, state.roundIndex, element);
      btn.addEventListener('click', () => {
        state.selections.push(element);
        if (state.roundIndex < ROUNDS.length - 1) {
          state.roundIndex += 1;
        } else {
          state.screen = 'reveal';
        }
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
      grid.appendChild(btn);
    });
    return;
  }

  // Screen 3: Element Reveal & Wallpaper Download
  const winningId = resolveWinningElement(state.selections);
  const result = ELEMENT_RESULTS[winningId];

  const wrap = document.createElement('section');
  wrap.className = 'reveal-wrap fade-enter';
  wrap.innerHTML = `
    <header class="reveal-header">
      <span class="archival-eyebrow"><span class="celestial-motif-moon" aria-hidden="true"></span><span>Your 2027 Vibe Check Result</span></span>
      <h1>Here is what you’re tuning into for 2027…</h1>
      <div class="celestial-divider" aria-hidden="true">
        <span class="celestial-divider-line"></span>
        <span class="celestial-motif-moon"></span>
        <span class="celestial-divider-line"></span>
      </div>
    </header>

    <div class="reveal-layout">
      <article class="cream-sheet">
        <span class="element-badge">${result.badge}</span>
        <h2 class="sheet-heading">Here is what you’re tuning into for 2027</h2>

        <div class="sheet-paragraphs">
          ${result.paragraphs.map((p) => `<p>${p}</p>`).join('')}
        </div>

        <div class="dm-callout">
          If you’d love this as your phone wallpaper, share a screenshot on your Stories and tag us —
          we’ll send the clean lock-screen version straight to your DMs.
        </div>

        <div class="sheet-actions">
          <button type="button" id="download-wp-btn" class="btn-dark-pill">
            ↓ Download 2027 Card
          </button>
          <button type="button" id="retake-btn" class="btn-cream-outline">
            Retake Quiz
          </button>
        </div>
      </article>

      <aside class="wallpaper-column">
        <div id="wallpaper-frame" class="wallpaper-frame"></div>
        <span class="wallpaper-caption">
          9:16 Phone Wallpaper Preview · Calm top safe-zone for lock-screen clock
        </span>
      </aside>
    </div>
  `;
  appRoot.appendChild(wrap);

  const frameEl = document.getElementById('wallpaper-frame');
  mountWallpaperVisual(frameEl, winningId);

  document.getElementById('download-wp-btn').addEventListener('click', () => {
    const customImg = frameEl.querySelector('img');
    downloadWallpaperPostcardPng(winningId, customImg);
  });

  document.getElementById('retake-btn').addEventListener('click', () => {
    state.screen = 'welcome';
    state.roundIndex = 0;
    state.selections = [];
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function initMoonlightStarfield() {
  const canvas = document.getElementById('starfield-canvas');
  if (!canvas || !(canvas instanceof HTMLCanvasElement)) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const palette = [
    'rgba(211, 164, 141, ',
    'rgba(248, 245, 239, ',
    'rgba(130, 158, 174, ',
    'rgba(137, 151, 131, ',
  ];

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let width = 0;
  let height = 0;
  let stars = [];
  let rafId = 0;

  const seedStars = () => {
    const count = Math.min(115, Math.max(48, Math.floor((width * height) / 14500)));
    stars = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.65 + Math.random() * 1.45,
      baseAlpha: 0.18 + Math.random() * 0.48,
      speed: 0.0007 + Math.random() * 0.0014,
      phase: Math.random() * Math.PI * 2,
      colorPrefix: palette[idx % palette.length],
    }));
  };

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    seedStars();
  };

  const drawFrame = (now) => {
    ctx.clearRect(0, 0, width, height);
    for (const s of stars) {
      const twinkle = reducedMotion
        ? 0.85
        : 0.55 + 0.45 * Math.sin(now * s.speed + s.phase);
      const alpha = Math.max(0.08, Math.min(0.82, s.baseAlpha * twinkle));
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `${s.colorPrefix}${alpha.toFixed(3)})`;
      ctx.fill();
    }
    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(drawFrame);
    }
  };

  resize();
  window.addEventListener('resize', resize, { passive: true });
  rafId = window.requestAnimationFrame(drawFrame);

  window.addEventListener('beforeunload', () => {
    if (rafId) window.cancelAnimationFrame(rafId);
  });
}

initMoonlightStarfield();
render();
