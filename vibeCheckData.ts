export type VibeElementId = 'earth' | 'water' | 'fire' | 'air' | 'aether';

export interface ElementResultContent {
  id: VibeElementId;
  label: string;
  badge: string;
  paragraphs: string[];
  cardLine: string;
  wallpaperVisual: string;
  palette: {
    top: string;
    mid: string;
    bottom: string;
    accent: string;
  };
}

export interface VibeRound {
  round: number;
  prompt: string;
  order: VibeElementId[];
  descriptions: Record<VibeElementId, string>;
}

export const VIBE_ELEMENTS: VibeElementId[] = ['earth', 'water', 'fire', 'air', 'aether'];

export const ELEMENT_RESULTS: Record<VibeElementId, ElementResultContent> = {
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
    palette: { top: '#8C9B82', mid: '#596B53', bottom: '#232E22', accent: '#DFD2B5' },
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
    palette: { top: '#7892A3', mid: '#3B586C', bottom: '#172531', accent: '#E7EDF0' },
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
    palette: { top: '#7E5543', mid: '#4B2D22', bottom: '#1D1311', accent: '#F3D18A' },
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
    palette: { top: '#B8C9D6', mid: '#8CA3B5', bottom: '#4D6070', accent: '#FBF7ED' },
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
    palette: { top: '#202B45', mid: '#151C2E', bottom: '#0B0F18', accent: '#F2E9D2' },
  },
};

export const VIBE_ROUNDS: VibeRound[] = [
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

export function resolveWinningElement(selections: VibeElementId[]): VibeElementId {
  const scores: Record<VibeElementId, number> = {
    earth: 0,
    water: 0,
    fire: 0,
    air: 0,
    aether: 0,
  };

  for (const el of selections) {
    scores[el] += 1;
  }

  let best: VibeElementId = 'aether';
  let bestScore = -1;
  for (const el of VIBE_ELEMENTS) {
    if (scores[el] > bestScore) {
      best = el;
      bestScore = scores[el];
    }
  }

  const tied = VIBE_ELEMENTS.filter((el) => scores[el] === bestScore);
  if (tied.length > 1) {
    for (let i = selections.length - 1; i >= 0; i -= 1) {
      if (tied.includes(selections[i])) {
        return selections[i];
      }
    }
  }

  return best;
}
