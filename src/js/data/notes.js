const NOTES = [
  {
    v: '13.7',
    t: 'He Could Only Save One',
    l: [
      'Every hero now <b>tells their story</b>: where they come from, how the old hero carried them out, and the dream that sends them down. It plays <b>before your first run with each hero</b>, once, and can be skipped.',
      'The seven <b>bad endings</b> are new. Accept Satan\'s offer and your hero goes back to the place they lost and gets what they always wished for. Until the golden haze lifts.',
      'The stories have their own music: the main tune on a <b>music box</b>.',
      'Both need a graphics card. Without one the runs start as before.'
    ]
  },
  {
    v: '13.6',
    t: 'The Man on the Throne',
    l: [
      'New players see an <b>opening</b> before the tutorial: how the story begins. The <b>Tutorial</b> button at camp plays it too.',
      'The Hollow King is now called the <b>Undead King</b>. When you reach him you see him on his <b>throne</b>, and with every hero you free he looks a little more human. Now and then you catch a glimpse of that man during the fight.',
      'Once <b>every hero is free</b>, the next fight with him is the last one. He fights as a man, and when he falls, someone else makes you an offer. Turn it down and the way leads <b>straight into Hell</b>. Accept it and you get <b>exactly what you wanted</b>: an ending of its own for each hero, and the run is over. The win over the King counts either way.',
      'The run that frees the last hero now ends with that win. Hell opens in the last fight, one run later.',
      '<b>Hell is new.</b> The nine circles are gone. Satan throws you down, turns his back and <b>walks to the gate</b> nobody holds any more. He takes his steps while you take yours.',
      'Three stops beside the road weaken him and cost you time. Kill <b>Cerberus</b>: no damned souls come to help him. Drop the <b>great chain</b> behind the rolling weights: a charge you miss opens the gate half as far. Put out his <b>furnace</b> behind the burning floor: his fire does half damage. If he is at the gate first, it already stands open when you get there.',
      '<b>The fight with Satan is new.</b> You take the King\'s place and <b>hold the gate shut</b>. Stand on the gold tiles when he charges and he is thrown back and lies open. Let the gate open all the way and he is out, and the run is lost.',
      'You go into Hell with full health, once. The story has an <b>ending</b> now, after Satan.',
      'The feats for the fifth and the ninth circle are now for following Satan into Hell and for reaching the gate before him. Runs that are already in the old Hell can still be finished.',
      'The scenes can be skipped and need a graphics card. Without one, the Key to Hell works as before.',
      'Winning a run plays only the <b>victory music</b>. The old victory sound from before the music is gone.',
      '<b>All four boss fights are new.</b> The rooms are bigger and lit, and every boss has to be opened up in his own way. Standing beside him and swinging no longer does it.',
      'The <b>Bone Warden</b>\'s spears leave walls of bone, and he sinks into the ground to come up elsewhere. His glowing side is still the way in.',
      'The <b>Mother Spore</b> keeps her cap shut until you cut <b>all three roots</b>. Then your blows land 3x as hard for 12 turns, until the roots grow back.',
      'The <b>Forge Tyrant</b>\'s armour only splits when he <b>charges into an anvil</b>. That opens him for 5 turns and spills lava. The third anvil takes the armour off for good.',
      'The <b>Undead King</b> fights in <b>three acts</b>, and his health stops where the next one begins. Keep his laws to open his guard, and see what he has been holding back behind his throne.',
      '<b>Every floor from 2 to 9 now has at least one puzzle room</b>, some have two or more. Before, six floors in ten had none. The kinds you have met least in a run come first.',
      'New: the <b>lantern room</b>. Touch a lantern and it changes together with the ones right beside it. Light them all.',
      'New: the <b>hall of mirrors</b>. Turn the mirrors until the light reaches the crystal.',
      'New: the <b>ice hall</b>. You slide until something stops you. Find the way to the chest.',
      'New: the <b>hall of slabs</b>. Light every slab in one walk, without stepping off or on one twice.',
      'New: the <b>whispering chests</b>. Three chests speak and only one line is true. One holds the treasure, the others are mimics.',
      'You see a new puzzle room whole as soon as you walk in.',
      'Loading a saved run in Hell no longer melts the ice, the mud and the thorns of that floor.'
    ]
  },
  {
    v: '13.5',
    t: 'War Drums',
    l: [
      'When a foe spots you, <b>drums and bass join the music at once</b> and stay until nothing hunts you any more. The tune of the area plays on underneath. Before, it faded to another version of the tune.'
    ]
  },
  {
    v: '13.4',
    t: 'Tidy Desk',
    l: [
      'The game has <b>music</b>. The camp, every area and every boss have their own. It turns heavier when a foe is after you and in the second half of a boss fight. <b>Settings</b> has a volume for it.',
      'The code behind the menus and panels is smaller. Everything <b>looks and works the same</b>.',
      'The <b>Mage</b> no longer gets 1 mana back every 10 turns when she has none left. New floors, fountains, level-ups and slain elites still restore it.',
      '<b>Frost step</b> (Mage) no longer gives mana.',
      '<b>Grimoire</b> counted twice for Magic missile, Spellstrike, Arcane barrage and Fireball. Now each copy gives 25% more damage, as its text says.',
      '<b>Shield bash</b> (Knight, also Warden and Execute) no longer opens the guard of a boss. On the glowing side it <b>fills half of the stagger bar</b> instead, on top of its damage. The bar grows after each stagger, so later bashes fill less of it.'
    ]
  },
  {
    v: '13.3',
    t: 'Travel Light',
    l: [
      'The game file is about <b>a third smaller to download</b>. Everything plays and looks the same.',
      'Old drawings, abilities, perks and relics that no run could get any more are out of the game. A saved run that still carries one <b>loses it</b>: Greed, Last stand, Ghost, Virulence, Smoke trail and ten old relics.'
    ]
  },
  {
    v: '13.2',
    t: 'Longer Dance',
    l: [
      "The <b>Dancer's</b> tiles light up from <b>5 tiles</b> away (was 4).",
      'She <b>keeps her notes</b> while she can see a foe, however far away. Waiting still costs a note from the second turn in a row on.'
    ]
  },
  {
    v: '13.1',
    t: 'Short Shadows',
    l: [
      '<b>Shadowstep</b> (Rogue) reaches <b>3 tiles</b> (was 5), and its sure critical only counts <b>in the turn you teleport</b>. Moving, waiting or anything else that takes a turn loses it.',
      '<b>Shadow strike</b> has 1 rank: 25% more damage, also only in the turn you teleport. A saved run with 2 ranks keeps them.',
      'New perk <b>Long shadow</b>: Shadowstep reaches 1 tile further.',
      '<b>Smoke trail</b> is gone. A saved run that has it keeps it.'
    ]
  },
  {
    v: '13.0',
    t: 'Softer Notes',
    l: [
      "The Dancer's notes are weaker, and so are their upgrades.",
      '<b>Red</b>: 1.75x damage on a foe above 90% health (was 1.9x above half), otherwise 1.3x as before. <b>Wide red</b>: 2.25x and 1.5x, and no longer hits the foes around you.',
      '<b>Gold</b>: 1.4x damage on a foe below 50% health (was 2.5x below 40%). A kill gives 3 gold plus the floor number. <b>Ovation</b>: 1.6x damage and twice the gold, but no more notes.',
      '<b>Green</b>: poison, fire or a curse for 2 turns (was 4 or more). <b>Double dose</b>: for 3 turns and twice as strong, but 1 of them instead of 2.',
      '<b>Blue</b>: blocks 50% of all damage in the turn you play it (was 75% of the next blow), and at least 1 always gets through. Only blocking a boss gives a note now, not an elite. <b>Cold shoulder</b> stuns the attacker, but blocks no more than that.',
      '<b>Harmony</b>: a green pair gives 2 of poison, fire and curse, not all 3.'
    ]
  },
  {
    v: '12.9',
    t: 'The Right Note',
    l: [
      'The Dancer no longer gets bonuses for <b>holding</b> notes. Their effects on a hit are stronger instead, and she starts with <b>32 health</b> (was 28) and <b>3 defense</b> (was 2).',
      '<b>Red</b>: +30% damage, or +90% on a foe above half health (was +50% always). <b>Gold</b>: also +150% damage on a foe below 40% health. <b>Green</b>: 4 turns (was 3), and 2 more on a foe that has no ailment yet. <b>Blue</b>: blocks 75% of the next blow (was 50%), and blocking a boss or an elite gives you a random note.',
      'Her <b>note upgrades</b> are now big perks like all others. Every big pick has at least one of them, while any are left.',
      '<b>Harmony</b>: a hit plays 2 notes of the same colour together, wherever they are, for twice the effect. With no pair it plays 1 note for half the effect, without its upgrade. The panel shows your pairs side by side.',
      'New Harmony perk <b>Refrain</b>, instead of Triad: playing a pair gives you 1 random note.',
      'The Dancer can <b>wait 1 turn</b> without losing a note. From the second turn in a row on, each one costs a note.',
      '<b>Long leap</b> (Acrobat): from 2 tiles away you land next to the foe, from right beside it you land 2 tiles behind it.',
      '<b>Acrobat</b>: the dashes hit for 1.0x, 1.5x and 2.0x damage again (was 1.0x, 1.25x and 1.5x).',
      'The window where you choose your path shows the picture of each one.'
    ]
  },
  {
    v: '12.8',
    t: 'Hushed Halls',
    l: [
      '<b>Heat 6, Alarm</b> is milder. Only <b>elites</b> call for help now, other monsters very rarely. The call takes <b>5 turns</b> instead of 2, and the count starts over when you leave its sight. It fights on while it counts, instead of standing still.',
      '<b>Bounty hunter</b> (Rogue): your hits on the marked foe deal <b>1.5x</b> damage. It was 1.3x, so after the first hit the path was weaker than no path at all.',
      '<b>Deadeye</b> (Assassin): hits on the marked foe deal <b>2.5x</b> damage (was 3x), and killing it hides you for <b>4 turns</b> (was 3). Hitting a foe now ends that hiding.',
      '<b>Weak point</b> (Rogue) counts for <b>all your attacks</b> on the marked foe, not only melee: Coin shot, knives and bombs can now be critical on it.',
      '<b>Cutthroat</b> (Rogue) has <b>2 ranks</b>, and each makes critical hits 0.25x stronger: 2.25x, then 2.5x. It gave 2.5x at once.',
      '<b>Ghost</b> (Rogue) is gone. A saved run that has it keeps it.',
      'Fixed: the first heat 10 win of a hero could break the game on computers that draw it without the graphics card.'
    ]
  },
  {
    v: '12.7',
    t: 'Second Dance',
    l: [
      '<b>Flourish</b> (Dancer) now goes <b>right through foes</b>. It cuts those in its way for 0.75x damage, and each cut plays your oldest note. It used to cut the foes beside the way for 1.0x. An arrow key aims it all the way in that direction, the same key again stops you a tile sooner, and the whole way is shown before you go.',
      'Its perk <b>Replay</b> is now <b>Wide skirt</b>: Flourish also cuts every foe beside your path.',
      '<b>Change partners</b> (Dancer): the foe you swap with now stays on the tile you left for that turn, though it can still attack. Before, it stepped away at once.',
      '<b>Fourth leap</b> (Acrobat) is now <b>Long leap</b>: your dashes reach foes up to 2 tiles away. It used to add a fourth dash.',
      '<b>Acrobat</b> (Dancer): the three dashes hit for 1.0x, 1.25x and 1.5x damage. It was 1.0x, 1.5x and 2.0x.',
      '<b>Harmony</b> (Dancer) now lets you hold <b>6 notes</b> instead of 5.',
      'The Dancer <b>dances to the front</b> of the start screen. Her notes are listed there with their colours, and her four note upgrades stand beside them.'
    ]
  },
  {
    v: '12.6',
    t: 'Seventh Hero',
    l: [
      "<b>A seventh hero: the Dancer</b>. She waits in the Hollow King's cages like the others, so beat him to free her. If you had already freed the other six, the way to Satan stays open.",
      '<b>Rhythm</b>: while a foe is near, the 4 tiles beside her light up. Step on one to get its note, up to 5. Each hit plays her oldest note. <b>Red</b> deals +50% damage, <b>gold</b> gives extra gold for a kill, <b>green</b> poisons, burns or curses the foe, <b>blue</b> blocks half of the next blow. Waiting loses a note.',
      '<b>Slip</b> takes her through a foe on any of her 8 sides and hits it. From floor 5 she becomes an <b>Acrobat</b>, who slips on through up to 3 foes, or learns <b>Harmony</b>, where two notes of the same colour play together.',
      'At levels <b>5, 9, 15 and 21</b> she upgrades one of 2 notes: a stronger effect and something extra. Her other abilities are <b>Change partners</b>, <b>Grand finale</b> and <b>Flourish</b>; the last two are unlocked by feats.',
      "<b>Death's door</b> (Berserker) now deals <b>2x to 4x</b> damage, more the lower your health is. It was 1.5x to 4x.",
      '<b>Heat has a new ladder.</b> Sharpened, Hunters, Frenzy, Unstable and Tyrants are gone. <b>1</b>: your lantern radius is 2 smaller, as before. <b>2</b>: monsters have 25% more health (was 40%). <b>3</b>: 30% more monsters (was 40%). <b>4</b>: half as many healing fountains and flasks. <b>5</b>: twice as many elites, without the extra modifier.',
      '<b>Heat 6, Alarm</b>: a monster that spots you shouts after 2 turns, and everything nearby comes running. Kill it, stun it or get out of its sight first. <b>Heat 7</b>: elites have an extra modifier 80% of the time. <b>Heat 8</b>: the Bone Warden, the Mother Spore and the Forge Tyrant have 40% more health. <b>Heat 9</b>: those three also speak the King\'s laws.',
      '<b>Heat 10, The King rises</b>: when the Hollow King falls, his hall falls with him, and you land in his tomb. There he gets up with full health and all four laws. Beat him and that hero wears <b>gold</b>; you can switch the gold look off on the start screen.'
    ]
  },
  {
    v: '12.5',
    t: 'Still Waters',
    l: [
      'Water and lava <b>fade into the fog</b> where only a part of them is in sight. The part you only remember is darker now and flows on with the rest. Before, it stood still, and the pool looked cut in two.',
      '<b>Rampage</b> (Berserker) costs <b>1 health each turn</b> it spins; it was free. You can no longer attack normally while spinning: walking into a foe uses up a turn of the spin. Each turn also gives <b>1 rage</b>. Use Rampage again to <b>stop at any time</b>. At 1 health you cannot start it, and a spin stops by itself. <b>Bloodrage</b> stays active for the whole spin.',
      '<b>Unending</b> no longer stuns. Its five turns hit harder and harder instead: <b>1.0x, 1.25x, 1.5x, 1.75x, then 2.0x</b> damage.',
      '<b>Whirlwind</b> (Berserker) now always gives its 1 rage. Before, it gave none on a turn when a foe had already hurt you. With <b>Death\'s door</b> that has not changed.',
      'The <b>first-time tips</b> are gone, and so is their switch in Settings. The tutorial is still there.'
    ]
  },
  {
    v: '12.4',
    t: 'One Good Blast',
    l: [
      '<b>Fireball</b> (Mage) gives 1 mana back for <b>every 3 foes killed by a single cast</b>: 6 give 2, 9 give 3. With <b>Afterglow</b> it is every 2. Before, kills added up over several casts.',
      'Only foes killed by <b>the blast or its burning</b> count for that. Before, any foe that died soon after being hit counted, no matter what killed it.'
    ]
  },
  {
    v: '12.3',
    t: 'Plain Words',
    l: [
      '<b>Every ability text is written new</b>, short and simple: the card says what the ability does, and nothing else. The rules themselves did not change.',
      'Pointing at an ability no longer repeats its text. It only adds <b>the few things worth knowing</b>, such as what does not work on bosses, and the recharge.'
    ]
  },
  {
    v: '12.2',
    t: 'Fair Trade',
    l: [
      '<b>Thorn crown</b> gives a melee attacker its own blow back once, not twice. Your melee hits still deal 40% less.',
      '<b>Brace</b> always lets at least 1 damage through, so weak hits are no longer blocked completely. A hit for 1 damage still adds 1 to your next attack.',
      'The log now says <b>how much a hit really cost you</b>, after Brace, Shield block and armour. Before, it named the damage they had yet to stop.',
      'The <b>locked case</b> costs 350 gold on floor 5 and 25 more on each floor below, up to 450. Before, it cost 200 to 248.',
      '<b>Arcane barrage</b> (Mage) is for groups now. Two or more foes take the same damage as before, but a <b>lone foe takes only half</b>. It no longer pushes foes back, and it <b>hits sleeping foes</b> anywhere in its reach, not just within 3 tiles.',
      '<b>Convergence</b> (Mage) no longer shoots a lone foe twice. Instead, a barrage that hits <b>3 or more foes gives 1 mana back</b>.',
      '<b>Frost step</b> (Mage) freezes for 1 turn instead of 2. With <b>Deep freeze</b> it is 2 turns instead of 3, and it still freezes foes next to where you land.',
      'Every perk, small upgrade and relic on offer shows a <b>small count in its corner</b>, such as 1/3: how many you have, out of how many you can get.',
      '<b>Clearer ability texts</b>: every ability, path and essence, and many perks, now say who they hit, what they leave out and what they do to bosses. For example, <b>Toxic vial</b> and <b>Venom blades</b> now say that the Rogue always crits on a poisoned foe.',
      'Pointing at an ability shows <b>how many turns it recharges</b>, also on the start screen, where you now see the details too. The critical chance says what can be critical: melee hits, not abilities.'
    ]
  },
  {
    v: '12.1',
    t: 'Pot Luck',
    l: [
      "The merchant's <b>locked case</b> now shows five relics: two common, two rare and one legendary. You pay one price and get <b>one of them at random</b>. Each shows its chance: a legendary comes up about once in 20 cases, and luck raises that a little.",
      'The case costs 200 gold on floor 5 and a little more on each floor below. Before, you chose from three rare or legendary relics and paid 390 gold or more.',
      '<b>Pinned down</b> (Beast tamer) is now <b>Skewer</b>: no stun, but the last 2 tiles of Spear throw both hit hard. The first foe there takes 3.0x damage, a second one behind it 2.0x.',
      '<b>Spear throw only recharges once you have the spear back</b>. With <b>Fetch!</b> you can throw again at once when your companion brings it.',
      '<b>Bloodlust</b> (Berserker) costs a flat 2 health instead of 5% of your current health, so building max health no longer makes it cost more. It still can never kill you.',
      '<b>Battle cry</b> now brings in archers, casters and bomb throwers too. For its 8 turns they walk up to you and fight hand to hand, and only shoot if their way is blocked. Before, they often stayed back and shot, and foes far off on a diagonal lost sight of you.',
      '<b>Detonate</b> (Necromancer) no longer takes a turn. It marks one of your undead, which stands still and <b>bursts after your next move</b>, hitting all 8 tiles around it. The tiles light up until then, red where you would be hurt. Use that move to step clear, or to lure another foe in.',
      '<b>Grave harvest</b> (Necromancer) gives 1 bone charge for every <b>2 foes killed by the same detonation</b>. Before, a single kill was enough, so you never ran out of skeletons.',
      '<b>Last grasp</b> replaces Grave rot (Necromancer): when a foe slays one of your undead, the bones hold it and it <b>loses its next turn</b>. Bosses shake it off, and a foe that was just held or stunned resists for a few turns.'
    ]
  },
  {
    v: '12.0',
    t: 'No Free Bites',
    l: [
      '<b>Pack gear</b> no longer offers bites that heal your companion. One that has them picks another piece instead.',
      '<b>Spear throw</b>: the last tile still deals 3.0x damage, but foes on the way take only 0.5x (was 1.5x). Aim well, or you gave your spear away for little.',
      'The spear <b>flies over lava and water</b>. If it would come down in lava, it skips on to the nearest bank.',
      'It <b>sticks in crates and powder kegs</b>. A crate cracks, and breaks at the second hit or if it stands on the last tile. A keg catches fire and blows up after your next move. Walk into the crate or keg to pull your spear out, or send your companion.',
      "<b>Attacks on the floor hurt companions now</b>: bombs, spores, guardians' marked tiles, kegs, fire vents. Your own bombs still spare them.",
      'A companion <b>steps out of marked tiles</b>, and does not walk onto them. With another enemy within 3 tiles, besides the attacker, it keeps fighting and can be hit.',
      '<b>Enemies go for whoever is closer</b>, you or your companion. They walk up to it, shoot it and throw at it, bosses too. Before, most of them ran past it to you. Raised undead are not hunted like this.',
      '<b>Companions against bosses</b>: their bites deal half damage, and no longer fill the stagger bar or stun. Breaking a boss is up to you.'
    ]
  },
  {
    v: '11.9',
    t: 'Clear View',
    l: [
      '<b>The message bar at the bottom is gone</b> and the map is bigger for it. What you need to know shows on the map for a moment. Everything else you already see happen: hits, dodges, kills and your own abilities no longer write a line. The whole log is behind the button next to the zoom.',
      'A guardian\'s attack is explained in words only the first time you meet it in a run.',
      '<b>Nothing covers the fight</b>. Tips, messages, titles, the aiming bar and the text about what you point at sit at the top or bottom edge, whichever hides less, and turn see-through if somebody still stands behind them. The big titles across the middle are smaller and moved there too.',
      '<b>Enemies have a thin outline</b>: red if they are after you, pale if they have not noticed you, and elites in their own colour. You can turn it off in Settings.',
      'Zoomed in, <b>an arrow at the edge</b> points to every enemy you can see that is outside the picture.',
      'Numbers and words over figures no longer grow with the zoom, and the screen flashes are weaker.'
    ]
  },
  {
    v: '11.8',
    t: 'One Good Bond',
    l: [
      '<b>Soulbond</b>: you can tame only 1 beast per floor, so choose well. Beast whisperer does not raise that.',
      '<b>Bloodsucker</b> is gone: no companion can learn or be given the trait that heals it with every bite. Bats and gorgers keep their own healing.',
      'A Soulbond companion no longer gets back up by itself. Use <b>Tame</b> on its remains, which costs the one tame of that floor: it returns at half health with everything it has learned, never weaker. Leave the floor without it and it is gone.',
      'A Soulbond companion is 30% weaker instead of 20%, and <b>Kindred</b> no longer doubles its level-up bonuses.',
      '<b>Beast tamer: Spear throw replaces Snare</b>. Throw your spear 5 tiles in one of the four directions. It goes through every foe on the way for 1.5x damage, and deals <b>3.0x on the last tile</b>. A wall, an object or lava stops it early.',
      'The spear stays where it lands. <b>Until you have it back, your hits deal a third less damage.</b> Walk over it to pick it up, or press the ability again: your companion stops fighting and brings it to you.',
      'Its perks: <b>Pinned down</b> stuns a foe on the last tile for 2 turns, and with <b>Fetch!</b> your companion fetches twice as fast and the throw is ready again at once. They replace Barbed snares and Trapper.'
    ]
  },
  {
    v: '11.7',
    t: 'Hands On',
    l: [
      '<b>Pushing looks like pushing</b>. Your hero leans in, puts both hands on the crate, keg or boulder and walks it along, instead of it floating off by itself. Pushing is a little slower than walking. If it will not move, your hero shoves against it.',
      'A crate pushed into lava now visibly goes under before the crust forms, and one pushed at a foe is driven into it before it bursts.',
      '<b>Every item has its own animation</b>, for all six heroes: drinking flasks and draughts, unrolling and reading scrolls, pouring oil over your weapon, blowing the horn, smashing the frost vial, scattering caltrops, and throwing bombs, knives and nets. What an item does now happens when the animation gets there.',
      'The <b>Scroll of mapping</b> uncovers the floor outward from you as you read it.',
      '<b>Bombs stay on the ground</b> with a burning fuse until they explode, yours and the Sapper\'s. A lit keg also stays until its blast.',
      '<b>The Forge Tyrant fights differently</b>. He <b>charges</b> down a lane three tiles wide: get out of it and he stands winded with his back glowing. He <b>leaps</b> onto the spot where you stood, and a ring of fire bursts around him a turn later. At half health he turns white-hot: he keeps pace with you, rests less, adds his fire cracks and hammer quake, and his charge leaves fire behind. Stun him before he moves and his charge or leap is off.',
      '<b>The Forge Tyrant and the Hollow King are tougher</b>: 50% more health, and they hit about 25% harder.',
      '<b>Rogue</b>: her hits on stunned or staggered guardians and the King are no longer sure criticals. Her other sure criticals stay, and so do those on any other stunned foe.',
      '<b>First blood</b> (cursed relic): your first hit on each foe deals 1.75x damage, was 2.5x. Later hits deal 30% less, was 50% less.'
    ]
  },
  {
    v: '11.6',
    t: 'Firm Footing',
    l: [
      '<b>Brace</b> now works on weak hits: a hit for 1 damage is blocked completely, and your next attack deals 1 more for each. Before, Brace did nothing against them.',
      '<b>Bounty hunter</b>: leftover damage from a marked kill no longer hits another foe. The mark still jumps on, with its gold and the ready ability. To hit a second foe, take the Coin shot perk <b>Ricochet</b>.',
      '<b>Coin shot</b> costs you now: it recharges in 4 turns instead of 3, and each throw on the same floor costs 5% more. The ability shows the price. The damage does not climb with it.',
      'At most half the base price of a Coin shot comes back, with 2 ranks of <b>Heavy purse</b>. Scavenger and gold relics no longer raise that gold, and Coin shot kills pay no bounty gold.'
    ]
  },
  {
    v: '11.5',
    t: 'Show, Don\'t Tell',
    l: [
      '<b>The tutorial is up to date</b>. Three new rooms let you try sneak attacks on sleepers, a practice guardian (weak spot, stagger, its gaze and your Riposte) and a merchant with training. It also explains levels and luck. Play it from the start screen or from Help.',
      '<b>Guardians and the Hollow King are harder to stun</b>. Only damage on the <b>glowing side</b> fills the stagger bar now. Abilities, perks and relics that stun with a blow work on them only from that side too, and stuns without a blow (frost, smoke, nets, webs, a roar) do nothing to them.',
      '<b>Tips</b>: a short note the first time you meet something new in a run, like the locked case, an altar of fortune, cursed relics or the laws of the Hollow King. Turn them on or off in Settings. If you have already beaten the King they start switched off.',
      'New rare relic, the <b>Bandolier</b>: your belt holds 1 more kind of item. You can carry two, for 5 belt slots instead of 3. The new slots use the keys <b>5</b> and <b>6</b>.',
      '<b>Drag the items on your belt</b> to the slot you want, with the mouse or a finger. Two items trade places, and it takes no turn.',
      '<b>The Ember Forge is an old smithy now</b>, not a hall of steel plates: worn cobbles, walls of rough stone under timber beams, hammers and tongs on the walls, brick fire pits, and hearths whose fire lights the rooms. Firewood, water tubs and bellows lie about its workshops.'
    ]
  },
  {
    v: '11.4',
    t: 'Softer Landing',
    l: [
      '<b>Leap</b> deals 1.0x damage at full health, up to 2.0x as your health falls, instead of 1.5x up to 3.0x. The landing blow of <b>Crater</b> is still half of that.',
      '<b>Luck is a stat now</b>, shown at camp and in the hero panel. Every hero starts with some: Rogue 8, Beast tamer 5, Mage 4, Knight 3, Berserker 2, Necromancer 1. It has no cap any more, but each point helps a little less than the one before. Luck is now a part of the usual odds: with 4 luck, critical, dodge, anvils, relics, coin flips and spotting traps are about what they were.',
      'Luck raises your critical and dodge chance, the odds of anvils and of a merchant\'s coin flip, the rarity of relics (in the locked case below too) and, new, your chance to spot traps. Point at it to see what yours gives. <b>Rabbit\'s foot</b> gives +5 luck instead of +3.',
      '<b>Stronger perks</b>: <b>Brawler</b> also gives +2 defense per rank. <b>Opportunist</b> also works on poisoned, burning, cursed and marked foes. <b>Finisher</b> works on foes under half health instead of 30%. <b>Dreadful roar</b> stuns for 2 turns instead of 1.',
      '<b>Scavenger</b> also gives 50% more gold from every pile. The small upgrade <b>Greed</b> is gone; a run that has it keeps it.',
      '<b>Stronger small upgrades</b>: <b>Keen edge</b> gives 8% critical chance instead of 5%, <b>Mending</b> heals 12% on every new floor instead of 8%, and <b>Flask belt</b> also gives you a flask right away.',
      '<b>Toughness</b> can be taken 3 times in a run instead of 8.',
      '<b>Weaker perks</b>: <b>Ice shards</b> deals 0.4x your spell power per rank instead of 0.5x, <b>Festering curse</b> takes 5% of your spell power each turn instead of 15%, and <b>Bone lord</b> gives 40% more health and attack instead of 50%.',
      '<b>Cartographer\'s map</b> now shows the whole floor live: every monster, item, trap and hidden room, wherever you stand. Monsters notice you as before, and your abilities still need a clear line to their target.',
      '<b>Gold</b> comes earlier: the first floors hold up to 2.5x as much, so you can usually buy a relic at the first merchant. Floors 6 and deeper hold less.',
      '<b>Merchants</b> sell <b>training</b>: choose 1 of 3 small upgrades for 150 gold. Each one costs 150 more than the last.',
      'From floor 5, merchants have a <b>locked case</b> with three rare or legendary relics. You can buy one of them, for 1.5x the usual price.',
      'A merchant now also waits on floor 9, your last chance to spend before the Hollow King.',
      'The <b>Rogue</b> now also comes free after 2 lost runs that reach floor 4. The runs do not have to be in a row, and you can still free her from the Hollow King. Point at her on the start screen to see how far you are. Only runs from now on count.'
    ]
  },
  {
    v: '11.3',
    t: 'Blood Price',
    l: [
      '<b>Brace</b> blocks 50% of the damage instead of 75%. With <b>Iron will</b> it blocks 75%.',
      '<b>Bloodlust</b> costs 5% of your current health. It can never kill you.',
      'On the start screen, perks that only one path can take now stand beside that path: <b>Runed blade</b> (Spellblade), <b>Convergence</b> (Archmage) and <b>Ghost</b> (Bounty hunter).'
    ]
  },
  {
    v: '11.2',
    t: 'Shorter Leash',
    l: [
      '<b>Sacrifice</b>: a trophy gives +3 max health instead of +4, still with +1 attack. <b>Blood bond</b> makes that +6 max health and no longer doubles the attack.',
      '<b>Soulbond</b>: your companion is 20% weaker instead of 10%, and its level-up bonuses are 5% instead of 8%. <b>Maul</b> gives 15% more attack instead of 30%, and the first bite of <b>Pounce</b> deals 1.5x damage instead of double. <b>Swift</b> gives 10 speed instead of 25.',
      '<b>Soul tether</b>: companions and undead deal 30% more instead of 60%.',
      '<b>Dragon heart</b>: +30 max health and +2 defense instead of +50 and +4, and +3 attack instead of +5.',
      '<b>Frost step</b> recharges in 7 turns instead of 10, and freezing a foe for the first time gives you 1 mana. The Fireball perk Kindling is now called <b>Afterglow</b>.',
      '<b>Snare</b> deals 1.0x damage instead of 0.5x (1.5x with Barbed snares), and it also catches every foe next to the one that steps on it.',
      '<b>27 new perks</b>: every ability now has at least two that improve it, every path has its own, and every hero has more that fit any build. You should no longer run out of big perks before the end of a run.',
      '<b>Knight</b>: Shield slam, Trample, Hold fast, Judgement. <b>Rogue</b>: Weak point, Shadow strike, Smoke trail, Ricochet, Counterstep. <b>Mage</b>: Arcane force, Runed blade, Convergence, Festering curse, Ice shards.',
      '<b>Berserker</b>: Blood gale, Crater, Dreadful roar, Blood frenzy. <b>Necromancer</b>: Grave rot, Jagged mail, Grave harvest, Death knell. <b>Beast tamer</b>: Menagerie, Go for the throat, Trapper, Wild heart, Hunting pair.',
      '<b>Stronger perks</b>: Brawler and Pyromania have two ranks, Bastion gives 50% more damage, and <b>Beast whisperer</b> tames sleeping beasts at any health. With <b>Pack gear</b> you pick what your companion gets.',
      '<b>Weaker perks</b>: Iron will no longer blocks more than Brace, Skyfall no longer stuns longer, Alpha gives 30%, Bloodrage heals only for 2 turns after an ability, Unending stuns only with its first spin. Venom blades needs Toxic vial, and Virulence is gone. Brace always lets at least 1 damage through.',
      '<b>Ten relics are gone</b>: Whetted edge, Troll heart, Tower shield, Four-leaf clover, Cat\'s eye, Wanderer\'s cloak, Owl feather, Golden idol, Second heart and Fleet boots. The small upgrades already give most of that. A run that has them keeps them.',
      '<b>Stronger relics</b>: Hunter\'s mark, Frost shard, Piggy bank, Cruel irons, Duelist\'s glove, Storm charm, Bloodlust totem, Miser\'s ring, Twin daggers, Alchemist\'s kit and Ward stone. <b>Second wind</b> works once per floor, and <b>Dragon heart</b> also protects from vents and lava. Spiked pauldrons, Gold tooth and Blood gem stack to 2.',
      '<b>Cartographer\'s map</b> is legendary: it shows everything on every floor, and you can walk through cracked walls. <b>Scroll case</b> now often keeps the belt item you use. The <b>Kinship charm</b> only appears for heroes with companions.',
      '<b>Cursed relics</b>: Black cat (you dodge more, but your hits can miss) and Magpie skull (take all three of a boss\'s relics) work differently. Leech crown gives more, Golden skin costs twice the gold, Glass blade only strengthens your first hit on each foe, and Hungering stone, Loaded die and First blood are harsher.'
    ]
  },
  {
    v: '11.1',
    t: 'Sharp Edges',
    l: [
      '<b>Sharp at any size</b>: your graphics card now draws the heroes and monsters itself, exactly as big as they stand on your screen. Nothing is blurry any more, on the start screen or up close.',
      '<b>Much faster to load</b>: the game no longer fetches 26 MB of pictures of them. Everyone is there within a moment.',
      '<b>Monsters notice you as they used to</b>: they sleep, or they see you within 7 tiles. The lit tiles in front of them, the question marks and the blows from behind are gone.',
      '<b>Ambush</b> now needs a sleeping monster: your first hit on one deals 1.5x damage. The Rogue always crits on it instead.',
      '<b>A defeat screen</b>: who got you, how deep you came, what you carried, and a button to try again at once.',
      '<b>Necromancer</b>: a thrall that falls is gone for good and can no longer be raised again. While <b>Bone armour</b> holds he wears its bones, and it has a new picture.'
    ]
  },
  {
    v: '11.0',
    t: 'Cut from Cubes',
    l: [
      '<b>The dungeon is 3D now</b>: all six heroes, every monster and boss down to the Hollow King, the rooms, the objects and the start screen are built from little cubes. Hell keeps its old look for now.',
      '<b>Everyone looks where they go</b>: heroes and monsters turn to all four sides, and you face your last step or strike.',
      '<b>Monsters have to see you</b>: a calm one sees only the lit tiles in front of it. In them you have two turns while it wonders (?); on the third it is sure (!). The Rogue has one more.',
      '<b>Ambush</b>: your first hit on a monster that has not noticed you deals 1.5x damage, from any side and with any attack or ability. The Rogue always crits, and deals 1.25x more.',
      "<b>The Bone Warden's gaze</b>: when his eyes light up, turn away from him before it strikes.",
      '<b>Walking speeds up</b>: the first steps are slower, then you run. Your hero starts moving the moment you press a key.',
      '<b>Torches</b> light the Crypt, and everyone in it casts a shadow.'
    ]
  },
  {
    v: '10.2',
    t: "The King's Law",
    l: [
      '<b>The Hollow King speaks laws</b>. Along with an attack he calls one out, and two turns later it counts. Break it and a shadow hand takes a quarter of your max health.',
      '<b>Kneel</b>: wait in place on the turn the bell rings. <b>March</b>: step or strike every turn for 4 turns, never straight back. <b>Face me</b>: do not step away from him for 4 turns. <b>Silence</b>: no abilities for 4 turns.',
      '<b>His laws bind him too</b>: until one ends he starts no new attack. When you kneel he kneels as well, and his guard is open on your next turn. During Face me he stands his ground. Stagger him and the law is forgotten.',
      'Each fight uses two of the four laws. The one that counts stands under his health, and violet crosses mark the steps that would break it.'
    ]
  },
  {
    v: '10.1',
    t: 'Chosen Paths',
    l: [
      "<b>Every path has its own ability picture</b>: when you choose Warden, Assassin, Bounty hunter, Death's door, Horde, Packmaster or Soulbond, the picture of the ability it changes now changes too.",
      '<b>Whirlwind</b> has a new picture: a one-headed axe, spinning.',
      '<b>The Forge is built of dark iron</b> now: riveted plates, pipes, and heat glowing through the seams. Its workshops have wooden floors, its flame vents are round grates over the fire, and cooled lava lies in dark slabs.',
      '<b>The Caverns are overgrown</b>: far more moss on the floors and walls, and plants grow out of the cracked walls you can blast open. The <b>Crypt</b> is a little darker.',
      '<b>Caltrops you scatter look like caltrops</b>. Before, they looked just like a spike trap.',
      '<b>Frost flask, oil and ether</b> each have their own shape, so you can tell them apart on your belt.',
      '<b>Golden and blood altars</b> no longer look alike: white marble and gold for one, a black horned altar with a skull for the other. The <b>locked chest</b> and the <b>powder keg</b> are redrawn too.'
    ]
  },
  {
    v: '10.0',
    t: 'Fresh Faces',
    l: [
      '<b>New start screen</b>: it fills the window, and your heroes stand in the dungeon. Every ability has its picture, with the perks that improve it right beside it; hover over or tap one to read it. Point at an ability and your hero performs it.',
      '<b>Every hero has an entrance</b>: the Knight walks up, the Rogue stays unseen until she is there, the Mage floats, the Berserker makes one giant leap, two undead carry the Necromancer and the Beast tamer rides in on a wolf. Heroes you have yet to free hang in cages.',
      '<b>All six heroes are redrawn</b>: longer legs, smaller heads and better eyes. Every move now has 6 frames, so they walk, breathe and fight more smoothly.',
      '<b>New moves</b>: the Knight parries, whipping foes aside with his shield in a wide arc, the Rogue stabs with both daggers and leaps into her critical hits, the Mage drops her staff, raises a great fireball in both hands and hurls it, or steps away in a burst of ice, and the Necromancer thrusts out his skull to bite.',
      'The <b>Berserker</b> bellows for Battle cry and glows blood red for Bloodlust, and the <b>Beast tamer</b> points at the foe for Sic.',
      '<b>Seven monsters are redrawn</b> with smaller heads and longer limbs: the skeleton archer wears a hat instead of a mask, goblins and sappers are lean and hunched, the orc is broad and armoured, the cave troll is a blue giant that pounds with bare hands, the imp has long horns and big wings, and the wraith is a wailing ghost.',
      "The <b>golem's chest</b> is broken open, so you see the fire inside. The <b>mimic</b> has eyes on its lid.",
      '<b>Redrawn pictures</b> for Execute, Brace, Whirlwind, Rampage and Snare, and for the iron key and poison.',
      'The <b>wandering merchant</b> is redrawn to match the heroes: longer legs, a smaller head and a face, under the same hat, backpack and lantern.',
      '<b>Perks are plain text</b> in the hero panel: just their names, big ones in gold, with a Roman numeral for the rank. Hover over one to read what it does.',
      '<b>Abilities have a rank</b> too: every perk that improves an ability raises it, so Leap becomes Leap II. Hover over the ability to see which perks.',
      "<b>Six relics are redrawn</b>: a sharper Butcher's cleaver, a bone d20 for Bone dice, thin rising smoke for the Smoke vial, a winged Aegis, a merchant's scale for Haggler's coin, and a Leech crown whose prongs are leeches wrapped around its base."
    ]
  },
  {
    v: '9.9',
    t: 'Dark Bargains',
    l: [
      '<b>Seven new cursed relics</b>, sold by the hooded peddler, that change how you play a run:',
      '<b>Last candle</b>: +50% damage for your first 120 turns on a floor, then 25% less and almost no light. <b>Blood ink</b>: use abilities while they recharge or without mana, for 10% of your max health each time.',
      "<b>Golden skin</b>: hits cost 5 gold per damage instead of health, and hurt 50% more once you are broke. <b>Jester's bell</b>: +20% dodge and dodges fill Riposte twice as fast, but you can never wait a turn.",
      '<b>First blood</b>: your first hit on each foe deals 2.5x, every later one 40% less. <b>Soul tether</b>: companions and undead deal 60% more, but each one that falls costs you 10% of your max health. <b>Magpie skull</b>: take two of the three relics a boss offers, but none from merchants or altars.',
      '<b>Five old cursed relics work in a new way</b>. <b>Leech crown</b>: each flask you find is +3 max health, but you cannot drink or buy any. <b>Horde banner</b>: elites drop relics 3 times as often, but nothing sleeps and everything hunts you. <b>Starving sigil</b>: +2 attack per floor since your last flask, up to +8.',
      '<b>Thorn crown</b>: melee attackers take twice their own blow back, but your melee hits deal 40% less. <b>Shadow veil</b>: foes only notice you from 2 tiles away, but you take 25% more damage.',
      "<b>Black cat</b> really gives +10% dodge now: the luck it takes no longer lowers your dodge, so it isn't eating its own bonus.",
      '<b>Cursed crown</b> gives its 40% extra gold from chests as well, not only from piles. Bonus gold (Gilded chains, Golden idol, Greed) now counts for the purse under a chest too.',
      '<b>Your perks are back in the hero panel</b>, right under your relics, instead of on a page of their own. Big perks come first with a gold edge, small upgrades follow with their rank. Hover over one to read it. The pictures shrink when you own a lot, so everything stays in view.',
      '<b>Every perk has its own picture</b>, also on the level-up cards.',
      '<b>Dodging has its own animation</b> for all six heroes: when a blow or a shot misses you, your hero springs back out of its way and leaves an after-image behind.',
      '<b>The anvil is an anvil again</b>: iron on a wooden block, with fire on top while you can use it. It turns dark once its work is done, and shows a crack when it breaks.',
      '<b>Nothing else looks like an anvil</b>: the small grey ones lying around the Forge looked like something the orcs had dropped. They are heaps of burnt coal now.',
      '<b>The altar of fortune holds a big four-leaf clover</b> in a golden bowl. The clover turns to stone when you cannot offer any more there.'
    ]
  },
  {
    v: '9.8',
    t: 'Clear Signs',
    l: [
      '<b>New hero panel</b> on the right: bigger health, a picture for every ability and stat, the cooldown as a big number on the ability, and stone frames in the same pixel art as the dungeon. It grows in fullscreen. Hover over anything for details.',
      '<b>Burning, poison and everything else acting on you</b> now shows as pictures right under your health, with the turns left. Perks and trophies moved to the hero page: click your portrait.',
      '<b>Phones</b> get the same pictures on the ability buttons and in the bar on top.',
      '<b>Altars show the relic they offer</b>, floating above them. Gold trim means it costs gold, red trim means it costs max health. Hover over one to read what the relic does.',
      '<b>Corpses the Necromancer can raise</b> glow green with a small soul above them, and a circle marks the ones Raise dead reaches right now. They stay on the map after you walk away.',
      '<b>Critical hits have their own attack</b> for all six heroes: the weapon glints, then comes a bigger blow in gold. The Knight leaps into a two-handed chop, the Rogue crosses both daggers, and a ghost skull bites for the Necromancer.',
      'The <b>Beast tamer has a new look</b>: a bearded houndmaster with a fur collar, a green cloak and leather armour. The spear stays.',
      '<b>C closes what C opened</b>: C or Esc now closes any window you are free to leave, ? closes Help. In fullscreen, Esc closes the open window first and leaves fullscreen only when nothing is open. Firefox and Safari keep Esc for themselves, so use C there.',
      '<b>You can see what a monster suffers from</b>: flames, poison bubbles, a block of ice, a net or web, the jaws of your snare, stars when stunned, violet wisps when cursed, drifting Zs when asleep. When several apply at once, small icons above its health bar list them. Fire and poison show on your hero too.',
      '<b>Marks, Death mark, enraged, eating, cowering and searching</b> each have their own icon above the monster, and hovering over it names everything that affects it.',
      '<b>Slimes split properly</b>: a slime you hit stretches toward the free tile, tears in two, and the new half drops off and lands. The halves are smaller each time. Before, the new slime just popped out.',
      '<b>Clicking only goes where you have been or can see</b>: a click into the fog no longer walks you there. Exploring is up to you.'
    ]
  },
  {
    v: '9.7',
    t: 'Straight Lines',
    l: [
      '<b>Walk diagonally</b>: hold two directions and you glide in a straight diagonal line. Each tile up, down or sideways still takes a turn, for you and for monsters. Clicking the map takes diagonals too.',
      '<b>Chain hook drags its foe to you</b> along the floor, at the end of the chain, and the hit lands when it arrives. Before, the foe was next to you while the chain was still flying.',
      '<b>Nothing arrives before its animation</b>: a foe killed by a hook or a push stays in the picture until the blow lands, health bars drop when the hit does, and companions, thralls, trophy abilities and lightning hit when their bite, leap or shot gets there.',
      "The <b>Minotaur's charge</b> runs down its line instead of blinking to the end of it.",
      '<b>Every monster and boss has a new, animated sprite</b>: they breathe, walk and strike, and each move shows what it does. Archers draw and loose, casters cast, throwers throw, the Minotaur paws the ground before it charges, and every boss pattern has its own pose. The blow, shot or spell lands with the picture.',
      '<b>Your undead and companions</b> use the new sprites too, along with the wolf, the plain thrall and the Cerberus pup.',
      '<b>The whole dungeon is redrawn</b>: every area and each circle of Hell has its own walls and floors, lava and water flow, and your lantern lights the room smoothly instead of tile by tile.',
      '<b>New merchants, chests, altars, fires, traps, loot and decor</b>, all drawn to match the heroes. Flasks, bombs and scrolls look the same on your belt as on the floor.',
      '<b>Bone champion</b> has 1.75x strength instead of 2x.',
      '<b>All raised undead are 25% weaker</b>: thralls and champions have less health and attack.',
      '<b>Every relic has its own picture</b>, drawn to match the heroes. Cursed relics have a violet outline.',
      '<b>Fixed choppy movement</b> after switching to another tab or window and back.'
    ]
  },
  {
    v: '9.6',
    t: 'Sure Steps',
    l: [
      '<b>All six heroes have new, animated sprites</b>: they breathe, walk, attack and have their own animation for every ability.',
      'The <b>Rogue</b> fights with two daggers and flicks a coin off his thumb for Coin shot, the <b>Necromancer</b> strikes with a skull, the <b>Beast tamer</b> is a trapper with a fur hat and a spear, and the <b>Knight</b> stands as tall as everyone else.',
      '<b>Everyone walks at the same speed</b>: 10 tiles a second when you keep walking, whatever your computer, keyboard or motion settings. The Walk speed setting is gone.',
      '<b>Smooth steps</b>: your hero and the camera glide from tile to tile without stopping in between, for every player.',
      '<b>Hold a key to run</b>. A tap is always exactly one step, and mashing is never faster than holding. A key held against a wall stays live: hold a second one to slide along, and you turn as soon as the way opens.',
      '<b>You stop by yourself</b> when a new monster comes into view, one wakes up or reaches you, you are attacked, or the next tile is marked, trapped, lava or thorns. Press again to go on. Holding a key never attacks what walks into your way.',
      '<b>Mashing an attack no longer carries you forward</b> into the tile of the monster you just killed.',
      '<b>Clicking the map works as well as WASD</b>: same speed, it starts on the press, goes around monsters, keeps going past ones you already know about, and you can click into the dark to explore that way. Hold the button to keep walking toward the cursor.',
      '<b>Fullscreen</b>: a button in the top bar and a switch in Settings.'
    ]
  },
  {
    v: '9.5',
    t: 'Bone Armour',
    l: [
      "<b>Bone merge and bone giants are gone.</b> <b>Death mark</b> is now the Necromancer's first E ability, open from the start.",
      'New <b>Bone armour</b>: wear one of your undead. It blocks damage equal to half its health and gives you a third of its attack, each up to half your own, until it breaks. Defeat the Forge Tyrant as the Necromancer to unlock it.',
      '<b>Horde</b>: thralls no longer crumble, and each Raise dead raises 2 corpses for 1 charge. You still command 8 at 75% strength. Raise dead is no longer free when you run out. Legion makes new thralls only 10% weaker.',
      '<b>Bone champion</b>: 2 ordinary thralls now fight beside your champion. The champion itself has 2x strength instead of 2.5x, and grows half as fast as you level.'
    ]
  },
  {
    v: '9.4',
    t: 'Thin Ice',
    l: [
      '<b>Frost step fully freezes each monster once</b>: the first freeze lasts 2 turns (3 with Deep freeze), later ones on the same monster last 1 turn. It is still free and still a good way out, but you can no longer kite one monster forever.',
      '<b>The Riposte bar fills half as fast</b>: blocking or dodging 10 damage now adds 5 to it. A full bar still adds 20 damage to your next hit.',
      '<b>Staggering a boss fills half your Riposte bar</b> instead of all of it, for the minibosses and the Hollow King. The stun and the opening stay the same.'
    ]
  },
  {
    v: '9.3',
    t: 'Fair Sight',
    l: [
      '<b>If you cannot see it, it cannot shoot you</b>: monsters no longer shoot, throw or hex around corners or from the dark beyond your lantern. They have to come into view first.',
      '<b>Fire imps wait 2 turns between shots</b>. They are as fast as before, but you now have time to run or strike back.',
      '<b>Export your run</b>: every run now has a seed and remembers each move. Save it as a file from the end-of-run screen or from Settings, and it can be played back exactly as you played it.'
    ]
  },
  {
    v: '9.2',
    t: 'Guardians Below',
    l: [
      '<b>Minibosses have their own rooms</b>: floors 3, 6 and 9 are full-size floors again, and their stairs lead down into the arena of the Bone Warden, the Mother Spore or the Forge Tyrant. Once you go down there is no way back up, so explore first. The stairs out open when the boss falls.',
      '<b>Bosses no longer expose themselves</b> after their patterns, the Hollow King included. They open up only when you make them: fill the stagger bar, or knock the guard open with Shield bash.',
      'Only <b>damage</b> fills a boss stagger bar now. Damage the Knight blocks no longer does.',
      '<b>Battle cry</b> no longer fills your rage. Each foe it draws gives 2 rage and heals 3% of your health, and each foe can heal you only once.',
      '<b>Bloodlust</b> now also ends after 8 turns, used up or not.',
      '<b>Feed is gone.</b> With the Bone champion path, Bone merge becomes <b>Bone fury</b>: your champion deals 1.5x damage for 3 turns. The Colossus perk also makes it take 30% less damage during the fury.',
      '<b>Corpses no longer replace each other</b>: when two foes fall on the same tile, the stronger corpse stays and the weaker one lands next to it.',
      '<b>Iron stance is now Brace</b>: block 75% of all enemy damage for a turn, and your next attack deals that much more. You glow gold while the damage is stored.',
      '<b>Mana shield is now Frost step</b>: blink 3 tiles and freeze every foe that was next to you.',
      "<b>Poison sets up a stab</b>: the Rogue's first melee hit on a poisoned foe always crits, and poisoned foes take damage for every step they walk. Stab, back off, and let them chase you.",
      '<b>Coin shot</b> gold is gone once thrown. The Heavy purse perk now has 2 ranks, each returning 25%.',
      '<b>Toxic vial</b>: marked kills no longer brew a vial back, but poison hurts marked foes 1.5x.',
      '<b>Raised trolls are 20% weaker</b>, and a bone giant that becomes your champion gets 1.25x strength instead of 2.5x.',
      '<b>Sacrifice collects trophies</b>: every kind of beast gives +4 max health, +1 attack and its gift, and they all add up. It no longer depends on how strong the beast was.',
      '<b>Trolls can no longer be tamed.</b> Puffcaps can: they poison whole groups.',
      '<b>Snare</b>: one at a time, it falls apart after 10 turns, and it deals 0.5x damage instead of 2.5x. It still stuns for 3 turns.',
      '<b>Luck helps you dodge</b>: +1% dodge chance per point. Past 30%, dodge from every source adds less and less and never reaches 60%.',
      '<b>The Knight is back to his old look</b> for now. New art returns once every hero is drawn and animated.'
    ]
  },
  {
    v: '9.1',
    t: 'Hand-Drawn Knight',
    l: [
      '<b>The Knight has new hand-drawn art</b>: a sharper 32x32 sprite, and it is animated. Attacks, Shield bash, Charge, Iron stance and Chain hook each play their own windup, strike and follow-through.',
      'The Knight portrait at camp and in the side panel uses the new art too.'
    ]
  },
  {
    v: '9.0',
    t: 'Open Guard',
    l: [
      '<b>Weak spots are easy to see</b>: the tile to strike a miniboss or the Hollow King from glows gold with an arrow, and the whole glowing side has a faint gold wash for ranged hits. Minibosses get a health bar at the top too.',
      '<b>Exposed</b>: after every second pattern the boss is spent and open from every side for 2 turns. Any hit counts as a weak spot hit, wherever you stand.',
      '<b>Stagger</b>: every blow fills a stagger bar under the boss health, weak spot hits faster. Full, the boss breaks: stunned and exposed for 2 turns, and your Riposte meter fills. Each break makes the next bar bigger.',
      "<b>Leap</b> lands you on a miniboss's glowing side when there is room. <b>Thralls and companions</b> go round to the glowing side when it is close and free.",
      "<b>Knight</b>: Shield bash knocks a miniboss's guard open, so your next blow counts from any side. Damage you block from a miniboss, with defense or Iron stance, fills its stagger bar.",
      '<b>Camp boons are gone</b> (Insight, Second thoughts, Wider wares, Lorekeeper). The feats that gave them are bragging rights now.',
      'The <b>Unlocks</b> tab at camp is tidier: a card per feat with a picture of what it unlocks, a progress bar for counted feats, and your heroes at the top.',
      '<b>Altars of fortune</b> cost more: 40 gold + 10 per floor, then 75% more for each offering at the same altar.',
      "<b>Luck</b> adds 1% critical chance per point. New relics: <b>Four-leaf clover</b> (common, +1 luck per copy, up to 3) and <b>Rabbit's foot</b> (rare, +3 luck). New cursed relic <b>Black cat</b>: -4 luck, +10% dodge. Luck can drop below zero now, and bad luck makes everything it touches worse.",
      '<b>Chain hook</b> works at any distance in its reach, a foe next to you included: no more refusing a foe 1 or 2 tiles away. It hits for 0.75x (was 0.5x). New Knight upgrade <b>Barbed hook</b>: Chain hook hits for 1.25x.',
      "<b>The Forge Tyrant's arena</b> has fire spewers in its corners instead of braziers: flame vents in a small cross that flare every third turn. Breaking a brazier there used up the Seal of Wrath for good, so Satan stayed sealed with 1 left. Fixed, and a run stuck like that counts the seal on Satan's next turn."
    ]
  },
  {
    v: '8.9',
    t: 'The King Rises',
    l: [
      '<b>The Hollow King</b> fights like the minibosses now: royal decrees in a great cross, a wall of shadow that sweeps the hall with a gap near you, and hands grasping out of the floor. At half health he rages: a crown of thorns, shadow rain, faster patterns and full speed. He takes half damage except from the side that glows, and calls only two guards and two hounds.',
      '<b>Merchants</b>: at most 3 belt items (the Wider wares boon makes it always 3). Restock rerolls the relic too until you buy it; once bought, nothing takes its place.',
      "New rare relic <b>Haggler's coin</b>: at merchants your first restock is free, restocks cost 25% less and goods 5% less. The Friendly haggler boon is gone; this relic is the only free restock now.",
      '<b>Execute</b>: the reset from a kill lasts 6 turns. Unused by then, Execute goes on its normal cooldown.'
    ]
  },
  {
    v: '8.8',
    t: 'Weak Spots',
    l: [
      '<b>Minibosses reworked</b>: the Bone Warden, the Mother Spore and the Forge Tyrant are slower than you and hit hard with marked patterns: spears, rows of graves, a bone cage, spreading spore rings, spore lances and blooms, molten rain, hammer quakes and fire cracks. Every pattern can be dodged if you move right. Each takes <b>half damage except from the side that glows</b>, and that side moves after every 2 patterns. The Warden calls only two guards and the Tyrant none; the Mother Spore still buds sporelings. Each fights in a bigger arena of its own: a crypt, a spore grove and a forge.',
      'Bosses can lose you now: run out of sight or read a scroll of vanishing and they search, then go back to their post. Satan never loses you.',
      '<b>Merchants</b> sell one relic (Restock no longer changes it), flasks and 2 or 3 belt items. No more attack, defense or health upgrades. Some also sell a <b>floor map</b>, an <b>anvil repair kit</b> (walk into a cracked or cold anvil to use it again) or a <b>reroll token</b> for one level-up reward, and some offer to <b>try your luck</b>: stake half your gold to double it or lose it.',
      "New room: the <b>altar of fortune</b>. Offer gold for luck, which gives better anvil odds, better odds on a merchant's bet and rarer relics.",
      'You carry at most <b>5 flasks</b> (was 9). New small upgrade <b>Flask belt</b>: carry 1 more, up to 3 times.',
      'Big perks come every <b>4th level</b> (was 3rd), and each big pick offers at least one perk of your hero while any are left.',
      'Perk changes: Vigor, Strength and Toughness go to 8 ranks; Regeneration 4; Far sight, Mending, Greed and Kindling 3; Alchemist 5; Bloodthirst 2. <b>Cleave</b> is a small upgrade with 2 ranks, a fourth of the hit per rank. <b>Scavenger</b> is a big perk and every crate holds a reward. <b>Opportunist</b> works on sleeping foes too. <b>Ghost</b> takes 2 turns off Shadowstep (was 3). <b>Arcane ward</b> gives mana on every other block. <b>Bloodrage</b>: elites heal 2 per rank. <b>Pack tactics</b> explains itself better.'
    ]
  },
  {
    v: '8.7',
    t: 'Second Thoughts',
    l: [
      '<b>Necromancer</b> heals in full again. The half-healing rule from 8.6 is gone.',
      '<b>Death mark</b> no longer costs health. It is an ordinary ability now: cooldown 8, takes a turn.'
    ]
  },
  {
    v: '8.6',
    t: 'Marked for Death',
    l: [
      '<b>Necromancer</b>: you heal only half from flasks, fountains and every other source of healing. Max health you gain is not halved.',
      '<b>Death mark</b> is reworked. Mark a foe within 6 for 6 turns: your undead rush it at double speed and deal 1.2x damage to it (was 1.3x). It costs 8% of your max health as before. A marked foe no longer rises as your thrall, and bosses can be marked now. <b>Reaper</b> raises the bonus to 1.5x (it used to make the mark last 12 turns and the thrall rise stronger).',
      '<b>Rune chambers</b>: a rune you have already lit is safe to cross again. It no longer stings you or resets the order. Every rune now has open floor on all 8 sides, so you can always walk around it.',
      "<b>Executioner's coin</b> stacks with the Knight's <b>Execute</b>: Execute kills foes left under 55% (65% with Headsman).",
      '<b>Bloodthirst</b> is a big perk now (every 3rd level), not a small upgrade.',
      'Path choices no longer say what each path pairs with. Find out for yourself.'
    ]
  },
  {
    v: '8.0',
    t: 'Six Gems',
    l: [
      '<b>You start in camp</b>, and come back to camp when a run ends. The game only drops you straight into the dungeon if you left in the middle of a run.',
      '<b>Camp opens on Lantern Deep and six gems</b>, one per hero in their colour. A gem lights when you free that hero. The hero you free flashes in its gem when you get home, then flies to its place.',
      '<b>Satan only once every hero is free.</b> Until all six gems are lit, beating the Hollow King ends the run as a win and sends you back to camp. With every hero free you can claim the win or take the Key to Hell as before.',
      '<b>The Endless Deep is gone.</b> An Endless run in progress carries on as a normal run (one already past floor 9 ends).',
      '<b>Anvils replace weapon and armour drops.</b> Swords, leather jerkins and the like no longer lie on the floor or in chests (chests give gold instead). About every other floor up to 9 has an anvil. Strike your weapon or your armour: +1 always works, then 75%, 50%, 30% and 15% up to +5. After a success you may strike again or stop and keep it. A failed strike cracks the anvil and puts the item back to what it was when you got there. Each anvil works one item. The Arena raises an anvil every 4th wave.',
      '<b>Fireball is instant</b>: a 5x5 blast within 7 that deals 1.0x your spell power and sets enemies on fire for 3 turns. It hurts you as well. Its card shows the damage it will do now.',
      'Relic cards in camp are wider, and the unlock line sits under the text instead of in a narrow column.',
      'Settings has a box for developer and test codes.'
    ]
  },
  {
    v: '7.9',
    t: 'Smaller Steps',
    l: [
      '<b>Levels come about twice as often.</b> Most level-ups offer a small upgrade; every 3rd level offers a big perk (class perks, Cleave, Finisher, Focus and the like). The perk screen says which, and when the next big one comes.',
      'Small upgrades are the stat perks at about half their old value: Vigor +4 health (12 ranks), Strength +1 attack (5 ranks), Toughness +1 defense (2 ranks), Keen edge +5% critical, Nimble +4% dodge, Thorns 1 damage per rank, Regeneration up to 5 per floor per rank, Far sight +1 (2 ranks), Mending 8%, Alchemist 5%, Greed +25% (2 ranks).',
      "<b>Finisher</b> deals 1.5x (was double). <b>Last stand</b> is no longer offered: reviving is the Phoenix feather's job. Runs that already have it keep it.",
      'Growth keeps its old pace: level-ups give +1 or +2 health in turn and heal 10%; the Mage gets +1 spell power each level, +1 mana every other level and +1 max mana every sixth; the Necromancer gets spell power and a bone charge every other level; Toxic vials come at levels 7, 13 and 19; companions, thralls and champions grow as before.',
      'Soulbond companion bonuses come with every other level-up.',
      'A run saved before this update keeps its strength: its level doubles (level 8 becomes level 15).'
    ]
  },
  {
    v: '7.8',
    t: 'Let Sleeping Foes Lie',
    l: [
      '<b>Sleep levels</b>: sleeping foes no longer always wake when you get within 2 tiles. Moving close (+2 within 2 tiles, +1 within 4) or fighting nearby (+3 within 3, +2 within 6) stirs them; at 3 they wake. Every quiet turn (waiting, resting, using an item) lets them settle by 1. Step in, wait a turn or two, and you can strike them asleep. Rogues move 1 quieter. The z over a sleeper turns yellow, then orange, with a pip per level.',
      '<b>Riposte meter</b>: now a labelled bar (Riposte 12 / 20, gold when ready). A full meter never drains. Otherwise it holds for 10 turns after the last fight with no enemy in sight, then drains 1 a turn. Any hit you take, dodge or deal counts as fighting, so archers shooting from the dark no longer drain it.',
      '<b>Berserker</b>: rage has its own red bar under the Riposte bar, and the berserker turns redder at 5, 10 and 15 rage.',
      'The critical chance stat has a new icon (an impact burst) so it no longer looks like sight.',
      'A powder keg pushed over a flame vent no longer jams it; the vent keeps working and lights the keg if it fires. Crates still jam vents.'
    ]
  },
  {
    v: '7.7.2',
    t: 'Heavier sounds',
    l: [
      'Iron stance rings like struck iron: a heavy clang with a deep, long ring under it.',
      'Mark sounds like a death sentence: a dark swell that settles into a low, uneasy drone.',
      'Sacrifice is a desperate, dying whimper with a last breath and a heavy drum.',
      'Drinking a flask and other big heals swapped sounds: the flask now has the fuller sound, other big heals the short gulp.',
      'Slimes are wetter and squelchier, and beasts snarl, bark and snap much more aggressively.'
    ]
  },
  {
    v: '7.7.1',
    t: 'Monster voices',
    l: [
      'Monsters have voices. Rats squeak, bats screech, skeletons rattle, slimes squelch, brutes grunt, beasts snarl, spirits moan and demons hiss, each when it spots you, when it attacks and when it dies. Elites sound a little deeper.',
      'Every boss roars when it turns on you and as it dies, and its big moves have their own sounds: the Bone Warden\u2019s shield, the Mother Spore swelling, the Forge Tyrant raising its fists and slamming, the Hollow King\u2019s darkness, Cerberus breathing fire, the Minotaur pawing the ground and hitting a wall, Satan\u2019s hellfire and his seals breaking.',
      'Monster moves sound too: summons, thrown spears, spores and bombs, spores and bile bursting, slimes splitting, a Deceiver stepping out of nowhere, a Hoarder snatching your gold.',
      'A whole room waking up makes one sound, not ten, and monster voices sit below your own.'
    ]
  },
  {
    v: '7.7',
    t: 'Sound',
    l: [
      'The game has sound. Hits, crits, kills and getting hurt, every hero ability, explosions, Guard and Riposte, loot, chests, traps, secrets, stairs, level-ups, unlocks, the merchant, bosses, death and victory, plus quiet menu sounds and footsteps.',
      'Sounds land with the picture: a hit sounds when the blow lands, a foe answers a beat later, and a Fireball booms when it explodes. Sounds of foes you cannot see stay silent; the rest lean a little left or right toward where they happen.',
      'Built to stay pleasant over long runs: no two plays sound exactly alike, hitting several foes at once makes one sound, not a pile, and the low-health warning plays once, not on a loop.',
      'Settings has Sound on or off, Volume, Effects and Footsteps. Sound starts the first time you click or press a key.'
    ]
  },
  {
    v: '7.6.1',
    t: 'Smooth moves',
    l: [
      'Walking now matches combat. Every step glides at an even pace instead of lurching, with a small hop, a lean and a soft landing. Mash keys and the hero glides faster to keep up, never more than a tile behind. Foes and companions step the same way.',
      'The camera follows on a soft spring instead of jerking with every key.',
      'Spamming attacks flows: each lunge carries on from the last, hit pauses get shorter when you act quickly, and the game speeds through a cut-short pause instead of skipping frames.',
      'Nothing got slower: every key still moves or hits on the press. Reduced motion turns all of this off.'
    ]
  },
  {
    v: '7.6',
    t: 'Impact',
    l: [
      'Hits land harder. Your attack winds up and snaps forward, the foe flashes white, gets knocked back and squashed, and the game holds still for a split second on the blow. Crits hit harder still: a bigger number, a star burst and a jolt of the screen.',
      'Slain foes burst apart into their own pixels. Elites and bosses go out with a shockwave.',
      'Things happen in order: your blow lands first, then the foes answer one after another, so every hit and every number reads on its own. Bolts, knives and coins hurt when they arrive, not when they leave your hand. Nothing waits on this: turns, rules and your inputs are as fast as before.',
      'Every ability has its own look: Charge leaves afterimages, Leap flies in an arc, Whirlwind sweeps a full circle, Chain hook throws a real chain, Fireball and bombs blow out in a shock ring, Battle cry and Curse roll out as waves, and so on.',
      'Damage numbers pop in and hang for a moment. Heals, level-ups and buffs glow upward.',
      'Reduced motion turns all of this off, as before.'
    ]
  },
  {
    v: '7.5',
    t: 'Plain Words',
    l: [
      'New ability text for every hero, path and essence: the important numbers sit on the button, multipliers read like 1.5x, and the tooltip only adds what you really need.',
      '<b>Iron stance</b>: foes now get 2 turns after every turn you take, not only when you move. Your cooldowns and the stuns you deal still count in your own turns.',
      '<b>Chain hook</b> no longer takes a turn.',
      "<b>Bounty hunter</b>: when your mark dies, the mark and the killing hit's leftover damage jump to the nearest foe within 4 (it can chain). Foes next to it no longer take your attack.",
      '<b>Toxic vial</b>: 2 vials per floor, +1 at levels 4, 7 and 10 (you get it on the level-up). New rogue perk <b>Miasma</b>: 5x5 clouds.',
      '<b>Guard</b> holds for 5 turns after the last foe leaves sight, then drains 1 a turn. It no longer empties on the stairs.',
      'Merchants: each relic has a stock of 1 or 2 (legendaries 1), and Restock brings a new relic as well as new wares.',
      'Loot on the floor no longer stops a pushed crate, keg or boulder, and no longer lights a keg. A crate can sit on loot; push it off to pick the loot up.'
    ]
  },
  {
    v: '7.4',
    t: 'Your Pace',
    l: [
      'Walking no longer speeds up when your device asks for reduced motion. Reduced motion now only turns animation off.',
      '<b>Walk speed</b> in Settings: Slow, Normal or Fast, for click-to-walk and held moves. Normal is the usual pace; Fast is for those who want quick auto-walk on purpose. Turns still pass one at a time.'
    ]
  },
  {
    v: '7.3',
    t: 'Stunned Means Stunned',
    l: [
      '<b>Stuns</b> now last through the end of your next turn, so the hit you follow up with lands on a stunned foe (Backstab crits and stun bonuses count). Foes still lose the same number of turns. This covers every stun: Shield bash, Juggernaut Charge, Leap, Web, snares, Frost nova and the rest.',
      '<b>Fireball</b> costs 2 mana. Every 3rd kill by its blast or burn gives 1 mana back. New Mage perk <b>Kindling</b>: every 2nd kill. Pyromania no longer lowers the cost.',
      'Ability buttons show their card text again.',
      "Fixes found by checking every ability: Whirlwind's health cost now builds rage, as its text said. Mana shield lasts 12 turns, as its text says (it was 13). Battle cry heals 5%; its text said 10%."
    ]
  },
  {
    v: '7.2',
    t: 'A Calmer Screen',
    l: [
      'Side panel: stats are an icon grid, Guard is a thin bar under your health, ability buttons show only key, name and cooldown (a shade drains as they recharge), the passive is a small i, and relics are an icon grid with copy counts. Hover for details; on a phone, long-press.',
      'The log shows the last 3 lines; click or tap it for the full log.',
      "Camp hero cards are compact; the chosen hero's details sit in one panel below them.",
      '<b>Settings</b> (gear button, also in camp): <b>Move pad Left / Right</b> mirrors the touch controls, in portrait and landscape.',
      'Phones now show the Guard meter too, as a thin bar under health.'
    ]
  },
  {
    v: '7.1',
    t: 'Fewer Words',
    l: [
      'Every card (abilities, paths, perks, relics, essences, items) is now one short line. The fine print moved to tooltips and the hero screen (click your portrait); nothing was removed.',
      'Help is a short reference, circle descriptions are one line each, and the longest log messages are shorter.',
      'Fixed: the Mage passive said Fireball costs 2 mana. It costs 1.'
    ]
  },
  {
    v: '7.0',
    t: 'The Freed',
    l: [
      '<b>Feats unlock things now.</b> Your hero never gets stronger between runs; your options widen instead. Feats unlock E abilities, relics, camp boons and modes. The camp Unlocks tab shows every feat, what it unlocks and your progress, and anything locked says which feat opens it.',
      "<b>New heroes are caged in the Hollow King's throne room.</b> Each time you defeat him, free one. Once every hero is free, he gives a relic instead.",
      '<b>The Endless Deep is its own mode at camp</b>, open once every hero is free: floors 1 to 9 as usual, then endless floors from floor 10. The Hollow King no longer offers it. The Arena opens when you first defeat him.',
      '<b>Camp boons</b> (always on once unlocked): Insight, Second thoughts, Wider wares, Friendly haggler and Lorekeeper. New rare relics <b>Second wind</b> and <b>Kinship charm</b> replace those upgrades.',
      'Cursed crown now gives +40% experience and gold. The Ember heart perk is gone.',
      'Embers and the stat upgrades are gone: leftover embers and upgrade ranks are dropped. Heroes, abilities and relics you unlocked stay unlocked, bought boons stay, finished feats grant their new unlocks, and the Arena stays open if you have played it.'
    ]
  },
  {
    v: '6.5',
    t: 'Guard and Glory',
    l: [
      '<b>Relics come in three tiers.</b> <b>Common</b> relics are smaller than before and stack: every copy adds its effect again, up to a cap (Whetted edge: +1 attack per copy, up to 5). <b>Rare</b> relics shape a build and stack up to twice. <b>Legendary</b> relics are one of a kind and much stronger, and you will find one or two in a good run. Boss rewards lean rare and legendary. When a tier has nothing left for you, you get a purse of gold instead. The side panel shows each relic once with its count, and the tier by colour.',
      "<b>New legendaries</b>: <b>Executioner's coin</b> (foes at 25% health or less die to any hit), <b>Dragon heart</b> (+5 attack, +4 defense, +50 max health, you cannot catch fire) and <b>Wyrm's eye</b> (+20% critical chance, criticals also hit every foe next to the target). <b>Phoenix feather</b> is legendary now: you rise with full health and for 5 turns deal double damage and take half. Hourglass is legendary too.",
      "<b>New relics</b>: Cruel irons, Duelist's glove, Pilgrim's sandals and Quiver (common); Hexward amulet (Tower shield's hex blocking, now its own rare relic), Vengeance idol, Miser's ring, Ember heart and Bone dice (rare); Berserk mask and Usurer's ledger (cursed). <b>Miner's pick and Iron anchor are gone</b>: if you unlocked the pick, you get its 50 embers back.",
      "Retuned relics, per copy: Cat's eye +1 lantern radius (up to 3; with 3 you see the stairs on arrival), Alchemist's kit +20% flask healing (the extra flask needs 2 copies), Stoneskin one copy only, Lucky coin +5% critical and dodge, Troll heart +10 max health, Golden idol +25% gold, Vampire fang heals on every 3rd hit. Every relic's text says what one copy does.",
      "<b>Guard meter</b>, the blue bar under your XP: every point of damage you avoid from an enemy attack fills it. A dodge counts the whole hit, defense counts what it blocks, and Aegis, Mana shield, Iron stance and Shield block count what they soak. Hazards and traps never count. At 20 your next hit adds all of it as a <b>Riposte</b>, with a flash. It drains when no foe is in sight. New relics feed it: Padded gambeson and Reprisal gauntlet (common), Oath ring and Breaker's buckle (rare). The end-of-run summary counts your Ripostes.",
      'The knight perk Riposte is renamed <b>Counter</b>, so it is not confused with the Guard meter.'
    ]
  },
  {
    v: '6.4',
    t: 'The Headsman',
    l: [
      '<b>Executioner</b>: Shield bash is now called <b>Execute</b>. Any kill with it makes it ready again, not only an execution (it used to miss most resets, because a hit that killed outright did not count). It resets only once in a row: the refunded Execute always goes on cooldown, whatever it kills.',
      '<b>Bone lancers, puffcaps, goblin sappers and gluttons</b> now sometimes aim at the tile you stand on as well, so waiting is not always safe. Watch the marked ground.',
      '<b>Bloodthirst</b> heals 1 per rank on a kill (was 2).'
    ]
  },
  {
    v: '6.3',
    t: 'Knives in the Dark',
    l: [
      "<b>Rogue, Mark</b>: marking a foe now takes a turn. The mark bonus is extra damage on top of everything else, criticals included: an Assassin's critical on a marked foe deals 4x.",
      '<b>Cutthroat</b>: criticals deal 2.5x damage (was 3x).',
      '<b>Assassin</b> is built to kill one target: marked foes still take double damage (triple with Deadeye), but hits on foes that are not marked deal 15% less. A marked kill hides you for the rest of that turn and 2 full turns after (3 with Deadeye); it used to end a turn early. It does not make your other ability ready again, and the path text now says so. While hidden, the rogue turns see-through and trails smoke.',
      '<b>Bounty hunter</b> is built for crowds: when a marked foe dies, every foe next to it takes your attack in damage, ignoring armour, before the mark jumps on. <b>Ghost</b> (Shadowstep recharges 3 turns faster) is now a Bounty hunter perk.',
      'Fixed: the boss health bar stayed on screen all the time. It now shows only for the Hollow King on floor 10 and for Satan.'
    ]
  },
  {
    v: '6.2',
    t: 'Bonds and the Fallen',
    l: [
      '<b>Satan</b> is a real fight now. Breaking all three seals costs him 25% of his health in total (it was 60%), and 5% less for every cursed relic you carry. His health bar stays at the top of the screen, the whole arena is revealed when you arrive, and once he steps down he is slower than you, so you can kite him and dodge his fire. Other bosses get the same health bar once you have seen them.',
      '<b>Soulbond</b>: every level-up perk now shows what it gives your companion (+8% health, +8% attack or +1 defense) and gives it when you take the perk. With <b>Kindred</b> each perk gives two bonuses. Kindred now lets you choose one of five powers for your companion (your relics offer some of them) instead of a random one.',
      '<b>Soulbond</b>: your companion gets half the healing of every flask you drink. New perk <b>Shared draught</b> makes it the full amount.',
      '<b>Essence</b>: the essence ability works while you have a companion (it used to do nothing). A companion you sacrifice gives more the stronger it is: every trait, gear piece and level-up bonus it has raises the share you absorb. Your essences and their effects are listed in the side panel under your perks.',
      '<b>No free healing for companions</b>: tamed trolls no longer mend on their own, and the Regrowth trait is replaced by Iron hide.',
      '<b>Rogue</b>: a kill on a marked foe brews one Toxic vial back (up to 2).'
    ]
  },
  {
    v: '6.1',
    t: 'Essences',
    l: [
      "<b>Sacrifice is now Essence.</b> Sacrificing a companion is for good: you absorb a little of its max health and attack plus a lasting gift of its kind (a rat lets you spot traps next to you, a bat gives +1 sight, a troll lets you smash cracked walls with your fists, a frostfang stops ice from sliding you, and so on). Your Sacrifice slot becomes that beast's essence ability (Scurry, Blood bite, Web, Fire breath, Acid touch, Brute force, Pounce, Gust, Devour, Gore, Frost nova, Three heads). You can never tame that kind again this run. To swap in a new essence, use Tame twice on a companion.",
      '<b>Healing never comes for free.</b> Battle cry needs a foe within 5 tiles and heals 5% (was 10%). Bloodlust heals a third of the damage (Red thirst: half). Last breath heals 10%. Bloodrage heals 1 per kill per rank, up to 3 ranks. Vampire fang heals on every other hit. Death mark now costs 8% of your max health.',
      '<b>Death mark</b>: your undead go for the marked foe and deal 30% more damage to it. Bone champions raised from trolls no longer regenerate.',
      '<b>Toxic vial</b>: 2 vials per floor.',
      '<b>Iron stance</b> now always throws at least 1 damage back, and a hit it fully blocks does nothing to you. While you hold it, every step gives foes 2 turns, and they show it.',
      '<b>Fireball</b> costs 1 mana (was 2), hits for your full spell power, and every foe it kills gives you 1 mana back. Pyromania: 25% harder and twice the burning.',
      '<b>Relics are rarer</b>: at most one altar per floor and fewer of them, fewer relics in chests, and merchants carry a single relic that restocking never replaces. Piggy bank pays up to 250 gold.',
      '<b>Fraud</b>: the real stairs now hide among the false ones, so the room no longer gives it away.',
      'Fixed: the chest in a barred corner cage was hidden. Bars are see-through again (but you still cannot step or teleport through them).'
    ]
  },
  {
    v: '6.0',
    t: 'Paths',
    l: [
      '<b>Paths.</b> On the stairs down to floor 5, every hero picks one of two forms for their signature ability, for the rest of the run. Each one changes how the ability works and brings its own perk.',
      '<b>Knight, Shield bash</b>: <b>Warden</b> stuns everything around you, diagonals too, for 2 turns, and recharges in 6. <b>Executioner</b> drops the stun and hits for 2.5x; foes left below 30% health are executed, and every execution makes Shield bash ready again.',
      '<b>Rogue, Mark</b>: <b>Assassin</b> marks take double damage from every hit, and a marked kill hides you for 2 turns (your hits are backstabs). <b>Bounty hunter</b> marks take 30% more; a marked kill drops gold, resets your other ability, and the mark jumps to the next foe.',
      '<b>Mage, Magic missile</b>: <b>Spellblade</b> turns it into Spellstrike, 2 tiles of reach, and your next 3 melee hits add your spell power. <b>Archmage</b> turns it into Arcane barrage: a bolt at every awake foe in sight for 2 mana that knocks close foes back, and gives you 2 more mana.',
      "<b>Berserker, Whirlwind</b>: <b>Death's door</b> costs 5 health (it can kill you) and hits for 1.5x, up to 4x the lower your health is. <b>Rampage</b> is a free 3-turn spin that hits everything around you every turn, but you cannot wait while spinning.",
      '<b>Necromancer, Raise dead</b>: <b>Horde</b> commands 8 thralls at 75% strength that crumble after 150 turns, and raises one for free when you have nothing left. <b>Bone champion</b> raises a single thrall at 2.5 times the strength that grows as you level, draws foes onto itself, gives you the full thrall defense bonus and fights like the foe it was (archers shoot, hellhounds burn). Bone merge becomes Feed: corpses grow your champion for good, up to double.',
      '<b>Beast tamer, Tame</b>: the tamer now starts alone. <b>Packmaster</b> leads up to 3 companions; the bigger the pack, the weaker each one (20% with two, 30% with three). <b>Soulbond</b> keeps one companion, 10% weaker, that never dies for good (it gets back up after 15 turns, longer if it keeps falling) and learns a trait every few levels; Tame it twice to release it forever.',
      "<b>Ability swaps</b>: the Rogue's Snare goes to the Beast tamer, replacing Bait. The Rogue gets <b>Toxic vial</b>: a 3 by 3 poison cloud for 4 turns. If you had unlocked Snare or Bait, the new ability is unlocked too.",
      '<b>Mana shield</b> now costs 10% of your max health, blocks 75% of the next 4 enemy attacks or death blasts (never traps or hazards), and gives 1 mana back for every 2 hits it blocks. <b>Weakening curse</b> now scales with spell power, and two cursed foes dying give you 1 mana back.',
      '<b>Perks</b>: Shield mastery, Cyclone, Pack leader and Prime cuts are gone. New: Bastion, Headsman and Shield block (Knight), Deadeye and Price on their head (Rogue paths) plus Virulence, Last breath, Unending and Fury (Berserker), Legion and Undying (Necromancer paths), Pack tactics and Kindred (Tamer paths). Wildfire and Colossus follow your path. The old Executioner perk is now called Finisher.',
      '<b>Cursed relics</b>: Glass blade, Cursed crown and Thorn crown have real drawbacks, so they are cursed now: only the hooded peddler sells them. If you had unlocked them at camp, you get those embers back. Thorn crown hits back for 6 and costs 2 defense.',
      '<b>Knight</b>: base attack 4 (was 3).',
      'Fixed: the hero sheet showed your default second ability instead of the one you carry. Key 4 now picks the fourth relic when you have Lorekeeper.'
    ]
  },
  {
    v: '5.1',
    t: 'Fair trades and wild beasts',
    l: [
      "<b>Max health trades are flat now.</b> The blood altar and the hooded peddler just take max health, without shrinking your later gains. Only Blood pact and Glass blade still do that. The peddler's blood price is about 15% of your max health, and it works at any size as long as you keep 10.",
      "<b>Healing flasks</b> heal less: 28% of your max health plus 4 (was 34% plus 5). Alchemist is now 4 ranks of +10% each (was one rank of +50%), and the Alchemist's kit gives +50% (was double).",
      '<b>Mark</b>: 8 turn cooldown (was 4) and marks last 4 turns (was 10).',
      '<b>Hidden rooms</b> always hold a relic now, plus a chest, a fountain or supplies, and a big pile of gold.',
      '<b>Beast tamer</b>: Bait only lures beasts. Your companion now joins in on whatever you attack, and goes for sleeping foes it can reach, so it no longer just trails behind you. A tamed troll only mends out of combat (1 health every 3 turns). The cower message names the right key.',
      '<b>Wild beasts of Hell</b>: ash cats, harpies, gorgers, cinder boars and frostfangs roam the circles, and Beast tamers can tame every one. Each has its own trick as a companion.',
      '<b>More things to find</b>: 14 new relics (2 of them cursed), 4 new belt items (caltrops, war horn, ether flask, weighted net), 5 new perks and 3 new camp upgrades. The Heart crystal is gone from merchants (Hearty stew does the same job).',
      '<b>Mud</b> works visibly now: step in and you are stuck, and your next move only pulls you free (a "Stuck in mud" tag shows it).',
      '<b>Ice</b>: you pick up and stop on anything lying on the ice, including the tile you step onto first. You slide past your own companion instead of stopping. Spike traps no longer appear in the middle of the ice.',
      "Fixed: burning tombs next to each other could swallow half of each other's flames. Tombs are spaced apart now, and every eruption is full.",
      'Fixed: you could see through a wall corner where two rooms meet diagonally.'
    ]
  },
  {
    v: '5.0',
    t: 'Loadouts',
    l: [
      '<b>Every hero now has a signature ability (Q) and one flex ability (E)</b> that you pick at camp, in the Heroes tab, before you descend. The second and third choices are unlocked with embers. Perks only offer upgrades for abilities you carry.',
      '<b>Knight</b>: Shield bash, plus Charge, <b>Iron stance</b> (halves melee damage and throws the rest back, but every step takes 2 turns) or <b>Chain hook</b> (drag a foe to you).',
      '<b>Rogue</b>: new signature <b>Mark</b> (takes no time; your next hit on the target lands 50% harder, and if it dies your other ability resets), plus Shadowstep, <b>Coin shot</b> (throw gold for damage) or <b>Snare</b> (a hidden trap that stuns and marks). Smoke bomb is gone.',
      '<b>The Pyromancer is now the Mage</b>: signature <b>Magic missile</b> (1 mana, never misses), plus <b>Fireball</b> (now 5 by 5, lands after your next move and hurts you and your allies too), <b>Weakening curse</b> or <b>Mana shield</b>. When you run dry, mana trickles back slowly, so you are never helpless.',
      '<b>Berserker</b>: signature Whirlwind, plus <b>Leap</b> (now hits harder the lower your health), <b>Battle cry</b> (pull foes in, full rage, +3 defense per adjacent foe) or <b>Bloodlust</b> (6 healing hits, no waiting).',
      '<b>Necromancer</b>: Raise dead, plus Bone merge, <b>Detonate</b> (blow up one of your undead) or <b>Death mark</b> (a marked foe that dies rises free).',
      "<b>Beast tamer</b>: Tame, plus Sic 'em, <b>Sacrifice</b> (your companion gives you its strength for the floor; Tame can bring it back) or <b>Bait</b> (lure foes to eat; fed beasts are easier to tame). Since 6.0 the third choice is Snare instead.",
      'Fifteen new perks for the new abilities, including Mark. The Knight is a little sturdier and Shield bash recharges a turn faster.'
    ]
  },
  {
    v: '4.1',
    t: 'Seals, scars and fair weights',
    l: [
      "<b>Cracked walls</b> only give way to explosions now: fire bombs, kegs, or a Pyromancer's fireball.",
      '<b>Lunging</b> works as intended: hit a monster and back away within 3 turns, and it closes in and swings at you right away. Hit-and-run costs you a hit.',
      '<b>Shadowstep</b>: your next hit really is critical now, knives included.',
      "<b>Shields</b> (elite and the Bone Warden's) block throwing knives too, and the Warden's bones block every kind of hit.",
      'Spotting a spike trap stops your auto-walk.',
      "<b>Lost max health stays lost</b>: Blood pact, the Glass blade, blood altars and the peddler's blood price also shrink every later max health gain (levels, heart crystals, relics) by the same share.",
      '<b>Merchants</b>: restocking has its own button next to Leave.',
      '<b>The hooded peddler</b> asks a lot more gold, or 10% of your max health instead. Every cursed relic also <b>corrupts your soul</b>: the lords of Hell (Cerberus, the Minotaur and Satan) get 12% more health and +1 attack per cursed relic you carry.',
      '<b>Hungering stone</b> reworked: each kill heals 10% of your max health and adds +1 attack for the floor (up to +6); you lose 1 health every 4 turns.',
      '<b>Greed</b>: rolling weights always leave you a way out. In a narrow corridor they run across it, and when there is no room at all a single weight drops on your tile.',
      "In the mud, the extra turn no longer lets a glutton's bile land before you could see it.",
      'Escape now leaves an item you found when your belt is full.',
      '<b>Satan</b> leaves an extra turn between attacks and keeps changing them: rain, crossing lines, an X, raking bars and a ring of fire you must stay inside. More patterns join as his seals break.',
      "Cursed relics show up properly in the camp's relic list."
    ]
  },
  {
    v: '4.0',
    t: 'The Key to Hell',
    l: [
      '<b>The Hollow King</b> is tougher, calls his guards when he quickens, and drops the <b>Key to Hell</b>. After the win you can claim it, go into the Endless Deep, or use the key.',
      '<b>Nine circles of Hell</b>: Limbo (fog and shades), Lust (gales: wait to brace), Gluttony (mud and Cerberus), Greed (rolling weights and gold thieves), Wrath (everyone hits harder, the Styx burns), Heresy (erupting tombs, exploding heretics), Violence (blood, thorns, centaurs and the Minotaur), Fraud (false stairs and mimics) and Treachery (ice). New monsters, new looks for every circle.',
      '<b>Satan</b> waits at the bottom. Break his three seals (runes, plates, brazier) while dodging hellfire, then face him when he steps down. Beating him is the true ending.',
      '<b>Merchants</b> carry three kinds of goods besides healing flasks, and you can <b>restock</b> them for gold. New camp upgrades: <b>Wider wares</b> (up to 5 kinds) and <b>Friendly haggler</b> (first restock free).',
      '<b>Cursed relics</b> from a hooded peddler: big upsides, real drawbacks. <b>Greed</b> is back to +50% gold with no penalty; the old drawback lives on in the Gilded chains.',
      '<b>Spike traps</b> no longer give a grace turn. Instead you get a warning when you walk next to one: the Rogue always spots them, other heroes more often the brighter their lantern.',
      '<b>Rune chambers</b> no longer put runes in doorways, so you can always walk in without stepping on one. The tablet opens a popup that fits on phones.'
    ]
  },
  {
    v: '3.11',
    t: 'A belt full of tricks, smarter undead and a practice floor',
    l: [
      '<b>Tutorial</b>: a hand-made practice floor that walks through every tip, room by room. Open it from the <b>Tutorial</b> button at camp or in Help; your current run waits until you are done. The tips now have a <b>Back</b> button. New players start there.',
      '<b>Pyromancer</b>: Firebolt needs no aiming, it hits the nearest foe you can see, and deals your spell power + 2. Charges now grow with you: 4 at level 1 and one more every level, so late in a run you can nearly spam it.',
      '<b>Berserker</b>: new Rage. Every turn you take damage gives +1 attack, up to +10. After 3 turns without dealing or taking damage it fades by 1 each turn.',
      '<b>Rogue</b>: Shadowstep takes no time. Nothing moves before you act again, so you can step in and strike first. It recharges in 11 turns (was 6), and the Rogue is back to 26 health.',
      'Vent halls are back to the full checkerboard: wait for the flare to pass or run through and take the burn.',
      'Puzzles are a little harder: the boulder and the weighing-room crates can no longer be pushed straight onto their plates, the ember island crates come in from the side, and the rune chamber has four runes and stings on a wrong step. Every one is checked to be solvable.',
      'About half of all crates rattle: they hold gold, a flask or a belt item that spills out when you smash them. Bombs and keg blasts cave in cracked walls.',
      'Slots 2 to 4 are now a <b>belt</b> that holds any three kinds of item. New items: <b>fire bombs</b> (throw within 4 tiles, they blow after your next move), <b>throwing knives</b> (1.5x your attack at range, bundles of 3), <b>frost vials</b> (freeze every foe within 2 tiles for 2 turns), <b>ironbark draughts</b> (half damage for 6 turns) and <b>fire oil</b> (your next 6 hits burn). Scrolls fit on the belt too. You find about one belt item per floor, chests and crates hold them, and every run starts with a fire bomb. With a full belt you can swap.',
      'Merchants: flasks never run out, each merchant now carries six kinds of goods plus often a <b>heart crystal</b> (+10 max health) and two relics, so there is plenty to spend gold on.',
      '<b>Necromancer</b>: thralls go after whatever you hit and keep at it until it dies. Raise dead now doubles as orders: aim at an empty spot to send your thralls to guard it, at yourself to call them back, or at a thrall to release it (no charge). Undead walk through you in corridors and spread out to surround their target. Up to 4 thralls (Legion: 6), each a bit weaker. Thralls take damage from bombs, blasts and spike traps.',
      '<b>Colossus</b> no longer mends bone giants every turn: giants mend 3 health whenever they slay a foe.',
      "<b>Beast Tamer</b>: tamed beasts join at full health; remains come back at half. A companion on your tile now takes every hit meant for you. Beasts cower after your companion's finishing blows too, and you can tame a cowering beast even while Tame is recharging. Beast whisperer now gives a 4th tame per floor instead of healing. Companions ignore bombs and blasts.",
      'The bat companion is no longer immortal: it heals a quarter of the damage it bites (was half) and is a little slower and frailer.'
    ]
  },
  {
    v: '3.10',
    t: 'Crates, kegs and a wilder Beast Tamer',
    l: [
      'Movable objects everywhere. <b>Crates</b>: push one into lava to make a bridge, onto a spike trap or vent to jam it, or into a monster to slam and stun it. A stuck crate breaks after two hits, so you can never wall yourself in. <b>Powder kegs</b>: push them around; if one cannot move (a wall or a monster in the way) you light the fuse and it blows after your next move. Fire and blasts set kegs off, and one keg can set off the next.',
      'Two new puzzle rooms: the <b>weighing room</b> (push a crate onto each pressure plate; a blue rune puts the crates back) and the <b>ember island</b> (push a crate into the lava to cool a bridge to the treasure). Special rooms show up more often.',
      'Easier ability aiming: press the key again, click a lit tile or press <b>Use</b>. Arrows jump between targets. <b>Esc</b>, right-click, <b>Cancel</b> or a click anywhere else backs out. When an ability cannot be used, a message on screen says why.',
      'Merchants each carry a different, limited stock (now with scrolls of mapping) and raise a price a little every time you buy the same thing. They set up shop in a stall of their own.',
      '<b>Beast Tamer</b>: Tame has 3 uses per floor. A fallen companion leaves its remains: Tame them to bring it back, 20% weaker each time until you tame a new beast. A blow that would kill a tameable beast next to you leaves it cowering for one turn so you can tame it; otherwise it dies. Freshly tamed beasts start at half health.',
      "<b>Sic 'em</b> works from where you stand: every companion dashes to the target, so standing in its way no longer blocks it. It bites for 1.5x (was 2x) and recharges in 5 turns (Feral command: 4).",
      "Companions can share your tile to fight past you in corridors; so can the Necromancer's bone giant. A companion on your tile sometimes takes a hit meant for you.",
      'New Beast Tamer perk, <b>Pack gear</b>: every beast you tame or bring back gets two random pieces of your kit, such as part of your weapon or armour, a sturdy collar, or a copy of your burning, healing or venom effects.',
      'No boss can be farmed: summoned minions give experience only for the first 8 waves, and late ones no longer feed healing perks or relics. Split slimes give half experience.',
      'Vent halls always leave a safe stone path between their doors and only flare while you are close. Spike traps never spawn in corridors or doorways, and click-to-walk steps over a known trap instead of taking a long detour.',
      'Fountains, chests and other solid objects can no longer block a secret room entrance or cut off part of a floor.',
      'Warning tiles, blasts and damage numbers are no longer drawn through walls.',
      'Rogue: 28 health (was 26).'
    ]
  },
  {
    v: '3.9',
    t: 'Puzzles, a tutorial and a boss that fights back',
    l: [
      'New players get a short tutorial on floor 1: moving, zooming, <b>Space to wait</b>, fighting, red tiles, abilities, the healing flask and the stairs. Replay it any time from Help.',
      'Patch notes now live in camp and in Help, and a short note pops up after each update.',
      'Two puzzle rooms. <b>Boulder vault</b>: push the boulder onto the pressure plate to open the barred corner; a blue rune rolls it back if it gets stuck. <b>Rune chamber</b>: a checkerboard hall with three runes; step on them in the order the stone tablet gives.',
      'Three new monsters lob blasts at the tiles in front of you, which land after your next move: the <b>Bone lancer</b> (crypt, a line of 3), the <b>Puffcap</b> (caverns, a poison wall of 3) and the <b>Goblin sapper</b> (forge, 2 tiles). Walking straight at them gets you hit; wait or come at an angle.',
      'Bosses can no longer be farmed forever. Their first 9 summon waves bring the same monsters as before; then come tougher monsters (imps, golems, trolls and the like), from wave 17 more health and damage, and from wave 24 elites. Summoned minions never drop loot or embers, and late ones give little or no experience. At wave 30 the boss itself turns furious: faster and harder-hitting.',
      'Draught of healing is now the <b>Healing flask</b>. Scroll of flames hits harder and sets foes alight. Scroll of blinking became the <b>Scroll of vanishing</b>: it moves you out of sight and every hunter loses you. Scroll of mapping also reveals traps, secret walls and the stairs.',
      'Greed: +75% gold from every pile, but you take 25% more damage.',
      'Phoenix feather, Last stand and Second wind now flash a banner on screen when they save you.',
      'Your hero looks bloodied below 35% health and the screen edge pulses red. Every hit now shows a slash.',
      'Fix: monsters you hit in melee now lunge if you back away, just like ones you hit from range. Before, only ranged hits counted, so it looked as if they always tired.',
      'Spike traps click first: you get one move to step off. Monsters set them off too and take damage right away.'
    ]
  },
  {
    v: '3.8',
    t: 'Necromancer rework',
    l: [
      'Raised thralls take their strength from the foe they were raised from: a troll makes a far better skeleton than a rat.',
      'New <b>Bone merge</b>: fuse your thralls into one bone giant. A giant cannot merge again.',
      "Raising the dead now uses bone charges that refill each floor, like the Pyromancer's fire. Life drain is gone.",
      'Ten new camp upgrades.'
    ]
  },
  {
    v: '3.7',
    t: 'Readable numbers',
    l: [
      'Every number uses a clear font, so 1 and 7 or 2 and 8 can no longer be mixed up.',
      'Larger, easier text across the game.',
      'Popups ignore clicks for a moment, so you cannot click through one by accident.'
    ]
  },
  {
    v: '3.6',
    t: 'The Beast Tamer',
    l: [
      'New hero: the <b>Beast Tamer</b> fights beside a wolf and can tame beasts to join them.',
      'Hold the mouse button or an arrow to keep walking.',
      'More room decorations.'
    ]
  },
  {
    v: '3.5',
    t: 'Special rooms and heat',
    l: [
      'Special rooms: the sealed chamber, the vent-scarred hall and the guarded vault.',
      'The heat ladder: after a win, raise the heat one curse at a time for bigger ember rewards.',
      'Monsters that chase you tire every few turns, so running away works.',
      'Exploding monsters mark the ground before they burst.'
    ]
  },
  {
    v: '3.4',
    t: 'No more hit and run',
    l: ['Hit a monster and back away, and it lunges after you for a free step.']
  },
  {
    v: '3.3',
    t: 'Smarter monsters',
    l: [
      'Monsters sleep, wander or stand guard. Break line of sight and a hunter searches where it last saw you, then gives up.',
      'New curse: Hunters.'
    ]
  },
  {
    v: '3.1 and 3.2',
    t: 'Fixes',
    l: [
      'Altars and traps behave properly. Buy several items at once in the shop.',
      'Bosses can no longer flood the room with summons.'
    ]
  },
  {
    v: '3.0',
    t: 'Abilities, the Endless Deep and the Arena',
    l: [
      'Every hero gets two abilities on Q and E.',
      'New hero: the Necromancer.',
      'Beat the Hollow King and carry on into the Endless Deep. The Arena is a quick wave-survival mode.',
      'New floor layouts and room types.'
    ]
  },
  {
    v: 'Mobile',
    t: 'Play on your phone',
    l: ['Touch controls with an on-screen pad and a phone-sized layout.']
  },
  {
    v: '2.0',
    t: 'Regions and bosses',
    l: ['Three regions, each closed by a guardian boss, down to the Hollow King.']
  },
  {
    v: '1.0',
    t: 'First release',
    l: ['A turn-based dungeon crawl ten floors deep, with a camp to spend embers between runs.']
  }
];
function notesHTML(all) {
  return `<div class="notes">${(all ? NOTES : NOTES.slice(0, 1)).map((n, i) => `<div class="note${i === 0 ? ' cur' : ''}"><h3>${/^\d/.test(n.v) ? 'Version ' + n.v : n.v} <span class="mute">${n.t}</span></h3><ul>${n.l.map(x => `<li>${x}</li>`).join('')}</ul></div>`).join('')}</div>`;
}
function openNotes(fresh) {
  openModal(
    'notes',
    `<h2>${fresh ? "What's new" : 'Patch notes'}</h2>${fresh ? `<p class="mute">Lantern Deep has been updated to version ${GAMEVER}.</p>` : ''}${notesHTML(!fresh)}<div class="foot">${fresh ? '<button type="button" class="ghost" data-allnotes>All patch notes</button>' : ''}<button type="button" class="go" data-close>Back to the dungeon</button></div>`
  );
}
