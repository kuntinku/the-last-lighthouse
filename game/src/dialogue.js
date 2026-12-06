// Every word in the game lives here, so the story can be re-read in one place.
// One job: the lines Wren and Tam say, and how Tam remembers what you did.
// A line is { speaker, text }. Tam's lines branch on the flags he remembers.
export const SPEAKER_WREN = 'Wren';
export const SPEAKER_TAM = 'Old Tam';
export const SPEAKER_NARRATOR = '';

// What Wren says when she looks at things: the scene, worth re-reading.
export const LOOK_LINES = {
  lighthouse:
    'The lighthouse. My home, my lighthouse — and tonight its lamp is as dark as a shut eye.',
  lampDark:
    'The great lamp, cold and black. It has guided ships home for forty years. Tonight it guides nothing.',
  lampOiled:
    'The lamp is full of oil now, its glass still black with soot. It needs a clean before it will burn.',
  lampCleaned:
    'The glass is clear as river water. One spark, and it will burn.',
  cottage:
    "Tam's cottage. It smells of peat smoke and old rope, and the kettle is always almost on.",
  sea: 'The sea is black glass tonight, and somewhere out there the Meridian is coming in, blind.',
  ship: 'The Meridian, out of Falmouth. Her captain trusts our light. Tonight there is no light.',
  tam: 'Old Tam, keeper of this light for forty years. His beard is white as gull feathers, and his lantern never shakes, even when his hands do.',
  gull: 'A gull, circling the lamp as if it could peck it awake.',
  cat: 'Marmalade, the lighthouse cat. She has slept through three storms and one shipwreck, and she is not impressed by tonight.',
  workbench:
    'Tam’s workbench. Every tool has its place, and every place has forty years of grease.',
  shelf:
    'The shelf: a jar of wicks, a tin of tea, and the oil can, right where Tam left it.',
  chart:
    'Tam’s chart of the coast. Every rock is marked in his careful hand — including the one the Meridian is sailing toward.',
  cupboard:
    'The lamp room cupboard. Spare wicks, spare glass, and somewhere in here, the lens cloth.',
  winch:
    'The winch that hauls the lamp up into the lens. It needs its crank handle to turn at all.',
  stairs:
    'The stairs wind down into the dark tower. Ninety-seven steps. I counted them once, when I was small.',
  logbook:
    'The logbook, in Tam’s hand: “Wind NE. Sea rising. Lamp lit at dusk, as ever.” Until tonight.',
  kettle:
    'The kettle, still warm. Tam made tea before he went out to stare at the dark lamp.',
  mat: 'The doormat. Worn thin in the middle, forty years of boots.',
  door: 'The lamp room door. Locked, and the lock is older than I am.',
};

// Tam remembers what you have done. Each branch is the first line whose
// condition holds; the conditions are checked in order, top first.
export const TAM_DIALOGUE = [
  {
    when: (flags) => flags.lampRaised,
    lines: [
      { speaker: SPEAKER_TAM, text: 'There she burns! Look at her go, Wren. The Meridian will see us from ten miles out.' },
      { speaker: SPEAKER_WREN, text: 'We did it, Tam. The light is lit.' },
      { speaker: SPEAKER_TAM, text: 'No — you did it. I only stood here and worried, which is a keeper’s other job.' },
    ],
  },
  {
    when: (flags) => flags.lampLit,
    lines: [
      { speaker: SPEAKER_TAM, text: 'She’s lit! Oh, she’s lit. Now haul her up into the lens — the winch needs its crank handle.' },
      { speaker: SPEAKER_WREN, text: 'The crank is on the workbench. I’m on it.' },
    ],
  },
  {
    when: (flags) => flags.lampOiled && flags.lampCleaned,
    lines: [
      { speaker: SPEAKER_TAM, text: 'Oil in, glass clean. You’ve got the matches, haven’t you? Strike one and give her a spark.' },
      { speaker: SPEAKER_WREN, text: 'Standing by.' },
    ],
  },
  {
    when: (flags) => flags.lampOiled,
    lines: [
      { speaker: SPEAKER_TAM, text: 'Oil’s in. But look at that glass — black as a chimney. It’ll never burn through that soot. The lens cloth’s in the lamp room cupboard.' },
      { speaker: SPEAKER_WREN, text: 'Clean first, then light. Got it.' },
    ],
  },
  {
    when: (flags) => flags.hasKey,
    lines: [
      { speaker: SPEAKER_TAM, text: 'You found the key! I knew the mat was a terrible hiding place, and I used it for forty years anyway.' },
      { speaker: SPEAKER_WREN, text: 'The lamp room’s open. Now for the oil.' },
    ],
  },
  {
    when: (flags) => flags.hasOil,
    lines: [
      { speaker: SPEAKER_TAM, text: 'There’s the oil. Now the lamp room door — the key’s under the cottage mat, where it always is. Don’t tell the gulls.' },
      { speaker: SPEAKER_WREN, text: 'Under the mat. On my way.' },
    ],
  },
  {
    when: (flags) => flags.metTam,
    lines: [
      { speaker: SPEAKER_TAM, text: 'Well? The oil’s in the cottage, on the shelf. The Meridian won’t wait for us to find our feet.' },
      { speaker: SPEAKER_WREN, text: 'I’m going, I’m going.' },
    ],
  },
  {
    when: () => true,
    lines: [
      { speaker: SPEAKER_TAM, text: 'Wren! The lamp’s gone out, and the Meridian is coming in blind. If she hits the rocks tonight, it’s on us.' },
      { speaker: SPEAKER_WREN, text: 'What do I do?' },
      { speaker: SPEAKER_TAM, text: 'Fill the lamp with oil — the can’s on the cottage shelf. Mind the crank handle on the workbench too; you’ll need it to raise her. And take these matches. Don’t lose them.' },
      { speaker: SPEAKER_WREN, text: 'Oil, crank, matches. I can do this.' },
    ],
  },
];

