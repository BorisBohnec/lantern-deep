/* ---------- art ---------- */
const PAL = {
  k: '#1b1320',
  w: '#f2ead8',
  s: '#e3a77a',
  r: '#d8433a',
  R: '#7e2430',
  o: '#f0892c',
  y: '#f5d04a',
  g: '#6cc04a',
  G: '#3d7a3a',
  b: '#4f8fe0',
  B: '#2c4a8c',
  c: '#71e3d6',
  t: '#2a8a84',
  p: '#a876e0',
  P: '#5a2e80',
  m: '#b3bac6',
  M: '#6b7383',
  n: '#94603a',
  N: '#5a3a22',
  e: '#e9d6a4'
};
const SPR = {
  knight: ['...rr...', '..mmmm..', '..mkkm.w', '..mmmm.w', '.bmbbmbw', '.mbbbbmy', '..bbbb..', '..M..M..'],
  rogue: ['...tt...', '..tttt..', '.tskskt.', '..tsst..', '.tcttct.', 'ttcttctm', '.ttttt.m', '..N..N..'],
  pyro: ['....r...', '...rr...', '..rrrr..', '.RRRRRR.', '..skks.y', '.rrrrrro', '.rRrrRr.', '.rrrrrr.'],
  berserker: ['.o.oo.o.', '..oooo..', '..skks.m', '..ssss.m', '.sRRRRsm', '.sRssRsn', '..NNNN..', '..N..N..'],
  rat: ['........', '........', '........', '....nnn.', '.nnnnnkn', 'nnnnnnnr', 'N.n..n..', '........'],
  bat: ['........', 'P......P', 'PP.pp.PP', 'PPpypyPP', '.PPppPP.', '..P..P..', '........', '........'],
  goblin: ['........', '..gggg..', 'ggrggrgg', '..gwwg..', '.nnnnnm.', 'g.nnnngm', '..nnnn..', '..g..g..'],
  skel: ['...www..', '..wkwkw.', '...www..', 'b.wwww.m', 'bbwwwwwm', 'b..ww..m', '..w..w..', '..w..w..'],
  archer: ['...www.n', '..wkwkwn', '...www.n', '.wwwwwwn', '...w...n', '..www..n', '..w.w...', '..w.w...'],
  slime: ['........', '........', '...cc...', '..cccc..', '.ckcckc.', 'cccccccc', 'ctcctcct', '.tttttt.'],
  spider: ['........', 'M..MM..M', '.M.MM.M.', 'MMMrrMMM', '..MMMM..', '.M.MM.M.', 'M..MM..M', '........'],
  sporeling: ['........', '..gggg..', '.gwggwg.', 'gggggggg', '...ee...', '..ekke..', '..eeee..', '..e..e..'],
  troll: ['..gggg..', '.gkggkg.', '.ggwwgg.', 'gggggggg', 'gGggggGg', '.gggggg.', '.gg..gg.', '.NN..NN.'],
  orc: ['.GGGG...', 'GrGGrG.m', 'GGwwGGmm', 'MMMMMM.n', 'GMMMMGGn', '.MMMM..n', '.MM.MM..', '.NN.NN..'],
  imp: ['P......P', 'PP.rr.PP', '..rrrr..', '.ryrryr.', '..rrrr..', '.r.rr.ro', '...rr..y', '..r..r..'],
  hound: ['........', '.....rr.', 'r...rryr', '.rrrrrrr', '.rRrrRr.', '.r.rr.r.', '.r.r..r.', '........'],
  golem: ['.MMMMMM.', 'MMoMMoMM', 'MMMMMMMM', 'MmMMMMmM', 'MmMooMmM', '.MMMMMM.', '.MM..MM.', 'MMM..MMM'],
  wraith: ['..wwww..', '.wkwwkw.', '.wwwwww.', 'wmwwwwmw', '.wwwwww.', '.wmwwmw.', '.w.ww.w.', 'w..w..w.'],
  cultist: ['..PP..c.', '.PPPPPn.', '.PyPyPn.', 'PPPPPPn.', '.PpPP.n.', '.PpPP.n.', '.PPPP.n.', 'PPPPPP..'],
  warden: ['.wwwwww.', 'wkwwwwkw', 'wwwkkwww', '.w.ww.w.', 'bwwwwwwm', 'bbwwwwmm', '.ww..ww.', '.ww..ww.'],
  spore: ['..pppp..', '.pwpppw.', 'pppppppp', 'pwpppwpp', '..eeee..', '.ekeeke.', '.eeeeee.', 'eeeeeeee'],
  tyrant: ['o.MMMM.o', '.MyMMyM.', 'MMMMMMMM', 'MoMMMMoM', 'MMooooMM', '.MMMMMM.', 'MM.MM.MM', 'MM....MM'],
  king: ['.y.yy.y.', '.yyyyyy.', '.wkwwkw.', '.wwwwww.', '.PwkkwP.', 'PPPPPPPP', 'PpPyyPpP', 'PP.PP.PP'],
  merchant: ['..nnnn..', '.nnnnnn.', '..skks..', '..ssss..', '.oooooo.', '.oooooyy', '.oooooyy', '..N..N..'],
  potion: ['........', '...nn...', '...ww...', '..wrrw..', '.wrrrrw.', '.wrRrrw.', '..wwww..', '........'],
  scroll: ['........', '........', '.neeeen.', '..ekke..', '..eeee..', '..ekke..', '.neeeen.', '........'],
  gold: ['........', '........', '........', '...yy...', '..yoyy..', '.yyyoyy.', 'yoyyyyoy', '........'],
  chest: ['........', '........', '.nnnnnn.', 'nNNNNNNn', 'nnnyynnn', 'nNNyyNNn', 'nnnnnnnn', '........'],
  lockchest: ['........', '........', '.yyyyyy.', 'yooooooy', 'yyykkyyy', 'yooyyooy', 'yyyyyyyy', '........'],
  key: ['........', '..yyy...', '.y...y..', '.y...y..', '..yyy...', '...y....', '...yy...', '...yyy..'],
  altar: ['........', '...yy...', '..yrry..', '...yy...', '.mmmmmm.', '..mMMm..', '..mMMm..', '.mmmmmm.'],
  shrine: ['....g...', '...ggg..', '..gcgcg.', '...ggg..', '.mmmmmm.', '..mMyM..', '..mMMm..', '.mmmmmm.'],
  sword: ['.......w', '......wm', '.....wm.', '....wm..', '.y.wm...', '..yy....', '.n.y....', 'n.......'],
  shield: ['........', '.mmmmmm.', '.mbbbbm.', '.mbyybm.', '.mbyybm.', '..mbbm..', '...mm...', '........'],
  fountain: ['...cc...', '..c..c..', '.c.cc.c.', '.mmmmmm.', '.mccccm.', '..mmmm..', '...mm...', '.mmmmmm.'],
  stew: ['........', '..w..w..', '...w..w.', '.oyooyo.', 'nnnnnnnn', '.nNNNNn.', '..nnnn..', '........'],
  heart: ['........', '.rr..rr.', 'rwrrrrrr', 'rrrrrrrr', '.rrrrrr.', '..rrrr..', '...rr...', '........'],
  feather: ['......oy', '.....oyo', '....oyo.', '...oyo..', '..oyo...', '.oyo....', '.yo.....', 'n.......'],
  eye: ['........', '..wwww..', '.wwccww.', 'wwckkcww', '.wwccww.', '..wwww..', '........', '........'],
  idol: ['...yy...', '..yyyy..', '..ykky..', '...yy...', '.yyyyyy.', '...yy...', '..y..y..', '.yy..yy.'],
  coin: ['........', '..yyyy..', '.yyooyy.', '.yoyyoy.', '.yoyyoy.', '.yyooyy.', '..yyyy..', '........'],
  vial: ['...ww...', '...nn...', '..w..w..', '..wccw..', '.wccccw.', '.wccccw.', '..wwww..', '........'],
  spikes: ['m......m', 'mm....mm', '.mMmmMm.', 'mmmmmmmm', 'MMmmmmMM', '..MMMM..', '........', '........'],
  ring: ['...rr...', '..rwrr..', '..yrry..', '.y....y.', '.y....y.', '..y..y..', '...yy...', '........'],
  boots: ['........', '..nn....', '..nn....', '..nn....', '..nnn...', '..nnnnn.', '.NNNNNN.', '........'],
  amulet: ['.y....y.', '..y..y..', '...yy...', '..yccy..', '.ycwccy.', '..yccy..', '...yy...', '........'],
  tome: ['........', '.PPPPPP.', '.PyPPyP.', '.PPyyPP.', '.PPyyPP.', '.PyPPyP.', '.PPPPPPw', '..wwwww.'],
  crown: ['........', 'y..yy..y', 'yy.yy.yy', 'yyyyyyyy', 'yryyyryy', 'yyyyyyyy', '........', '........'],
  hourglass: ['.nnnnnn.', '..wyyw..', '...yy...', '...ww...', '..w..w..', '..wyyw..', '.nnnnnn.', '........'],
  gem: ['........', '..cccc..', '.cwcctc.', 'cccccctc', '.cccctc.', '..cctc..', '...cc...', '........'],
  fang: ['........', 'wwwwwwww', '.w.ww.w.', '.w.ww.w.', '..w..w..', '..w..w..', '........', '........']
};
Object.assign(PAL, {
  'h': '#3a2a1a',
  'l': '#a8e070',
  'x': '#d8e4ff',
  'i': '#ffb0a0',
  'z': '#2b5f2a',
  'v': '#8fd0ff',
  'q': '#ff6a3d',
  'a': '#c8a060',
  'u': '#33284a'
});
Object.assign(SPR, {
  'knight': [
    '....rr......',
    '...rrmm.....',
    '...mmmmm....',
    '..mmkkkm....',
    '..mmmmmm..w.',
    '.bbmbbbmb.w.',
    'bybbbbbbm.w.',
    'bybbbbbbmmy.',
    'bbbbbbbb..n.',
    '..bbbbbb....',
    '..mm..mm....',
    '..MM..MM....'
  ],
  'rogue': [
    '....tttt....',
    '...tttttt...',
    '..ttskskt...',
    '..tttssst...',
    '...ttttt....',
    '..tctttctm..',
    '.ttcttttcm..',
    'm.tttttt....',
    '.m.tttttt...',
    '...tt..tt...',
    '...NN..NN...',
    '..NNN..NNN..'
  ],
  'pyro': [
    '......r.....',
    '.....rr.....',
    '....rryr....',
    '...rrrrrr...',
    '.RRRRRRRRR..',
    '...sksks...o',
    '...sssss..oy',
    '..rrrrrrr.yo',
    '.rrRrrrRrr..',
    '.rrrrrrrrr..',
    '..rRrrrRr...',
    '..RRR.RRR...'
  ],
  'berserker': [
    '.o.oo.o.....',
    '.oooooo.....',
    '.ossssoo..m.',
    '..skkss..mmm',
    '..sssss...mn',
    '.ssRRRss..n.',
    'sRsssssRs.n.',
    's.sRRRs.s.n.',
    '..NNNNN...n.',
    '..NN.NN.....',
    '..ss.ss.....',
    '.NNN.NNN....'
  ],
  'necro': [
    '.........lgl',
    '...PPPP...w.',
    '..PppppP..n.',
    '..PxgxgP..n.',
    '..PpxxxP..n.',
    '.PpppppppPn.',
    '.PpPpppPpPn.',
    '.Pppppppp...',
    '..PpPppPp...',
    '..Ppppppp...',
    '.PppppppppP.',
    '.kk.....kk..'
  ],
  'thrall': [
    '....xxxx....',
    '...xlxxlx...',
    '...xxxxxx...',
    '....xkkx....',
    '.....xx.....',
    '..xxxxxxx...',
    '.x.xxxxx.x..',
    '.x..xxx..m..',
    '....x.x..m..',
    '...xx.xx....',
    '...x...x....',
    '..xx...xx...'
  ],
  'rat': [
    '............',
    '............',
    '............',
    '............',
    '.......ii...',
    '......nnnn..',
    '..nnnnnnkni.',
    '.nnnnnnnnnnr',
    'nnnnNNnnnn..',
    'n...N..N....',
    'n...........',
    '.nn.........'
  ],
  'bat': [
    '............',
    'P..........P',
    'PP........PP',
    'PPP.pppp.PPP',
    'PPPPpypyPPPP',
    '.PPPppppPPP.',
    '..PP.pp.PP..',
    '...P.ww.P...',
    '.....pp.....',
    '............',
    '............',
    '............'
  ],
  'goblin': [
    '............',
    '....gggg....',
    '.g.gggggg.g.',
    '.gggrggrggg.',
    '...gggggg...',
    '....gwwg....',
    '...nnnnnn.m.',
    '..gnnnnnngm.',
    '..g.nNNn..m.',
    '....nnnn....',
    '....g..g....',
    '...gg..gg...'
  ],
  'skel': [
    '....wwww....',
    '...wwwwww...',
    '...wkwwkw...',
    '....wwww....',
    '.....kk.....',
    '.b.wwwwww.m.',
    'bbbw.ww.w.m.',
    'bybwwwwww.m.',
    'bbb.wwww..y.',
    '.b..w..w....',
    '....w..w....',
    '...ww..ww...'
  ],
  'archer': [
    '...GGGG..n..',
    '..GwwwwG.nw.',
    '..GwkwkG.n.w',
    '...wwww..n.w',
    '..GGGGGG.n.w',
    '.GGwGGwGGn.w',
    '..wGGGGwwn.w',
    '...GGGG..n.w',
    '...w..w..n.w',
    '...w..w...n.',
    '..ww..ww..n.',
    '............'
  ],
  'slime': [
    '............',
    '............',
    '............',
    '.....cc.....',
    '....cccc....',
    '...cwcccc...',
    '..cccccccc..',
    '.cckcccckcc.',
    '.cccccccccc.',
    'cccctcctcccc',
    '.tttttttttt.',
    '............'
  ],
  'spider': [
    '............',
    'M..........M',
    '.M..MMMM..M.',
    '..M.MkkM.M..',
    'MMMMMrrMMMMM',
    '...MMkkMM...',
    '..MMMMMMMM..',
    '.M.MMkkMM.M.',
    'M...MMMM...M',
    '....M..M....',
    '............',
    '............'
  ],
  'sporeling': [
    '............',
    '....gggg....',
    '..gggwgggg..',
    '.ggwgggggwg.',
    '.gggggwgggg.',
    '....eeee....',
    '...ekeeke...',
    '...eeeeee...',
    '....eeee....',
    '...e....e...',
    '............',
    '............'
  ],
  'troll': [
    '...llllll...',
    '..lkllllkl..',
    '..llllllll..',
    '.llwlllwlln.',
    'llllllllllnn',
    'lzlllllllznN',
    'lzlllllllz.N',
    '.llllllll...',
    '.lll..lll...',
    '.ll....ll...',
    '.NN....NN...',
    'NNN....NNN..'
  ],
  'orc': [
    '...GGGG.....',
    '..GGGGGG..m.',
    '..GrGGrG.mmm',
    '..GGwwGG.mmm',
    '...GGGG...n.',
    '.MMMMMMMM.n.',
    'GMMmMMmMMGn.',
    'G.MMMMMM..n.',
    '..MMMMMM....',
    '..MM..MM....',
    '..NN..NN....',
    '.NNN..NNN...'
  ],
  'imp': [
    'P..........P',
    'PP..r..r..PP',
    'PPP.rrrr.PPP',
    '.PP.ryry.PP.',
    '....rrrr....',
    '...rrrrrr.o.',
    '..r.rrrr.ryo',
    '....rrrr..o.',
    '....r..r....',
    '...rr..rr...',
    '.......r....',
    '........rr..'
  ],
  'hound': [
    '............',
    '.........rr.',
    '........rrrr',
    '.q.....rryrk',
    'q.rrrrrrrrrr',
    '.rrrrrrrrrww',
    '.rRrrrrrrR..',
    '.rrrrrrrrr..',
    '.rr.r..r.rr.',
    '.r..r..r..r.',
    '.R..R..R..R.',
    '............'
  ],
  'golem': [
    '..MMMMMMMM..',
    '.MMMMMMMMMM.',
    '.MMoMMMMoMM.',
    '.MMMMMMMMMM.',
    'MMMMooooMMMM',
    'MmMMMMMMMMmM',
    'MmMMoMMoMMmM',
    'MMMMMooMMMMM',
    '.MMMMMMMMMM.',
    '.MMM....MMM.',
    '.MMM....MMM.',
    'MMMM....MMMM'
  ],
  'cultist': [
    '..........c.',
    '...RRRR..ccc',
    '..RRRRRR..n.',
    '..RyRRyR..n.',
    '..RRRRRR..n.',
    '.RRrRRrRR.n.',
    'RRRrRRrRRRn.',
    '.RRrRRrRR.n.',
    '.RRRRRRRR...',
    '.RRRrrRRR...',
    'RRRRRRRRRR..',
    'RR.RR.RR.RR.'
  ],
  'wraith': [
    '...xxxxxx...',
    '..xxxxxxxx..',
    '..xkxxxxkx..',
    '..xxxxxxxx..',
    '.xxxkkkkxxx.',
    'xxxxxxxxxxxx',
    'x.xxxxxxxx.x',
    '..xxxxxxxx..',
    '..x.xxxx.x..',
    '.x..x..x..x.',
    'x...x..x...x',
    '............'
  ],
  'warden': [
    '..y.y..y.y..',
    '..yyyyyyyy..',
    '..wwwwwwww..',
    '..wkkwwkkw..',
    '..wwwwwwww..',
    '...wkwkww...',
    'bb.wwwwww.mm',
    'bbwwwwwwwwmm',
    'bbbwwkkwwwm.',
    '.b.wwwwww.m.',
    '...ww..ww...',
    '..www..www..'
  ],
  'spore': [
    '...pppppp...',
    '.pppwppppwp.',
    'ppwpppppppwp',
    'pppppwpppppp',
    '.pppppppppp.',
    '....eeee....',
    '...ekeeke...',
    '..eeeeeeee..',
    '..eekkkkee..',
    '.eeeeeeeeee.',
    'eeeeeeeeeeee',
    '.ggg.gg.ggg.'
  ],
  'tyrant': [
    'o..oo..oo..o',
    '.oMMMMMMMMo.',
    '.MMyMMMMyMM.',
    'MMMMMMMMMMMM',
    'MMMMooooMMMM',
    'MmMMMooMMMmM',
    'MmMMMMMMMMmM',
    'MMMooMMooMMM',
    '.MMMMMMMMMM.',
    'MMMM....MMMM',
    'MMMM....MMMM',
    'MMMM....MMMM'
  ],
  'king': [
    '.y..y..y..y.',
    '.yyyyyyyyyy.',
    '.yryyyyyyry.',
    '..wwwwwwww..',
    '..wkkwwkkw..',
    '..wwwkkwww..',
    '.PPwwwwwwPP.',
    'PPPPPyyPPPPP',
    'PpPPPPPPPPpP',
    'PpPPPyyPPPpP',
    'PPPPPPPPPPPP',
    'PP.PPP.PPP.P'
  ],
  'merchant': [
    '...nnnnnn...',
    '..nnnnnnnn..',
    'nnnnnnnnnnnn',
    '...skssks...',
    '...ssssss...',
    '....shhs....',
    '..oooooooo..',
    '.ooyooooooyy',
    '.oooooooo.yy',
    '.oooooooo...',
    '..oo....oo..',
    '..NN....NN..'
  ]
});
Object.assign(SPR, {
  'bones': ['........', '........', '........', '..w..w..', '...ww...', '..w..w..', '.w....w.', '........'],
  'skull': ['........', '........', '...ww...', '..wwww..', '..kwwk..', '...ww...', '........', '........'],
  'candle': ['........', '...y....', '...o....', '...w....', '...w....', '..www...', '..MMM...', '........'],
  'mushroom': [
    '........',
    '........',
    '...gg...',
    '..gwgg..',
    '...ee...',
    '...ee...',
    '........',
    '........'
  ],
  'crystal': ['........', '....c...', '...cv...', '..ccv.c.', '..cvc.v.', '.cccvcv.', '........', '........'],
  'crate': ['........', '.nnnnnn.', '.nNnnNn.', '.nnNNnn.', '.nnNNnn.', '.nNnnNn.', '.nnnnnn.', '........'],
  'barrel': ['........', '..nnnn..', '.nMMMMn.', '.nnnnnn.', '.nnnnnn.', '.nMMMMn.', '..nnnn..', '........'],
  'anvil': ['........', '........', '.MMMMMM.', '..MMMMM.', '...MM...', '..MMMM..', '.MMMMMM.', '........'],
  'chain': ['...m....', '..m.m...', '...m....', '..m.m...', '...m....', '..m.m...', '...m....', '........'],
  'trap': ['........', '........', '.m.m.m..', '.m.m.m..', 'mmmmmmm.', 'MMMMMMM.', '........', '........']
});
const rc = (n, map) => SPR[n].map(r => r.replace(/./g, c => map[c] || c));
// Anvil you can use (8.0): iron with a glowing top.
SPR.forge = ['...y..o.', '..o.y...', '.oyyyoo.', 'MMMMMMMM', '.MmmmmM.', '...MM...', '..MMMM..', '.NNNNNN.'];
// Critical chance icon: an impact burst (7.8; the eye read as sight).
SPR.crit = [
  '....r......',
  '....rr...r.',
  '.r..rqr.rr.',
  '..rrqoqrr..',
  '...qoyyoq..',
  'rrqoywwyoqr',
  '..qoyyyyq..',
  '.rrqooqqrr.',
  '.r..rq.rr..',
  '....r...r..',
  '...........'
];
// Berserker rage looks: at 5 rage flushed skin, at 10 red skin, hair and eyes, at 15 bright red hair,
// glowing eyes and a brighter tunic.
Object.assign(PAL, { F: '#ec8a6c', H: '#d4533e', Q: '#ff3b24' });
Object.assign(SPR, {
  'berserker+r1': rc('berserker', { s: 'F' }),
  'berserker+r2': rc('berserker', { s: 'H', o: 'r', k: 'r' }),
  'berserker+r3': rc('berserker', { s: 'H', o: 'Q', k: 'y', R: 'r' })
});
Object.assign(SPR, {
  'lancer': [
    '..........x.',
    '....www...x.',
    '...wkwkw..a.',
    '...wwwww..a.',
    '....wkw...a.',
    '..RRwwwRR.a.',
    '.w.wwwww.wa.',
    '.w..www...a.',
    '....w.w...a.',
    '...ww.ww..a.',
    '...w...w....',
    '..ww...ww...'
  ],
  'puffcap': [
    '............',
    '....llll....',
    '..llllwlll..',
    '.llwlllllwl.',
    'llllllllllll',
    '.lzzzzzzzzl.',
    '...eeeeee...',
    '..eekeekee..',
    '..eeeeeeee..',
    '..ee.kk.ee..',
    '...eeeeee...',
    '..ee....ee..'
  ],
  'sapper': [
    '............',
    '...gggg.....',
    '..gggggg....',
    'gggrggrggg..',
    '..gwwwwg..oy',
    '...gggg..y..',
    '..NnnnnN.kk.',
    '.gNnnnnNkkkk',
    '..NnnnnN.kk.',
    '...nn.nn....',
    '...g...g....',
    '..gg...gg...'
  ]
});
Object.assign(SPR, {
  tamer: [
    '....NNNN....',
    '...NnnnnN...',
    '..Nnskskn...',
    '..Nnssssn...',
    '..eeeeeee...',
    '.eGGGGGGGe.a',
    's.GGzGGzGG.a',
    's.GGGnnGGGa.',
    '..GGGGGGGa..',
    '...GG..GG.a.',
    '...NN..NN...',
    '..NNN..NNN..'
  ],
  wolf: [
    '............',
    '.........m.m',
    '........mmmm',
    'M......mmymk',
    'MM.mmmmmmmmm',
    '.Mmmmmmmmmww',
    '..mMmmmmmMw.',
    '..mmwwwwwmm.',
    '..mm.m..m.mm',
    '..m..m..m..m',
    '..M..M..M..M',
    '............'
  ]
});
Object.assign(SPR, {
  boulder: ['..MMMM..', '.MmmmmM.', 'MmmwmmmM', 'MmmmmmMM', 'MmmmmMMM', 'MMmmMMMM', '.MMMMMM.', '........'],
  tablet: ['..MMMM..', '.MmmmmM.', '.MkmkmM.', '.MmmmmM.', '.MkmkmM.', '.MmmmmM.', '.MmmmmM.', 'MMMMMMMM']
});
Object.assign(SPR, {
  keg: ['........', '..NNNN..', '.NrrrrN.', '.nnnnnn.', '.nnkknn.', '.NrrrrN.', '..NNNN..', '........'],
  cratei: ['MMMMMMMM', 'MnnnnnnM', 'MnNnnNnM', 'MnnNNnnM', 'MnnNNnnM', 'MnNnnNnM', 'MnnnnnnM', 'MMMMMMMM']
});
Object.assign(SPR, {
  bomb: ['......y.', '.....o..', '....n...', '..MMMM..', '.MMmMMM.', '.MMMMMM.', '.MMMMMM.', '..MMMM..'],
  knives: ['..m.m.m.', '..m.m.m.', '..m.m.m.', '..m.m.m.', '..y.y.y.', '..n.n.n.', '..n.n.n.', '........'],
  frost: ['...ww...', '...MM...', '..wccw..', '.wcbcbw.', '.wbcccw.', '.wcccbw.', '..wwww..', '........'],
  bark: ['...nn...', '...NN...', '..wGGw..', '.wGnGGw.', '.wGGnGw.', '.wGGGGw.', '..wwww..', '........'],
  oil: ['...rr...', '...ww...', '..wyyw..', '.woyoow.', '.wooyow.', '.woooow.', '..wwww..', '........']
});
Object.assign(SPR, {
  damned: ['..mmmm..', '.mkmmkm.', '..mmmm..', '..MrrM..', '.mMMMMm.', 'm.MMMM.m', '..MMMM..', '..M..M..'],
  shade: ['..PPPP..', '.PwPPwP.', '.PPPPPP.', 'PPPPPPPP', '.PPPPPP.', '..PPPP..', '.P.PP.P.', 'P..P...P'],
  glutton: ['..GGGG..', '.GkGGkG.', '.GGrrGG.', 'GGGGGGGG', 'GgGGGGgG', 'GGGGGGGG', '.GGGGGG.', '..G..G..'],
  hoarder: ['...nn...', '..nkkn..', '..nnnn..', '.nNNNNyy', '.NNNNyyy', '.NNNNyyy', '..NNNN..', '..N..N..'],
  fury: ['r..rr..r', 'rr.ss.rr', '.rskskr.', '..ssss..', '.rRRRRr.', 'r.RRRR.r', '..RRRR..', '..r..r..'],
  heretic: ['...oo...', '..oyyo..', '..kskk..', '..ssss..', '.RRRRRR.', '.RRyRRR.', '.RRRRRR.', '..R..R..'],
  centaur: ['.s....n.', 'sks..n..', '.sb.n...', '.ssn....', 'nnnnnnn.', 'nnnnnnnn', '.N.N.N.N', '.N.N.N.N'],
  deceiver: ['..wwpp..', '.wkwpkp.', '.wwwppp.', '..wwpp..', '.PPPPPP.', 'P.PPPP.P', '..PPPP..', '..P..P..'],
  mimic: ['........', '.nnnnnn.', 'nwkwwkwn', 'nrrrrrrn', 'nwwwwwwn', 'nnyynnnn', 'nnnnnnnn', '.N....N.'],
  icewraith: ['..cccc..', '.ckcckc.', '.cccccc.', 'cbccccbc', '.cccccc.', '.cbccbc.', '.c.cc.c.', 'c..c..c.'],
  cerberus: ['.M..M..M', 'MrM.MrMM', 'MMM.MMMM', '.MMMMMM.', 'MMMMMMMM', 'MMMMMMMM', '.M.MM.M.', '.M....M.'],
  minotaur: ['w......w', 'ww.nn.ww', '.nnnnnn.', '.nrnnrn.', '..nkkn..', '.NnnnnN.', 'N.nnnn.N', '..N..N..'],
  satan: ['w.rrrr.w', 'wrrrrrrw', '.rykkyr.', '.rrrrrr.', 'RRrkkrRR', 'RRRRRRRR', 'R.RRRR.R', '.RR..RR.'],
  tomb: ['...oo...', '..oyyo..', '.mmmmmm.', '.mMMMMm.', '.mMkkMm.', '.mMMMMm.', '.mmmmmm.', '........'],
  brazier: ['..oyyo..', '.oyrryo.', '..oyyo..', '.MMMMMM.', '..MkkM..', '...MM...', '..MMMM..', '........'],
  hellkey: ['..rr....', '.r..r...', '.r..r...', '..rr....', '...r....', '...rr...', '...r....', '...rr...']
});
Object.assign(SPR, {
  ashcat: ['........', 'M.M.....', 'MMM.....', 'MoM....M', 'MMMMMMM.', '.MMMMMM.', '.M.M.M.M', '........'],
  harpy: ['...ss...', 'P.skks.P', 'PP.ss.PP', 'PPPppPPP', '.PPppPP.', '...pp...', '..y..y..', '.yy..yy.'],
  gorger: ['..gggg..', '.gGggGg.', 'gggggggg', 'gwrwrwrg', 'grrrrrrg', 'gwrwrwrg', '.gggggg.', '.GG..GG.'],
  boar: ['........', '...o.o.o', '.NNNNNNN', 'NyNNNNNN', 'NNNNNNNN', 'wNNNNNN.', '.N.N.N.N', '........'],
  frostfang: ['........', '.....vv.', 'v...vvkv', '.vvvvvvv', '.vxvvxv.', '.v.vv.v.', '.v.v..v.', '........']
});
Object.assign(SPR, {
  caltrops: ['........', '.m...m..', 'mMm.mMm.', '.m...m..', '...m....', '..mMm...', '...m....', '........'],
  horn: ['........', '.....yy.', '...yyyky', '.yyyyyky', 'yyyyy.yy', '.NNN....', '.N.N....', '........'],
  ether: ['...kk...', '...ww...', '...bb...', '..bccb..', '.bccccb.', '.bcwccb.', '.bccccb.', '..bbbb..'],
  net: ['..nNnN..', '.NnNnNn.', 'nNnNnNnN', 'NnNnNnNn', 'nNnNnNnN', 'NnNnNnNn', '.nNnNnN.', '..NnNn..'],
  banner: ['.N......', '.Nrrrrr.', '.NrRyRr.', '.Nrrrrr.', '.NrRrRr.', '.N.r.r..', '.N......', '.N......'],
  cloak: ['...kk...', '..GGGG..', '.GGgGGG.', '.GgGGGG.', 'GGgGGGGG', 'GGgGGGGG', 'GgGGGGGG', 'GGGGGGGG'],
  axe: ['..mmm...', '.mmwm..n', 'mmwmm.n.', '.mm..n..', '....n...', '...n....', '..n.....', '.n......'],
  anchor: ['...mm...', '..m..m..', '...mm...', '...mm...', '.m.mm.m.', 'mm.mm.mm', '.mmmmmm.', '...mm...'],
  piggy: ['........', '..pp.p..', '.pppppp.', 'ppkpppp.', 'pppppppp', '.pppppp.', '..p..p..', '........'],
  censer: ['...yy...', '..y..y..', '.yyyyyy.', '.yoooy..', '.yoyoyy.', '..yyyy..', '...yy...', '..yyyy..'],
  medal: ['.r....b.', '..r..b..', '...rb...', '..yyyy..', '.yyooyy.', '.yoyyoy.', '.yyooyy.', '..yyyy..'],
  pickaxe: ['.mmmmm..', 'm.....m.', '...n....', '...n....', '...n....', '...n....', '...n....', '...N....'],
  tooth: ['........', '.wwwww..', 'wwwwwww.', 'wwwwwww.', '.wyyyw..', '.yy.yy..', '.y...y..', '........'],
  sigil: ['.r....r.', '..r..r..', '...rr...', '..rRRr..', '.rRkRRr.', '..rRRr..', '...rr...', '........']
});
Object.assign(SPR, {
  owlf: rc('feather', { o: 'n', y: 'e' }),
  shard: rc('gem', { c: 'v', t: 'b', w: 'x' }),
  echo: rc('gem', { c: 'p', t: 'P' }),
  hbanner: rc('banner', { r: 'P', R: 'k', y: 'r' })
});
Object.assign(SPR, {
  meat: ['........', '..rrr...', '.rRrrr..', '.rrrRrw.', '..rrrrww', '...rr.ww', '......w.', '........']
});
Object.assign(SPR, {
  cerbpup: ['.r..r..r', 'MrM.MrMM', 'MMM.MMMM', '.MMMMMMy', 'MMMMMMMM', '.MMMMMM.', '.M.MM.M.', '.M....M.']
});
Object.assign(SPR, {
  peddler: ['..pppp..', '.pPPPPp.', '..kggk..', '..PPPP..', '.pPPPPp.', '.pPPPPgg', '.pPPPPgg', '..N..N..']
});
Object.assign(SPR, {
  petbones: ['........', '.w....w.', '..wwww..', '.rrRrrr.', '..wyww..', '.w.ww.w.', 'w......w', '........']
});
Object.assign(SPR, {
  books: ['........', '.r.b....', '.rybg...', '.rybgr..', 'nnnnnnn.', '.bgrry..', '.bgrry..', 'NNNNNNN.']
});
Object.assign(SPR, {
  scrollF: rc('scroll', { k: 'r' }),
  scrollB: rc('scroll', { k: 'b' }),
  scrollM: rc('scroll', { k: 'G' }),
  fountainDry: rc('fountain', { c: 'M' }),
  blade2: rc('sword', { w: 'c', m: 't' }),
  shield2: rc('shield', { b: 'y', y: 'r' }),
  ring2: rc('ring', { r: 'c' }),
  ring3: rc('ring', { r: 'R', y: 'm' }),
  amulet2: rc('amulet', { c: 'g', w: 'y' }),
  amulet3: rc('amulet', { c: 'p', w: 'w' }),
  idol2: rc('idol', { y: 'r', k: 'y' }),
  vial2: rc('vial', { c: 'r' }),
  vial3: rc('vial', { c: 'M' }),
  tome2: rc('tome', { P: 'n', y: 'e' }),
  crown2: rc('crown', { y: 'g', r: 'G' }),
  gem2: rc('gem', { c: 'r', t: 'R' }),
  heart2: rc('heart', { r: 'p' }),
  relic: rc('gem', { c: 'y', t: 'o' }),
  irons: ['........', '.mm..mm.', 'm..mm..m', 'm..mm..m', 'm..mm..m', '.mm..mm.', '...MM...', '...MM...'],
  glove: ['..e.e...', '.eeeee..', '.eeeee.e', '.eeeeeee', '.eeeeee.', '..eeee..', '..NNNN..', '..NNNN..'],
  gambeson: ['.e....e.', '.ee..ee.', '.eeeeee.', '.eaeeae.', '.eeeeee.', '.eaeeae.', '.eeeeee.', '..eeee..'],
  gauntlet: ['........', '.mmmm...', '.mmmmm..', '.mmmmmm.', '.mmmmmmm', '..mmmmm.', '..MMMM..', '..MMMM..'],
  buckle: ['........', '.yyyyyy.', '.y....y.', '.y.mm.y.', '.y.mm.y.', '.y....y.', '.yyyyyy.', '........'],
  dice: ['........', '.wwwwww.', '.wkwwkw.', '.wwwwww.', '.wwkkww.', '.wkwwkw.', '.wwwwww.', '........'],
  mask: ['........', '.rrrrrr.', 'rrrrrrrr', 'rkkrrkkr', 'rrrrrrrr', 'r.rrrr.r', '..r..r..', '........'],
  sandals: rc('boots', { n: 'a', N: 'n' }),
  hexward: rc('amulet', { c: 'p', w: 'x' }),
  idol3: rc('idol', { y: 'r' }),
  ring4: rc('ring', { r: 'y', w: 'w' }),
  ring5: rc('ring', { r: 'b', w: 'x' }),
  heart3: rc('heart', { r: 'o', w: 'y' }),
  heart4: rc('heart', { r: 'R', w: 'q' }),
  coin2: rc('coin', { y: 'm', o: 'r' }),
  eye2: rc('eye', { w: 'l', c: 'g' }),
  tome3: rc('tome', { P: 'G' })
});