// Lines for the small moments: taking things, using them wrong, the cat.
export const ACTION_LINES = {
  takeOil: { speaker: SPEAKER_WREN, text: 'The oil can, full to the brim. It sloshes like the sea.' },
  takeCrank: { speaker: SPEAKER_WREN, text: 'The crank handle. Heavy, brass, and exactly what the winch is missing.' },
  takeKey: { speaker: SPEAKER_WREN, text: 'Under the mat, just like Tam said. A brass key, warm from the house.' },
  takeCloth: { speaker: SPEAKER_WREN, text: 'The lens cloth, soft as a cloud. This will take the soot right off.' },
  takeMatches: { speaker: SPEAKER_TAM, text: 'Matches, Wren. Strike them away from your coat — you’re the only apprentice I’ve got.' },
  catAsleep: { speaker: SPEAKER_WREN, text: 'Marmalade is sitting on the crank handle, guarding it like treasure. Of course she is.' },
  catMoves: { speaker: SPEAKER_NARRATOR, text: 'Marmalade stretches, yawns a great cat yawn, and pads off to the rug. The crank handle is free.' },
  catPurr: { speaker: SPEAKER_NARRATOR, text: 'Marmalade purrs like a small engine. She has decided you may pass.' },
  doorLocked: { speaker: SPEAKER_WREN, text: 'Locked. The keyhole is old and brass, and it wants its key.' },
  doorUnlocked: { speaker: SPEAKER_NARRATOR, text: 'The key turns with a clunk that echoes up the tower. The lamp room is open.' },
  oilPoured: { speaker: SPEAKER_NARRATOR, text: 'You pour the oil in, slow and steady. The lamp drinks it down.' },
  lampCleanedLine: { speaker: SPEAKER_NARRATOR, text: 'You wipe the glass until it shines. Your own face looks back at you, determined.' },
  lampLitLine: { speaker: SPEAKER_NARRATOR, text: 'The match flares — and the wick catches. The great lamp burns again, gold as sunrise.' },
  crankAttached: { speaker: SPEAKER_NARRATOR, text: 'The crank handle slots onto the winch with a satisfying clunk.' },
  winchTurned: { speaker: SPEAKER_NARRATOR, text: 'You heave the crank around. Chain by chain, the burning lamp rises into the lens — and the beam sweeps out to sea.' },
  lightBeforeOil: { speaker: SPEAKER_WREN, text: 'No good — the lamp is dry as a bone. It needs oil first.' },
  lightBeforeClean: { speaker: SPEAKER_WREN, text: 'The match hisses and dies. The glass is too black with soot to let any light through.' },
  oilBeforeDoor: { speaker: SPEAKER_WREN, text: 'The lamp’s up there, behind a locked door. Key first.' },
  wrongUse: { speaker: SPEAKER_WREN, text: 'That won’t work here. Think, Wren — what does this actually need?' },
  combineNo: { speaker: SPEAKER_WREN, text: 'Those two don’t belong together. The lamp does, though.' },
  shipClose: { speaker: SPEAKER_TAM, text: 'Wren — the Meridian’s close now. I can see her lamps. Hurry, girl. Hurry.' },
  gullScare: { speaker: SPEAKER_NARRATOR, text: 'The gull scolds you, flaps once around the lamp, and settles back to its watch.' },
  logbookRead: { speaker: SPEAKER_NARRATOR, text: '“Wind NE. Sea rising. Lamp lit at dusk, as ever.” Forty years of dusk, in Tam’s careful hand. Tonight’s page is still blank.' },
};

export const WIN_LINES = [
  { speaker: SPEAKER_NARRATOR, text: 'The beam sweeps out across the water — and out on the dark sea, the Meridian turns. She is safe.' },
  { speaker: SPEAKER_TAM, text: 'You lit the last lighthouse, Wren. I couldn’t have done it without you. Well — I couldn’t have done it at all, my knees being what they are.' },
  { speaker: SPEAKER_WREN, text: 'Same time tomorrow, Tam? Dusk, oil, matches?' },
  { speaker: SPEAKER_TAM, text: 'Same time tomorrow, keeper.' },
];

export const FAIL_LINES = [
  { speaker: SPEAKER_NARRATOR, text: 'Out on the water, the Meridian’s lamps swing wide — too late. She grinds onto the rocks with a sound like the world tearing.' },
  { speaker: SPEAKER_TAM, text: 'No, no, no. The lifeboats are away — the crew will make it to shore. But the ship is lost, and the night is ours to answer for.' },
  { speaker: SPEAKER_WREN, text: 'Again. From the top. Faster this time — I know the way now.' },
];

export const HINT_LINES = {
  start: 'Talk to Old Tam — he is waiting by the lighthouse door, lantern in hand.',
  oil: 'The oil can is on the shelf in the cottage, through the cottage door.',
  key: 'The lamp room key is under the doormat in the cottage.',
  crank: 'The crank handle is on the workbench — but Marmalade the cat is asleep on it. Click her first.',
  cloth: 'The lens cloth is in the cupboard in the lamp room.',
  light: 'Oil in, glass clean — now use the matches on the lamp.',
  raise: 'Slot the crank handle onto the winch, then turn it.',
};
