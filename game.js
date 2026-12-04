/* ============================================================
   墨境 · 长生劫
   像素古风 · 三分钟肉鸽试玩版
   纯 Canvas 绘制，无外部素材
   ============================================================ */
(() => {
  'use strict';

  const W = 640;
  const H = 360;
  const TAU = Math.PI * 2;
  const ARENA = { l: 30, r: 610, t: 88, b: 306 };
  const SAVE_KEY = 'ink-rogue-save-v1';
  const CHAPTERS = [
    {
      key: 'yaoshan', name: '妖山', numeral: '第一章', theme: 'moshan', env: 'rocks',
      intro: '墨林深处，妖气初生', bossIntro: '山君踏墨而来',
      stages: [
        { t: 0, name: '第一境 · 墨林' },
        { t: 26, name: '第二境 · 纸雨' },
        { t: 52, name: '第三境 · 石阵' },
        { t: 78, name: '第四境 · 妖潮' },
        { t: 104, name: '第五境 · 墨山巅' }
      ],
      bossTime: 120, bossType: 'boss', bossName: '墨山君',
      bossHp: 3200, bossHpPerLevel: 58, bossDamage: 22,
      hpScale: 1, dmgScale: 1, xpScale: 1.7,
      eliteTideAt: 88,
      pool: [
        { type: 'inkling', w: 55, from: 0 },
        { type: 'swift', w: 24, from: 24 },
        { type: 'paper', w: 22, from: 42 },
        { type: 'stone', w: 14, from: 62 }
      ]
    },
    {
      key: 'gucha', name: '古刹', numeral: '第二章', theme: 'gucha', env: 'buddha',
      intro: '古刹钟声，佛光藏煞', bossIntro: '无相之相，渡尽众生',
      stages: [
        { t: 0, name: '第一境 · 山门' },
        { t: 28, name: '第二境 · 藏经' },
        { t: 56, name: '第三境 · 钟楼' },
        { t: 84, name: '第四境 · 佛塔' },
        { t: 108, name: '第五境 · 无相殿' }
      ],
      bossTime: 135, bossType: 'boss2', bossName: '无相僧',
      bossHp: 6000, bossHpPerLevel: 72, bossDamage: 26,
      hpScale: 1, dmgScale: 1.12, xpScale: 0.5,
      eliteTideAt: 100,
      pool: [
        { type: 'monk', w: 50, from: 0 },
        { type: 'paper', w: 16, from: 15 },
        { type: 'scroll', w: 22, from: 35 },
        { type: 'censer', w: 18, from: 62 },
        { type: 'stone', w: 10, from: 85 }
      ]
    },
    {
      key: 'jianzhong', name: '剑冢', numeral: '第三章', theme: 'jianzhong', env: 'swords',
      intro: '万剑归冢，锋鸣不散', bossIntro: '残锋未折，剑气犹寒',
      stages: [
        { t: 0, name: '第一境 · 剑池' },
        { t: 30, name: '第二境 · 断锋' },
        { t: 60, name: '第三境 · 铸炉' },
        { t: 90, name: '第四境 · 剑冢' },
        { t: 120, name: '第五境 · 万剑台' }
      ],
      bossTime: 150, bossType: 'boss4', bossName: '残剑仙',
      bossHp: 9000, bossHpPerLevel: 84, bossDamage: 28,
      hpScale: 1.17, dmgScale: 1.25, xpScale: 0.42,
      eliteTideAt: 110,
      pool: [
        { type: 'swordSpirit', w: 34, from: 0 },
        { type: 'swordPuppet', w: 26, from: 15 },
        { type: 'forgeSlave', w: 20, from: 35 },
        { type: 'tombGuard', w: 20, from: 55 },
        { type: 'stone', w: 10, from: 80 }
      ]
    },
    {
      key: 'danxia', name: '丹霞', numeral: '第四章', theme: 'danxia', env: 'fire',
      intro: '丹崖赤壁，地火将燃', bossIntro: '丹成九转，霞光噬人',
      stages: [
        { t: 0, name: '第一境 · 赤壁' },
        { t: 33, name: '第二境 · 丹崖' },
        { t: 66, name: '第三境 · 地火窟' },
        { t: 99, name: '第四境 · 药谷' },
        { t: 132, name: '第五境 · 霞顶' }
      ],
      bossTime: 165, bossType: 'boss5', bossName: '丹霞老祖',
      bossHp: 13000, bossHpPerLevel: 96, bossDamage: 31,
      hpScale: 1.38, dmgScale: 1.4, xpScale: 0.48,
      eliteTideAt: 120,
      pool: [
        { type: 'danPuppet', w: 34, from: 0 },
        { type: 'fireLizard', w: 26, from: 15 },
        { type: 'redMist', w: 22, from: 35 },
        { type: 'alchemyBoy', w: 18, from: 55 },
        { type: 'censer', w: 10, from: 80 }
      ]
    },
    {
      key: 'huangquan', name: '黄泉', numeral: '第五章', theme: 'huangquan', env: 'miasma',
      intro: '黄泉路远，忘川水寒', bossIntro: '天劫临身，长生一线',
      stages: [
        { t: 0, name: '第一境 · 鬼门关' },
        { t: 36, name: '第二境 · 忘川渡' },
        { t: 72, name: '第三境 · 奈何桥' },
        { t: 108, name: '第四境 · 黄泉路' },
        { t: 144, name: '第五境 · 轮回台' }
      ],
      bossTime: 180, bossType: 'boss3', bossName: '天劫化身',
      bossHp: 18000, bossHpPerLevel: 108, bossDamage: 34,
      hpScale: 1.62, dmgScale: 1.58, xpScale: 0.44,
      eliteTideAt: 130,
      pool: [
        { type: 'lantern', w: 36, from: 0 },
        { type: 'swift', w: 12, from: 15 },
        { type: 'drowned', w: 26, from: 25 },
        { type: 'paper', w: 10, from: 40 },
        { type: 'courier', w: 22, from: 55 }
      ]
    }
  ];
  const CN_NUM = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];

  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const rand = (a = 0, b = 1) => a + Math.random() * (b - a);
  const randInt = (a, b) => Math.floor(rand(a, b + 1));
  const dist2 = (ax, ay, bx, by) => {
    const dx = ax - bx;
    const dy = ay - by;
    return dx * dx + dy * dy;
  };
  const dist = (ax, ay, bx, by) => Math.sqrt(dist2(ax, ay, bx, by));
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const chance = (p) => Math.random() < p;

  function cnNum(n) {
    if (n <= 10) return CN_NUM[n];
    if (n < 20) return '十' + CN_NUM[n - 10];
    if (n < 100) {
      const a = Math.floor(n / 10);
      const b = n % 10;
      return CN_NUM[a] + '十' + (b ? CN_NUM[b] : '');
    }
    return String(n);
  }

  function formatTime(t) {
    t = Math.max(0, Math.floor(t));
    return String(Math.floor(t / 60)).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0');
  }

  function mulberry32(seed) {
    return function rng() {
      seed |= 0;
      seed = (seed + 0x6D2B79F5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  let rng = Math.random;
  function setRng(seed) {
    rng = seed == null ? Math.random : mulberry32(seed);
    return seed;
  }

  /* ============================================================
     DOM
     ============================================================ */
  const $ = (id) => document.getElementById(id);
  const dom = {
    canvas: $('game'),
    frame: $('game-frame'),
    hud: $('hud'),
    start: $('start-screen'),
    levelup: $('levelup-screen'),
    pause: $('pause-screen'),
    daojiLevelup: $('daoji-levelup'),
    daojiPause: $('daoji-pause'),
    end: $('end-screen'),
    classGrid: $('class-grid'),
    chosenName: $('chosen-name'),
    startBtn: $('start-btn'),
    timer: $('timer'),
    stageName: $('stage-name'),
    kills: $('kill-count'),
    hpFill: $('hp-fill'),
    hpText: $('hp-text'),
    xpFill: $('xp-fill'),
    levelText: $('level-text'),
    artChip: $('art-chip'),
    artName: $('art-name'),
    artGlyph: $('art-glyph'),
    artCdFill: $('art-cd-fill'),
    artCdText: $('art-cd-text'),
    dashChip: $('dash-chip'),
    dashCdFill: $('dash-cd-fill'),
    bossWrap: $('boss-wrap'),
    bossFill: $('boss-fill'),
    bossPct: $('boss-pct'),
    bossName: $('boss-name'),
    toast: $('toast'),
    banner: $('banner'),
    upgradeGrid: $('upgrade-grid'),
    rerollBtn: $('reroll-btn'),
    luLevel: $('lu-level'),
    endEyebrow: $('end-eyebrow'),
    endTitle: $('end-title'),
    endCopy: $('end-copy'),
    endEmblem: $('end-emblem'),
    endKills: $('end-kills'),
    endLevel: $('end-level'),
    endTime: $('end-time'),
    endClass: $('end-class'),
    endChapter: $('end-chapter'),
    endDao: $('end-dao'),
    endUnlock: $('end-unlock'),
    muteBtn: $('mute-btn'),
    stageSub: $('stage-sub'),
    relicBar: $('relic-bar'),
    daoValue: $('dao-value'),
    diffRow: $('diff-row'),
    unlockRow: $('unlock-row'),
    metaMsg: $('meta-msg'),
    resetSave: $('reset-save'),
    interludeScreen: $('interlude-screen'),
    interludeBody: $('interlude-body'),
    interludeGrid: $('interlude-grid'),
    daojiInterlude: $('daoji-interlude'),
    interludeCopy: $('interlude-copy'),
    interludeHint: $('interlude-hint'),
    starterScreen: $('starter-screen'),
    starterGrid: $('starter-grid')
  };
  const ctx = dom.canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;

  /* ============================================================
     DATA
     ============================================================ */
  /* 难度平衡参数：所有随章 / 随时间的缩放、刷怪节奏与成长曲线都从这里读取。
     只读快照通过 window.__INK__.balance 暴露给平衡烟测。 */
  const BALANCE = {
    spawn: {
      enemyCap: 34,
      intervalBase: 1.28,
      intervalTimeSlope: 0.0057,
      intervalChapterSlope: 0.05,
      intervalFloor: 0.97,
      intervalJitter: [0.82, 1.18],
      waveBase: 1,
      waveChapterBonus: 1,
      waveThresholds: [51, 109],
      waveMax: 4,
      stopBeforeBoss: 12,
      eliteFirstAt: 35,
      eliteOtherAt: 28,
      eliteEvery: 24,
      eliteBeforeBoss: 10,
      eliteTideBase: 6,
      eliteTidePerChapter: 2,
      eliteTideHpBonus: 1.15
    },
    enemy: {
      hpTimeDivisor: 138,
      hpQuadDivisor: 140,
      hpQuadCoeff: 0.3,
      dmgTimeDivisor: 220,
      eliteHp: 3.1,
      eliteRadius: 1.24,
      eliteSpeed: 0.94,
      eliteDamage: 1.25,
      eliteXp: 2.4,
      contactDamageMult: 0.51
    },
    boss: {
      levelHpMultTier1: 0,
      levelHpMultHard: 0.5
    },
    environment: {
      firstAt: 15,
      firstOtherAt: 10,
      damageBase: 9,
      damagePerChapter: 0.22,
      damagePerStage: 0.06,
      intervalBase: 10.5,
      intervalPerChapter: 0.9,
      intervalPerStage: 0.45,
      intervalFloor: 4.5,
      intervalJitter: [0.85, 1.2]
    },
    xp: {
      firstNext: 26,
      base: 18,
      perLevel: 12,
      powBase: 1.3,
      powMult: 2,
      softCap: 28,
      quad: 20
    },
    growth: {
      damagePerLevel: 0.0285,
      attackSpeedEvery: 3,
      attackIntervalMult: 0.966
    },
    // 回复供给与持续回复的全局数值集中于此；单卡层数值仍写在各机缘的层定义里。
    heal: {
      stageHealPct: 0.05,
      sustainPoolGuarantee: 8,
      sustainWeightMult: 2,
      healOrbDropChance: 0.04,
      healOrbValue: 4,
      lowHpRegenThreshold: 0.4,
      lowHpRegenMult: 2
    },
    boons: {
      classWeight: 5,
      ownedWeight: 2.5,
      kindMax: 2,
      baseChoices: 3,
      extraChoice: 4,
      branchesOpen: 2,
      generalPool: 42,
      rerolls: 3,
      pityEvery: 3,
      rarityWeights: { common: 60, rare: 29, epic: 11 }
    }
  };
  function deepFreeze(o) {
    if (!o || typeof o !== 'object' || Object.isFrozen(o)) return o;
    Object.freeze(o);
    for (const v of Object.values(o)) deepFreeze(v);
    return o;
  }
  deepFreeze(BALANCE);

  const CLASS_DATA = {
    sword: {
      name: '青莲剑宗', tag: '剑修', glyph: '剑',
      color: '#9fe8d3', light: '#eafff8', deep: '#2d7a68',
      robe: '#c8ddd1', robeDark: '#284d47', sash: '#b44a3a',
      hp: 100, speed: 101, atk: 12, interval: 0.44, crit: 0.14,
      skill: '万剑归宗', skillGlyph: '剑', skillMax: 9.0
    },
    talisman: {
      name: '玄霜符门', tag: '符修', glyph: '符',
      color: '#a8d4e8', light: '#eefaff', deep: '#416e85',
      robe: '#d6d8c8', robeDark: '#314b5a', sash: '#6e9cc0',
      hp: 110, speed: 90, atk: 18, interval: 0.62, crit: 0.09,
      skill: '霜天冻地', skillGlyph: '霜', skillMax: 9.5
    },
    thunder: {
      name: '神霄雷府', tag: '雷修', glyph: '雷',
      color: '#c4a9f2', light: '#f4ecff', deep: '#6b4a94',
      robe: '#c8bdd8', robeDark: '#3a2c4e', sash: '#d8b06a',
      hp: 88, speed: 98, atk: 20, interval: 0.8, crit: 0.12,
      skill: '九霄雷狱', skillGlyph: '雷', skillMax: 9.5
    }
  };

  const ENEMY_TYPES = {
    inkling: { name: '墨魈', hp: 24, speed: 47, damage: 8, r: 7, xp: 4, color: '#0c1211', accent: '#c24c3c' },
    swift: { name: '风狸', hp: 18, speed: 76, damage: 7, r: 6, xp: 4, color: '#20433c', accent: '#8fd7b8' },
    paper: { name: '纸魅', hp: 30, speed: 35, damage: 7, r: 7, xp: 7, color: '#d8c9a8', accent: '#bb4c3c', ranged: true },
    stone: { name: '石傀', hp: 82, speed: 25, damage: 14, r: 11, xp: 12, color: '#47544e', accent: '#8da77b' },
    monk: { name: '执经僧', hp: 95, speed: 30, damage: 13, r: 10, xp: 16, color: '#a8905f', accent: '#e7c078', shieldFrac: 0.4, shieldReduction: 0.35 },
    scroll: { name: '经卷灵', hp: 34, speed: 42, damage: 8, r: 6, xp: 9, color: '#d8c9a8', accent: '#a88f5a', ranged: true, spread: 3 },
    censer: { name: '香炉傀', hp: 130, speed: 22, damage: 16, r: 12, xp: 18, color: '#5f7064', accent: '#c98a4a', deathBomb: { r: 48, damage: 22, field: 3 } },
    lantern: { name: '引魂灯', hp: 48, speed: 28, damage: 6, r: 8, xp: 12, color: '#2f5f52', accent: '#7fe0b0', support: true },
    drowned: { name: '溺魂', hp: 70, speed: 34, damage: 11, r: 9, xp: 14, color: '#4f6f80', accent: '#a8d4e8', split: 2 },
    courier: { name: '无常差役', hp: 85, speed: 40, damage: 18, r: 8, xp: 16, color: '#41364f', accent: '#d8b06a', charger: true },
    wisp: { name: '怨念', hp: 18, speed: 62, damage: 6, r: 5, xp: 3, color: '#3d5a63', accent: '#a8d4e8' },
    shadow: { name: '心魔影', hp: 150, speed: 58, damage: 14, r: 8, xp: 0, color: '#241d2e', accent: '#b79be9' },
    // 剑冢
    swordSpirit: { name: '剑灵', hp: 55, speed: 95, damage: 12, r: 6, xp: 10, color: '#3f6f86', accent: '#bfe6f2', charger: true },
    swordPuppet: { name: '残剑傀', hp: 160, speed: 26, damage: 16, r: 11, xp: 16, color: '#3d4b56', accent: '#9fc4d6', shieldFrac: 0.5, shieldReduction: 0.4 },
    forgeSlave: { name: '铸剑奴', hp: 220, speed: 20, damage: 20, r: 12, xp: 18, color: '#4a4038', accent: '#e38b58', slam: true },
    tombGuard: { name: '剑冢守卫', hp: 140, speed: 35, damage: 18, r: 10, xp: 16, color: '#35434e', accent: '#a8d4e8', charger: true },
    // 丹霞
    danPuppet: { name: '丹傀', hp: 90, speed: 45, damage: 14, r: 8, xp: 12, color: '#6e3f35', accent: '#e7c078', deathBomb: { r: 40, damage: 18, field: 3 } },
    fireLizard: { name: '地火蜥', hp: 70, speed: 60, damage: 10, r: 7, xp: 10, color: '#7a3a2a', accent: '#ff9a5c', fireTrail: true },
    redMist: { name: '赤霞妖', hp: 60, speed: 30, damage: 12, r: 8, xp: 12, color: '#8a3f4a', accent: '#ffb08a', ranged: true, spread: 3 },
    alchemyBoy: { name: '炼丹童子', hp: 80, speed: 28, damage: 6, r: 8, xp: 14, color: '#5f4a2f', accent: '#f1d59b', support: true },
    boss: { name: '墨山君', hp: 2200, speed: 25, damage: 20, r: 24, xp: 0, color: '#1a2320', accent: '#d45c43', boss: true },
    boss2: { name: '无相僧', hp: 2400, speed: 26, damage: 24, r: 22, xp: 0, color: '#8a6f3e', accent: '#f1d59b', boss: true },
    boss3: { name: '天劫化身', hp: 5200, speed: 25, damage: 34, r: 26, xp: 0, color: '#2a2340', accent: '#b79be9', boss: true },
    boss4: { name: '残剑仙', hp: 3200, speed: 28, damage: 28, r: 24, xp: 0, color: '#2b3b46', accent: '#bfe6f2', boss: true },
    boss5: { name: '丹霞老祖', hp: 4200, speed: 26, damage: 31, r: 25, xp: 0, color: '#4a2323', accent: '#ff9a5c', boss: true }
  };

  const RARITY = {
    common: { label: '凡品', weight: BALANCE.boons.rarityWeights.common },
    rare: { label: '玄品', weight: BALANCE.boons.rarityWeights.rare },
    epic: { label: '秘品', weight: BALANCE.boons.rarityWeights.epic }
  };

  /* 机缘效果原语：每条机缘的三层都由这些小函数组合而成。
     新机制优先用 flag 标记，战斗逻辑按标记触发，避免 200 条机缘各写一套分支。 */
  const FX = {
    dmg: (p, v) => { p.damageMult *= 1 + v; },
    crit: (p, v) => { p.critChance += v; },
    critDmg: (p, v) => { p.critMult += v; },
    atkSpd: (p, v) => { p.attackInterval *= 1 - v; },
    speed: (p, v) => { p.speed *= 1 + v; },
    hp: (p, v) => { p.maxHp += v; p.hp = Math.min(p.maxHp, p.hp + v); },
    regen: (p, v) => { p.regen += v; },
    shield: (p, v) => { p.shieldMax += v; p.shield = Math.min(p.shieldMax, p.shield + v); p.shieldTimer = 6; },
    pickup: (p, v) => { p.pickup *= 1 + v; },
    xp: (p, v) => { p.xpMult += v; },
    skillCd: (p, v) => { p.skillMax *= 1 - v; },
    skillDmg: (p, v) => { p.skillPower *= 1 + v; },
    lifesteal: (p, v) => { p.lifesteal += v; },
    execute: (p, v) => { p.execute += v; },
    pierce: (p, v) => { p.pierce += v; },
    projSpeed: (p, v) => { p.projSpeed *= 1 + v; },
    area: (p, v) => { p.areaMult *= 1 + v; },
    orbit: (p, v) => { p.orbit += v; },
    dashBlast: (p, v) => { p.dashBlast += v; },
    chain: (p, v) => { p.chain += v; },
    burn: (p, v) => { p.burnChance += v; },
    frost: (p, v) => { p.frostOnHit = true; p.frostPower = Math.max(p.frostPower || 0, v); },
    extraShots: (p, v) => { p.extraShots += v; },
    swordRain: (p, v) => { p.swordRain = v; },
    explode: (p, v) => { p.explodeChance += v; },
    frostNova: (p, v) => { p.frostNovaChance += v; },
    formation: (p, v) => { p.formationTimerMax = v; },
    chainJumps: (p, v) => { p.chainJumps += v; },
    chainDamage: (p, v) => { p.chainDamage += v; },
    storm: (p, v) => { p.stormChance += v; },
    thunderBody: (p, v) => { p.damageReduction += v; },
    thorns: (p, v) => { p.thorns += v; },
    burnDps: (p, v) => { p.burnDpsMult += v; },
    shieldRegen: (p, v) => { p.shieldRegen += v; },
    shieldOnKill: (p, v) => { p.shieldOnKill += v; },
    critHeal: (p, v) => { p.critHeal += v; },
    lowHp: (p, v) => { p.lowHpDamage += v; },
    fullHp: (p, v) => { p.fullHpDamage += v; },
    firstHit: (p, v) => { p.firstHitDamage += v; },
    xpShield: (p, v) => { p.xpShield += v; },
    rarityBoost: (p, v) => { p.rarityBoost += v; },
    slowAura: (p, v) => { p.slowAura = Math.max(p.slowAura || 0, v); },
    orbHeal: (p, v) => { p.orbHeal += v; },
    orbShield: (p, v) => { p.orbShield += v; },
    bossDamage: (p, v) => { p.bossDamage += v; },
    killHeal: (p, v) => { p.killHeal += v; },
    heal: (p, v) => { p.hp = Math.min(p.maxHp, p.hp + v); },
    // 血珠：击杀概率掉落可拾取回血物。掉落概率与回复比例分开记录，数值写在机缘层定义里。
    beadDrop: (p, v) => { p.bloodBeadChance = (p.bloodBeadChance || 0) + v; },
    beadHeal: (p, v) => { p.bloodBeadHeal = (p.bloodBeadHeal || 0) + v; },
    bloodVesselBeadChance: (p, v) => { p.bloodVesselBeadChance = v; },
    bloodVesselBeadHeal: (p, v) => { p.bloodVesselBeadHeal = v; },
    bloodBeadShield: (p, v) => { p.bloodBeadShield = v; },
    swordDrinkLeechChance: (p, v) => { p.swordDrinkLeechChance = v; },
    swordDrinkLeechHeal: (p, v) => { p.swordDrinkLeechHeal = v; },
    swordDmg: (p, v) => { p.swordDamageMult *= 1 + v; },
    dashCd: (p, v) => { p.dashCdMax *= 1 - v; },
    invuln: (p, v) => { p.invulnBonus += v; },
    critThunder: (p) => { p.critThunder = true; },
    startOrbit: (p) => { p.orbit += 2; p.capStartOrbit = true; },
    flag: (p, v) => {
      p[v] = true;
      // 一次性数值质变在取得时立即结算，其余质变由战斗逻辑读取标记。
      if (v === 'capShieldBoost') {
        p.shieldMax = Math.round(p.shieldMax * 1.2);
        p.shield = Math.min(p.shieldMax, p.shield + 12);
      } else if (v === 'capTalismanShield' || v === 'capThunderShieldBoost') {
        p.shieldMax += 20;
        p.shield += 20;
      }
    }
  };

  const UPGRADES = [];
  function B(id, name, glyph, kind, rarity, cls, branch, tiers) {
    const max = rarity === 'epic' ? 1 : 3;
    const list = tiers.slice(0, max).map((t, i) => {
      const desc = t[0];
      const fx = t.slice(1);
      return {
        desc,
        // 保留第一层的效果键，供「严格回血机缘」判定使用，避免另维护 id 列表。
        keys: fx.map(([key]) => key),
        apply(p) {
          for (const [key, val] of fx) {
            const fn = FX[key];
            if (fn) fn(p, val);
          }
        },
        ...(max > 1 && i === max - 1 ? { capstone: true } : {})
      };
    });
    UPGRADES.push({
      id, name, glyph, kind, rarity,
      ...(cls ? { classes: [cls] } : {}),
      branch: branch || '',
      max,
      tiers: list
    });
  }

  /* ---------- 通用 · 攻伐（10） ---------- */
  B('edge', '剑意精进', '锋', '攻伐', 'common', null, '', [
    ['所有伤害 <b>+18%</b>', ['dmg', 0.18]],
    ['所有伤害 <b>+36%</b>，暴击率 <b>+3%</b>', ['dmg', 0.18], ['crit', 0.03]],
    ['圆满 · 每第 5 次命中追加一道剑气', ['flag', 'capSwordQi']]
  ]);
  B('blood', '饮血剑心', '噬', '攻伐', 'rare', null, '', [
    ['造成伤害的 <b>2.5%</b> 转化为气血', ['lifesteal', 0.025]],
    ['造成伤害的 <b>5%</b> 转化为气血', ['lifesteal', 0.025]],
    ['圆满 · 暴击额外回复 2% 最大气血', ['flag', 'capCritHeal']]
  ]);
  B('execute', '斩尽杀绝', '斩', '攻伐', 'epic', null, '', [
    ['对气血低于 <b>30%</b> 的妖物伤害 <b>+38%</b>', ['execute', 0.38]]
  ]);
  B('pierceArmor', '破甲', '破', '攻伐', 'common', null, '', [
    ['所有伤害 <b>+8%</b>', ['dmg', 0.08]],
    ['所有伤害 <b>+16%</b>', ['dmg', 0.08]],
    ['圆满 · 对精英与首领伤害 <b>+20%</b>', ['flag', 'capBossDamage']]
  ]);
  B('firstStrike', '先声夺人', '先', '攻伐', 'rare', null, '', [
    ['对满血妖物伤害 <b>+15%</b>', ['fullHp', 0.15]],
    ['对满血妖物伤害 <b>+30%</b>', ['fullHp', 0.15]],
    ['圆满 · 满血妖物首击必定暴击', ['flag', 'capFirstCrit']]
  ]);
  B('lowBurn', '背水', '背', '攻伐', 'rare', null, '', [
    ['气血低于 35% 时伤害 <b>+12%</b>', ['lowHp', 0.12]],
    ['气血低于 35% 时伤害 <b>+24%</b>', ['lowHp', 0.12]],
    ['圆满 · 低血时吸血 <b>+5%</b>', ['flag', 'capLowHpLeech']]
  ]);
  B('critFlow', '锋芒毕露', '芒', '攻伐', 'common', null, '', [
    ['暴击率 <b>+3%</b>', ['crit', 0.03]],
    ['暴击率 <b>+6%</b>，暴击伤害 <b>+10%</b>', ['crit', 0.03], ['critDmg', 0.1]],
    ['圆满 · 暴击时弹射一道连锁雷', ['flag', 'capCritChain']]
  ]);
  B('heavyBlow', '力透纸背', '力', '攻伐', 'common', null, '', [
    ['伤害 <b>+10%</b>，出招间隔 <b>-4%</b>', ['dmg', 0.1], ['atkSpd', 0.04]],
    ['伤害 <b>+20%</b>', ['dmg', 0.1]],
    ['圆满 · 每第 4 次命中造成双倍伤害', ['flag', 'capFourthDouble']]
  ]);
  B('executeMark', '索命印', '索', '攻伐', 'rare', null, '', [
    ['对低血妖物伤害 <b>+10%</b>，暴击率 <b>+2%</b>', ['execute', 0.1], ['crit', 0.02]],
    ['对低血妖物伤害 <b>+20%</b>', ['execute', 0.1]],
    ['圆满 · 击杀刷新闪避', ['flag', 'capDashReset']]
  ]);
  B('bloodMoon', '血月', '月', '攻伐', 'epic', null, '', [
    ['吸血 <b>+3%</b>，所有伤害 <b>+10%</b>', ['lifesteal', 0.03], ['dmg', 0.1]]
  ]);

  /* ---------- 通用 · 身法（10） ---------- */
  B('haste', '疾风诀', '疾', '身法', 'common', null, '', [
    ['出招间隔 <b>-12%</b>，移速 <b>+3%</b>', ['atkSpd', 0.12], ['speed', 0.03]],
    ['出招间隔 <b>-24%</b>，移速 <b>+6%</b>', ['atkSpd', 0.12], ['speed', 0.03]],
    ['圆满 · 每第 6 次攻击额外出手一次', ['flag', 'capDoubleStrike']]
  ]);
  B('step', '踏雪无痕', '行', '身法', 'common', null, '', [
    ['移速 <b>+9%</b>，闪避冷却 <b>-10%</b>', ['speed', 0.09], ['dashCd', 0.1]],
    ['移速 <b>+18%</b>，闪避冷却 <b>-20%</b>', ['speed', 0.09], ['dashCd', 0.1]],
    ['圆满 · 闪避留下伤害残影', ['flag', 'capDashTrail']]
  ]);
  B('dashblast', '惊鸿留影', '鸿', '身法', 'rare', null, '', [
    ['闪避结束震开四周妖物并造成伤害', ['dashBlast', 1]],
    ['震波范围与伤害提升', ['dashBlast', 1]],
    ['圆满 · 闪避震波范围翻倍', ['flag', 'capDashBurst']]
  ]);
  B('windStep', '风行', '风', '身法', 'common', null, '', [
    ['移速 <b>+7%</b>', ['speed', 0.07]],
    ['移速 <b>+14%</b>', ['speed', 0.07]],
    ['圆满 · 移动时获得 5% 闪避', ['flag', 'capMoveDodge']]
  ]);
  B('shadowStep', '影步', '影', '身法', 'rare', null, '', [
    ['闪避冷却 <b>-10%</b>，无敌时间 <b>+0.05s</b>', ['dashCd', 0.1], ['invuln', 0.05]],
    ['闪避冷却 <b>-20%</b>', ['dashCd', 0.1]],
    ['圆满 · 闪避后下一击 <b>+80%</b>', ['flag', 'capDashCounter']]
  ]);
  B('swiftStrike', '迅击', '迅', '身法', 'common', null, '', [
    ['出招间隔 <b>-7%</b>', ['atkSpd', 0.07]],
    ['出招间隔 <b>-14%</b>', ['atkSpd', 0.07]],
    ['圆满 · 击杀后攻速 <b>+20%</b>，持续 3 秒', ['flag', 'capKillHaste']]
  ]);
  B('windOrbit', '风环', '环', '身法', 'rare', null, '', [
    ['移速 <b>+5%</b>，环绕法剑 <b>+1</b>', ['speed', 0.05], ['orbit', 1]],
    ['环绕法剑 <b>+1</b>', ['orbit', 1]],
    ['圆满 · 环绕法剑命中时击退', ['flag', 'capOrbitKnock']]
  ]);
  B('feather', '轻羽', '羽', '身法', 'common', null, '', [
    ['移速 <b>+5%</b>，拾取范围 <b>+10%</b>', ['speed', 0.05], ['pickup', 0.1]],
    ['移速 <b>+10%</b>', ['speed', 0.05]],
    ['圆满 · 拾取修为时短暂加速', ['flag', 'capOrbHaste']]
  ]);
  B('dashMaster', '踏虚', '虚', '身法', 'epic', null, '', [
    ['闪避冷却 <b>-20%</b>，闪避震波 <b>+1</b>', ['dashCd', 0.2], ['dashBlast', 1]]
  ]);
  B('ghostWalk', '游魂步', '游', '身法', 'rare', null, '', [
    ['移速 <b>+6%</b>，无敌时间 <b>+0.1s</b>', ['speed', 0.06], ['invuln', 0.1]],
    ['移速 <b>+12%</b>', ['speed', 0.06]],
    ['圆满 · 受击时闪避冷却清零', ['flag', 'capHurtDash']]
  ]);

  /* ---------- 通用 · 体魄（10） ---------- */
  B('vital', '金刚护体', '御', '体魄', 'common', null, '', [
    ['气血上限 <b>+26</b>，并回复等量气血', ['hp', 26]],
    ['气血上限 <b>+52</b>，并回复等量气血', ['hp', 26]],
    ['圆满 · 气血低于 30% 时获得 30 护盾', ['flag', 'capLowShield']]
  ]);
  B('regen', '春木回生', '生', '体魄', 'rare', null, '', [
    ['每秒回复 <b>0.45</b> 点气血', ['regen', 0.45]],
    ['每秒回复 <b>0.9</b> 点气血', ['regen', 0.45]],
    ['圆满 · 溢出治疗转为护盾', ['flag', 'capOverhealShield']]
  ]);
  B('shield', '玄光罩', '罡', '体魄', 'rare', null, '', [
    ['获得 <b>32</b> 点护盾，脱战后自行恢复', ['shield', 32]],
    ['护盾上限 <b>+32</b>', ['shield', 32]],
    ['圆满 · 护盾破碎时震开四周', ['flag', 'capShieldBurst']]
  ]);
  B('ironSkin', '铁骨', '铁', '体魄', 'common', null, '', [
    ['气血上限 <b>+14</b>，受到伤害 <b>-3%</b>', ['hp', 14], ['thunderBody', 0.03]],
    ['气血上限 <b>+28</b>', ['hp', 14]],
    ['圆满 · 受击反弹伤害', ['flag', 'capThorns']]
  ]);
  B('stoneHeart', '石心', '石', '体魄', 'common', null, '', [
    ['气血上限 <b>+16</b>', ['hp', 16]],
    ['气血上限 <b>+32</b>', ['hp', 16]],
    ['圆满 · 每 10 秒免疫一次伤害', ['flag', 'capPeriodicGuard']]
  ]);
  B('bloodVessel', '血络', '络', '体魄', 'rare', null, '', [
    ['击杀回复 <b>0.6%</b> 最大气血，气血上限 <b>+12</b>', ['killHeal', 0.006], ['hp', 12]],
    ['击杀回复 <b>1.2%</b> 最大气血', ['killHeal', 0.006]],
    ['圆满 · 击杀有 <b>20%</b> 概率掉落血珠（回复 <b>6%</b> 最大气血）', ['bloodVesselBeadChance', 0.2], ['bloodVesselBeadHeal', 0.06]]
  ]);
  B('jadeBone', '玉骨', '玉', '体魄', 'rare', null, '', [
    ['护盾 <b>+18</b>，每秒回复 <b>+0.15</b>', ['shield', 18], ['regen', 0.15]],
    ['护盾 <b>+18</b>', ['shield', 18]],
    ['圆满 · 护盾上限 <b>+20%</b>', ['flag', 'capShieldBoost']]
  ]);
  B('mountainBody', '山岳体', '山', '体魄', 'common', null, '', [
    ['气血上限 <b>+20</b>，移速 <b>-2%</b>', ['hp', 20], ['speed', -0.02]],
    ['气血上限 <b>+40</b>', ['hp', 20]],
    ['圆满 · 低血时减伤 <b>20%</b>', ['flag', 'capLowReduction']]
  ]);
  B('undying', '不灭', '灭', '体魄', 'epic', null, '', [
    ['气血上限 <b>+30</b>，每秒回复 <b>+0.4</b>', ['hp', 30], ['regen', 0.4]]
  ]);
  B('lifeLink', '生机', '机', '体魄', 'common', null, '', [
    ['每秒回复 <b>+0.25</b>', ['regen', 0.25]],
    ['每秒回复 <b>+0.5</b>', ['regen', 0.25]],
    ['圆满 · 治疗光点额外回复 2 点', ['orbHeal', 2]]
  ]);

  /* ---------- 通用 · 术法（10） ---------- */
  B('frost', '寒霜附刃', '霜', '术法', 'rare', null, '', [
    ['攻击使妖物减速 <b>25%</b>，持续 1 秒', ['frost', 0.25]],
    ['减速提升至 <b>35%</b>', ['frost', 0.35]],
    ['圆满 · 冰冻妖物死亡时碎裂', ['flag', 'capFrostShatter']]
  ]);
  B('burn', '焚心符火', '焚', '术法', 'rare', null, '', [
    ['攻击有 <b>18%</b> 几率点燃妖物', ['burn', 0.18]],
    ['点燃几率 <b>+18%</b>', ['burn', 0.18]],
    ['圆满 · 燃烧蔓延至附近妖物', ['flag', 'capBurnSpread']]
  ]);
  B('chain', '雷纹缠身', '雷', '术法', 'rare', null, '', [
    ['每第 <b>5</b> 次攻击引落一道连锁天雷', ['chain', 1]],
    ['连锁天雷 <b>+1</b>', ['chain', 1]],
    ['圆满 · 连锁天雷使目标眩晕', ['flag', 'capChainStun']]
  ]);
  B('orbit', '御剑环身', '御', '术法', 'rare', null, '', [
    ['召来一柄环绕自身的护道法剑', ['orbit', 1]],
    ['再召来一柄护道法剑', ['orbit', 1]],
    ['圆满 · 环绕法剑发射剑气', ['flag', 'capOrbitShot']]
  ]);
  B('frostNova', '霜华爆', '华', '术法', 'common', null, '', [
    ['攻击有 <b>10%</b> 几率引发冰爆', ['frostNova', 0.1]],
    ['冰爆几率 <b>+10%</b>', ['frostNova', 0.1]],
    ['圆满 · 冰爆冻结目标', ['flag', 'capFrostFreeze']]
  ]);
  B('burnField', '火种', '种', '术法', 'common', null, '', [
    ['点燃几率 <b>+8%</b>，燃烧伤害 <b>+20%</b>', ['burn', 0.08], ['burnDps', 0.2]],
    ['点燃几率 <b>+8%</b>', ['burn', 0.08]],
    ['圆满 · 燃烧妖物死亡留下火场', ['flag', 'capBurnField']]
  ]);
  B('chainMaster', '雷引', '引', '术法', 'common', null, '', [
    ['连锁天雷 <b>+1</b>，连锁伤害 <b>+15%</b>', ['chain', 1], ['chainDamage', 0.15]],
    ['连锁天雷 <b>+1</b>', ['chain', 1]],
    ['圆满 · 连锁目标 <b>+2</b>', ['chainJumps', 2]]
  ]);
  B('arcaneEcho', '术回', '回', '术法', 'rare', null, '', [
    ['功法冷却 <b>-8%</b>', ['skillCd', 0.08]],
    ['功法冷却 <b>-16%</b>', ['skillCd', 0.08]],
    ['圆满 · 功法命中额外引爆', ['flag', 'capSkillExplode']]
  ]);
  B('elemental', '五行', '行', '术法', 'epic', null, '', [
    ['点燃 <b>+10%</b>，减速 <b>+20%</b>，连锁 <b>+1</b>', ['burn', 0.1], ['frost', 0.2], ['chain', 1]]
  ]);
  B('void', '虚空', '空', '术法', 'rare', null, '', [
    ['爆炸范围 <b>+12%</b>，飞行速度 <b>+8%</b>', ['area', 0.12], ['projSpeed', 0.08]],
    ['爆炸范围 <b>+24%</b>', ['area', 0.12]],
    ['圆满 · 攻击有 10% 几率爆炸', ['explode', 0.1]]
  ]);

  /* ---------- 通用 · 功法（10） ---------- */
  B('art', '道法自然', '道', '功法', 'epic', null, '', [
    ['功法冷却 <b>-14%</b>，功法伤害 <b>+22%</b>', ['skillCd', 0.14], ['skillDmg', 0.22]]
  ]);
  B('skillHaste', '心诀', '诀', '功法', 'common', null, '', [
    ['功法冷却 <b>-6%</b>', ['skillCd', 0.06]],
    ['功法冷却 <b>-12%</b>', ['skillCd', 0.06]],
    ['圆满 · 功法击杀减少冷却', ['flag', 'capSkillKillCd']]
  ]);
  B('skillPower', '法威', '威', '功法', 'common', null, '', [
    ['功法伤害 <b>+12%</b>', ['skillDmg', 0.12]],
    ['功法伤害 <b>+24%</b>', ['skillDmg', 0.12]],
    ['圆满 · 功法暴击率 <b>+15%</b>', ['flag', 'capSkillCrit']]
  ]);
  B('skillEcho', '回响', '响', '功法', 'rare', null, '', [
    ['功法伤害 <b>+10%</b>，冷却 <b>-4%</b>', ['skillDmg', 0.1], ['skillCd', 0.04]],
    ['功法伤害 <b>+20%</b>', ['skillDmg', 0.1]],
    ['圆满 · 功法额外释放一次', ['flag', 'capSkillDouble']]
  ]);
  B('skillShield', '法盾', '盾', '功法', 'rare', null, '', [
    ['功法冷却 <b>-5%</b>，护盾 <b>+12</b>', ['skillCd', 0.05], ['shield', 12]],
    ['护盾 <b>+12</b>', ['shield', 12]],
    ['圆满 · 释放功法获得护盾', ['flag', 'capSkillShield']]
  ]);
  B('skillBurn', '法火', '火', '功法', 'common', null, '', [
    ['功法伤害 <b>+10%</b>，点燃 <b>+6%</b>', ['skillDmg', 0.1], ['burn', 0.06]],
    ['功法伤害 <b>+20%</b>', ['skillDmg', 0.1]],
    ['圆满 · 功法附加燃烧', ['flag', 'capSkillBurn']]
  ]);
  B('skillFrost', '法霜', '霜', '功法', 'common', null, '', [
    ['功法伤害 <b>+10%</b>，减速 <b>+15%</b>', ['skillDmg', 0.1], ['frost', 0.15]],
    ['功法伤害 <b>+20%</b>', ['skillDmg', 0.1]],
    ['圆满 · 功法冻结目标', ['flag', 'capSkillFreeze']]
  ]);
  B('skillChain', '法雷', '雷', '功法', 'rare', null, '', [
    ['功法伤害 <b>+10%</b>，连锁 <b>+1</b>', ['skillDmg', 0.1], ['chain', 1]],
    ['连锁 <b>+1</b>', ['chain', 1]],
    ['圆满 · 功法引落天雷', ['flag', 'capSkillChain']]
  ]);
  B('daoHeart', '道心', '心', '功法', 'epic', null, '', [
    ['功法冷却 <b>-18%</b>，功法伤害 <b>+30%</b>', ['skillCd', 0.18], ['skillDmg', 0.3]]
  ]);
  B('ritual', '法仪', '仪', '功法', 'common', null, '', [
    ['功法冷却 <b>-5%</b>，修为获取 <b>+5%</b>', ['skillCd', 0.05], ['xp', 0.05]],
    ['功法冷却 <b>-10%</b>', ['skillCd', 0.05]],
    ['圆满 · 功法击杀额外修为', ['flag', 'capSkillXp']]
  ]);

  /* ---------- 通用 · 心法（10） ---------- */
  B('crit', '灵台清明', '目', '心法', 'rare', null, '', [
    ['暴击率 <b>+8%</b>，暴击伤害 <b>+12%</b>', ['crit', 0.08], ['critDmg', 0.12]],
    ['暴击率 <b>+16%</b>，暴击伤害 <b>+24%</b>', ['crit', 0.08], ['critDmg', 0.12]],
    ['圆满 · 暴击回复 <b>0.5%</b> 最大气血', ['critHeal', 0.005]]
  ]);
  B('pickup', '纳灵入怀', '纳', '心法', 'common', null, '', [
    ['拾取范围 <b>+38%</b>，修为获取 <b>+10%</b>', ['pickup', 0.38], ['xp', 0.1]],
    ['拾取范围 <b>+76%</b>，修为获取 <b>+20%</b>', ['pickup', 0.38], ['xp', 0.1]],
    ['圆满 · 拾取修为获得护盾', ['xpShield', 2]]
  ]);
  B('keenEye', '明察', '察', '心法', 'common', null, '', [
    ['暴击率 <b>+3%</b>', ['crit', 0.03]],
    ['暴击率 <b>+6%</b>', ['crit', 0.03]],
    ['圆满 · 暴击额外弹射一道剑气', ['flag', 'capCritEcho']]
  ]);
  B('calmMind', '静心', '静', '心法', 'common', null, '', [
    ['修为获取 <b>+8%</b>', ['xp', 0.08]],
    ['修为获取 <b>+16%</b>', ['xp', 0.08]],
    ['圆满 · 升级时回复 10% 气血', ['flag', 'capLevelHeal']]
  ]);
  B('fortune', '福缘', '福', '心法', 'rare', null, '', [
    ['玄品与秘品权重 <b>+20%</b>', ['rarityBoost', 0.2]],
    ['玄品与秘品权重 <b>+40%</b>', ['rarityBoost', 0.2]],
    ['圆满 · 秘品权重翻倍', ['flag', 'capEpicBoost']]
  ]);
  B('soulPull', '引魂', '魂', '心法', 'rare', null, '', [
    ['拾取范围 <b>+30%</b>，治疗光点 <b>+1</b>', ['pickup', 0.3], ['orbHeal', 1]],
    ['拾取范围 <b>+60%</b>', ['pickup', 0.3]],
    ['圆满 · 修为光点吸引范围翻倍', ['flag', 'capOrbPull']]
  ]);
  B('focus', '专一', '专', '心法', 'common', null, '', [
    ['暴击伤害 <b>+15%</b>', ['critDmg', 0.15]],
    ['暴击伤害 <b>+30%</b>', ['critDmg', 0.15]],
    ['圆满 · 连续暴击伤害递增', ['flag', 'capCritRamp']]
  ]);
  B('insight', '悟性', '悟', '心法', 'rare', null, '', [
    ['修为获取 <b>+10%</b>，功法冷却 <b>-3%</b>', ['xp', 0.1], ['skillCd', 0.03]],
    ['修为获取 <b>+20%</b>', ['xp', 0.1]],
    ['圆满 · 每级获得 1% 伤害', ['flag', 'capLevelDamage']]
  ]);
  B('omniscient', '通玄', '玄', '心法', 'epic', null, '', [
    ['暴击率 <b>+8%</b>，修为获取 <b>+15%</b>', ['crit', 0.08], ['xp', 0.15]]
  ]);
  B('mirror', '明镜', '镜', '心法', 'common', null, '', [
    ['暴击率 <b>+2%</b>，暴击伤害 <b>+10%</b>', ['crit', 0.02], ['critDmg', 0.1]],
    ['暴击率 <b>+4%</b>', ['crit', 0.02]],
    ['圆满 · 暴击时获得 1 点护盾', ['flag', 'capCritShield']]
  ]);

  /* ---------- 通用 · 功能（10） ---------- */
  B('magnet', '聚灵', '聚', '功能', 'common', null, '', [
    ['拾取范围 <b>+25%</b>', ['pickup', 0.25]],
    ['拾取范围 <b>+50%</b>', ['pickup', 0.25]],
    ['圆满 · 自动吸取全屏修为', ['flag', 'capFullMagnet']]
  ]);
  B('swiftLearn', '速悟', '速', '功能', 'common', null, '', [
    ['修为获取 <b>+10%</b>', ['xp', 0.1]],
    ['修为获取 <b>+20%</b>', ['xp', 0.1]],
    ['圆满 · 升级额外获得一次三选一', ['flag', 'capExtraChoice']]
  ]);
  B('relicHunter', '寻宝', '宝', '功能', 'rare', null, '', [
    ['玄品与秘品权重 <b>+15%</b>', ['rarityBoost', 0.15]],
    ['玄品与秘品权重 <b>+30%</b>', ['rarityBoost', 0.15]],
    ['圆满 · 精英必掉遗物', ['flag', 'capEliteRelic']]
  ]);
  B('healer', '医者', '医', '功能', 'common', null, '', [
    ['每秒回复 <b>+0.2</b>，治疗光点 <b>+1</b>', ['regen', 0.2], ['orbHeal', 1]],
    ['每秒回复 <b>+0.4</b>', ['regen', 0.2]],
    ['圆满 · 治疗光点额外回复', ['flag', 'capHealBoost']]
  ]);
  B('guardian', '护法', '护', '功能', 'rare', null, '', [
    ['护盾 <b>+16</b>，护盾恢复 <b>+2/s</b>', ['shield', 16], ['shieldRegen', 2]],
    ['护盾 <b>+16</b>', ['shield', 16]],
    ['圆满 · 护盾破碎免疫 1 秒', ['flag', 'capShieldImmune']]
  ]);
  B('collector', '拾遗', '拾', '功能', 'common', null, '', [
    ['拾取范围 <b>+20%</b>，修为获取 <b>+5%</b>', ['pickup', 0.2], ['xp', 0.05]],
    ['拾取范围 <b>+40%</b>', ['pickup', 0.2]],
    ['圆满 · 拾取时小概率获得遗物', ['flag', 'capOrbRelic']]
  ]);
  B('alchemist', '丹术', '丹', '功能', 'rare', null, '', [
    ['气血上限 <b>+12</b>，每秒回复 <b>+0.2</b>', ['hp', 12], ['regen', 0.2]],
    ['气血上限 <b>+24</b>', ['hp', 12]],
    ['圆满 · 每章开始获得护盾', ['flag', 'capChapterShield']]
  ]);
  B('scout', '探路', '探', '功能', 'common', null, '', [
    ['移速 <b>+4%</b>，拾取范围 <b>+15%</b>', ['speed', 0.04], ['pickup', 0.15]],
    ['移速 <b>+8%</b>', ['speed', 0.04]],
    ['圆满 · 首领出现时获得加速', ['flag', 'capBossHaste']]
  ]);
  B('merchant', '商贾', '商', '功能', 'epic', null, '', [
    ['修为获取 <b>+20%</b>，玄品秘品权重 <b>+25%</b>', ['xp', 0.2], ['rarityBoost', 0.25]]
  ]);
  B('ascetic', '苦修', '修', '功能', 'rare', null, '', [
    ['气血上限 <b>+10</b>，修为获取 <b>+10%</b>', ['hp', 10], ['xp', 0.1]],
    ['气血上限 <b>+20</b>', ['hp', 10]],
    ['圆满 · 受伤后获得修为', ['flag', 'capHurtXp']]
  ]);

  /* ---------- 通用 · 奇遇（10） ---------- */
  B('meteor', '天降', '陨', '奇遇', 'rare', null, '', [
    ['所有伤害 <b>+8%</b>', ['dmg', 0.08]],
    ['所有伤害 <b>+16%</b>', ['dmg', 0.08]],
    ['圆满 · 每 20 秒天降陨石', ['flag', 'capMeteor']]
  ]);
  B('spring', '灵泉', '泉', '奇遇', 'common', null, '', [
    ['每秒回复 <b>+0.3</b>', ['regen', 0.3]],
    ['每秒回复 <b>+0.6</b>', ['regen', 0.3]],
    ['圆满 · 气血低于 <b>40%</b> 时，回血速度翻倍', ['flag', 'capLowHpRegen']]
  ]);
  B('swordTomb', '剑冢遗风', '冢', '奇遇', 'rare', null, '', [
    ['环绕法剑 <b>+1</b>', ['orbit', 1]],
    ['环绕法剑 <b>+1</b>', ['orbit', 1]],
    ['圆满 · 获得 2 柄环绕法剑', ['startOrbit']]
  ]);
  B('thunderPool', '雷池', '池', '奇遇', 'common', null, '', [
    ['连锁天雷 <b>+1</b>', ['chain', 1]],
    ['连锁天雷 <b>+1</b>', ['chain', 1]],
    ['圆满 · 每 30 秒引落天雷', ['flag', 'capPeriodicThunder']]
  ]);
  B('fireCave', '火窟', '窟', '奇遇', 'common', null, '', [
    ['点燃几率 <b>+8%</b>', ['burn', 0.08]],
    ['点燃几率 <b>+16%</b>', ['burn', 0.08]],
    ['圆满 · 每 20 秒火焰新星', ['flag', 'capFireNova']]
  ]);
  B('iceField', '冰原', '冰', '奇遇', 'rare', null, '', [
    ['减速 <b>+20%</b>', ['frost', 0.2]],
    ['减速 <b>+40%</b>', ['frost', 0.2]],
    ['圆满 · 每 20 秒释放冰环', ['flag', 'capIceRing']]
  ]);
  B('windCave', '风穴', '穴', '奇遇', 'common', null, '', [
    ['移速 <b>+5%</b>', ['speed', 0.05]],
    ['移速 <b>+10%</b>', ['speed', 0.05]],
    ['圆满 · 每 20 秒击退周围妖物', ['flag', 'capWindBurst']]
  ]);
  B('starfall', '星陨', '星', '奇遇', 'rare', null, '', [
    ['爆炸范围 <b>+12%</b>', ['area', 0.12]],
    ['爆炸范围 <b>+24%</b>', ['area', 0.12]],
    ['圆满 · 每 25 秒星落', ['flag', 'capStarfall']]
  ]);
  B('ancient', '古缘', '古', '奇遇', 'epic', null, '', [
    ['所有伤害 <b>+12%</b>，气血上限 <b>+20</b>', ['dmg', 0.12], ['hp', 20]]
  ]);
  B('karma', '因果', '因', '奇遇', 'rare', null, '', [
    ['吸血 <b>+1.5%</b>，修为获取 <b>+6%</b>', ['lifesteal', 0.015], ['xp', 0.06]],
    ['吸血 <b>+3%</b>', ['lifesteal', 0.015]],
    ['圆满 · 击杀有概率回复气血', ['flag', 'capKillHealChance']]
  ]);
  B('bloodBead', '血珠', '珠', '奇遇', 'rare', null, '', [
    ['击杀有 <b>15%</b> 概率掉落血珠（回复 <b>5%</b> 最大气血）', ['beadDrop', 0.15], ['beadHeal', 0.05]],
    ['掉落概率提升至 <b>25%</b>', ['beadDrop', 0.10]],
    ['圆满 · 血珠额外给予 <b>8</b> 点护盾', ['bloodBeadShield', 8]]
  ]);

  /* ---------- 剑修 · 飞剑（10） ---------- */
  B('sampleTiered', '试锋', '试', '攻伐', 'common', 'sword', '飞剑', [
    ['所有伤害 <b>+6%</b>', ['dmg', 0.06]],
    ['所有伤害 <b>+12%</b>，暴击率 <b>+4%</b>', ['dmg', 0.06], ['crit', 0.04]],
    ['圆满 · 暴击时额外弹射一道剑气', ['flag', 'sampleCapstone']]
  ]);
  B('fly01', '穿云', '穿', '攻伐', 'common', 'sword', '飞剑', [
    ['伤害 <b>+6%</b>，飞剑速度 <b>+6%</b>', ['dmg', 0.06], ['projSpeed', 0.06]],
    ['伤害 <b>+12%</b>', ['dmg', 0.06]],
    ['圆满 · 飞剑命中后弹射一道剑气', ['flag', 'capSwordEcho']]
  ]);
  B('fly02', '追风', '追', '身法', 'common', 'sword', '飞剑', [
    ['出招间隔 <b>-5%</b>', ['atkSpd', 0.05]],
    ['出招间隔 <b>-10%</b>', ['atkSpd', 0.05]],
    ['圆满 · 飞剑自动追踪妖物', ['flag', 'capSwordHoming']]
  ]);
  B('fly03', '双锋', '双', '攻伐', 'rare', 'sword', '飞剑', [
    ['每次出手额外发射 <b>1</b> 柄飞剑', ['extraShots', 1]],
    ['额外飞剑 <b>+1</b>', ['extraShots', 1]],
    ['圆满 · 每第 3 次攻击三连发', ['flag', 'capTripleShot']]
  ]);
  B('fly04', '破空', '破', '攻伐', 'rare', 'sword', '飞剑', [
    ['贯穿 <b>+1</b>，飞剑速度 <b>+10%</b>', ['pierce', 1], ['projSpeed', 0.1]],
    ['贯穿 <b>+1</b>', ['pierce', 1]],
    ['圆满 · 穿透后的飞剑回返', ['flag', 'capSwordReturn']]
  ]);
  B('fly05', '锐金', '锐', '攻伐', 'common', 'sword', '飞剑', [
    ['暴击率 <b>+3%</b>，伤害 <b>+4%</b>', ['crit', 0.03], ['dmg', 0.04]],
    ['暴击率 <b>+6%</b>', ['crit', 0.03]],
    ['圆满 · 飞剑暴击额外弹射', ['flag', 'capSwordCritEcho']]
  ]);
  B('fly06', '流云', '流', '身法', 'common', 'sword', '飞剑', [
    ['移速 <b>+4%</b>，出招间隔 <b>-4%</b>', ['speed', 0.04], ['atkSpd', 0.04]],
    ['移速 <b>+8%</b>', ['speed', 0.04]],
    ['圆满 · 移动时飞剑伤害 <b>+20%</b>', ['flag', 'capMoveSword']]
  ]);
  B('fly07', '星驰', '星', '攻伐', 'rare', 'sword', '飞剑', [
    ['飞剑速度 <b>+12%</b>', ['projSpeed', 0.12]],
    ['飞剑速度 <b>+24%</b>', ['projSpeed', 0.12]],
    ['圆满 · 飞剑命中生成星芒爆炸', ['flag', 'capSwordExplode']]
  ]);
  B('fly08', '剑雨', '雨', '功法', 'epic', 'sword', '飞剑', [
    ['每 <b>6</b> 秒自动降下一阵剑雨', ['swordRain', 6]]
  ]);
  B('fly09', '万刃', '刃', '攻伐', 'rare', 'sword', '飞剑', [
    ['额外飞剑 <b>+1</b>，速度 <b>+8%</b>', ['extraShots', 1], ['projSpeed', 0.08]],
    ['额外飞剑 <b>+1</b>', ['extraShots', 1]],
    ['圆满 · 每 5 次攻击发射剑雨', ['flag', 'capSwordRain']]
  ]);

  /* ---------- 剑修 · 剑阵（10） ---------- */
  B('array01', '环阵', '环', '术法', 'common', 'sword', '剑阵', [
    ['环绕法剑 <b>+1</b>', ['orbit', 1]],
    ['环绕法剑 <b>+1</b>', ['orbit', 1]],
    ['圆满 · 环绕法剑伤害 <b>+50%</b>', ['flag', 'capOrbitDamage']]
  ]);
  B('array02', '守阵', '守', '体魄', 'common', 'sword', '剑阵', [
    ['环绕法剑 <b>+1</b>，护盾 <b>+8</b>', ['orbit', 1], ['shield', 8]],
    ['环绕法剑 <b>+1</b>', ['orbit', 1]],
    ['圆满 · 环绕法剑格挡子弹', ['flag', 'capOrbitBlock']]
  ]);
  B('array03', '杀阵', '杀', '攻伐', 'rare', 'sword', '剑阵', [
    ['环绕法剑 <b>+1</b>，伤害 <b>+5%</b>', ['orbit', 1], ['dmg', 0.05]],
    ['环绕法剑 <b>+1</b>', ['orbit', 1]],
    ['圆满 · 环绕法剑可以暴击', ['flag', 'capOrbitCrit']]
  ]);
  B('array04', '困阵', '困', '术法', 'rare', 'sword', '剑阵', [
    ['环绕法剑 <b>+1</b>，减速光环 <b>15%</b>', ['orbit', 1], ['slowAura', 0.15]],
    ['环绕法剑 <b>+1</b>', ['orbit', 1]],
    ['圆满 · 环绕法剑命中减速', ['flag', 'capOrbitSlow']]
  ]);
  B('array05', '剑轮', '轮', '术法', 'common', 'sword', '剑阵', [
    ['环绕法剑 <b>+1</b>', ['orbit', 1]],
    ['环绕法剑 <b>+1</b>', ['orbit', 1]],
    ['圆满 · 额外获得 2 柄环绕法剑', ['orbit', 2], ['flag', 'capOrbitBoost']]
  ]);
  B('array06', '阵眼', '眼', '功法', 'common', 'sword', '剑阵', [
    ['环绕法剑 <b>+1</b>，功法冷却 <b>-4%</b>', ['orbit', 1], ['skillCd', 0.04]],
    ['环绕法剑 <b>+1</b>', ['orbit', 1]],
    ['圆满 · 环绕法剑发射飞剑', ['flag', 'capOrbitShot']]
  ]);
  B('array07', '天罗', '罗', '术法', 'rare', 'sword', '剑阵', [
    ['环绕法剑 <b>+1</b>，爆炸范围 <b>+8%</b>', ['orbit', 1], ['area', 0.08]],
    ['环绕法剑 <b>+1</b>', ['orbit', 1]],
    ['圆满 · 环绕法剑命中爆炸', ['flag', 'capOrbitExplode']]
  ]);
  B('array08', '地网', '网', '身法', 'common', 'sword', '剑阵', [
    ['环绕法剑 <b>+1</b>，移速 <b>+3%</b>', ['orbit', 1], ['speed', 0.03]],
    ['环绕法剑 <b>+1</b>', ['orbit', 1]],
    ['圆满 · 环绕法剑命中击退', ['flag', 'capOrbitKnock']]
  ]);
  B('array09', '万剑阵', '万', '术法', 'epic', 'sword', '剑阵', [
    ['环绕法剑 <b>+2</b>，伤害 <b>+8%</b>', ['orbit', 2], ['dmg', 0.08]]
  ]);
  B('array10', '剑域', '域', '体魄', 'rare', 'sword', '剑阵', [
    ['环绕法剑 <b>+1</b>，护盾 <b>+12</b>', ['orbit', 1], ['shield', 12]],
    ['环绕法剑 <b>+1</b>', ['orbit', 1]],
    ['圆满 · 环绕法剑命中回复气血', ['flag', 'capOrbitHeal']]
  ]);

  /* ---------- 剑修 · 剑气（10） ---------- */
  B('pierce', '剑气长虹', '贯', '攻伐', 'rare', 'sword', '剑气', [
    ['飞剑贯穿 <b>+1</b>，飞行速度 <b>+10%</b>', ['pierce', 1], ['projSpeed', 0.1]],
    ['飞剑贯穿 <b>+1</b>', ['pierce', 1]],
    ['圆满 · 穿透飞剑回返', ['flag', 'capSwordReturn']]
  ]);
  B('qi01', '裂空', '裂', '攻伐', 'common', 'sword', '剑气', [
    ['伤害 <b>+6%</b>，暴击率 <b>+2%</b>', ['dmg', 0.06], ['crit', 0.02]],
    ['伤害 <b>+12%</b>', ['dmg', 0.06]],
    ['圆满 · 命中产生剑气', ['flag', 'capSwordQi']]
  ]);
  B('qi02', '断岳', '断', '攻伐', 'common', 'sword', '剑气', [
    ['所有伤害 <b>+8%</b>', ['dmg', 0.08]],
    ['所有伤害 <b>+16%</b>', ['dmg', 0.08]],
    ['圆满 · 对满血目标伤害 <b>+30%</b>', ['firstHit', 0.3]]
  ]);
  B('qi03', '追命', '命', '攻伐', 'rare', 'sword', '剑气', [
    ['暴击率 <b>+4%</b>', ['crit', 0.04]],
    ['暴击率 <b>+8%</b>', ['crit', 0.04]],
    ['圆满 · 暴击弹射剑气', ['flag', 'capCritSword']]
  ]);
  B('qi04', '无形', '无', '攻伐', 'rare', 'sword', '剑气', [
    ['飞剑速度 <b>+10%</b>，贯穿 <b>+1</b>', ['projSpeed', 0.1], ['pierce', 1]],
    ['贯穿 <b>+1</b>', ['pierce', 1]],
    ['圆满 · 飞剑飞行时不会触发接触伤害', ['flag', 'capPhaseSword']]
  ]);
  B('qi05', '斩月', '月', '术法', 'common', 'sword', '剑气', [
    ['爆炸范围 <b>+10%</b>', ['area', 0.1]],
    ['爆炸范围 <b>+20%</b>', ['area', 0.1]],
    ['圆满 · 飞剑命中爆炸', ['flag', 'capSwordExplode']]
  ]);
  B('qi06', '寒芒', '寒', '术法', 'common', 'sword', '剑气', [
    ['减速 <b>+15%</b>，伤害 <b>+4%</b>', ['frost', 0.15], ['dmg', 0.04]],
    ['减速 <b>+30%</b>', ['frost', 0.15]],
    ['圆满 · 飞剑冻结目标', ['flag', 'capSwordFreeze']]
  ]);
  B('qi07', '焚锋', '焚', '术法', 'rare', 'sword', '剑气', [
    ['点燃 <b>+10%</b>，伤害 <b>+4%</b>', ['burn', 0.1], ['dmg', 0.04]],
    ['点燃 <b>+20%</b>', ['burn', 0.1]],
    ['圆满 · 飞剑点燃目标', ['flag', 'capSwordBurn']]
  ]);
  B('qi08', '雷切', '雷', '功法', 'epic', 'sword', '剑气', [
    ['连锁 <b>+1</b>，所有伤害 <b>+8%</b>', ['chain', 1], ['dmg', 0.08]]
  ]);
  B('qi09', '归一', '一', '攻伐', 'rare', 'sword', '剑气', [
    ['伤害 <b>+10%</b>，出招间隔 <b>+3%</b>', ['dmg', 0.1], ['atkSpd', -0.03]],
    ['伤害 <b>+20%</b>', ['dmg', 0.1]],
    ['圆满 · 每第 8 击释放巨型剑气', ['flag', 'capGreatSword']]
  ]);

  /* ---------- 剑修 · 脉内通用（10） ---------- */
  B('swordGen01', '剑心', '心', '攻伐', 'common', 'sword', '', [
    ['伤害 <b>+5%</b>，暴击率 <b>+2%</b>', ['dmg', 0.05], ['crit', 0.02]],
    ['伤害 <b>+10%</b>', ['dmg', 0.05]],
    ['圆满 · 剑修伤害 <b>+10%</b>', ['flag', 'capSwordMastery']]
  ]);
  B('swordDrink', '剑饮', '饮', '体魄', 'rare', 'sword', '', [
    ['击杀回复 <b>0.5%</b> 最大气血，飞剑伤害 <b>+4%</b>', ['killHeal', 0.005], ['swordDmg', 0.04]],
    ['击杀回复 <b>1%</b> 最大气血', ['killHeal', 0.005]],
    ['圆满 · 飞剑命中有 <b>10%</b> 概率回复 <b>0.5%</b> 最大气血', ['swordDrinkLeechChance', 0.1], ['swordDrinkLeechHeal', 0.005]]
  ]);
  B('swordGen03', '剑步', '步', '身法', 'common', 'sword', '', [
    ['移速 <b>+4%</b>，闪避冷却 <b>-4%</b>', ['speed', 0.04], ['dashCd', 0.04]],
    ['移速 <b>+8%</b>', ['speed', 0.04]],
    ['圆满 · 闪避后飞剑伤害 <b>+30%</b>', ['flag', 'capSwordDash']]
  ]);
  B('swordGen04', '剑意', '意', '攻伐', 'rare', 'sword', '', [
    ['伤害 <b>+7%</b>', ['dmg', 0.07]],
    ['伤害 <b>+14%</b>', ['dmg', 0.07]],
    ['圆满 · 击杀叠加剑意', ['flag', 'capSwordKillStack']]
  ]);
  B('swordGen05', '剑胆', '胆', '心法', 'common', 'sword', '', [
    ['暴击率 <b>+3%</b>，气血 <b>+8</b>', ['crit', 0.03], ['hp', 8]],
    ['暴击率 <b>+6%</b>', ['crit', 0.03]],
    ['圆满 · 低血时暴击率 <b>+20%</b>', ['flag', 'capSwordLowCrit']]
  ]);
  B('swordGen06', '剑律', '律', '身法', 'rare', 'sword', '', [
    ['出招间隔 <b>-5%</b>', ['atkSpd', 0.05]],
    ['出招间隔 <b>-10%</b>', ['atkSpd', 0.05]],
    ['圆满 · 连续攻击逐渐加速', ['flag', 'capSwordRamp']]
  ]);
  B('swordGen07', '剑罡', '罡', '体魄', 'common', 'sword', '', [
    ['护盾 <b>+10</b>，伤害 <b>+3%</b>', ['shield', 10], ['dmg', 0.03]],
    ['护盾 <b>+20</b>', ['shield', 10]],
    ['圆满 · 有护盾时伤害 <b>+15%</b>', ['flag', 'capShieldDamage']]
  ]);
  B('swordGen08', '剑魄', '魄', '体魄', 'rare', 'sword', '', [
    ['吸血 <b>+1%</b>，伤害 <b>+4%</b>', ['lifesteal', 0.01], ['dmg', 0.04]],
    ['吸血 <b>+2%</b>', ['lifesteal', 0.01]],
    ['圆满 · 击杀回复剑气', ['flag', 'capSwordKillHeal']]
  ]);
  B('swordGen09', '剑道', '道', '攻伐', 'epic', 'sword', '', [
    ['伤害 <b>+10%</b>，暴击率 <b>+5%</b>', ['dmg', 0.1], ['crit', 0.05]]
  ]);
  B('swordGen10', '剑劫', '劫', '功法', 'rare', 'sword', '', [
    ['伤害 <b>+6%</b>，功法冷却 <b>-4%</b>', ['dmg', 0.06], ['skillCd', 0.04]],
    ['伤害 <b>+12%</b>', ['dmg', 0.06]],
    ['圆满 · 释放功法后飞剑强化', ['flag', 'capSwordSkill']]
  ]);

  /* ---------- 符修 · 爆符（10） ---------- */
  B('boom01', '爆炎', '爆', '术法', 'common', 'talisman', '爆符', [
    ['爆炸范围 <b>+8%</b>，伤害 <b>+4%</b>', ['area', 0.08], ['dmg', 0.04]],
    ['爆炸范围 <b>+16%</b>', ['area', 0.08]],
    ['圆满 · 爆炸留下火场', ['flag', 'capExplodeField']]
  ]);
  B('boom02', '连环', '连', '术法', 'common', 'talisman', '爆符', [
    ['攻击有 <b>8%</b> 几率引发爆炸', ['explode', 0.08]],
    ['爆炸几率 <b>+8%</b>', ['explode', 0.08]],
    ['圆满 · 爆炸可以连锁', ['flag', 'capExplodeChain']]
  ]);
  B('boom03', '震天', '震', '术法', 'rare', 'talisman', '爆符', [
    ['爆炸范围 <b>+12%</b>', ['area', 0.12]],
    ['爆炸范围 <b>+24%</b>', ['area', 0.12]],
    ['圆满 · 爆炸击退妖物', ['flag', 'capExplodeKnock']]
  ]);
  B('boom04', '焚尽', '焚', '术法', 'common', 'talisman', '爆符', [
    ['点燃 <b>+10%</b>，爆炸范围 <b>+6%</b>', ['burn', 0.1], ['area', 0.06]],
    ['点燃 <b>+20%</b>', ['burn', 0.1]],
    ['圆满 · 爆炸点燃目标', ['flag', 'capExplodeBurn']]
  ]);
  B('boom05', '碎星', '碎', '攻伐', 'rare', 'talisman', '爆符', [
    ['暴击率 <b>+3%</b>，爆炸范围 <b>+8%</b>', ['crit', 0.03], ['area', 0.08]],
    ['暴击率 <b>+6%</b>', ['crit', 0.03]],
    ['圆满 · 爆炸可以暴击', ['flag', 'capExplodeCrit']]
  ]);
  B('boom06', '火雨', '雨', '术法', 'common', 'talisman', '爆符', [
    ['爆炸范围 <b>+8%</b>，点燃 <b>+6%</b>', ['area', 0.08], ['burn', 0.06]],
    ['爆炸范围 <b>+16%</b>', ['area', 0.08]],
    ['圆满 · 每 15 秒降下火雨', ['flag', 'capFireRain']]
  ]);
  B('boom07', '熔核', '核', '攻伐', 'rare', 'talisman', '爆符', [
    ['伤害 <b>+6%</b>，爆炸范围 <b>+8%</b>', ['dmg', 0.06], ['area', 0.08]],
    ['伤害 <b>+12%</b>', ['dmg', 0.06]],
    ['圆满 · 爆炸中心造成双倍伤害', ['flag', 'capExplodeCenter']]
  ]);
  B('boom08', '轰雷', '轰', '术法', 'common', 'talisman', '爆符', [
    ['爆炸范围 <b>+8%</b>，连锁 <b>+1</b>', ['area', 0.08], ['chain', 1]],
    ['爆炸范围 <b>+16%</b>', ['area', 0.08]],
    ['圆满 · 爆炸引落天雷', ['flag', 'capExplodeChainLightning']]
  ]);
  B('boom09', '天崩', '崩', '术法', 'epic', 'talisman', '爆符', [
    ['爆炸范围 <b>+18%</b>，伤害 <b>+8%</b>', ['area', 0.18], ['dmg', 0.08]]
  ]);
  B('boom10', '地裂', '裂', '术法', 'rare', 'talisman', '爆符', [
    ['爆炸范围 <b>+10%</b>，减速光环 <b>10%</b>', ['area', 0.1], ['slowAura', 0.1]],
    ['爆炸范围 <b>+20%</b>', ['area', 0.1]],
    ['圆满 · 爆炸减速目标', ['flag', 'capExplodeSlow']]
  ]);

  /* ---------- 符修 · 冰符（10） ---------- */
  B('ice01', '寒霜', '寒', '术法', 'common', 'talisman', '冰符', [
    ['减速 <b>+15%</b>', ['frost', 0.15]],
    ['减速 <b>+30%</b>', ['frost', 0.15]],
    ['圆满 · 冰爆冻结目标', ['flag', 'capFrostFreeze']]
  ]);
  B('ice02', '冰甲', '甲', '体魄', 'common', 'talisman', '冰符', [
    ['护盾 <b>+10</b>，减速 <b>+10%</b>', ['shield', 10], ['frost', 0.1]],
    ['护盾 <b>+20</b>', ['shield', 10]],
    ['圆满 · 护盾破碎释放冰环', ['flag', 'capShieldFrost']]
  ]);
  B('ice03', '霜刃', '刃', '攻伐', 'rare', 'talisman', '冰符', [
    ['减速 <b>+20%</b>，伤害 <b>+4%</b>', ['frost', 0.2], ['dmg', 0.04]],
    ['减速 <b>+40%</b>', ['frost', 0.2]],
    ['圆满 · 冰冻目标受伤 <b>+20%</b>', ['flag', 'capFrostDamage']]
  ]);
  B('ice04', '冰封', '封', '术法', 'rare', 'talisman', '冰符', [
    ['攻击有 <b>12%</b> 几率引发冰爆', ['frostNova', 0.12]],
    ['冰爆几率 <b>+12%</b>', ['frostNova', 0.12]],
    ['圆满 · 冰环范围 <b>+50%</b>', ['flag', 'capFrostNovaBoost']]
  ]);
  B('ice05', '雪落', '雪', '术法', 'common', 'talisman', '冰符', [
    ['减速 <b>+10%</b>，爆炸范围 <b>+6%</b>', ['frost', 0.1], ['area', 0.06]],
    ['减速 <b>+20%</b>', ['frost', 0.1]],
    ['圆满 · 每 20 秒降下暴雪', ['flag', 'capBlizzard']]
  ]);
  B('ice06', '寒心', '心', '体魄', 'common', 'talisman', '冰符', [
    ['减速 <b>+10%</b>，气血 <b>+8</b>', ['frost', 0.1], ['hp', 8]],
    ['减速 <b>+20%</b>', ['frost', 0.1]],
    ['圆满 · 冰冻妖物死亡回复气血', ['flag', 'capFrostHeal']]
  ]);
  B('ice07', '霜甲', '霜', '体魄', 'rare', 'talisman', '冰符', [
    ['护盾 <b>+14</b>，减速 <b>+10%</b>', ['shield', 14], ['frost', 0.1]],
    ['护盾 <b>+28</b>', ['shield', 14]],
    ['圆满 · 受击冰冻攻击者', ['flag', 'capFrostThorns']]
  ]);
  B('ice08', '冰狱', '狱', '术法', 'rare', 'talisman', '冰符', [
    ['冰爆几率 <b>+10%</b>，范围 <b>+8%</b>', ['frostNova', 0.1], ['area', 0.08]],
    ['冰爆几率 <b>+10%</b>', ['frostNova', 0.1]],
    ['圆满 · 冰爆留下持续冰狱', ['flag', 'capFrostField']]
  ]);
  B('ice09', '玄冰', '玄', '术法', 'epic', 'talisman', '冰符', [
    ['减速 <b>+30%</b>，爆炸范围 <b>+12%</b>', ['frost', 0.3], ['area', 0.12]]
  ]);
  B('ice10', '凝霜', '凝', '身法', 'common', 'talisman', '冰符', [
    ['减速 <b>+12%</b>，移速 <b>+3%</b>', ['frost', 0.12], ['speed', 0.03]],
    ['减速 <b>+24%</b>', ['frost', 0.12]],
    ['圆满 · 冰冻目标移速归零', ['flag', 'capFrostStop']]
  ]);

  /* ---------- 符修 · 符阵（10） ---------- */
  B('area', '符阵扩张', '阵', '术法', 'rare', 'talisman', '符阵', [
    ['符箓爆炸范围 <b>+24%</b>', ['area', 0.24]],
    ['符箓爆炸范围 <b>+48%</b>', ['area', 0.24]],
    ['圆满 · 爆炸留下符阵', ['flag', 'capFormationField']]
  ]);
  B('form01', '聚灵阵', '聚', '功能', 'common', 'talisman', '符阵', [
    ['每 <b>8</b> 秒布下聚灵阵', ['formation', 8]],
    ['符阵间隔缩短', ['formation', 7]],
    ['圆满 · 符阵回复气血', ['flag', 'capFormationHeal']]
  ]);
  B('form02', '困阵', '困', '术法', 'common', 'talisman', '符阵', [
    ['每 <b>8</b> 秒布下困阵，减速 <b>10%</b>', ['formation', 8], ['slowAura', 0.1]],
    ['符阵间隔缩短', ['formation', 7]],
    ['圆满 · 符阵大幅减速', ['flag', 'capFormationSlow']]
  ]);
  B('form03', '杀阵', '杀', '攻伐', 'rare', 'talisman', '符阵', [
    ['每 <b>8</b> 秒布下杀阵，伤害 <b>+4%</b>', ['formation', 8], ['dmg', 0.04]],
    ['符阵间隔缩短', ['formation', 7]],
    ['圆满 · 符阵伤害 <b>+50%</b>', ['flag', 'capFormationDamage']]
  ]);
  B('form04', '雷阵', '雷', '术法', 'rare', 'talisman', '符阵', [
    ['每 <b>8</b> 秒布下雷阵，连锁 <b>+1</b>', ['formation', 8], ['chain', 1]],
    ['符阵间隔缩短', ['formation', 7]],
    ['圆满 · 符阵引落天雷', ['flag', 'capFormationChain']]
  ]);
  B('form05', '火阵', '火', '术法', 'common', 'talisman', '符阵', [
    ['每 <b>8</b> 秒布下火阵，点燃 <b>+8%</b>', ['formation', 8], ['burn', 0.08]],
    ['符阵间隔缩短', ['formation', 7]],
    ['圆满 · 符阵点燃目标', ['flag', 'capFormationBurn']]
  ]);
  B('form06', '冰阵', '冰', '术法', 'common', 'talisman', '符阵', [
    ['每 <b>8</b> 秒布下冰阵，减速 <b>+10%</b>', ['formation', 8], ['frost', 0.1]],
    ['符阵间隔缩短', ['formation', 7]],
    ['圆满 · 符阵冻结目标', ['flag', 'capFormationFreeze']]
  ]);
  B('form07', '护阵', '护', '体魄', 'rare', 'talisman', '符阵', [
    ['每 <b>8</b> 秒布下护阵，护盾 <b>+10</b>', ['formation', 8], ['shield', 10]],
    ['符阵间隔缩短', ['formation', 7]],
    ['圆满 · 符阵提供护盾', ['flag', 'capFormationShield']]
  ]);
  B('form08', '万阵', '万', '术法', 'epic', 'talisman', '符阵', [
    ['每 <b>6</b> 秒布下符阵，范围 <b>+10%</b>', ['formation', 6], ['area', 0.1]]
  ]);
  B('form09', '阵心', '心', '功法', 'rare', 'talisman', '符阵', [
    ['每 <b>8</b> 秒布下符阵，功法冷却 <b>-4%</b>', ['formation', 8], ['skillCd', 0.04]],
    ['符阵间隔缩短', ['formation', 7]],
    ['圆满 · 符阵爆炸', ['flag', 'capFormationExplode']]
  ]);

  /* ---------- 符修 · 脉内通用（10） ---------- */
  B('taliGen01', '符心', '心', '攻伐', 'common', 'talisman', '', [
    ['伤害 <b>+5%</b>，爆炸范围 <b>+5%</b>', ['dmg', 0.05], ['area', 0.05]],
    ['伤害 <b>+10%</b>', ['dmg', 0.05]],
    ['圆满 · 符修伤害 <b>+10%</b>', ['flag', 'capTalismanMastery']]
  ]);
  B('taliGen02', '符骨', '骨', '体魄', 'common', 'talisman', '', [
    ['气血 <b>+10</b>，护盾 <b>+8</b>', ['hp', 10], ['shield', 8]],
    ['气血 <b>+20</b>', ['hp', 10]],
    ['圆满 · 符修护盾 <b>+20</b>', ['flag', 'capTalismanShield']]
  ]);
  B('taliGen03', '符步', '步', '身法', 'common', 'talisman', '', [
    ['移速 <b>+4%</b>，闪避冷却 <b>-4%</b>', ['speed', 0.04], ['dashCd', 0.04]],
    ['移速 <b>+8%</b>', ['speed', 0.04]],
    ['圆满 · 闪避后符箓伤害 <b>+30%</b>', ['flag', 'capTalismanDash']]
  ]);
  B('taliGen04', '符意', '意', '攻伐', 'rare', 'talisman', '', [
    ['爆炸范围 <b>+7%</b>', ['area', 0.07]],
    ['爆炸范围 <b>+14%</b>', ['area', 0.07]],
    ['圆满 · 击杀叠加符意', ['flag', 'capTalismanKillStack']]
  ]);
  B('taliGen05', '符胆', '胆', '心法', 'common', 'talisman', '', [
    ['暴击率 <b>+3%</b>，气血 <b>+8</b>', ['crit', 0.03], ['hp', 8]],
    ['暴击率 <b>+6%</b>', ['crit', 0.03]],
    ['圆满 · 低血时爆炸范围 <b>+30%</b>', ['flag', 'capTalismanLowArea']]
  ]);
  B('taliGen06', '符律', '律', '身法', 'rare', 'talisman', '', [
    ['出招间隔 <b>-5%</b>', ['atkSpd', 0.05]],
    ['出招间隔 <b>-10%</b>', ['atkSpd', 0.05]],
    ['圆满 · 连续攻击逐渐加速', ['flag', 'capTalismanRamp']]
  ]);
  B('taliGen07', '符罡', '罡', '体魄', 'common', 'talisman', '', [
    ['护盾 <b>+10</b>，伤害 <b>+3%</b>', ['shield', 10], ['dmg', 0.03]],
    ['护盾 <b>+20</b>', ['shield', 10]],
    ['圆满 · 有护盾时爆炸伤害 <b>+15%</b>', ['flag', 'capShieldDamage']]
  ]);
  B('taliGen08', '符魄', '魄', '体魄', 'rare', 'talisman', '', [
    ['吸血 <b>+1%</b>，爆炸范围 <b>+4%</b>', ['lifesteal', 0.01], ['area', 0.04]],
    ['吸血 <b>+2%</b>', ['lifesteal', 0.01]],
    ['圆满 · 击杀回复符能', ['flag', 'capTalismanKillHeal']]
  ]);
  B('taliGen09', '符道', '道', '术法', 'epic', 'talisman', '', [
    ['爆炸范围 <b>+12%</b>，功法冷却 <b>-8%</b>', ['area', 0.12], ['skillCd', 0.08]]
  ]);
  B('taliGen10', '符劫', '劫', '功法', 'rare', 'talisman', '', [
    ['伤害 <b>+6%</b>，功法冷却 <b>-4%</b>', ['dmg', 0.06], ['skillCd', 0.04]],
    ['伤害 <b>+12%</b>', ['dmg', 0.06]],
    ['圆满 · 释放功法后符箓强化', ['flag', 'capTalismanSkill']]
  ]);

  /* ---------- 雷修 · 雷链（10） ---------- */
  B('chain01', '连锁', '锁', '术法', 'common', 'thunder', '雷链', [
    ['连锁天雷 <b>+1</b>', ['chain', 1]],
    ['连锁天雷 <b>+1</b>', ['chain', 1]],
    ['圆满 · 连锁目标 <b>+2</b>', ['chainJumps', 2]]
  ]);
  B('chain02', '导电', '导', '术法', 'common', 'thunder', '雷链', [
    ['连锁伤害 <b>+15%</b>', ['chainDamage', 0.15]],
    ['连锁伤害 <b>+30%</b>', ['chainDamage', 0.15]],
    ['圆满 · 连锁伤害 <b>+50%</b>', ['flag', 'capChainDamage']]
  ]);
  B('chain03', '雷缚', '缚', '术法', 'rare', 'thunder', '雷链', [
    ['连锁 <b>+1</b>，连锁伤害 <b>+10%</b>', ['chain', 1], ['chainDamage', 0.1]],
    ['连锁 <b>+1</b>', ['chain', 1]],
    ['圆满 · 连锁天雷眩晕目标', ['flag', 'capChainStun']]
  ]);
  B('chain04', '引雷', '引', '攻伐', 'common', 'thunder', '雷链', [
    ['连锁 <b>+1</b>，伤害 <b>+3%</b>', ['chain', 1], ['dmg', 0.03]],
    ['连锁 <b>+1</b>', ['chain', 1]],
    ['圆满 · 连锁天雷可以暴击', ['flag', 'capChainCrit']]
  ]);
  B('chain05', '雷网', '网', '术法', 'rare', 'thunder', '雷链', [
    ['连锁 <b>+1</b>，范围 <b>+6%</b>', ['chain', 1], ['area', 0.06]],
    ['连锁 <b>+1</b>', ['chain', 1]],
    ['圆满 · 连锁范围 <b>+40%</b>', ['flag', 'capChainArea']]
  ]);
  B('chain06', '雷印', '印', '功法', 'common', 'thunder', '雷链', [
    ['连锁 <b>+1</b>，功法冷却 <b>-3%</b>', ['chain', 1], ['skillCd', 0.03]],
    ['连锁 <b>+1</b>', ['chain', 1]],
    ['圆满 · 连锁击杀减少冷却', ['flag', 'capChainCd']]
  ]);
  B('chain07', '雷噬', '噬', '体魄', 'rare', 'thunder', '雷链', [
    ['连锁 <b>+1</b>，吸血 <b>+1%</b>', ['chain', 1], ['lifesteal', 0.01]],
    ['连锁 <b>+1</b>', ['chain', 1]],
    ['圆满 · 连锁命中回复气血', ['flag', 'capChainHeal']]
  ]);
  B('chain08', '雷爆', '爆', '术法', 'common', 'thunder', '雷链', [
    ['连锁 <b>+1</b>，爆炸几率 <b>+6%</b>', ['chain', 1], ['explode', 0.06]],
    ['连锁 <b>+1</b>', ['chain', 1]],
    ['圆满 · 连锁目标爆炸', ['flag', 'capChainExplode']]
  ]);
  B('chain09', '天罚', '罚', '术法', 'epic', 'thunder', '雷链', [
    ['连锁 <b>+2</b>，连锁伤害 <b>+20%</b>', ['chain', 2], ['chainDamage', 0.2]]
  ]);
  B('chain10', '雷劫', '劫', '攻伐', 'rare', 'thunder', '雷链', [
    ['连锁 <b>+1</b>，伤害 <b>+5%</b>', ['chain', 1], ['dmg', 0.05]],
    ['连锁 <b>+1</b>', ['chain', 1]],
    ['圆满 · 连锁击杀刷新闪避', ['flag', 'capChainKillCd']]
  ]);

  /* ---------- 雷修 · 雷暴（10） ---------- */
  B('thundercrit', '惊雷落印', '霆', '功法', 'epic', 'thunder', '雷暴', [
    ['暴击时召来一道 <b>天雷</b> 惩击目标', ['critThunder']]
  ]);
  B('storm01', '雷云', '云', '术法', 'common', 'thunder', '雷暴', [
    ['攻击有 <b>8%</b> 几率引发雷暴', ['storm', 0.08]],
    ['雷暴几率 <b>+8%</b>', ['storm', 0.08]],
    ['圆满 · 雷暴范围 <b>+30%</b>', ['flag', 'capStormArea']]
  ]);
  B('storm02', '落雷', '落', '术法', 'common', 'thunder', '雷暴', [
    ['雷暴几率 <b>+8%</b>，伤害 <b>+3%</b>', ['storm', 0.08], ['dmg', 0.03]],
    ['雷暴几率 <b>+8%</b>', ['storm', 0.08]],
    ['圆满 · 落雷眩晕目标', ['flag', 'capStormStun']]
  ]);
  B('storm03', '雷暴', '暴', '术法', 'rare', 'thunder', '雷暴', [
    ['雷暴几率 <b>+10%</b>', ['storm', 0.1]],
    ['雷暴几率 <b>+20%</b>', ['storm', 0.1]],
    ['圆满 · 雷暴可以连锁', ['flag', 'capStormChain']]
  ]);
  B('storm04', '天雷', '天', '攻伐', 'common', 'thunder', '雷暴', [
    ['雷暴几率 <b>+8%</b>，暴击率 <b>+2%</b>', ['storm', 0.08], ['crit', 0.02]],
    ['雷暴几率 <b>+8%</b>', ['storm', 0.08]],
    ['圆满 · 雷暴可以暴击', ['flag', 'capStormCrit']]
  ]);
  B('storm05', '雷池', '池', '术法', 'rare', 'thunder', '雷暴', [
    ['雷暴几率 <b>+10%</b>，范围 <b>+6%</b>', ['storm', 0.1], ['area', 0.06]],
    ['雷暴几率 <b>+10%</b>', ['storm', 0.1]],
    ['圆满 · 雷暴留下雷池', ['flag', 'capStormField']]
  ]);
  B('storm06', '雷罚', '罚', '功法', 'common', 'thunder', '雷暴', [
    ['雷暴几率 <b>+8%</b>，功法伤害 <b>+5%</b>', ['storm', 0.08], ['skillDmg', 0.05]],
    ['雷暴几率 <b>+8%</b>', ['storm', 0.08]],
    ['圆满 · 雷罚伤害 <b>+50%</b>', ['flag', 'capStormDamage']]
  ]);
  B('storm07', '雷音', '音', '身法', 'rare', 'thunder', '雷暴', [
    ['雷暴几率 <b>+10%</b>，移速 <b>+3%</b>', ['storm', 0.1], ['speed', 0.03]],
    ['雷暴几率 <b>+10%</b>', ['storm', 0.1]],
    ['圆满 · 雷音击退目标', ['flag', 'capStormKnock']]
  ]);
  B('storm08', '九霄', '霄', '术法', 'epic', 'thunder', '雷暴', [
    ['雷暴几率 <b>+20%</b>，范围 <b>+10%</b>', ['storm', 0.2], ['area', 0.1]]
  ]);
  B('storm09', '雷劫', '劫', '术法', 'common', 'thunder', '雷暴', [
    ['雷暴几率 <b>+8%</b>，连锁 <b>+1</b>', ['storm', 0.08], ['chain', 1]],
    ['雷暴几率 <b>+8%</b>', ['storm', 0.08]],
    ['圆满 · 雷劫引落连锁天雷', ['flag', 'capStormChainLightning']]
  ]);

  /* ---------- 雷修 · 雷体（10） ---------- */
  B('body01', '雷身', '身', '体魄', 'common', 'thunder', '雷体', [
    ['减伤 <b>+3%</b>，气血 <b>+8</b>', ['thunderBody', 0.03], ['hp', 8]],
    ['减伤 <b>+6%</b>', ['thunderBody', 0.03]],
    ['圆满 · 受击反弹雷伤', ['flag', 'capThunderThorns']]
  ]);
  B('body02', '雷骨', '骨', '体魄', 'common', 'thunder', '雷体', [
    ['气血 <b>+10</b>，减伤 <b>+2%</b>', ['hp', 10], ['thunderBody', 0.02]],
    ['气血 <b>+20</b>', ['hp', 10]],
    ['圆满 · 雷体提供护盾', ['flag', 'capThunderShield']]
  ]);
  B('body03', '雷血', '血', '体魄', 'rare', 'thunder', '雷体', [
    ['吸血 <b>+1%</b>，减伤 <b>+3%</b>', ['lifesteal', 0.01], ['thunderBody', 0.03]],
    ['吸血 <b>+2%</b>', ['lifesteal', 0.01]],
    ['圆满 · 雷体吸血 <b>+3%</b>', ['flag', 'capThunderLeech']]
  ]);
  B('body04', '雷步', '步', '身法', 'common', 'thunder', '雷体', [
    ['移速 <b>+4%</b>，减伤 <b>+2%</b>', ['speed', 0.04], ['thunderBody', 0.02]],
    ['移速 <b>+8%</b>', ['speed', 0.04]],
    ['圆满 · 雷体闪避', ['flag', 'capThunderDash']]
  ]);
  B('body05', '雷心', '心', '体魄', 'rare', 'thunder', '雷体', [
    ['减伤 <b>+4%</b>，每秒回复 <b>+0.2</b>', ['thunderBody', 0.04], ['regen', 0.2]],
    ['减伤 <b>+8%</b>', ['thunderBody', 0.04]],
    ['圆满 · 雷体持续回血', ['flag', 'capThunderRegen']]
  ]);
  B('body06', '雷甲', '甲', '体魄', 'common', 'thunder', '雷体', [
    ['护盾 <b>+10</b>，减伤 <b>+2%</b>', ['shield', 10], ['thunderBody', 0.02]],
    ['护盾 <b>+20</b>', ['shield', 10]],
    ['圆满 · 护盾破碎释放雷爆', ['flag', 'capThunderShieldBurst']]
  ]);
  B('body07', '雷魂', '魂', '功法', 'rare', 'thunder', '雷体', [
    ['减伤 <b>+4%</b>，功法冷却 <b>-4%</b>', ['thunderBody', 0.04], ['skillCd', 0.04]],
    ['减伤 <b>+8%</b>', ['thunderBody', 0.04]],
    ['圆满 · 雷魂减伤 <b>+10%</b>', ['flag', 'capThunderReduction']]
  ]);
  B('body08', '雷魄', '魄', '体魄', 'common', 'thunder', '雷体', [
    ['气血 <b>+12</b>，减伤 <b>+2%</b>', ['hp', 12], ['thunderBody', 0.02]],
    ['气血 <b>+24</b>', ['hp', 12]],
    ['圆满 · 雷魄护体', ['flag', 'capThunderGuard']]
  ]);
  B('body09', '雷劫体', '劫', '体魄', 'epic', 'thunder', '雷体', [
    ['减伤 <b>+8%</b>，气血 <b>+20</b>', ['thunderBody', 0.08], ['hp', 20]]
  ]);
  B('body10', '雷罡', '罡', '体魄', 'rare', 'thunder', '雷体', [
    ['护盾 <b>+12</b>，反伤 <b>+2</b>', ['shield', 12], ['thorns', 2]],
    ['护盾 <b>+24</b>', ['shield', 12]],
    ['圆满 · 雷罡反伤', ['flag', 'capThorns']]
  ]);

  /* ---------- 雷修 · 脉内通用（10） ---------- */
  B('thunGen01', '雷心', '心', '攻伐', 'common', 'thunder', '', [
    ['伤害 <b>+5%</b>，连锁 <b>+1</b>', ['dmg', 0.05], ['chain', 1]],
    ['伤害 <b>+10%</b>', ['dmg', 0.05]],
    ['圆满 · 雷修伤害 <b>+10%</b>', ['flag', 'capThunderMastery']]
  ]);
  B('thunGen02', '雷骨', '骨', '体魄', 'common', 'thunder', '', [
    ['气血 <b>+10</b>，护盾 <b>+8</b>', ['hp', 10], ['shield', 8]],
    ['气血 <b>+20</b>', ['hp', 10]],
    ['圆满 · 雷修护盾 <b>+20</b>', ['flag', 'capThunderShieldBoost']]
  ]);
  B('thunGen03', '雷步', '步', '身法', 'common', 'thunder', '', [
    ['移速 <b>+4%</b>，闪避冷却 <b>-4%</b>', ['speed', 0.04], ['dashCd', 0.04]],
    ['移速 <b>+8%</b>', ['speed', 0.04]],
    ['圆满 · 闪避后引落雷击', ['flag', 'capThunderDashStrike']]
  ]);
  B('thunGen04', '雷意', '意', '攻伐', 'rare', 'thunder', '', [
    ['连锁 <b>+1</b>，伤害 <b>+3%</b>', ['chain', 1], ['dmg', 0.03]],
    ['连锁 <b>+1</b>', ['chain', 1]],
    ['圆满 · 击杀叠加雷意', ['flag', 'capThunderKillStack']]
  ]);
  B('thunGen05', '雷胆', '胆', '心法', 'common', 'thunder', '', [
    ['暴击率 <b>+3%</b>，气血 <b>+8</b>', ['crit', 0.03], ['hp', 8]],
    ['暴击率 <b>+6%</b>', ['crit', 0.03]],
    ['圆满 · 低血时雷暴几率 <b>+20%</b>', ['flag', 'capThunderLowStorm']]
  ]);
  B('thunGen06', '雷律', '律', '身法', 'rare', 'thunder', '', [
    ['出招间隔 <b>-5%</b>', ['atkSpd', 0.05]],
    ['出招间隔 <b>-10%</b>', ['atkSpd', 0.05]],
    ['圆满 · 连续攻击逐渐加速', ['flag', 'capThunderRamp']]
  ]);
  B('thunGen07', '雷罡', '罡', '体魄', 'common', 'thunder', '', [
    ['护盾 <b>+10</b>，伤害 <b>+3%</b>', ['shield', 10], ['dmg', 0.03]],
    ['护盾 <b>+20</b>', ['shield', 10]],
    ['圆满 · 有护盾时雷伤 <b>+15%</b>', ['flag', 'capShieldDamage']]
  ]);
  B('thunGen08', '雷魄', '魄', '体魄', 'rare', 'thunder', '', [
    ['吸血 <b>+1%</b>，连锁 <b>+1</b>', ['lifesteal', 0.01], ['chain', 1]],
    ['吸血 <b>+2%</b>', ['lifesteal', 0.01]],
    ['圆满 · 击杀回复雷能', ['flag', 'capThunderKillHeal']]
  ]);
  B('thunGen09', '雷道', '道', '功法', 'epic', 'thunder', '', [
    ['伤害 <b>+10%</b>，功法冷却 <b>-10%</b>', ['dmg', 0.1], ['skillCd', 0.1]]
  ]);
  B('thunGen10', '雷劫', '劫', '功法', 'rare', 'thunder', '', [
    ['伤害 <b>+6%</b>，功法冷却 <b>-4%</b>', ['dmg', 0.06], ['skillCd', 0.04]],
    ['伤害 <b>+12%</b>', ['dmg', 0.06]],
    ['圆满 · 释放功法后雷暴强化', ['flag', 'capThunderSkill']]
  ]);

  /* 严格回血机缘：第 1 层就提供实际回复效果的机缘，用于池子保底、权重与验收统计。
     只在圆满层给回复的卡（如背水、灵台清明）不计入。 */
  const SUSTAIN_FX = new Set(['lifesteal', 'regen', 'killHeal', 'orbHeal', 'heal', 'critHeal', 'beadDrop']);
  for (const u of UPGRADES) {
    u.sustain = !!(u.tiers && u.tiers[0] && u.tiers[0].keys && u.tiers[0].keys.some((k) => SUSTAIN_FX.has(k)));
  }

  const RELICS = [
    { id: 'burnSeal', name: '焚天古印', glyph: '焚', kind: '攻伐', desc: '燃烧伤害翻倍；燃烧中的妖物死亡时，将燃烧蔓延至附近一只妖物。', apply(p) { p.relicBurn = true; } },
    { id: 'thunderChisel', name: '雷公凿', glyph: '雷', kind: '攻伐', desc: '每第 <b>8</b> 次命中引落一道连锁天雷。', apply(p) { p.relicChain = true; } },
    { id: 'bloodRing', name: '血玉扳指', glyph: '血', kind: '攻伐', desc: '暴击时回复 <b>2</b> 点气血，并留下一枚可拾取的血珠（回复 4 点）。', apply(p) { p.relicCritHeal = true; } },
    { id: 'warOrder', name: '破军令', glyph: '破', kind: '攻伐', desc: '对精英与首领造成的伤害 <b>+25%</b>。', apply(p) { p.relicBossDamage = true; } },
    { id: 'lifeLamp', name: '续命灯', glyph: '命', kind: '体魄', desc: '每章首次受到致命伤时保留 <b>1</b> 点气血，并获得 2 秒无敌。', apply(p) { p.relicRevive = true; } },
    { id: 'turtleArmor', name: '龟息甲', glyph: '龟', kind: '体魄', desc: '护盾上限 <b>+40</b>，脱战后护盾恢复速度翻倍。', apply(p) { p.shieldMax += 40; p.shield = Math.min(p.shieldMax, p.shield + 40); p.shieldTimer = 6; p.shieldRegenBonus = true; } },
    { id: 'snowBoots', name: '踏雪靴', glyph: '踏', kind: '身法', desc: '闪避冷却 <b>-20%</b>；闪避结束后 1.5 秒内移速 <b>+15%</b>。', apply(p) { p.dashCdMax *= 0.8; p.relicDashSpeed = true; } },
    { id: 'soulBanner', name: '招魂幡', glyph: '幡', kind: '心法', desc: '拾取范围 <b>+60%</b>，修为光点吸附速度 <b>+80%</b>。', apply(p) { p.pickup *= 1.6; p.relicOrbPull = true; } },
    { id: 'wordlessStele', name: '无字碑', glyph: '碑', kind: '体魄', desc: '每进入一个新的境，回复 <b>8%</b> 最大气血。', apply(p) { p.relicStageHeal = true; } },
    { id: 'gourd', name: '聚宝葫芦', glyph: '葫', kind: '心法', desc: '修为获取 <b>+15%</b>，结算道行 <b>+20%</b>。', apply(p) { p.xpMult += 0.15; p.relicDao = true; } },
    { id: 'critChain', name: '回锋佩', glyph: '锋', kind: '攻伐', desc: '暴击时引动剑气，弹射至附近至多 <b>2</b> 只妖物。', apply(p) { p.relicCritChain = true; } },
    { id: 'dashCounter', name: '惊鸿佩', glyph: '鸿', kind: '身法', desc: '闪避后 <b>3</b> 秒内，下一次攻击伤害 <b>+80%</b>。', apply(p) { p.relicDashCounter = true; } },
    { id: 'shieldBurst', name: '碎玉符', glyph: '碎', kind: '体魄', desc: '护盾破碎时震开四周妖物，并造成伤害。', apply(p) { p.relicShieldBurst = true; } },
    { id: 'burnHeal', name: '焚心莲', glyph: '莲', kind: '体魄', desc: '燃烧伤害的 <b>15%</b> 转化为气血。', apply(p) { p.relicBurnHeal = true; } },
    { id: 'chainBoost', name: '紫电环', glyph: '紫', kind: '功法', desc: '连锁天雷跳跃数 <b>+1</b>，连锁伤害 <b>+15%</b>。', apply(p) { p.chainJumps += 1; p.chainDamage += 0.15; p.relicChainBoost = true; } },
    { id: 'lowDamage', name: '残阳剑', glyph: '残', kind: '攻伐', desc: '气血低于 <b>35%</b> 时，伤害 <b>+20%</b>。', apply(p) { p.relicLowDamage = true; } },
    { id: 'killHaste', name: '疾风铃', glyph: '铃', kind: '身法', desc: '击杀妖物后 <b>2.5</b> 秒内攻速提升。', apply(p) { p.relicKillHaste = true; } },
    { id: 'firstHit', name: '开山印', glyph: '开', kind: '攻伐', desc: '对满血妖物的第一击伤害 <b>+25%</b>。', apply(p) { p.relicFirstHit = true; } },
    { id: 'orbShield', name: '护心玉', glyph: '护', kind: '体魄', desc: '每拾取一枚修为光点，获得 <b>3</b> 点护盾。', apply(p) { p.relicOrbShield = true; } },
    { id: 'rarityCharm', name: '玄机签', glyph: '玄', kind: '奇遇', desc: '升重抽卡时，玄品与秘品权重提高。', apply(p) { p.rarityBoost += 0.25; p.relicRarity = true; } }
  ];
  const STARTER_RELICS = ['turtleArmor', 'snowBoots', 'soulBanner'];

  const DIFFICULTIES = {
    tier1: { id: 'tier1', name: '一劫', hp: 1, dmg: 1, dao: 1, desc: '原本的墨境' },
    tier2: { id: 'tier2', name: '二劫', hp: 1.2, dmg: 1.2, dao: 1.5, desc: '妖物气血与伤害 +20%' },
    tier3: { id: 'tier3', name: '三劫', hp: 1.45, dmg: 1.45, dao: 2.2, desc: '妖物气血与伤害 +45%' }
  };
  const UNLOCKS = {
    starter: { id: 'starter', name: '传家宝', cost: 25, desc: '开局可从三件传家宝中择一带入。' },
    tier2: { id: 'tier2', name: '二劫', cost: 45, desc: '解锁二劫难度，需先通关一次。' },
    tier3: { id: 'tier3', name: '三劫', cost: 90, desc: '解锁三劫难度，需先通关二劫。' }
  };

  function defaultMeta() {
    return {
      dao: 0,
      unlocks: { starter: false, tier2: false, tier3: false },
      difficulty: 'tier1',
      best: { chapter: 1, kills: 0, time: 0 },
      clears: 0,
      victories: 0,
      tier2Victories: 0
    };
  }

  function loadMeta() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (raw) {
        const saved = JSON.parse(raw);
        const base = defaultMeta();
        const best = { ...base.best, ...(saved.best || {}) };
        best.chapter = clamp(Math.round(Number(best.chapter) || 1), 1, CHAPTERS.length);
        best.kills = Math.max(0, Math.round(Number(best.kills) || 0));
        best.time = Math.max(0, Number(best.time) || 0);
        return {
          ...base,
          ...saved,
          unlocks: { ...base.unlocks, ...(saved.unlocks || {}) },
          best
        };
      }
    } catch (err) { /* 本地存档不可用时静默降级 */ }
    return defaultMeta();
  }

  let meta = loadMeta();

  function saveMeta() {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(meta)); } catch (err) { /* ignore */ }
  }

  function currentDifficulty() {
    return DIFFICULTIES[meta.difficulty] || DIFFICULTIES.tier1;
  }

  function relicById(id) {
    return RELICS.find((r) => r.id === id) || null;
  }

  /* ============================================================
     STATE
     ============================================================ */
  const game = {
    state: 'title',
    cls: 'sword',
    time: 0,
    level: 1,
    xp: 0,
    xpNext: 26,
    kills: 0,
    player: null,
    enemies: [],
    projectiles: [],
    enemyBullets: [],
    orbs: [],
    particles: [],
    effects: [],
    texts: [],
    decals: [],
    fields: [],
    hazards: [],
    tasks: [],
    weather: [],
    boss: null,
    bossSpawned: false,
    bossDefeated: false,
    pendingWin: 0,
    spawnTimer: 1.2,
    nextElite: 48,
    stageIndex: 0,
    chapterIndex: 0,
    chapterTime: 0,
    chapterCleared: 0,
    chapterKillsStart: 0,
    chapterStats: null,
    eliteTideDone: false,
    bossDefeatedThisChapter: false,
    pendingChapter: 0,
    interlude: null,
    interludeStep: 'root',
    interludeRelics: [],
    interludeUpgrades: [],
    starterRelic: null,
    runDao: 0,
    pendingXp: 0,
    shake: 0,
    shakeX: 0,
    shakeY: 0,
    flash: 0,
    flashColor: '#ffffff',
    hitstop: 0,
    visualTime: 0,
    choices: [],
    muted: false
  };

  let BACKGROUND = null;
  let lastFrame = performance.now();
  let framePaused = false;
  let toastTimeout = null;
  let metaMsgTimer = null;
  let lastRelicSig = '';

  /* ============================================================
     AUDIO
     ============================================================ */
  const AudioFX = {
    ctx: null,
    master: null,
    muted: false,
    init() {
      if (this.ctx) return;
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.22;
      this.master.connect(this.ctx.destination);
    },
    tone(freq, dur, type = 'sine', vol = 0.08, slideTo = null) {
      if (!this.ctx || this.muted) return;
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t);
      if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), t + dur);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(vol, t + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc.connect(gain);
      gain.connect(this.master);
      osc.start(t);
      osc.stop(t + dur + 0.03);
    },
    noise(dur = 0.12, vol = 0.05, filterFreq = 900) {
      if (!this.ctx || this.muted) return;
      const t = this.ctx.currentTime;
      const len = Math.floor(this.ctx.sampleRate * dur);
      const buffer = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
      const src = this.ctx.createBufferSource();
      src.buffer = buffer;
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = filterFreq;
      const gain = this.ctx.createGain();
      gain.gain.value = vol;
      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.master);
      src.start(t);
    },
    cast(cls) {
      if (cls === 'sword') {
        this.tone(720, 0.45, 'sawtooth', 0.035, 240);
        this.tone(1080, 0.5, 'sine', 0.03, 520);
      } else if (cls === 'talisman') {
        this.tone(520, 0.55, 'sine', 0.045, 260);
        this.tone(780, 0.4, 'triangle', 0.025, 300);
      } else {
        this.noise(0.32, 0.09, 1600);
        this.tone(130, 0.45, 'sawtooth', 0.05, 62);
      }
    },
    hurt() {
      this.noise(0.14, 0.08, 440);
      this.tone(160, 0.18, 'triangle', 0.04, 90);
    },
    level() {
      [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => this.tone(f, 0.4, 'sine', 0.035), i * 80));
    },
    boss() {
      this.tone(70, 1.4, 'sawtooth', 0.055, 42);
      this.noise(0.8, 0.04, 240);
    },
    kill() {
      this.tone(220, 0.07, 'triangle', 0.014, 160);
    }
  };

  /* ============================================================
     BACKGROUND
     ============================================================ */
  function makeBackground() {
    const c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    const g = c.getContext('2d');
    g.imageSmoothingEnabled = false;
    const rng = mulberry32(20261202);

    const sky = g.createLinearGradient(0, 0, 0, 92);
    sky.addColorStop(0, '#08100f');
    sky.addColorStop(0.55, '#0d1917');
    sky.addColorStop(1, '#15231f');
    g.fillStyle = sky;
    g.fillRect(0, 0, W, 92);

    const moonGlow = g.createRadialGradient(526, 38, 2, 526, 38, 44);
    moonGlow.addColorStop(0, 'rgba(237, 221, 188, .24)');
    moonGlow.addColorStop(0.32, 'rgba(237, 221, 188, .08)');
    moonGlow.addColorStop(1, 'rgba(237, 221, 188, 0)');
    g.fillStyle = moonGlow;
    g.fillRect(470, 0, 112, 92);
    g.fillStyle = 'rgba(235, 222, 194, .53)';
    g.beginPath();
    g.arc(526, 38, 17, 0, TAU);
    g.fill();
    g.fillStyle = 'rgba(210, 198, 170, .15)';
    g.beginPath();
    g.arc(521, 35, 4, 0, TAU);
    g.arc(532, 43, 3, 0, TAU);
    g.arc(527, 29, 2, 0, TAU);
    g.fill();

    for (let i = 0; i < 30; i++) {
      g.fillStyle = `rgba(232, 223, 201, ${rng() * 0.3 + 0.04})`;
      g.fillRect(Math.floor(rng() * W), Math.floor(rng() * 58), rng() > 0.8 ? 2 : 1, 1);
    }

    const ridge = (base, color, rough, step) => {
      g.fillStyle = color;
      g.beginPath();
      g.moveTo(0, 92);
      for (let x = 0; x <= W + step; x += step) g.lineTo(x, base - rng() * rough);
      g.lineTo(W, 92);
      g.closePath();
      g.fill();
    };
    ridge(72, '#0c1715', 15, 34);
    ridge(82, '#101c19', 10, 22);

    // pagoda silhouette
    g.fillStyle = '#09110f';
    g.fillRect(454, 62, 3, 26);
    g.fillRect(447, 68, 17, 2);
    g.fillRect(445, 74, 21, 2);
    g.fillRect(449, 60, 13, 2);
    g.beginPath();
    g.moveTo(455, 54);
    g.lineTo(462, 64);
    g.lineTo(448, 64);
    g.closePath();
    g.fill();

    // wall
    g.fillStyle = '#0a1412';
    g.fillRect(0, 78, W, 18);
    g.fillStyle = '#15231f';
    for (let x = 0; x < W; x += 16) {
      g.fillRect(x, 80, 15, 2);
      g.fillStyle = x % 32 === 0 ? '#1b2b25' : '#13211d';
      g.fillRect(x + 1, 83, 14, 9);
      g.fillStyle = '#15231f';
    }
    g.fillStyle = 'rgba(216, 176, 106, .14)';
    g.fillRect(0, 80, W, 1);
    g.fillStyle = '#060c0a';
    g.fillRect(0, 94, W, 4);

    const lantern = (x, y) => {
      const glow = g.createRadialGradient(x, y, 2, x, y, 30);
      glow.addColorStop(0, 'rgba(220, 120, 68, .26)');
      glow.addColorStop(1, 'rgba(220, 120, 68, 0)');
      g.fillStyle = glow;
      g.fillRect(x - 30, y - 30, 60, 60);
      g.fillStyle = '#2a1712';
      g.fillRect(x - 1, y - 20, 2, 11);
      g.fillStyle = '#a84531';
      g.fillRect(x - 4, y - 9, 8, 11);
      g.fillStyle = '#d3704d';
      g.fillRect(x - 3, y - 8, 6, 3);
      g.fillStyle = '#3a1d15';
      g.fillRect(x - 5, y - 10, 10, 2);
      g.fillRect(x - 5, y + 2, 10, 2);
      g.fillStyle = '#d8b06a';
      g.fillRect(x - 1, y + 4, 2, 4);
    };
    lantern(87, 41);
    lantern(566, 47);

    // ground
    const ground = g.createLinearGradient(0, 94, 0, H);
    ground.addColorStop(0, '#16231f');
    ground.addColorStop(0.5, '#111e1a');
    ground.addColorStop(1, '#0b1513');
    g.fillStyle = ground;
    g.fillRect(0, 94, W, H - 94);

    const stoneCols = ['#182620', '#16231e', '#1a2923', '#14211c', '#1b2a24'];
    const tileH = 19;
    const tileW = 54;
    for (let row = 0, y = 96; y < H + tileH; row++, y += tileH) {
      const offset = row % 2 ? -tileW / 2 : 0;
      for (let x = offset; x < W + tileW; x += tileW) {
        const px = Math.floor(x + (rng() - 0.5) * 2);
        const py = y;
        g.fillStyle = stoneCols[Math.floor(rng() * stoneCols.length)];
        g.fillRect(px + 1, py + 1, tileW - 2, tileH - 2);
        g.fillStyle = 'rgba(255,255,255,.018)';
        g.fillRect(px + 2, py + 2, tileW - 4, 1);
        g.fillStyle = 'rgba(0,0,0,.16)';
        g.fillRect(px + 1, py + tileH - 3, tileW - 2, 2);
        if (rng() > 0.83) {
          g.fillStyle = 'rgba(0,0,0,.13)';
          g.fillRect(px + 8 + rng() * 30, py + 5 + rng() * 8, 8, 1);
        }
      }
      g.fillStyle = 'rgba(3, 8, 6, .22)';
      g.fillRect(0, y, W, 1);
    }

    for (let i = 0; i < 8; i++) {
      const x = rng() * W;
      const y = 100 + rng() * (H - 100);
      const r = 12 + rng() * 38;
      const stain = g.createRadialGradient(x, y, 0, x, y, r);
      stain.addColorStop(0, 'rgba(4, 9, 7, .18)');
      stain.addColorStop(0.6, 'rgba(4, 9, 7, .08)');
      stain.addColorStop(1, 'rgba(4, 9, 7, 0)');
      g.fillStyle = stain;
      g.fillRect(x - r, y - r, r * 2, r * 2);
    }

    // central formation
    const cx = 320;
    const cy = 207;
    g.save();
    g.translate(cx, cy);
    g.strokeStyle = 'rgba(119, 169, 146, .075)';
    g.lineWidth = 1;
    [112, 103, 72, 62].forEach((r) => {
      g.beginPath();
      g.arc(0, 0, r, 0, TAU);
      g.stroke();
    });
    g.strokeStyle = 'rgba(216, 176, 106, .065)';
    g.beginPath();
    g.arc(0, 0, 94, 0, TAU);
    g.stroke();
    for (let i = 0; i < 8; i++) {
      g.save();
      g.rotate((i / 8) * TAU);
      g.fillStyle = 'rgba(216, 176, 106, .07)';
      g.fillRect(-1, -122, 2, 9);
      g.fillRect(-11, -108, 22, 1);
      g.fillRect(-5, -112, 1, 8);
      g.fillRect(4, -112, 1, 8);
      g.restore();
    }
    g.strokeStyle = 'rgba(119, 169, 146, .04)';
    g.beginPath();
    g.arc(0, 0, 42, 0, TAU);
    g.stroke();
    g.restore();

    for (let i = 0; i < 9; i++) {
      let x = rng() * W;
      let y = 110 + rng() * 230;
      g.strokeStyle = 'rgba(4, 8, 7, .25)';
      g.lineWidth = 1;
      g.beginPath();
      g.moveTo(x, y);
      for (let s = 0; s < 4; s++) {
        x += (rng() - 0.5) * 22;
        y += rng() * 9;
        g.lineTo(x, y);
      }
      g.stroke();
    }

    for (let i = 0; i < 160; i++) {
      const x = Math.floor(rng() * W);
      const y = Math.floor(98 + rng() * 250);
      const t = rng();
      if (t > 0.72) {
        g.fillStyle = 'rgba(83, 119, 88, .15)';
        g.fillRect(x, y, 1 + Math.floor(rng() * 2), 1);
      } else if (t > 0.42) {
        g.fillStyle = 'rgba(0, 0, 0, .17)';
        g.fillRect(x, y, 1, 1);
      }
    }

    function bamboo(x, baseY, h, lean, alpha) {
      g.save();
      g.globalAlpha = alpha;
      g.strokeStyle = '#203a30';
      g.lineWidth = 3;
      g.beginPath();
      g.moveTo(x, baseY);
      g.quadraticCurveTo(x + lean * 0.35, baseY - h * 0.55, x + lean, baseY - h);
      g.stroke();
      g.strokeStyle = 'rgba(126, 178, 146, .18)';
      g.lineWidth = 1;
      g.beginPath();
      g.moveTo(x - 1, baseY);
      g.quadraticCurveTo(x + lean * 0.35 - 1, baseY - h * 0.55, x + lean - 1, baseY - h);
      g.stroke();
      for (let i = 1; i < 6; i++) {
        const t = i / 6;
        const nx = x + lean * t;
        const ny = baseY - h * t;
        g.fillStyle = 'rgba(102, 145, 115, .24)';
        g.fillRect(nx - 2, ny, 4, 1);
        if (i % 2 === 0) {
          const dir = i % 4 === 0 ? 1 : -1;
          g.save();
          g.translate(nx, ny);
          g.rotate(dir * 0.7 + (rng() - 0.5) * 0.5);
          g.fillStyle = 'rgba(52, 91, 70, .4)';
          g.beginPath();
          g.ellipse(dir * 12, 0, 14, 2.2, 0, 0, TAU);
          g.fill();
          g.restore();
        }
      }
      g.restore();
    }
    bamboo(20, 342, 250, 20, 0.65);
    bamboo(46, 350, 208, -12, 0.34);
    bamboo(616, 340, 260, -24, 0.62);
    bamboo(596, 352, 196, 11, 0.3);

    const rock = (x, y, s) => {
      g.fillStyle = '#0b1512';
      g.beginPath();
      g.moveTo(x - s, y + 4);
      g.lineTo(x - s * 0.6, y - s * 0.7);
      g.lineTo(x + s * 0.2, y - s);
      g.lineTo(x + s * 0.9, y - s * 0.2);
      g.lineTo(x + s, y + 4);
      g.closePath();
      g.fill();
      g.fillStyle = 'rgba(117, 144, 118, .12)';
      g.fillRect(x - s * 0.5, y - s * 0.45, s * 0.6, 1);
      g.fillRect(x + s * 0.1, y - s * 0.15, s * 0.4, 1);
    };
    rock(58, 323, 20);
    rock(595, 330, 17);
    rock(106, 347, 11);

    const shadow = g.createLinearGradient(0, 94, 0, 120);
    shadow.addColorStop(0, 'rgba(0,0,0,.32)');
    shadow.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = shadow;
    g.fillRect(0, 94, W, 26);
    return c;
  }

  const THEME_PALETTES = {
    moshan: {
      grade: 'rgb(150, 196, 186)',
      weather: {
        speed: [10, 26], drift: [-14, 6], alpha: [0.10, 0.30], rise: false, sway: 0,
        colors: ['rgba(176, 210, 198,', 'rgba(120, 158, 148,', 'rgba(214, 207, 181,']
      }
    },
    gucha: {
      grade: 'rgb(214, 190, 140)',
      weather: {
        speed: [5, 14], drift: [-6, 10], alpha: [0.08, 0.24], rise: false, sway: 2,
        colors: ['rgba(236, 214, 168,', 'rgba(196, 158, 96,', 'rgba(150, 132, 104,']
      }
    },
    jianzhong: {
      grade: 'rgb(150, 186, 208)',
      weather: {
        speed: [16, 34], drift: [-20, 4], alpha: [0.10, 0.30], rise: false, sway: 1,
        colors: ['rgba(196, 228, 240,', 'rgba(130, 172, 196,', 'rgba(216, 224, 230,']
      }
    },
    danxia: {
      grade: 'rgb(226, 150, 118)',
      weather: {
        speed: [8, 20], drift: [-8, 12], alpha: [0.10, 0.32], rise: true, sway: 3,
        colors: ['rgba(255, 168, 96,', 'rgba(226, 104, 66,', 'rgba(248, 208, 140,']
      }
    },
    huangquan: {
      grade: 'rgb(168, 146, 204)',
      weather: {
        speed: [4, 12], drift: [-10, 8], alpha: [0.08, 0.26], rise: true, sway: 4,
        colors: ['rgba(186, 166, 232,', 'rgba(120, 196, 186,', 'rgba(214, 196, 226,']
      }
    }
  };

  let BASE_BACKGROUND = null;
  const STAGE_BG_CACHE = new Map();

  function drawStageDecor(g, theme, stage, rng) {
    const groundTop = 96;
    const edgeL = ARENA.l;
    const edgeR = ARENA.r;

    if (theme === 'moshan') {
      // 墨竹：越往后越密
      const stalks = 3 + stage;
      for (let i = 0; i < stalks; i++) {
        const side = i % 2 ? 1 : -1;
        const x = side < 0 ? edgeL - 12 + rng() * 18 : edgeR + 12 - rng() * 18;
        const h = 52 + rng() * 70;
        g.strokeStyle = `rgba(18, 40, 34, ${0.55 + rng() * 0.25})`;
        g.lineWidth = 2;
        g.beginPath();
        g.moveTo(x, groundTop + 18);
        g.lineTo(x + side * 3, groundTop + 18 - h);
        g.stroke();
        for (let k = 0; k < 4; k++) {
          const y = groundTop + 14 - (h / 4) * (k + 1);
          g.strokeStyle = 'rgba(24, 48, 40, .5)';
          g.beginPath();
          g.moveTo(x + side * 1, y);
          g.lineTo(x - side * (10 + rng() * 12), y - 6 - rng() * 8);
          g.stroke();
          g.fillStyle = 'rgba(28, 56, 46, .45)';
          g.fillRect(x - side * (10 + rng() * 10), y - 9 - rng() * 6, 5, 2);
        }
      }
      if (stage >= 3) {
        g.fillStyle = 'rgba(8, 20, 18, .72)';
        g.beginPath();
        g.moveTo(W * 0.2, groundTop);
        g.lineTo(W * 0.34, groundTop - 34 - stage * 4);
        g.lineTo(W * 0.46, groundTop);
        g.closePath();
        g.fill();
        g.beginPath();
        g.moveTo(W * 0.62, groundTop);
        g.lineTo(W * 0.76, groundTop - 26 - stage * 3);
        g.lineTo(W * 0.9, groundTop);
        g.closePath();
        g.fill();
      }
      for (let i = 0; i < 6 + stage * 2; i++) {
        const x = edgeL + rng() * (edgeR - edgeL);
        const y = groundTop + 30 + rng() * 190;
        g.fillStyle = 'rgba(4, 12, 10, .20)';
        g.beginPath();
        g.ellipse(x, y, 4 + rng() * 9, 1.4 + rng() * 2, rng() * TAU, 0, TAU);
        g.fill();
      }
    } else if (theme === 'gucha') {
      // 古刹立柱与檐角
      for (let i = 0; i < 2; i++) {
        const x = i ? edgeR + 8 : edgeL - 8;
        g.fillStyle = 'rgba(40, 30, 18, .78)';
        g.fillRect(x - 7, groundTop + 6, 14, 206);
        g.fillStyle = 'rgba(96, 74, 42, .55)';
        g.fillRect(x - 5, groundTop + 8, 3, 202);
        g.fillStyle = 'rgba(120, 92, 52, .40)';
        g.fillRect(x + 2, groundTop + 8, 2, 202);
        for (let k = 0; k < 5; k++) {
          g.fillStyle = 'rgba(28, 20, 12, .6)';
          g.fillRect(x - 8, groundTop + 20 + k * 40, 16, 2);
        }
        // 檐
        g.fillStyle = 'rgba(24, 18, 10, .82)';
        g.beginPath();
        g.moveTo(x - 22, groundTop + 4);
        g.lineTo(x, groundTop - 10);
        g.lineTo(x + 22, groundTop + 4);
        g.closePath();
        g.fill();
      }
      const lanternCount = 2 + Math.min(3, stage);
      for (let i = 0; i < lanternCount; i++) {
        const x = edgeL + 24 + rng() * (edgeR - edgeL - 48);
        const y = groundTop + 16 + rng() * 22;
        const glow = g.createRadialGradient(x, y, 1, x, y, 18);
        glow.addColorStop(0, 'rgba(240, 190, 100, .30)');
        glow.addColorStop(1, 'rgba(240, 190, 100, 0)');
        g.fillStyle = glow;
        g.fillRect(x - 18, y - 18, 36, 36);
        g.fillStyle = 'rgba(150, 72, 44, .8)';
        g.fillRect(x - 2, y - 4, 4, 6);
        g.fillStyle = 'rgba(248, 214, 150, .7)';
        g.fillRect(x - 1, y - 3, 2, 2);
      }
      if (stage >= 2) {
        // 铜钟
        const x = W / 2;
        g.fillStyle = 'rgba(58, 44, 24, .8)';
        g.beginPath();
        g.moveTo(x - 16, groundTop + 6);
        g.quadraticCurveTo(x - 18, groundTop - 22, x - 6, groundTop - 28);
        g.lineTo(x + 6, groundTop - 28);
        g.quadraticCurveTo(x + 18, groundTop - 22, x + 16, groundTop + 6);
        g.closePath();
        g.fill();
        g.fillStyle = 'rgba(120, 92, 48, .55)';
        g.fillRect(x - 12, groundTop - 18, 24, 2);
        g.fillRect(x - 14, groundTop - 8, 28, 2);
      }
      if (stage >= 4) {
        g.fillStyle = 'rgba(10, 8, 6, .65)';
        for (let i = 0; i < 3; i++) {
          const x = W * 0.5 + (i - 1) * 46;
          g.fillRect(x - 1, groundTop - 44 + i * 6, 2, 34);
          g.beginPath();
          g.ellipse(x, groundTop - 46 + i * 6, 12, 3, 0, 0, TAU);
          g.fill();
        }
      }
    } else if (theme === 'jianzhong') {
      // 断剑与剑冢
      const blades = 5 + stage * 3;
      for (let i = 0; i < blades; i++) {
        const x = edgeL + 6 + rng() * (edgeR - edgeL - 12);
        const y = groundTop + 26 + rng() * 190;
        const len = 12 + rng() * 26;
        const tilt = (rng() - 0.5) * 0.7;
        g.save();
        g.translate(x, y);
        g.rotate(tilt);
        g.strokeStyle = `rgba(126, 168, 188, ${0.30 + rng() * 0.25})`;
        g.lineWidth = 1.2;
        g.beginPath();
        g.moveTo(0, 0);
        g.lineTo(0, -len);
        g.stroke();
        g.fillStyle = 'rgba(70, 96, 110, .55)';
        g.fillRect(-2.5, -len + 2, 5, 2);
        g.fillStyle = 'rgba(40, 52, 60, .7)';
        g.fillRect(-4, 0, 8, 2);
        g.restore();
      }
      if (stage >= 2) {
        const glow = g.createRadialGradient(W * 0.5, groundTop + 60, 4, W * 0.5, groundTop + 60, 74);
        glow.addColorStop(0, 'rgba(240, 140, 70, .20)');
        glow.addColorStop(1, 'rgba(240, 140, 70, 0)');
        g.fillStyle = glow;
        g.fillRect(W * 0.5 - 80, groundTop - 20, 160, 170);
      }
      if (stage >= 4) {
        g.fillStyle = 'rgba(30, 42, 52, .85)';
        g.fillRect(W * 0.5 - 3, groundTop + 8, 6, 54);
        g.beginPath();
        g.moveTo(W * 0.5, groundTop - 12);
        g.lineTo(W * 0.5 + 5, groundTop + 10);
        g.lineTo(W * 0.5, groundTop + 22);
        g.lineTo(W * 0.5 - 5, groundTop + 10);
        g.closePath();
        g.fill();
        g.fillStyle = 'rgba(150, 200, 220, .25)';
        g.fillRect(W * 0.5 - 1, groundTop - 6, 2, 24);
      }
    } else if (theme === 'danxia') {
      // 赤壁与地火裂口
      g.fillStyle = 'rgba(78, 26, 20, .55)';
      g.beginPath();
      g.moveTo(0, groundTop + 34);
      for (let x = 0; x <= W; x += 30) g.lineTo(x, groundTop + 24 + rng() * 20);
      g.lineTo(W, groundTop);
      g.lineTo(0, groundTop);
      g.closePath();
      g.fill();
      const cracks = 2 + stage;
      for (let i = 0; i < cracks; i++) {
        let x = edgeL + rng() * (edgeR - edgeL);
        let y = groundTop + 40 + rng() * 170;
        g.strokeStyle = `rgba(255, 122, 62, ${0.20 + rng() * 0.18})`;
        g.lineWidth = 1.4;
        g.beginPath();
        g.moveTo(x, y);
        for (let k = 0; k < 4; k++) {
          x += (rng() - 0.5) * 34;
          y += (rng() - 0.3) * 22;
          g.lineTo(x, y);
        }
        g.stroke();
        const glow = g.createRadialGradient(x, y, 2, x, y, 22);
        glow.addColorStop(0, 'rgba(255, 130, 60, .16)');
        glow.addColorStop(1, 'rgba(255, 130, 60, 0)');
        g.fillStyle = glow;
        g.fillRect(x - 22, y - 22, 44, 44);
      }
      if (stage >= 3) {
        // 丹炉
        g.fillStyle = 'rgba(52, 26, 18, .82)';
        g.beginPath();
        g.ellipse(W * 0.5, groundTop + 34, 22, 8, 0, 0, TAU);
        g.fill();
        g.fillRect(W * 0.5 - 16, groundTop + 4, 32, 30);
        g.beginPath();
        g.ellipse(W * 0.5, groundTop + 4, 16, 5, 0, 0, TAU);
        g.fill();
        g.fillStyle = 'rgba(255, 150, 80, .35)';
        g.fillRect(W * 0.5 - 10, groundTop + 14, 20, 3);
      }
    } else if (theme === 'huangquan') {
      // 忘川与鬼火
      g.fillStyle = 'rgba(26, 22, 44, .55)';
      g.beginPath();
      g.moveTo(0, H);
      g.lineTo(0, groundTop + 118);
      g.quadraticCurveTo(W * 0.35, groundTop + 96, W * 0.55, groundTop + 122);
      g.quadraticCurveTo(W * 0.78, groundTop + 146, W, groundTop + 112);
      g.lineTo(W, H);
      g.closePath();
      g.fill();
      g.strokeStyle = 'rgba(140, 190, 190, .12)';
      g.lineWidth = 1;
      for (let i = 0; i < 3; i++) {
        g.beginPath();
        g.moveTo(0, groundTop + 136 + i * 14);
        g.quadraticCurveTo(W * 0.4, groundTop + 118 + i * 14, W, groundTop + 130 + i * 14);
        g.stroke();
      }
      const wisps = 3 + stage * 2;
      for (let i = 0; i < wisps; i++) {
        const x = edgeL + 10 + rng() * (edgeR - edgeL - 20);
        const y = groundTop + 34 + rng() * 160;
        const glow = g.createRadialGradient(x, y, 1, x, y, 16);
        const teal = rng() > 0.5;
        glow.addColorStop(0, teal ? 'rgba(120, 220, 200, .28)' : 'rgba(170, 140, 230, .26)');
        glow.addColorStop(1, 'rgba(120, 180, 180, 0)');
        g.fillStyle = glow;
        g.fillRect(x - 16, y - 16, 32, 32);
        g.fillStyle = teal ? 'rgba(180, 255, 240, .55)' : 'rgba(214, 190, 255, .5)';
        g.fillRect(x, y, 1, 1);
      }
      if (stage >= 2) {
        // 奈何桥
        g.strokeStyle = 'rgba(60, 52, 84, .75)';
        g.lineWidth = 4;
        g.beginPath();
        g.moveTo(W * 0.2, groundTop + 120);
        g.quadraticCurveTo(W * 0.5, groundTop + 84, W * 0.8, groundTop + 120);
        g.stroke();
        g.strokeStyle = 'rgba(120, 108, 150, .35)';
        g.lineWidth = 1;
        g.beginPath();
        g.moveTo(W * 0.22, groundTop + 116);
        g.quadraticCurveTo(W * 0.5, groundTop + 82, W * 0.78, groundTop + 116);
        g.stroke();
      }
    }
  }

  function getStageBackground(chapterIndex, stageIndex) {
    const key = `${chapterIndex}:${stageIndex}`;
    const cached = STAGE_BG_CACHE.get(key);
    if (cached) return cached;
    if (!BASE_BACKGROUND) BASE_BACKGROUND = makeBackground();
    const c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    const g = c.getContext('2d');
    g.imageSmoothingEnabled = false;
    g.drawImage(BASE_BACKGROUND, 0, 0);

    const chapter = CHAPTERS[chapterIndex] || CHAPTERS[0];
    const stage = clamp(stageIndex, 0, 4);
    const pal = THEME_PALETTES[chapter.theme] || THEME_PALETTES.moshan;
    const rng = mulberry32(47000 + chapterIndex * 977 + stage * 131);

    g.save();
    g.globalCompositeOperation = 'multiply';
    g.globalAlpha = 0.52 + stage * 0.05;
    g.fillStyle = pal.grade;
    g.fillRect(0, 0, W, H);
    g.restore();

    const shade = g.createLinearGradient(0, 0, 0, H);
    shade.addColorStop(0, `rgba(0,0,0,${0.08 + stage * 0.035})`);
    shade.addColorStop(0.55, `rgba(0,0,0,${0.03 + stage * 0.025})`);
    shade.addColorStop(1, `rgba(0,0,0,${0.14 + stage * 0.04})`);
    g.fillStyle = shade;
    g.fillRect(0, 0, W, H);

    drawStageDecor(g, chapter.theme, stage, rng);

    // 场景边界：越深越亮的一道墨线，强化“换境”感知
    g.fillStyle = `rgba(216, 176, 106, ${0.05 + stage * 0.012})`;
    g.fillRect(ARENA.l - 2, ARENA.t - 2, ARENA.r - ARENA.l + 4, 1);
    g.fillRect(ARENA.l - 2, ARENA.b + 1, ARENA.r - ARENA.l + 4, 1);

    STAGE_BG_CACHE.set(key, c);
    return c;
  }

  function buildWeather(theme, stageIndex) {
    const pal = (THEME_PALETTES[theme] || THEME_PALETTES.moshan).weather;
    const stage = clamp(stageIndex || 0, 0, 4);
    game.weather = [];
    const count = 30 + stage * 4;
    for (let i = 0; i < count; i++) {
      game.weather.push({
        x: rand(0, W),
        y: rand(0, H),
        speed: rand(pal.speed[0], pal.speed[1]),
        drift: rand(pal.drift[0], pal.drift[1]),
        size: Math.random() > 0.82 ? 2 : 1,
        phase: rand(0, TAU),
        alpha: rand(pal.alpha[0], pal.alpha[1]),
        color: pal.colors[Math.floor(Math.random() * pal.colors.length)],
        rise: !!pal.rise,
        sway: pal.sway || 0
      });
    }
  }

  /* ============================================================
     PLAYER / RUN
     ============================================================ */
  function makePlayer(clsKey) {
    const d = CLASS_DATA[clsKey];
    return {
      cls: clsKey, x: W / 2, y: 202, r: 7,
      hp: d.hp, maxHp: d.hp, speed: d.speed, baseSpeed: d.speed,
      atk: d.atk, attackInterval: d.interval, baseAttackInterval: d.interval,
      critChance: d.crit, critMult: 1.8, damageMult: 1, swordDamageMult: 1, areaMult: 1,
      pickup: 58, xpMult: 1, atkTimer: 0.3, attackCount: 0,
      facing: 1, moveX: 0, moveY: 0, walkT: 0,
      dashCd: 0, dashCdMax: 1.1, dashTime: 0, dashX: 1, dashY: 0,
      dashBlast: 0, dashBlastPending: 0, invuln: 1.2,
      regen: 0, lifesteal: 0, execute: 0,
      frostOnHit: false, burnChance: 0, chain: 0, orbit: 0, orbitAngle: 0,
      pierce: 0, projSpeed: 330,
      skillCd: 0, skillMax: d.skillMax, skillPower: 1,
      shield: 0, shieldMax: 0, shieldTimer: 0,
      relics: [], relicIds: new Set(),
      relicBurn: false, relicChain: false, relicCritHeal: false, relicBossDamage: false,
      relicRevive: false, relicReviveUsed: false, shieldRegenBonus: false,
      relicDashSpeed: false, speedBoostT: 0, relicOrbPull: false, relicStageHeal: false, relicDao: false,
      hitCount: 0,
      critThunder: false, sampleCapstone: false, taken: {}, upgradeCount: 0, lastHurt: 0,
      // 本局机缘池：只开两条支脉 + 本脉通用 + 随机通用；重掷与保底按局重置。
      boonPool: null, openBranches: [], boonPity: 0, rerolls: BALANCE.boons.rerolls,
      // 200 条机缘共用的数值字段；capX 类质变标记在触发时动态写入，未写入即为 falsy。
      extraShots: 0, explodeChance: 0, frostNovaChance: 0, formationTimerMax: 0,
      chainJumps: 0, chainDamage: 0, stormChance: 0, damageReduction: 0, thorns: 0,
      burnDpsMult: 1, shieldRegen: 0, shieldOnKill: 0, critHeal: 0, lowHpDamage: 0,
      fullHpDamage: 0, firstHitDamage: 0, xpShield: 0, rarityBoost: 0, slowAura: 0,
      orbHeal: 0, orbShield: 0, bossDamage: 0, killHeal: 0, invulnBonus: 0,
      bloodBeadChance: 0, bloodBeadHeal: 0,
      bloodVesselBeadChance: 0, bloodVesselBeadHeal: 0, bloodBeadShield: 0,
      swordDrinkLeechChance: 0, swordDrinkLeechHeal: 0,
      frostPower: 0, swordRain: 0, hasteT: 0, counterT: 0, critRamp: 0, orbRelicCd: 0,
      swordRainTimer: 0, formationTimer: 0, meteorTimer: 20, thunderTimer: 30,
      fireNovaTimer: 20, iceRingTimer: 20, windTimer: 20, starfallTimer: 25,
      periodicGuardTimer: 10,
      swordDashT: 0, talismanDashT: 0, swordSkillT: 0, talismanSkillT: 0, thunderSkillT: 0,
      swordKillStack: 0, talismanKillStack: 0, thunderKillStack: 0,
      lastSkillAt: -99, skillEchoing: false
    };
  }

  function shuffled(list) {
    const out = list.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = out[i];
      out[i] = out[j];
      out[j] = tmp;
    }
    return out;
  }

  // 每局只开本脉两条支脉：支脉 20 + 本脉通用 10 + 通用随机 42 = 72 条。
  // 收窄池子让第一条主构筑在第一章末成型，避免 200 条机缘把成长稀释掉。
  function selectRunBoons(p) {
    if (!p) return null;
    const classBoons = UPGRADES.filter((u) => u.classes && u.classes.includes(p.cls));
    const branches = [...new Set(classBoons.filter((u) => u.branch).map((u) => u.branch))];
    const openBranches = shuffled(branches).slice(0, BALANCE.boons.branchesOpen);
    const classPool = classBoons.filter((u) => !u.branch || openBranches.includes(u.branch));
    const universal = UPGRADES.filter((u) => !u.classes || !u.classes.length);
    let generalPool = shuffled(universal).slice(0, BALANCE.boons.generalPool);
    // 回复供给保底：通用池至少含 N 条严格回血机缘，不足则从池外补、从池内非回血卡换掉。
    const sustainCount = generalPool.filter((u) => u.sustain).length;
    const sustainNeed = BALANCE.heal.sustainPoolGuarantee - sustainCount;
    if (sustainNeed > 0) {
      const outside = shuffled(universal.filter((u) => u.sustain && !generalPool.includes(u))).slice(0, sustainNeed);
      const dropCount = Math.min(outside.length, generalPool.filter((u) => !u.sustain).length);
      const drop = shuffled(generalPool.filter((u) => !u.sustain)).slice(0, dropCount);
      generalPool = generalPool.filter((u) => !drop.includes(u)).concat(outside.slice(0, dropCount));
    }
    p.openBranches = openBranches;
    p.boonPool = new Set([...classPool, ...generalPool].map((u) => u.id));
    p.boonPity = 0;
    p.rerolls = BALANCE.boons.rerolls;
    return p.boonPool;
  }

  function resetRun(clsKey) {
    if (!CLASS_DATA[clsKey]) clsKey = 'sword';
    game.cls = clsKey;
    game.time = 0;
    game.level = 1;
    game.xp = 0;
    game.xpNext = BALANCE.xp.firstNext;
    game.kills = 0;
    game.enemies = [];
    game.projectiles = [];
    game.enemyBullets = [];
    game.orbs = [];
    game.particles = [];
    game.effects = [];
    game.texts = [];
    game.decals = [];
    game.fields = [];
    game.hazards = [];
    game.tasks = [];
    game.boss = null;
    game.bossSpawned = false;
    game.bossDefeated = false;
    game.pendingWin = 0;
    game.spawnTimer = 1.1;
    game.nextElite = BALANCE.spawn.eliteFirstAt;
    game.stageIndex = 0;
    game.chapterIndex = 0;
    game.chapterTime = 0;
    game.chapterCleared = 0;
    game.chapterKillsStart = 0;
    game.chapterStats = null;
    game.eliteTideDone = false;
    game.bossDefeatedThisChapter = false;
    game.pendingChapter = 0;
    game.interlude = null;
    game.interludeStep = 'root';
    game.interludeRelics = [];
    game.interludeUpgrades = [];
    game.starterRelic = null;
    game.runDao = 0;
    game.pendingXp = 0;
    game.shake = 0;
    game.flash = 0;
    game.hitstop = 0;
    game.choices = [];
    game.player = makePlayer(clsKey);
    selectRunBoons(game.player);

    dom.artName.textContent = CLASS_DATA[clsKey].skill;
    dom.artGlyph.textContent = CLASS_DATA[clsKey].skillGlyph;
    dom.artChip.dataset.cls = clsKey;
    dom.stageName.textContent = `${CHAPTERS[0].numeral} · ${CHAPTERS[0].name}`;
    dom.stageSub.textContent = CHAPTERS[0].stages[0].name;
    dom.timer.textContent = '00:00';
    dom.kills.textContent = '0';
    dom.hpText.textContent = `${Math.ceil(game.player.hp)} / ${game.player.maxHp}`;
    dom.levelText.textContent = cnNum(1) + '重';
    dom.hpFill.style.width = '100%';
    dom.xpFill.style.width = '0%';
    dom.bossWrap.classList.add('is-hidden');
    dom.interludeScreen.classList.add('is-hidden');
    dom.starterScreen.classList.add('is-hidden');
    dom.hud.classList.remove('low-hp');
    renderRelicBar(true);
    updateHud();
  }

  function selectClass(clsKey) {
    if (!CLASS_DATA[clsKey]) return;
    game.cls = clsKey;
    dom.classGrid.querySelectorAll('.class-card').forEach((card) => {
      card.classList.toggle('is-active', card.dataset.class === clsKey);
    });
    dom.chosenName.textContent = CLASS_DATA[clsKey].name;
  }

  function startRun() {
    AudioFX.init();
    if (AudioFX.ctx && AudioFX.ctx.state === 'suspended') AudioFX.ctx.resume();
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    if (meta.unlocks.starter) {
      showStarterSelect();
      return;
    }
    beginRun(null);
  }

  function showStarterSelect() {
    game.state = 'starter';
    game.starterRelic = null;
    dom.start.classList.add('is-hidden');
    dom.levelup.classList.add('is-hidden');
    dom.pause.classList.add('is-hidden');
    dom.end.classList.add('is-hidden');
    dom.interludeScreen.classList.add('is-hidden');
    dom.starterGrid.innerHTML = STARTER_RELICS.map((id, i) => relicCardHtml(relicById(id), i)).join('');
    dom.starterGrid.querySelectorAll('.reward-card').forEach((card) => {
      card.addEventListener('click', () => chooseStarter(card.dataset.id));
    });
    dom.starterScreen.classList.remove('is-hidden');
  }

  function chooseStarter(id) {
    if (game.state !== 'starter' || !relicById(id)) return;
    dom.starterScreen.classList.add('is-hidden');
    game.starterRelic = id;
    beginRun(id);
  }

  function beginRun(starterId) {
    resetRun(game.cls);
    game.starterRelic = starterId || null;
    dom.start.classList.add('is-hidden');
    dom.levelup.classList.add('is-hidden');
    dom.pause.classList.add('is-hidden');
    dom.end.classList.add('is-hidden');
    dom.end.classList.remove('victory');
    dom.interludeScreen.classList.add('is-hidden');
    dom.starterScreen.classList.add('is-hidden');
    dom.hud.classList.remove('is-hidden');
    if (starterId) acquireRelic(starterId, { silent: true });
    startChapter(0);
    addEffect('portal', { x: game.player.x, y: game.player.y + 8, color: CLASS_DATA[game.cls].color, r: 26, life: 0.8 });
    showToast('妖气自四方而来 · 自动出招已开启');
  }

  function startChapter(index) {
    const idx = clamp(index, 0, CHAPTERS.length - 1);
    const chapter = CHAPTERS[idx];
    game.chapterIndex = idx;
    game.chapterTime = 0;
    game.stageIndex = 0;
    game.chapterKillsStart = game.kills;
    game.chapterStats = null;
    game.spawnTimer = 1.0;
    game.nextElite = idx === 0 ? BALANCE.spawn.eliteFirstAt : BALANCE.spawn.eliteOtherAt;
    game.eliteTideDone = false;
    game.bossSpawned = false;
    game.bossDefeatedThisChapter = false;
    game.pendingChapter = 0;
    game.pendingWin = 0;
    game.boss = null;
    game.enemies = [];
    game.projectiles = [];
    game.enemyBullets = [];
    game.hazards = [];
    game.fields = [];
    game.interlude = null;
    game.interludeStep = 'root';
    game.envTimer = idx === 0 ? BALANCE.environment.firstAt : BALANCE.environment.firstOtherAt;
    game.envCount = 0;
    const p = game.player;
    if (p) {
      p.invuln = Math.max(p.invuln, 1.2);
      p.relicReviveUsed = false;
      p.lowShieldGiven = false;
      p.periodicGuardTimer = 10;
      p.swordRainTimer = 0;
      p.formationTimer = 0;
      if (p.relicStageHeal) p.hp = Math.min(p.maxHp, p.hp + p.maxHp * 0.08);
      if (p.capChapterShield) {
        p.shield += 20;
        p.shieldMax = Math.max(p.shieldMax, p.shield);
      }
    }
    BACKGROUND = getStageBackground(idx, 0);
    buildWeather(chapter.theme, 0);
    dom.bossWrap.classList.add('is-hidden');
    dom.stageName.textContent = `${chapter.numeral} · ${chapter.name}`;
    dom.stageSub.textContent = chapter.stages[0].name;
    dom.interludeScreen.classList.add('is-hidden');
    game.state = 'playing';
    const stageParts = chapter.stages[0].name.split(' · ');
    showBanner(stageParts[1] || chapter.name, chapter.numeral);
    if (idx > 0) showToast(chapter.intro || `${chapter.name} · 妖气更盛`);
    if (game.pendingXp > 0) {
      const amount = game.pendingXp;
      game.pendingXp = 0;
      gainXp(amount);
    }
    updateHud();
  }

  function goHome() {
    game.player = null;
    game.enemies = [];
    game.projectiles = [];
    game.enemyBullets = [];
    game.orbs = [];
    game.fields = [];
    game.hazards = [];
    game.particles = [];
    game.effects = [];
    game.texts = [];
    game.boss = null;
    game.bossSpawned = false;
    game.pendingWin = 0;
    game.pendingChapter = 0;
    game.interlude = null;
    game.state = 'title';
    dom.hud.classList.add('is-hidden');
    dom.levelup.classList.add('is-hidden');
    dom.pause.classList.add('is-hidden');
    dom.end.classList.add('is-hidden');
    dom.interludeScreen.classList.add('is-hidden');
    dom.starterScreen.classList.add('is-hidden');
    dom.start.classList.remove('is-hidden');
    dom.bossWrap.classList.add('is-hidden');
    renderMetaUI();
  }

  function pauseGame() {
    if (game.state !== 'playing') return;
    game.state = 'paused';
    renderDaojiPanel(dom.daojiPause, game.player);
    dom.pause.classList.remove('is-hidden');
  }

  function resumeGame() {
    if (game.state !== 'paused') return;
    game.state = 'playing';
    dom.pause.classList.add('is-hidden');
    if (dom.daojiPause) dom.daojiPause.innerHTML = '';
    if (game.player) game.player.invuln = Math.max(game.player.invuln, 0.8);
  }

  function endRun(victory) {
    if (game.state === 'over' || game.state === 'victory') return;
    if (victory) game.chapterCleared = CHAPTERS.length;
    else game.chapterCleared = Math.max(game.chapterCleared, game.chapterIndex);
    const daoGain = awardDao(victory);
    game.state = victory ? 'victory' : 'over';
    dom.hud.classList.add('is-hidden');
    dom.levelup.classList.add('is-hidden');
    dom.pause.classList.add('is-hidden');
    dom.interludeScreen.classList.add('is-hidden');
    dom.starterScreen.classList.add('is-hidden');
    dom.end.classList.remove('victory');
    if (victory) dom.end.classList.add('victory');
    dom.endEyebrow.textContent = victory ? '天劫已渡 · 长生可期' : '魂归墨海 · 道心不灭';
    dom.endTitle.textContent = victory ? '道 成' : '道 陨';
    dom.endCopy.textContent = victory
      ? '五章连渡，墨境清明。天劫已散，长生自在脚下。'
      : '妖风蚀骨，道心不灭。再入墨境，或有一线生机。';
    dom.endEmblem.textContent = victory ? '成' : '陨';
    dom.endKills.textContent = String(game.kills);
    dom.endLevel.textContent = cnNum(game.level) + '重';
    dom.endTime.textContent = formatTime(game.time);
    dom.endClass.textContent = CLASS_DATA[game.cls].name;
    dom.endChapter.textContent = victory
      ? `${CHAPTERS[CHAPTERS.length - 1].numeral} · ${CHAPTERS[CHAPTERS.length - 1].name}`
      : `${CHAPTERS[game.chapterIndex].numeral} · ${CHAPTERS[game.chapterIndex].name}`;
    dom.endDao.textContent = `+${daoGain}`;
    dom.endUnlock.textContent = nextUnlockHint();
    dom.end.classList.remove('is-hidden');
    if (victory) AudioFX.level();
  }

  function awardDao(victory) {
    const p = game.player;
    let dao = 5 + game.chapterCleared * 8 + Math.min(10, Math.floor(game.kills / 25)) + (victory ? 20 : 0);
    dao = Math.floor(dao * currentDifficulty().dao * (p && p.relicDao ? 1.2 : 1));
    meta.dao += dao;
    meta.clears += 1;
    if (victory) {
      meta.victories += 1;
      if (meta.difficulty === 'tier2') meta.tier2Victories += 1;
    }
    meta.best.chapter = Math.max(meta.best.chapter, victory ? CHAPTERS.length : game.chapterIndex + 1);
    meta.best.kills = Math.max(meta.best.kills, game.kills);
    if (victory && (!meta.best.time || game.time < meta.best.time)) meta.best.time = game.time;
    saveMeta();
    renderMetaUI();
    return dao;
  }

  function nextUnlockHint() {
    const names = [];
    if (!meta.unlocks.starter && meta.dao >= UNLOCKS.starter.cost) names.push('传家宝');
    if (!meta.unlocks.tier2 && meta.victories > 0 && meta.dao >= UNLOCKS.tier2.cost) names.push('二劫');
    if (!meta.unlocks.tier3 && meta.tier2Victories > 0 && meta.dao >= UNLOCKS.tier3.cost) names.push('三劫');
    return names.length ? `可解锁 · ${names.join(' / ')}` : '';
  }

  function setMetaMsg(text) {
    if (!dom.metaMsg) return;
    dom.metaMsg.textContent = text;
    clearTimeout(metaMsgTimer);
    metaMsgTimer = setTimeout(() => { dom.metaMsg.textContent = ''; }, 2400);
  }

  function buyUnlock(id) {
    const def = UNLOCKS[id];
    if (!def || meta.unlocks[id]) return;
    if (id === 'tier2' && meta.victories < 1) { setMetaMsg('需先通关一次'); return; }
    if (id === 'tier3' && meta.tier2Victories < 1) { setMetaMsg('需先通关二劫'); return; }
    if (meta.dao < def.cost) { setMetaMsg('道行不足'); return; }
    meta.dao -= def.cost;
    meta.unlocks[id] = true;
    if (id === 'tier2') meta.difficulty = 'tier2';
    if (id === 'tier3') meta.difficulty = 'tier3';
    saveMeta();
    renderMetaUI();
    setMetaMsg(`已解锁 · ${def.name}`);
  }

  function selectDifficulty(id) {
    if (!DIFFICULTIES[id]) return;
    if (id === 'tier2' && !meta.unlocks.tier2) return;
    if (id === 'tier3' && !meta.unlocks.tier3) return;
    meta.difficulty = id;
    saveMeta();
    renderMetaUI();
  }

  function renderMetaUI() {
    if (!dom.daoValue) return;
    dom.daoValue.textContent = String(meta.dao);
    const diffButtons = Object.values(DIFFICULTIES).map((d) => {
      const unlocked = d.id === 'tier1' || (d.id === 'tier2' ? meta.unlocks.tier2 : meta.unlocks.tier3);
      const active = meta.difficulty === d.id;
      return `<button class="diff-btn${active ? ' active' : ''}" data-diff="${d.id}" type="button" ${unlocked ? '' : 'disabled'} title="${d.desc}">${d.name}</button>`;
    }).join('');
    dom.diffRow.innerHTML = diffButtons;
    dom.diffRow.querySelectorAll('.diff-btn').forEach((btn) => {
      btn.addEventListener('click', () => selectDifficulty(btn.dataset.diff));
    });
    const unlockButtons = Object.values(UNLOCKS).filter((u) => !meta.unlocks[u.id]).map((u) => {
      const locked = (u.id === 'tier2' && meta.victories < 1) || (u.id === 'tier3' && meta.tier2Victories < 1);
      const afford = meta.dao >= u.cost && !locked;
      const note = locked ? (u.id === 'tier2' ? ' · 需通关' : ' · 需通关二劫') : '';
      return `<button class="unlock-btn" data-unlock="${u.id}" type="button" ${afford ? '' : 'disabled'} title="${u.desc}">${u.name} · ${u.cost}${note}</button>`;
    }).join('');
    dom.unlockRow.innerHTML = unlockButtons;
    dom.unlockRow.querySelectorAll('.unlock-btn').forEach((btn) => {
      btn.addEventListener('click', () => buyUnlock(btn.dataset.unlock));
    });
  }

  function resetSave() {
    if (!window.confirm('确定清除道行与解锁进度？')) return;
    try { localStorage.removeItem(SAVE_KEY); } catch (err) { /* ignore */ }
    meta = defaultMeta();
    saveMeta();
    renderMetaUI();
    setMetaMsg('存档已清除');
  }

  function enterInterlude() {
    if (game.state !== 'playing') return;
    const p = game.player;
    game.pendingChapter = 0;
    game.pendingWin = 0;
    game.state = 'interlude';
    game.interludeStep = 'root';
    game.interludeRelics = [];
    game.interludeUpgrades = [];
    game.chapterCleared = Math.max(game.chapterCleared, game.chapterIndex + 1);
    const healed = Math.min(p.maxHp - p.hp, p.maxHp * 0.25);
    p.hp = Math.min(p.maxHp, p.hp + healed);
    p.invuln = Math.max(p.invuln, 1.2);
    game.enemies = [];
    game.projectiles = [];
    game.enemyBullets = [];
    game.hazards = [];
    game.fields = [];
    game.interlude = {
      kills: game.kills - game.chapterKillsStart,
      time: Math.round(game.chapterTime)
    };
    const chapter = CHAPTERS[game.chapterIndex];
    dom.interludeCopy.innerHTML = `${chapter.numeral} · ${chapter.name} 已清<br>本章斩妖 <b>${game.interlude.kills}</b> · 用时 <b>${formatTime(game.interlude.time)}</b> · 回复 <b>${Math.round(healed)}</b> 气血`;
    renderInterlude();
    dom.interludeScreen.classList.remove('is-hidden');
    game.flash = Math.max(game.flash, 0.2);
    game.flashColor = '#9fe8d3';
    AudioFX.level();
  }

  function setInterludeDaoji(visible) {
    if (!dom.daojiInterlude || !dom.interludeBody) return;
    dom.daojiInterlude.classList.toggle('is-hidden', !visible);
    dom.interludeBody.classList.toggle('has-daoji', visible);
    if (visible) {
      renderDaojiPanel(dom.daojiInterlude, game.player, { syncHeight: true, grid: dom.interludeGrid });
    } else {
      dom.daojiInterlude.style.height = '';
      dom.daojiInterlude.innerHTML = '';
    }
  }

  function renderInterlude() {
    setInterludeDaoji(false);
    if (game.interludeStep === 'root') {
      dom.interludeHint.innerHTML = '择一项际遇 · 按 <kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd> 选择';
      dom.interludeGrid.innerHTML = `
        <button class="upgrade-card reward-card" data-index="0" data-rarity="epic" type="button">
          <div class="upgrade-top"><span class="upgrade-icon">春</span><span class="upgrade-meta"><small>体魄 · 劫余</small><b>回春</b></span><span class="upgrade-rank">+30%</span></div>
          <p class="upgrade-desc">回复 <b>30%</b> 最大气血；气血已满时，溢出化为 <b>20</b> 修为。</p>
          <div class="upgrade-foot"><em>点击择取</em><span class="upgrade-key">1</span></div>
        </button>
        <button class="upgrade-card reward-card" data-index="1" data-rarity="epic" type="button">
          <div class="upgrade-top"><span class="upgrade-icon">宝</span><span class="upgrade-meta"><small>奇物 · 遗物</small><b>取宝</b></span><span class="upgrade-rank">遗</span></div>
          <p class="upgrade-desc">从三件尚未持有的遗物中择一收取。</p>
          <div class="upgrade-foot"><em>点击开启</em><span class="upgrade-key">2</span></div>
        </button>
        <button class="upgrade-card reward-card" data-index="2" data-rarity="epic" type="button">
          <div class="upgrade-top"><span class="upgrade-icon">悟</span><span class="upgrade-meta"><small>悟道 · 词条</small><b>淬炼</b></span><span class="upgrade-rank">+1</span></div>
          <p class="upgrade-desc">从三张词条中择一参悟，计入已悟层次。</p>
          <div class="upgrade-foot"><em>点击参悟</em><span class="upgrade-key">3</span></div>
        </button>`;
      dom.interludeGrid.querySelectorAll('.reward-card').forEach((card) => {
        card.addEventListener('click', () => chooseInterlude(Number(card.dataset.index)));
      });
      return;
    }
    if (game.interludeStep === 'relic') {
      dom.interludeHint.innerHTML = '<button id="interlude-back" class="ghost-button tiny" type="button">← 返回</button>';
      dom.interludeGrid.innerHTML = game.interludeRelics.map((r, i) => relicCardHtml(r, i)).join('');
      dom.interludeGrid.querySelectorAll('.reward-card').forEach((card) => {
        card.addEventListener('click', () => pickInterludeRelic(card.dataset.id));
      });
      const back = $('interlude-back');
      if (back) back.addEventListener('click', backInterlude);
      return;
    }
    dom.interludeHint.innerHTML = '<button id="interlude-back" class="ghost-button tiny" type="button">← 返回</button>';
    dom.interludeGrid.classList.toggle('four', game.interludeUpgrades.length === 4);
    dom.interludeGrid.innerHTML = game.interludeUpgrades.map((u, i) => upgradeCardHtml(u, i, { reward: true, kind: 'upgrade' })).join('');
    setInterludeDaoji(true);
    dom.interludeGrid.querySelectorAll('.reward-card').forEach((card) => {
      card.addEventListener('click', () => pickInterludeUpgrade(Number(card.dataset.index)));
    });
    const back = $('interlude-back');
    if (back) back.addEventListener('click', backInterlude);
  }

  function chooseInterlude(i) {
    if (game.state !== 'interlude' || game.interludeStep !== 'root') return;
    if (i === 0) {
      const p = game.player;
      if (p.hp >= p.maxHp - 0.01) {
        game.pendingXp += 20;
        showToast('气血已满 · 化为 20 修为');
      } else {
        p.hp = Math.min(p.maxHp, p.hp + p.maxHp * 0.3);
        spawnParticles(p.x, p.y - 8, '#8fe2c9', 18, 50, 2, 0.7, { drag: 2, glow: true });
        showToast('回春 · 气血充盈');
      }
      finishInterlude();
      return;
    }
    if (i === 1) {
      const owned = game.player.relicIds;
      const pool = RELICS.filter((r) => !owned.has(r.id)).slice();
      game.interludeRelics = [];
      while (game.interludeRelics.length < 3 && pool.length) {
        game.interludeRelics.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
      }
      if (!game.interludeRelics.length) {
        game.pendingXp += 30;
        showToast('遗物已尽 · 化为 30 修为');
        chooseInterlude(2);
        return;
      }
      game.interludeStep = 'relic';
      renderInterlude();
      return;
    }
    game.interludeUpgrades = makeUpgradeChoices();
    if (!game.interludeUpgrades.length) { chooseInterlude(0); return; }
    game.interludeStep = 'upgrade';
    renderInterlude();
  }

  function pickInterludeRelic(id) {
    if (game.state !== 'interlude' || game.interludeStep !== 'relic') return;
    if (!relicById(id)) return;
    // 遗物栏已满时 acquireRelic 会转化为修为并返回 false，此处仍应结束劫余。
    acquireRelic(id);
    finishInterlude();
  }

  function pickInterludeUpgrade(index) {
    if (game.state !== 'interlude' || game.interludeStep !== 'upgrade') return;
    const u = game.interludeUpgrades[index];
    if (!u) return;
    const stack = game.player.taken[u.id] || 0;
    const isCapstone = Array.isArray(u.tiers) && u.tiers.length > 0 && stack + 1 >= u.max;
    applyUpgradeEffect(u);
    showToast(`悟得 · ${u.name}${isCapstone ? '·圆满' : ''}`);
    finishInterlude();
  }

  function backInterlude() {
    if (game.state !== 'interlude') return;
    game.interludeStep = 'root';
    renderInterlude();
  }

  function finishInterlude() {
    dom.interludeScreen.classList.add('is-hidden');
    game.interludeStep = 'root';
    startChapter(game.chapterIndex + 1);
    addEffect('portal', { x: game.player.x, y: game.player.y + 8, color: CLASS_DATA[game.cls].color, r: 26, life: 0.8 });
  }

  function relicCardHtml(r, index) {
    if (!r) return '';
    return `<button class="upgrade-card reward-card" data-kind="relic" data-id="${r.id}" data-index="${index}" data-rarity="epic" type="button">
      <div class="upgrade-top"><span class="upgrade-icon">${r.glyph}</span><span class="upgrade-meta"><small>${r.kind} · 遗物</small><b>${r.name}</b></span><span class="upgrade-rank">遗</span></div>
      <p class="upgrade-desc">${r.desc}</p>
      <div class="upgrade-foot"><em>点击收取</em><span class="upgrade-key">${index + 1}</span></div>
    </button>`;
  }

  function upgradeClassTag(u) {
    if (!u.classes || !u.classes.length) return '通用';
    const cls = CLASS_DATA[u.classes[0]];
    return cls ? cls.tag : '通用';
  }

  function upgradeCardHtml(u, index, opts = {}) {
    if (!u) return '';
    const p = game.player;
    const stack = p ? (p.taken[u.id] || 0) : 0;
    const level = Math.min(stack + 1, u.max);
    const tiered = Array.isArray(u.tiers) && u.tiers.length > 0;
    const current = tiered ? u.tiers[Math.min(stack, u.tiers.length - 1)] : null;
    const next = tiered ? u.tiers[stack + 1] || null : null;
    const isCapstone = tiered && level >= u.max;
    const name = isCapstone ? `${u.name}·圆满` : u.name;
    const desc = tiered ? current.desc : u.desc;
    const branch = u.branch ? ` · ${u.branch}` : '';
    const unique = u.rarity === 'epic' ? ' · 唯一' : '';
    const meta = `${u.kind} · ${upgradeClassTag(u)}${branch} · ${RARITY[u.rarity].label}${unique}`;
    const pips = tiered && u.max > 1
      ? `<span class="upgrade-pips" aria-hidden="true">${u.tiers.map((_, i) => {
          const cls = i < stack ? 'filled' : (i === stack ? 'next' : '');
          return `<i${cls ? ` class="${cls}"` : ''}></i>`;
        }).join('')}</span>`
      : '';
    const nextLine = next ? `<p class="upgrade-next">下一层：${next.desc}</p>` : '';
    const rewardClass = opts.reward ? ' reward-card' : '';
    const kindAttr = opts.kind ? ` data-kind="${opts.kind}"` : '';
    const capstoneAttr = isCapstone ? ' data-capstone="true"' : '';
    const capstoneClass = isCapstone ? ' is-capstone' : '';
    const foot = '点击参悟';
    return `<button class="upgrade-card${rewardClass}${capstoneClass}"${kindAttr} data-index="${index}" data-rarity="${u.rarity}"${capstoneAttr} type="button">
      <div class="upgrade-top"><span class="upgrade-icon">${u.glyph}</span><span class="upgrade-meta"><small>${meta}</small><b>${name}</b>${pips}</span><span class="upgrade-rank">${level}/${u.max}</span></div>
      <p class="upgrade-desc">${desc}</p>
      ${nextLine}
      <div class="upgrade-foot"><em>${foot}</em><span class="upgrade-key">${index + 1}</span></div>
    </button>`;
  }

  function acquireRelic(id, opts = {}) {
    const p = game.player;
    const def = relicById(id);
    if (!p || !def || p.relicIds.has(id)) return false;
    if (p.relics.length >= 6) {
      if (!opts.silent) showToast('遗物栏已满 · 化为 30 修为');
      gainXp(30);
      return false;
    }
    p.relics.push(id);
    p.relicIds.add(id);
    def.apply(p);
    if (!opts.silent) {
      showToast(`获得遗物 · ${def.name}`);
      spawnParticles(p.x, p.y - 10, '#f1d59b', 20, 60, 2, 0.8, { drag: 2, glow: true });
      addEffect('ring', { x: p.x, y: p.y, r0: 8, r1: 42, color: '#f1d59b', life: 0.5, width: 1.4 });
    }
    renderRelicBar(true);
    updateHud();
    return true;
  }

  function dropRelic() {
    const p = game.player;
    if (!p) return;
    const pool = RELICS.filter((r) => !p.relicIds.has(r.id));
    if (!pool.length) { gainXp(25); return; }
    acquireRelic(pick(pool).id);
  }

  function stripTags(html) {
    return String(html).replace(/<[^>]*>/g, '');
  }

  /* ============================================================
     DAOJI PANEL · 道基
     ============================================================ */
  const DAO_KIND_ORDER = ['攻伐', '身法', '体魄', '术法', '功法', '心法', '功能', '奇遇'];
  // 效果无法被数值行解释的秘品：机制本身（剑雨 / 符阵 / 闪避震波 / 暴击引雷 / 环绕法剑）。
  const DAO_MECHANIC_EPICS = new Set(['dashMaster', 'fly08', 'form08', 'thundercrit', 'array09']);
  const UPGRADE_BY_ID = new Map(UPGRADES.map((u) => [u.id, u]));
  const UPGRADE_ORDER = new Map(UPGRADES.map((u, i) => [u.id, i]));

  const daoPct = (v, digits = 0) => (Number(v || 0) * 100).toFixed(digits) + '%';

  function daoOwnedBoons(p) {
    return Object.entries(p.taken || {})
      .map(([id, stack]) => ({ u: UPGRADE_BY_ID.get(id), stack }))
      .filter((x) => x.u && x.stack > 0)
      .sort((a, b) => (UPGRADE_ORDER.get(a.u.id) || 0) - (UPGRADE_ORDER.get(b.u.id) || 0));
  }

  function daoBuildGroups(p) {
    const map = new Map(DAO_KIND_ORDER.map((k) => [k, []]));
    for (const item of daoOwnedBoons(p)) {
      const { u, stack } = item;
      const tiers = Array.isArray(u.tiers) ? u.tiers : [];
      const tier = tiers[Math.min(stack - 1, tiers.length - 1)] || { desc: '' };
      const isCapstone = stack >= u.max && u.rarity !== 'epic';
      if (map.has(u.kind)) map.get(u.kind).push({ u, stack, tier, isCapstone });
    }
    return DAO_KIND_ORDER.map((kind) => ({ kind, items: map.get(kind) })).filter((g) => g.items.length);
  }

  function daoBoonHtml(item) {
    const { u, stack, tier, isCapstone } = item;
    const name = isCapstone ? `${u.name}·圆满` : u.name;
    const tag = u.branch ? `<span class="daoji-tag">${u.branch}</span>` : '';
    const pips = Array.from({ length: u.max }, (_, i) => `<i class="${i < stack ? 'filled' : ''}"></i>`).join('');
    return `<div class="daoji-boon${isCapstone ? ' is-capstone' : ''}" data-boon-id="${u.id}" title="${stripTags(tier.desc)}">`
      + `<span class="daoji-boon-glyph">${u.glyph}</span>`
      + `<span class="daoji-boon-name">${name}</span>`
      + tag
      + `<span class="daoji-pips" aria-hidden="true">${pips}</span>`
      + '</div>';
  }

  function daoAnomalies(p) {
    const conditions = [];
    if (p.lowHpDamage > 0) conditions.push(`气血低于 35% 时伤害 +${daoPct(p.lowHpDamage)}`);
    if (p.fullHpDamage > 0) conditions.push(`对满血妖物伤害 +${daoPct(p.fullHpDamage)}`);
    if (p.firstHitDamage > 0) conditions.push(`首次命中伤害 +${daoPct(p.firstHitDamage)}`);
    if (p.execute > 0) conditions.push(`对气血低于 30% 的妖物伤害 +${daoPct(p.execute)}`);
    const capstones = [];
    const epics = [];
    for (const { u, stack } of daoOwnedBoons(p)) {
      const tiers = Array.isArray(u.tiers) ? u.tiers : [];
      if (u.rarity === 'epic') {
        if (DAO_MECHANIC_EPICS.has(u.id)) epics.push({ name: u.name, desc: (tiers[0] || {}).desc || '' });
      } else if (stack >= u.max) {
        capstones.push({ name: u.name, desc: (tiers[tiers.length - 1] || {}).desc || '' });
      }
    }
    const relics = (p.relics || []).map((id) => relicById(id)).filter(Boolean)
      .map((r) => ({ name: r.name, desc: r.desc }));
    return { conditions, capstones, epics, relics };
  }

  function daoAnomalyGroup(key, title, rows) {
    if (!rows.length) return '';
    const body = rows.map((row) => {
      if (typeof row === 'string') return `<div class="daoji-anomaly-row">${row}</div>`;
      return `<div class="daoji-anomaly-row"><b>${row.name}</b><span>${row.desc}</span></div>`;
    }).join('');
    return `<div class="daoji-anomaly-group" data-anomaly="${key}"><h4 class="daoji-group-title">${title}</h4>${body}</div>`;
  }

  function daoStats(player) {
    const p = player;
    const base = CLASS_DATA[p.cls] || CLASS_DATA.sword;
    const pct = daoPct;
    const mult = (v) => '×' + Number(v || 0).toFixed(2);
    const secs = (v) => Number(v || 0).toFixed(1) + 's';
    const perSecond = (v) => Number(v || 0).toFixed(2) + ' 次/秒';
    const attackSpeed = 1 / Math.max(0.0001, p.attackInterval);
    const baseAttackSpeed = 1 / Math.max(0.0001, base.interval);
    return [
      {
        id: 'hp', label: '气血',
        text: `${Math.ceil(p.hp)} / ${Math.ceil(p.maxHp)}`,
        baseText: `${Math.ceil(base.hp)}`,
        hint: '当前气血与上限；受击时先从护盾扣除。',
        raw: { current: p.hp, max: p.maxHp, baseMax: base.hp }
      },
      {
        id: 'shield', label: '护盾',
        text: `${Math.ceil(p.shield || 0)} / ${Math.ceil(p.shieldMax || 0)}`,
        baseText: '0',
        hint: '护盾会先于气血吸收伤害；脱战后自动回复。',
        raw: { current: p.shield || 0, max: p.shieldMax || 0 }
      },
      {
        id: 'damage', label: '伤害',
        text: mult(p.damageMult),
        baseText: mult(1),
        hint: '所有伤害的总倍率。',
        raw: { mult: p.damageMult, base: 1 }
      },
      {
        id: 'attackSpeed', label: '攻速',
        text: perSecond(attackSpeed),
        baseText: baseAttackSpeed.toFixed(2),
        hint: '每秒自动出手次数，由出招间隔换算。',
        raw: { perSecond: attackSpeed, base: baseAttackSpeed }
      },
      {
        id: 'critChance', label: '暴击率',
        text: pct(p.critChance),
        baseText: pct(base.crit),
        hint: '每次命中触发暴击的概率，可超过 100%。',
        raw: { chance: p.critChance, base: base.crit }
      },
      {
        id: 'critDamage', label: '暴击伤害',
        text: pct(p.critMult),
        baseText: pct(1.8),
        hint: '暴击时的伤害倍率。',
        raw: { mult: p.critMult, base: 1.8 }
      },
      {
        id: 'moveSpeed', label: '移速',
        text: `${Math.round(p.speed)}`,
        baseText: `${Math.round(base.speed)}`,
        hint: '移动速度（像素 / 秒）。',
        raw: { speed: p.speed, base: base.speed }
      },
      {
        id: 'lifesteal', label: '吸血',
        text: pct(p.lifesteal, 1),
        baseText: '0%',
        hint: '造成伤害时转化为气血的比例。',
        raw: { rate: p.lifesteal, base: 0 }
      },
      {
        id: 'area', label: '范围',
        text: mult(p.areaMult),
        baseText: mult(1),
        hint: '范围伤害与领域技能的半径倍率。',
        raw: { mult: p.areaMult, base: 1 }
      },
      {
        id: 'damageReduction', label: '减伤',
        text: pct(p.damageReduction),
        baseText: '0%',
        hint: '受到伤害的减免比例，上限 60%。',
        raw: { rate: p.damageReduction, base: 0, cap: 0.6 }
      },
      {
        id: 'dashCooldown', label: '闪避冷却',
        text: secs(p.dashCdMax),
        baseText: '1.1s',
        hint: '踏风闪避的冷却时间。',
        raw: { seconds: p.dashCdMax, base: 1.1 }
      },
      {
        id: 'skill', label: '功法',
        text: `冷却 ${secs(p.skillMax)} · 伤害 ${mult(p.skillPower)}`,
        baseText: `${secs(base.skillMax)} · ×1.00`,
        hint: '主动功法的冷却与伤害倍率。',
        raw: { cooldown: p.skillMax, power: p.skillPower, baseCooldown: base.skillMax, basePower: 1 }
      }
    ];
  }

  function daoOtherStats(p) {
    const rows = [];
    const push = (label, text) => rows.push({ label, text });
    if (p.regen > 0) push('回血', p.regen.toFixed(1) + ' / 秒');
    if (p.thorns > 0) push('反伤', '+' + Math.round(p.thorns));
    if (p.killHeal > 0) push('击杀回血', '+' + daoPct(p.killHeal, 1));
    push('进境回血', '+' + Math.round(BALANCE.heal.stageHealPct * 100) + '%');
    if (p.bloodBeadChance > 0) push('血珠掉落', daoPct(p.bloodBeadChance, 0));
    if (p.critHeal > 0) push('暴击回血', daoPct(p.critHeal, 1) + ' 气血');
    if (p.pickup !== 58) push('拾取范围', `${Math.round(p.pickup)}`);
    if (p.xpMult > 1) push('修为加成', '×' + p.xpMult.toFixed(2));
    if (p.pierce > 0) push('穿透', '+' + p.pierce);
    if (p.orbit > 0) push('环绕法剑', String(p.orbit));
    if (p.chain > 0) push('连锁目标', String(1 + p.chain));
    if (p.chainJumps > 0) push('连锁跳数', '+' + p.chainJumps);
    if (p.chainDamage > 0) push('连锁伤害', '+' + daoPct(p.chainDamage));
    if (p.burnChance > 0) push('燃烧几率', daoPct(p.burnChance));
    if (p.burnDpsMult > 1) push('燃烧强度', '×' + p.burnDpsMult.toFixed(2));
    if (p.frostOnHit) push('霜寒', '已激活');
    if (p.explodeChance > 0) push('爆炸几率', daoPct(p.explodeChance));
    if (p.frostNovaChance > 0) push('冰爆几率', daoPct(p.frostNovaChance));
    if (p.stormChance > 0) push('风暴几率', daoPct(p.stormChance));
    if (p.projSpeed !== 330) push('弹道速度', '×' + (p.projSpeed / 330).toFixed(2));
    if (p.extraShots > 0) push('额外弹道', '+' + p.extraShots);
    if (p.shieldRegen > 0) push('护盾再生', '+' + p.shieldRegen.toFixed(1) + ' / 秒');
    if (p.rarityBoost > 0) push('稀有度加成', '+' + daoPct(p.rarityBoost));
    if (p.slowAura > 0) push('减速光环', daoPct(p.slowAura));
    if (p.xpShield > 0) push('修为转护盾', '+' + p.xpShield);
    if (p.orbHeal > 0) push('灵珠回血', '+' + p.orbHeal);
    return rows;
  }

  function daoStatHtml(s) {
    return `<div class="daoji-stat" data-stat-id="${s.id}" title="${s.hint}">`
      + `<span class="daoji-stat-label">${s.label}</span>`
      + `<b class="daoji-stat-value">${s.text}</b>`
      + `<small class="daoji-stat-base">初始 ${s.baseText}</small>`
      + '</div>';
  }

  function syncDaojiHeight(panel, grid) {
    if (!panel || !grid) return;
    if (window.matchMedia('(max-width: 760px)').matches) {
      panel.style.height = '';
      return;
    }
    requestAnimationFrame(() => {
      const h = grid.getBoundingClientRect().height;
      if (h > 0) panel.style.height = Math.round(h) + 'px';
    });
  }

  function renderDaojiPanel(panel, p, opts = {}) {
    if (!panel) return;
    if (!p) {
      panel.innerHTML = '';
      panel.classList.add('is-hidden');
      return;
    }
    panel.classList.remove('is-hidden');
    const stats = daoStats(p);
    const others = daoOtherStats(p);
    const groups = daoBuildGroups(p);
    const anomalies = daoAnomalies(p);
    const distinct = Object.keys(p.taken || {}).length;
    const clsName = CLASS_DATA[p.cls] ? CLASS_DATA[p.cls].name : '';
    const anomalyHtml = daoAnomalyGroup('condition', '条件加成', anomalies.conditions)
      + daoAnomalyGroup('capstone', '圆满质变', anomalies.capstones)
      + daoAnomalyGroup('epic', '秘品', anomalies.epics)
      + daoAnomalyGroup('relic', '遗物被动', anomalies.relics);
    const fold = opts.fold !== undefined ? !!opts.fold : window.innerWidth <= 760;
    const section = (cls, title, body, open = false) => (fold
      ? `<details class="${cls} daoji-fold"${open ? ' open' : ''}><summary class="daoji-title">${title}</summary>${body}</details>`
      : `<section class="${cls}"><h3 class="daoji-title">${title}</h3>${body}</section>`);
    const coreBody = `<div class="daoji-grid">${stats.map(daoStatHtml).join('')}</div>`;
    const othersHtml = others.length
      ? `<details class="daoji-others"><summary>其他</summary><div class="daoji-other-grid">${others.map((r) => `<div class="daoji-other"><span>${r.label}</span><b>${r.text}</b></div>`).join('')}</div></details>`
      : '';
    const buildBody = groups.length
      ? groups.map((g) => `<div class="daoji-group" data-kind="${g.kind}"><h4 class="daoji-group-title">${g.kind}</h4>${g.items.map(daoBoonHtml).join('')}</div>`).join('')
      : '<p class="daoji-empty">尚未得道</p>';
    const anomalyBody = anomalyHtml || '<p class="daoji-empty">尚无</p>';
    const branchText = p.openBranches && p.openBranches.length ? ` · 支脉 ${p.openBranches.join(' / ')}` : '';
    panel.innerHTML = `
      <header class="daoji-head">
        <small>${clsName}</small>
        <b>道基</b>
        <span>第${cnNum(game.level)}重 · 机缘 ${distinct} 条${branchText}</span>
      </header>
      ${section('daoji-core', '数值', coreBody, true)}
      ${othersHtml}
      <div class="daoji-scroll">
        ${section('daoji-build', fold && distinct ? `机缘 · ${distinct} 条` : '机缘', buildBody)}
        ${section('daoji-anomaly', '异象', anomalyBody)}
      </div>`;
    if (opts.syncHeight) syncDaojiHeight(panel, opts.grid);
  }

  window.addEventListener('resize', () => {
    if (game.state === 'levelup') syncDaojiHeight(dom.daojiLevelup, dom.upgradeGrid);
    if (game.state === 'interlude') syncDaojiHeight(dom.daojiInterlude, dom.interludeGrid);
  });

  function renderRelicBar(force = false) {
    const p = game.player;
    const sig = p ? p.relics.join(',') : '';
    if (!force && sig === lastRelicSig) return;
    lastRelicSig = sig;
    if (!dom.relicBar) return;
    const slots = [];
    for (let i = 0; i < 6; i++) {
      const id = p && p.relics[i];
      const r = id ? relicById(id) : null;
      if (r) {
        slots.push(`<span class="relic-slot filled" title="${r.name} · ${stripTags(r.desc)}" aria-label="${r.name}">${r.glyph}</span>`);
      } else {
        slots.push('<span class="relic-slot" aria-hidden="true"></span>');
      }
    }
    dom.relicBar.innerHTML = slots.join('');
  }

  function restartRun() {
    dom.end.classList.add('is-hidden');
    startRun();
  }

  function showToast(text) {
    dom.toast.textContent = text;
    dom.toast.classList.remove('show');
    void dom.toast.offsetWidth;
    dom.toast.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => dom.toast.classList.remove('show'), 1900);
  }

  function showBanner(title, sub = '') {
    dom.banner.querySelector('small').textContent = sub;
    dom.banner.querySelector('b').textContent = title;
    dom.banner.classList.remove('show');
    void dom.banner.offsetWidth;
    dom.banner.classList.add('show');
  }
  /* ============================================================
     INPUT
     ============================================================ */
  const keys = new Set();

  function movementVector() {
    let x = 0;
    let y = 0;
    if (keys.has('KeyA') || keys.has('ArrowLeft')) x -= 1;
    if (keys.has('KeyD') || keys.has('ArrowRight')) x += 1;
    if (keys.has('KeyW') || keys.has('ArrowUp')) y -= 1;
    if (keys.has('KeyS') || keys.has('ArrowDown')) y += 1;
    const len = Math.hypot(x, y) || 1;
    return { x: x / len, y: y / len, moving: x !== 0 || y !== 0 };
  }

  function tryDash() {
    const p = game.player;
    if (!p || game.state !== 'playing' || p.dashCd > 0 || p.dashTime > 0) return;
    const mv = movementVector();
    let dx = mv.x;
    let dy = mv.y;
    if (!mv.moving) { dx = p.facing; dy = 0; }
    p.dashX = dx;
    p.dashY = dy;
    p.dashTime = 0.14;
    p.dashCd = p.dashCdMax;
    p.invuln = Math.max(p.invuln, 0.28);
    p.dashBlastPending = Math.max(p.dashBlast, p.capDashTrail ? 1 : 0);
    if (p.capDashCounter) p.counterT = 2;
    if (p.relicDashCounter) p.counterT = Math.max(p.counterT || 0, 3);
    if (p.relicDashSpeed) p.speedBoostT = 1.5;
    if (p.capSwordDash && p.cls === 'sword') p.swordDashT = 3;
    if (p.capTalismanDash && p.cls === 'talisman') p.talismanDashT = 3;
    if (p.capThunderDash || p.capThunderDashStrike) {
      const t = nearestEnemy(p.x, p.y, 130);
      if (t) {
        drawLightning(t.x, t.y, CLASS_DATA.thunder.light, true, 1.6, 0.16);
        damageEnemy(t, p.atk * p.damageMult * 0.6, { color: '#d9c7ff', dot: true });
      }
    }
    addEffect('dash', { x: p.x, y: p.y, color: CLASS_DATA[p.cls].color, life: 0.3 });
    spawnParticles(p.x, p.y + 2, CLASS_DATA[p.cls].color, 7, 45, 2, 0.35, { drag: 2 });
    AudioFX.tone(300, 0.12, 'triangle', 0.025, 520);
  }

  function trySkill() {
    const p = game.player;
    if (!p || game.state !== 'playing' || p.skillCd > 0) return;
    castSkill();
  }

  function chooseByIndex(i) {
    if (game.state !== 'levelup') return;
    const choice = game.choices[i];
    if (choice) applyUpgrade(choice);
  }

  window.addEventListener('keydown', (e) => {
    const code = e.code;
    keys.add(code);
    if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(code)) e.preventDefault();
    if (e.repeat) return;

    if (game.state === 'title') {
      if (code === 'Digit1' || code === 'Numpad1') selectClass('sword');
      if (code === 'Digit2' || code === 'Numpad2') selectClass('talisman');
      if (code === 'Digit3' || code === 'Numpad3') selectClass('thunder');
      if (code === 'Enter') { e.preventDefault(); startRun(); }
      return;
    }
    if (game.state === 'playing') {
      if (code === 'Space') tryDash();
      if (code === 'KeyQ') trySkill();
      if (code === 'Escape') pauseGame();
      return;
    }
    if (game.state === 'levelup') {
      if (code === 'Digit1' || code === 'Numpad1') chooseByIndex(0);
      if (code === 'Digit2' || code === 'Numpad2') chooseByIndex(1);
      if (code === 'Digit3' || code === 'Numpad3') chooseByIndex(2);
      if (code === 'Digit4' || code === 'Numpad4') chooseByIndex(3);
      if (code === 'KeyR') { e.preventDefault(); rerollChoices(); }
      return;
    }
    if (game.state === 'interlude') {
      const n = (code === 'Digit1' || code === 'Numpad1') ? 0
        : (code === 'Digit2' || code === 'Numpad2') ? 1
          : (code === 'Digit3' || code === 'Numpad3') ? 2
            : (code === 'Digit4' || code === 'Numpad4') ? 3 : -1;
      if (n >= 0) {
        if (game.interludeStep === 'root') chooseInterlude(n);
        else if (game.interludeStep === 'relic') pickInterludeRelic(game.interludeRelics[n] && game.interludeRelics[n].id);
        else pickInterludeUpgrade(n);
      }
      if (code === 'Escape' || code === 'Backspace') backInterlude();
      return;
    }
    if (game.state === 'starter') {
      const n = (code === 'Digit1' || code === 'Numpad1') ? 0
        : (code === 'Digit2' || code === 'Numpad2') ? 1
          : (code === 'Digit3' || code === 'Numpad3') ? 2 : -1;
      if (n >= 0) chooseStarter(STARTER_RELICS[n]);
      if (code === 'Escape') goHome();
      return;
    }
    if (game.state === 'paused') {
      if (code === 'Escape') resumeGame();
      if (code === 'KeyR') restartRun();
      return;
    }
    if (game.state === 'over' || game.state === 'victory') {
      if (code === 'Enter' || code === 'KeyR') { e.preventDefault(); restartRun(); }
      if (code === 'Escape') goHome();
    }
  });
  window.addEventListener('keyup', (e) => keys.delete(e.code));
  window.addEventListener('blur', () => {
    keys.clear();
    if (game.state === 'playing') pauseGame();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && game.state === 'playing') pauseGame();
  });
  dom.canvas.addEventListener('contextmenu', (e) => e.preventDefault());

  /* ============================================================
     HUD
     ============================================================ */
  function updateHud() {
    const p = game.player;
    if (!p) return;
    const chapter = CHAPTERS[game.chapterIndex] || CHAPTERS[0];
    dom.timer.textContent = formatTime(game.chapterTime);
    dom.kills.textContent = String(game.kills);
    dom.stageName.textContent = `${chapter.numeral} · ${chapter.name}`;
    dom.stageSub.textContent = (chapter.stages[game.stageIndex] || chapter.stages[0]).name;
    renderRelicBar();
    dom.hpFill.style.width = clamp((p.hp / p.maxHp) * 100, 0, 100) + '%';
    dom.hpText.textContent = `${Math.max(0, Math.ceil(p.hp))} / ${Math.ceil(p.maxHp)}`;
    dom.xpFill.style.width = clamp((game.xp / game.xpNext) * 100, 0, 100) + '%';
    dom.levelText.textContent = cnNum(game.level) + '重';
    dom.hud.classList.toggle('low-hp', p.hp / p.maxHp <= 0.28);

    const artRatio = p.skillCd > 0 ? p.skillCd / p.skillMax : 0;
    dom.artCdFill.style.height = artRatio * 100 + '%';
    dom.artCdText.textContent = p.skillCd > 0 ? Math.ceil(p.skillCd) + 's' : '';
    dom.artChip.classList.toggle('cooling', p.skillCd > 0);
    dom.artChip.classList.toggle('ready', p.skillCd <= 0);

    const dashRatio = p.dashCd > 0 ? p.dashCd / p.dashCdMax : 0;
    dom.dashCdFill.style.height = dashRatio * 100 + '%';

    if (game.boss && !game.boss.dead) {
      dom.bossWrap.classList.remove('is-hidden');
      dom.bossName.textContent = game.boss.name || '妖王';
      const pct = clamp(game.boss.hp / game.boss.maxHp, 0, 1);
      dom.bossFill.style.width = pct * 100 + '%';
      dom.bossPct.textContent = Math.ceil(pct * 100) + '%';
    } else {
      dom.bossWrap.classList.add('is-hidden');
    }
  }

  function boonWeight(u, p) {
    let w = RARITY[u.rarity].weight;
    if (u.classes && u.classes.length) w *= BALANCE.boons.classWeight;
    // 已持有且未圆满：加权出现，让本局主构筑能顺着往上叠。
    if (isOwnedUnfinished(u, p)) w *= BALANCE.boons.ownedWeight;
    // 回复向机缘加权：避免被同脉输出卡完全淹没。
    if (u.sustain) w *= BALANCE.heal.sustainWeightMult;
    if (p.rarityBoost > 0) {
      if (u.rarity === 'rare') w *= 1 + p.rarityBoost;
      else if (u.rarity === 'epic') w *= 1 + p.rarityBoost * 2;
    }
    if (p.capEpicBoost && u.rarity === 'epic') w *= 2;
    return w;
  }

  function weightedPick(pool, p) {
    let total = 0;
    for (const u of pool) total += boonWeight(u, p);
    let roll = rng() * total;
    for (let i = 0; i < pool.length; i++) {
      roll -= boonWeight(pool[i], p);
      if (roll <= 0) return pool[i];
    }
    return pool[pool.length - 1];
  }

  function isOwnedUnfinished(u, p) {
    const taken = (p.taken && p.taken[u.id]) || 0;
    return taken > 0 && taken < u.max;
  }

  function makeUpgradeChoices(opts = {}) {
    const p = game.player;
    if (!p) return [];
    const available = UPGRADES.filter((u) => {
      if (p.boonPool && !p.boonPool.has(u.id)) return false;
      if (u.classes && !u.classes.includes(p.cls)) return false;
      return (p.taken[u.id] || 0) < u.max;
    });
    const choices = [];
    const kindCount = {};
    let pool = available.slice();
    const want = p.capExtraChoice ? BALANCE.boons.extraChoice : BALANCE.boons.baseChoices;
    // 每 3 次悟道的保底：先放一张「已持有且未圆满」，其余照常加权。
    if (opts.forceOwned) {
      const owned = available.filter((u) => isOwnedUnfinished(u, p));
      const candidates = owned.filter((u) => (kindCount[u.kind] || 0) < BALANCE.boons.kindMax);
      if (candidates.length) {
        const u = weightedPick(candidates, p);
        choices.push(u);
        kindCount[u.kind] = (kindCount[u.kind] || 0) + 1;
        pool = pool.filter((x) => x !== u);
      }
    }
    while (choices.length < want && pool.length) {
      const candidates = pool.filter((u) => (kindCount[u.kind] || 0) < BALANCE.boons.kindMax);
      if (!candidates.length) break;
      const u = weightedPick(candidates, p);
      choices.push(u);
      kindCount[u.kind] = (kindCount[u.kind] || 0) + 1;
      pool = pool.filter((x) => x !== u);
    }
    // 保底：同脉专属至少一张；若随机三张全是通用，替换最后一张通用。
    const hasClass = choices.some((u) => u.classes && u.classes.includes(p.cls));
    if (!hasClass) {
      const classPool = available.filter((u) => u.classes && u.classes.includes(p.cls) && !choices.includes(u));
      const candidates = classPool.filter((u) => (kindCount[u.kind] || 0) < BALANCE.boons.kindMax);
      if (candidates.length) {
        const u = weightedPick(candidates, p);
        if (choices.length < want) {
          choices.push(u);
        } else {
          for (let i = choices.length - 1; i >= 0; i--) {
            if (!choices[i].classes) {
              kindCount[choices[i].kind]--;
              choices[i] = u;
              kindCount[u.kind] = (kindCount[u.kind] || 0) + 1;
              break;
            }
          }
        }
      }
    }
    return choices;
  }

  function getPoolStats() {
    const p = game.player;
    if (!p) return { total: 0, classSpecific: 0, universal: 0, classWeight: 0, universalWeight: 0, classShare: 0, universalShare: 0 };
    const available = UPGRADES.filter((u) => {
      if (p.boonPool && !p.boonPool.has(u.id)) return false;
      if (u.classes && !u.classes.includes(p.cls)) return false;
      return (p.taken[u.id] || 0) < u.max;
    });
    let classWeight = 0;
    let universalWeight = 0;
    let classSpecific = 0;
    let universal = 0;
    for (const u of available) {
      const w = boonWeight(u, p);
      if (u.classes && u.classes.length) { classWeight += w; classSpecific++; }
      else { universalWeight += w; universal++; }
    }
    const totalWeight = classWeight + universalWeight;
    return {
      total: available.length,
      sustain: available.filter((u) => u.sustain).length,
      classSpecific,
      universal,
      classWeight,
      universalWeight,
      classShare: totalWeight ? classWeight / totalWeight : 0,
      universalShare: totalWeight ? universalWeight / totalWeight : 0
    };
  }

  function updateRerollButton() {
    if (!dom.rerollBtn) return;
    const p = game.player;
    const left = p && typeof p.rerolls === 'number' ? p.rerolls : 0;
    dom.rerollBtn.textContent = `重掷 · 余 ${left}`;
    dom.rerollBtn.disabled = left <= 0;
  }

  function renderUpgradeChoices() {
    dom.upgradeGrid.classList.toggle('four', game.choices.length === 4);
    dom.upgradeGrid.innerHTML = game.choices.map((u, i) => upgradeCardHtml(u, i, { kind: 'upgrade' })).join('');
    dom.upgradeGrid.querySelectorAll('.upgrade-card').forEach((card) => {
      card.addEventListener('click', () => chooseByIndex(Number(card.dataset.index)));
    });
    updateRerollButton();
  }

  function rerollChoices() {
    const p = game.player;
    if (!p || game.state !== 'levelup' || p.rerolls <= 0) return false;
    const next = makeUpgradeChoices({ forceOwned: (p.boonPity || 0) >= BALANCE.boons.pityEvery });
    if (!next.length) return false;
    p.rerolls--;
    game.choices = next;
    if (game.choices.some((u) => isOwnedUnfinished(u, p))) p.boonPity = 0;
    renderUpgradeChoices();
    renderDaojiPanel(dom.daojiLevelup, p, { syncHeight: true, grid: dom.upgradeGrid });
    AudioFX.tone(520, 0.08, 'sine', 0.02);
    return true;
  }

  function showLevelUp(choices = null, opts = {}) {
    const p = game.player;
    if (!opts.preview) p.hp = Math.min(p.maxHp, p.hp + 8);
    game.choices = choices || makeUpgradeChoices({ forceOwned: !!opts.forceOwned });
    // 本次悟道已出现「已持有且未圆满」，下一次保底从零开始计。
    if (!choices && p && game.choices.some((u) => isOwnedUnfinished(u, p))) p.boonPity = 0;
    if (!game.choices.length) {
      // 所有词条皆已圆满：无道可悟，回复气血后直接继续，避免停在空界面。
      p.hp = Math.min(p.maxHp, p.hp + p.maxHp * 0.2);
      updateHud();
      showToast('诸法已尽 · 气血回复');
      return;
    }
    game.state = 'levelup';
    dom.luLevel.textContent = cnNum(game.level);
    renderUpgradeChoices();
    dom.levelup.classList.remove('is-hidden');
    renderDaojiPanel(dom.daojiLevelup, p, { syncHeight: true, grid: dom.upgradeGrid });
    if (!opts.silent) AudioFX.level();
  }

  function applyUpgradeEffect(u) {
    const p = game.player;
    const stack = p.taken[u.id] || 0;
    if (Array.isArray(u.tiers) && u.tiers.length) {
      const tier = u.tiers[Math.min(stack, u.tiers.length - 1)];
      if (tier && typeof tier.apply === 'function') tier.apply(p);
    } else if (typeof u.apply === 'function') {
      u.apply(p);
    }
    p.taken[u.id] = stack + 1;
    p.upgradeCount++;
    p.invuln = Math.max(p.invuln, 1.1);
    spawnParticles(p.x, p.y - 8, CLASS_DATA[p.cls].color, 18, 55, 2, 0.7, { drag: 2 });
    addEffect('ring', { x: p.x, y: p.y, r0: 8, r1: 42, color: CLASS_DATA[p.cls].light, life: 0.5, width: 1.4 });
  }

  function applyUpgrade(u) {
    if (game.state !== 'levelup' || !u) return;
    const stack = game.player.taken[u.id] || 0;
    if (stack >= u.max) return;
    const isCapstone = Array.isArray(u.tiers) && u.tiers.length > 0 && stack + 1 >= u.max;
    applyUpgradeEffect(u);
    dom.levelup.classList.add('is-hidden');
    game.state = 'playing';
    showToast(`悟得 · ${u.name}${isCapstone ? '·圆满' : ''}`);
    updateHud();
  }

  function gainXp(amount) {
    if (game.state !== 'playing') return;
    game.xp += amount;
    if (game.xp >= game.xpNext) {
      game.xp -= game.xpNext;
      game.level++;
      const p = game.player;
      // 等级本身给少量基础属性，让「升重」这个动作有可感知的兑现。
      if (p) {
        p.damageMult += BALANCE.growth.damagePerLevel;
        if (game.level % BALANCE.growth.attackSpeedEvery === 0) {
          p.attackInterval *= BALANCE.growth.attackIntervalMult;
        }
      }
      // 五章连渡的软上限：22 重之后修为需求加速增长，避免后期等级无限膨胀。
      const XP = BALANCE.xp;
      game.xpNext = Math.floor(XP.base + game.level * XP.perLevel + Math.pow(game.level, XP.powBase) * XP.powMult
        + Math.pow(Math.max(0, game.level - XP.softCap), 2) * XP.quad);
      if (p && p.capLevelHeal) p.hp = Math.min(p.maxHp, p.hp + p.maxHp * 0.1);
      if (p) p.boonPity = (p.boonPity || 0) + 1;
      showLevelUp(null, { forceOwned: !!p && (p.boonPity || 0) >= BALANCE.boons.pityEvery });
    }
  }

  /* ============================================================
     COMBAT HELPERS
     ============================================================ */
  function nearestEnemy(x, y, maxDist = 9999, exclude = null) {
    let best = null;
    let bestD = maxDist * maxDist;
    for (const e of game.enemies) {
      if (e.dead || e === exclude) continue;
      const d = dist2(x, y, e.x, e.y);
      if (d < bestD) { bestD = d; best = e; }
    }
    return best;
  }

  function randomEnemyIn(x, y, radius) {
    const list = [];
    const r2 = radius * radius;
    for (const e of game.enemies) {
      if (!e.dead && dist2(x, y, e.x, e.y) <= r2) list.push(e);
    }
    return list.length ? pick(list) : null;
  }

  function rollDamage(mult = 1) {
    const p = game.player;
    const critChance = p.critChance + (p.capSwordLowCrit && p.hp / p.maxHp < 0.35 ? 0.2 : 0);
    const crit = Math.random() < critChance;
    if (crit) p.critRamp = Math.min(10, (p.critRamp || 0) + 1);
    else p.critRamp = 0;
    let m = mult;
    if (p.counterT > 0) { m *= 1.8; p.counterT = 0; }
    const amount = p.atk * p.damageMult * m * (crit ? p.critMult : 1) * rand(0.94, 1.06);
    return { amount, crit };
  }

  function addText(x, y, text, color, size = 7, life = 0.55, vy = -20) {
    if (game.texts.length > 42) game.texts.shift();
    game.texts.push({ x, y, text, color, size, life, maxLife: life, vy });
  }

  function spawnParticles(x, y, color, count, speed = 40, size = 2, life = 0.5, opts = {}) {
    for (let i = 0; i < count; i++) {
      if (game.particles.length > 520) break;
      const a = rand(0, TAU);
      const s = rand(speed * 0.35, speed);
      game.particles.push({
        x, y,
        vx: Math.cos(a) * s + (opts.vx || 0),
        vy: Math.sin(a) * s + (opts.vy || 0),
        life: rand(life * 0.55, life),
        maxLife: life,
        size: rand(size * 0.6, size),
        color, gravity: opts.gravity || 0, drag: opts.drag || 1.4,
        glow: opts.glow || false, square: opts.square || false
      });
    }
  }

  function addEffect(type, data = {}) {
    game.effects.push({ type, life: data.life || 0.4, maxLife: data.life || 0.4, ...data });
    if (game.effects.length > 80) game.effects.shift();
  }

  function screenShake(amount) {
    game.shake = Math.max(game.shake, amount);
  }

  function lightningPoints(x1, y1, x2, y2, segments = 7, jitter = 7) {
    const points = [{ x: x1, y: y1 }];
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;
    for (let i = 1; i < segments; i++) {
      const t = i / segments;
      const off = rand(-jitter, jitter) * Math.sin(t * Math.PI);
      points.push({ x: x1 + dx * t + nx * off, y: y1 + dy * t + ny * off });
    }
    points.push({ x: x2, y: y2 });
    return points;
  }

  function drawLightning(x, y, color, fromSky = true, width = 1.5, life = 0.18, targetX = null, targetY = null) {
    const sx = fromSky ? x + rand(-24, 24) : (targetX ?? x);
    const sy = fromSky ? Math.max(0, y - rand(110, 150)) : (targetY ?? y);
    addEffect('lightning', {
      points: lightningPoints(sx, sy, x, y, 8, 10),
      color, width, life, sky: fromSky
    });
    if (fromSky) {
      game.flash = Math.max(game.flash, 0.12);
      game.flashColor = color;
    }
  }

  function chainLightning(fromX, fromY, first, jumps = 2, damage = null) {
    const p = game.player;
    if (!p) return;
    if ((game._chainDepth || 0) > 2) return;
    game._chainDepth = (game._chainDepth || 0) + 1;
    let prev = { x: fromX, y: fromY - 6 };
    const hit = new Set();
    let target = first;
    const dmg = (damage ?? p.atk * p.damageMult * 0.8)
      * (1 + (p.chainDamage || 0) + (p.capChainDamage ? 0.5 : 0));
    const totalJumps = jumps + (p.chainJumps || 0);
    const jumpRange = p.capChainArea ? 154 : 110;
    for (let i = 0; i < totalJumps && target; i++) {
      hit.add(target);
      addEffect('lightning', {
        points: lightningPoints(prev.x, prev.y, target.x, target.y, 6, 5),
        color: '#c8b0ff', width: 1.1, life: 0.15, sky: false
      });
      const crit = p.capChainCrit && Math.random() < p.critChance;
      damageEnemy(target, dmg, { color: '#d9c7ff', silentParticles: i > 0, knock: 8, noRelic: true, crit });
      if (p.capChainStun && !target.boss) target.stunT = Math.max(target.stunT || 0, 0.6);
      if (p.capChainHeal) p.hp = Math.min(p.maxHp, p.hp + 0.5);
      if (p.capChainExplode) {
        explodeAt(target.x, target.y, 26, dmg * 0.4, '#d9c7ff', { knock: 5, noChain: true });
      }
      prev = target;
      target = nearestEnemy(target.x, target.y, jumpRange, null);
      if (target && hit.has(target)) {
        let alt = null;
        let d = jumpRange;
        for (const e of game.enemies) {
          if (e.dead || hit.has(e)) continue;
          const dd = dist(target.x, target.y, e.x, e.y);
          if (dd < d) { d = dd; alt = e; }
        }
        target = alt;
      }
    }
    game._chainDepth--;
    screenShake(1);
  }

  function damageEnemy(e, amount, opts = {}) {
    if (!e || e.dead) return 0;
    if (e.boss && e.invulnT > 0) return 0;
    const p = game.player;
    let dmg = amount;
    if (p.execute > 0 && e.hp / e.maxHp < 0.3) dmg *= 1 + p.execute;
    if (p.relicBossDamage && (e.boss || e.elite)) dmg *= 1.25;
    if (p.firstHitDamage > 0 && e.hp >= e.maxHp - 0.01) dmg *= 1 + p.firstHitDamage;
    if (p.fullHpDamage > 0 && e.hp >= e.maxHp - 0.01) dmg *= 1 + p.fullHpDamage;
    if (p.lowHpDamage > 0 && p.hp / p.maxHp < 0.35) dmg *= 1 + p.lowHpDamage;
    if (p.relicLowDamage && p.hp / p.maxHp < 0.35) dmg *= 1.2;
    if (p.relicFirstHit && e.hp >= e.maxHp - 0.01) dmg *= 1.25;
    if (p.bossDamage > 0 && (e.boss || e.elite)) dmg *= 1 + p.bossDamage;
    if (p.capBossDamage && (e.boss || e.elite)) dmg *= 1.2;
    if (p.capShieldDamage && p.shield > 0) dmg *= 1.15;
    if (p.capMoveSword && p.cls === 'sword' && Math.abs(p.moveX) + Math.abs(p.moveY) > 0.1) dmg *= 1.2;
    if (p.capFrostDamage && (e.slowT > 0 || e.freezeT > 0)) dmg *= 1.2;
    if (p.capSwordMastery && p.cls === 'sword') dmg *= 1.1;
    if (p.capTalismanMastery && p.cls === 'talisman') dmg *= 1.1;
    if (p.capThunderMastery && p.cls === 'thunder') dmg *= 1.1;
    if (p.capLevelDamage) dmg *= 1 + game.level * 0.01;
    if (p.capCritRamp && p.critRamp > 0) dmg *= 1 + p.critRamp * 0.02;
    if (p.capSwordDash && p.cls === 'sword' && p.swordDashT > 0) dmg *= 1.3;
    if (p.capTalismanDash && p.cls === 'talisman' && p.talismanDashT > 0) dmg *= 1.3;
    if (p.capSwordSkill && p.cls === 'sword' && p.swordSkillT > 0) dmg *= 1.3;
    if (p.capTalismanSkill && p.cls === 'talisman' && p.talismanSkillT > 0) dmg *= 1.3;
    if (p.capThunderSkill && p.cls === 'thunder' && p.thunderSkillT > 0) dmg *= 1.3;
    if (p.capSwordKillStack && p.cls === 'sword') dmg *= 1 + Math.min(10, p.swordKillStack || 0) * 0.02;
    if (p.capTalismanKillStack && p.cls === 'talisman') dmg *= 1 + Math.min(10, p.talismanKillStack || 0) * 0.02;
    if (p.capThunderKillStack && p.cls === 'thunder') dmg *= 1 + Math.min(10, p.thunderKillStack || 0) * 0.02;
    if (p.capFourthDouble && p.attackCount % 4 === 0) dmg *= 2;
    if (p.capFirstCrit && e.hp >= e.maxHp - 0.01 && !opts.crit) { opts.crit = true; dmg *= p.critMult; }
    if (e.dmgReduction) dmg *= 1 - e.dmgReduction;
    if (e.shield > 0) {
      dmg *= 1 - (e.shieldReduction || 0);
      const absorbed = Math.min(e.shield, dmg);
      e.shield -= absorbed;
      dmg -= absorbed;
      if (e.shield <= 0) {
        e.stunT = Math.max(e.stunT || 0, 0.8);
        addText(e.x, e.y - e.r - 8, '破', '#ffd48b', 9, 0.8, -20);
        addEffect('ring', { x: e.x, y: e.y, r0: 4, r1: e.r + 16, color: '#f1d59b', life: 0.35, width: 2 });
        spawnParticles(e.x, e.y, '#f1d59b', 14, 70, 2, 0.5, { drag: 2.4, glow: true });
      }
    }
    const shown = dmg;
    e.hp -= dmg;
    e.hitFlash = 0.06;
    e.lastHit = game.time;
    if (p.lifesteal > 0) p.hp = Math.min(p.maxHp, p.hp + dmg * p.lifesteal);
    if (p.capLowHpLeech && p.hp / p.maxHp < 0.35) p.hp = Math.min(p.maxHp, p.hp + dmg * 0.05);
    if (p.capThunderLeech && p.cls === 'thunder') p.hp = Math.min(p.maxHp, p.hp + dmg * 0.03);
    if (!opts.dot) {
      const color = opts.color || CLASS_DATA[p.cls].light;
      if (shown > 0 && (opts.crit || e.boss || Math.random() < 0.4)) {
        addText(e.x + rand(-3, 3), e.y - e.r - 3 - rand(0, 5), String(Math.round(Math.max(shown, dmg))), opts.crit ? '#ffd48b' : color, opts.crit ? 9 : 7, 0.55, -24);
      }
      if (!opts.silentParticles) spawnParticles(e.x, e.y, color, opts.crit ? 8 : 4, opts.crit ? 70 : 45, 2, 0.38, { drag: 2.8 });
      if (opts.crit) {
        game.hitstop = Math.max(game.hitstop, 0.018);
        addEffect('ring', { x: e.x, y: e.y, r0: 1, r1: 16, color: '#ffd48b', life: 0.22, width: 1 });
        if (p.relicCritHeal) {
          p.hp = Math.min(p.maxHp, p.hp + 2);
          spawnHealOrb(e.x + rand(-4, 4), e.y + rand(-2, 4), 4);
        }
        if (p.critThunder) {
          drawLightning(e.x, e.y, '#d8c0ff', true, 1.6, 0.16);
          const around = game.enemies.filter((o) => !o.dead && o !== e && dist(o.x, o.y, e.x, e.y) < 45);
          for (const o of around.slice(0, 3)) damageEnemy(o, p.atk * p.damageMult * 0.55, { color: '#d9c7ff', dot: true });
        }
        if (p.relicCritChain && !opts.noRelic) {
          const around = game.enemies
            .filter((o) => !o.dead && o !== e && dist(o.x, o.y, e.x, e.y) < 80)
            .sort((a, b) => dist(a.x, a.y, e.x, e.y) - dist(b.x, b.y, e.x, e.y));
          for (const o of around.slice(0, 2)) {
            addEffect('lightning', {
              points: lightningPoints(e.x, e.y, o.x, o.y, 5, 4),
              color: '#c8b0ff', width: 1, life: 0.13, sky: false
            });
            damageEnemy(o, p.atk * p.damageMult * 0.35, { color: '#d9c7ff', dot: true, noRelic: true, knock: 2 });
          }
        }
        if (p.capCritHeal) p.hp = Math.min(p.maxHp, p.hp + p.maxHp * 0.02);
        // 灵台清明 · 圆满：critHeal 按最大气血比例回复（旧版为固定点数且未被读取）。
        if (p.critHeal > 0) p.hp = Math.min(p.maxHp, p.hp + p.maxHp * p.critHeal);
        if (p.capCritShield) {
          p.shield += 1;
          p.shieldMax = Math.max(p.shieldMax, p.shield);
        }
        if (p.capCritChain && !opts.noRelic) chainLightning(e.x, e.y, e, 2, p.atk * p.damageMult * 0.6);
        if (p.capCritEcho) {
          fireSword(e, { damage: { amount: p.atk * p.damageMult * 0.4, crit: false }, speedMult: 1.2, life: 0.8, pierce: 1 });
        }
        if (p.cls === 'sword' && (p.capCritSword || p.capSwordCritEcho)) {
          fireSword(e, { damage: { amount: p.atk * p.damageMult * 0.5, crit: false }, speedMult: 1.3, life: 0.8, pierce: 1 });
        }
        if (p.sampleCapstone) {
          // 圆满样本：暴击时额外弹射一道剑气（复用了飞剑原语）。
          fireSword(e, {
            damage: { amount: p.atk * p.damageMult * 0.5, crit: false },
            speedMult: 1.35,
            life: 0.8,
            pierce: 1
          });
        }
      }
      if (!opts.noCapstone) {
        if (p.capSwordQi && Math.random() < 0.25) {
          const t = nearestEnemy(e.x, e.y, 190, e);
          if (t) fireSword(t, { damage: { amount: p.atk * p.damageMult * 0.5, crit: false }, speedMult: 1.3, life: 0.8, pierce: 1 });
        }
        if (p.explodeChance > 0 && Math.random() < p.explodeChance) {
          explodeAt(e.x, e.y, 28 * p.areaMult, p.atk * p.damageMult * 0.6, CLASS_DATA[p.cls].light, { knock: 6 });
        }
        if (p.frostNovaChance > 0 && Math.random() < p.frostNovaChance) {
          const nr = 38 * p.areaMult * (p.capFrostNovaBoost ? 1.5 : 1);
          addEffect('nova', { x: e.x, y: e.y, r: nr, color: '#bfe6f2', life: 0.5 });
          for (const o of game.enemies) {
            if (o.dead) continue;
            if (dist(o.x, o.y, e.x, e.y) < nr + o.r) {
              o.slowT = Math.max(o.slowT, 1.4);
              o.slowFactor = Math.min(o.slowFactor || 1, 0.45);
              if (p.capFrostFreeze) o.freezeT = Math.max(o.freezeT, 0.9);
              if (p.capFrostStop) o.slowFactor = 0;
            }
          }
          if (p.capFrostField) {
            game.fields.push({ type: 'frost', x: e.x, y: e.y, r: nr, life: 3, maxLife: 3, tick: 0.4, damage: p.atk * p.damageMult * 0.3, color: '#bfe6f2' });
          }
        }
        if (p.capSwordEcho && p.cls === 'sword' && Math.random() < 0.2) {
          const echoTarget = nearestEnemy(e.x, e.y, 170, e);
          if (echoTarget) {
            fireSword(echoTarget, {
              damage: { amount: p.atk * p.damageMult * 0.45, crit: false },
              speedMult: 1.25, life: 0.8, pierce: 1
            });
          }
        }
        const stormChance = p.stormChance + (p.capThunderLowStorm && p.hp / p.maxHp < 0.35 ? 0.2 : 0);
        if (stormChance > 0 && Math.random() < stormChance) {
          const sx = e.x;
          const sy = e.y;
          const stormR = 34 * p.areaMult * (p.capStormArea ? 1.3 : 1);
          let stormDmg = p.atk * p.damageMult * 0.8 * (p.capStormDamage ? 1.5 : 1);
          if (p.capStormCrit && Math.random() < p.critChance) stormDmg *= p.critMult;
          drawLightning(sx, sy, CLASS_DATA.thunder.light, true, 1.8, 0.16);
          if (p.capStormArea) {
            addEffect('nova', { x: sx, y: sy, r: stormR, color: CLASS_DATA.thunder.light, life: 0.4 });
            for (const o of game.enemies) {
              if (o.dead) continue;
              if (dist(o.x, o.y, sx, sy) < stormR + o.r) {
                damageEnemy(o, stormDmg * 0.7, {
                  color: '#d9c7ff', dot: true, noCapstone: true,
                  knock: p.capStormKnock ? 12 : 2
                });
              }
            }
          } else {
            damageEnemy(e, stormDmg, {
              color: '#d9c7ff', dot: true, noCapstone: true,
              knock: p.capStormKnock ? 12 : 2
            });
          }
          if (p.capStormStun && !e.boss) e.stunT = Math.max(e.stunT || 0, 0.7);
          if (p.capStormChain || p.capStormChainLightning) {
            chainLightning(sx, sy, e, p.capStormChainLightning ? 3 : 2, stormDmg * 0.5);
          }
          if (p.capStormField) {
            game.fields.push({
              type: 'storm', x: sx, y: sy, r: stormR * 0.9, life: 2.2, maxLife: 2.2,
              tick: 0.14, damage: stormDmg * 0.25, color: '#b79be9'
            });
          }
        }
        if (p.capSwordExplode && Math.random() < 0.2) {
          explodeAt(e.x, e.y, 30 * p.areaMult, p.atk * p.damageMult * 0.5, CLASS_DATA.sword.light, { knock: 6 });
        }
        if (p.capSwordFreeze && Math.random() < 0.15) {
          e.freezeT = Math.max(e.freezeT, 0.9);
        }
        if (p.capSwordBurn && Math.random() < 0.2) {
          e.burnT = Math.max(e.burnT, 3);
          e.burnDps = Math.max(e.burnDps || 0, p.atk * p.damageMult * 0.2 * p.burnDpsMult);
        }
      }
      if (p.frostOnHit) {
        e.slowT = Math.max(e.slowT || 0, 1.0);
        e.slowFactor = Math.min(e.slowFactor || 1, 0.75);
      }
      if (p.burnChance > 0 && Math.random() < p.burnChance && !e.boss) {
        e.burnT = 3;
        e.burnDps = Math.max(e.burnDps || 0, p.atk * p.damageMult * 0.22 * (p.relicBurn ? 2 : 1));
      }
      if (p.relicChain && !opts.noRelic) {
        p.hitCount++;
        if (p.hitCount % 8 === 0) chainLightning(e.x, e.y, e, 2, p.atk * p.damageMult * 0.9);
      }
    }
    if (!opts.noKnock && !e.boss) {
      const kx = e.x - (opts.fromX ?? p.x);
      const ky = e.y - (opts.fromY ?? p.y);
      const kl = Math.hypot(kx, ky) || 1;
      const kn = opts.knock ?? 5;
      e.x += (kx / kl) * kn;
      e.y += (ky / kl) * kn;
    }
    if (e.hp <= 0) killEnemy(e);
    else checkBossPhase(e);
    return shown;
  }

  function tickEnemy(e, amount) {
    if (!e || e.dead) return;
    if (e.boss && e.invulnT > 0) return;
    e.hp -= amount;
    e.hitFlash = Math.max(e.hitFlash, 0.03);
    if (e.hp <= 0) killEnemy(e);
    else checkBossPhase(e);
  }

  function explodeAt(x, y, radius, damage, color, opts = {}) {
    const p = game.player;
    if (p && p.capTalismanLowArea && p.hp < p.maxHp * 0.35) radius *= 1.3;
    addEffect('ring', { x, y, r0: 4, r1: radius, color, life: 0.34, width: 2 });
    addEffect('flash', { x, y, r: radius * 0.55, color, life: 0.18 });
    spawnParticles(x, y, color, 12, 90, 2.4, 0.45, { drag: 3 });
    for (const e of game.enemies) {
      if (e.dead) continue;
      if (dist(e.x, e.y, x, y) <= radius + e.r) {
        const center = p && p.capExplodeCenter && dist(e.x, e.y, x, y) < radius * 0.35;
        const crit = opts.crit || (p && p.capExplodeCrit && Math.random() < p.critChance);
        damageEnemy(e, center ? damage * 2 : damage, {
          color, knock: (opts.knock ?? 8) + (p && p.capExplodeKnock ? 10 : 0),
          fromX: x, fromY: y, crit, noCapstone: true
        });
        if (p && p.capExplodeBurn) {
          e.burnT = Math.max(e.burnT, 2.5);
          e.burnDps = Math.max(e.burnDps || 0, p.atk * p.damageMult * 0.2 * p.burnDpsMult);
        }
        if (p && p.capExplodeSlow && !e.boss) {
          e.slowT = Math.max(e.slowT || 0, 1.4);
          e.slowFactor = Math.min(e.slowFactor || 1, 0.55);
        }
        if (opts.slow && !e.boss) {
          e.slowT = Math.max(e.slowT || 0, opts.slow);
          e.slowFactor = Math.min(e.slowFactor || 1, 0.62);
        }
      }
    }
    if (p && p.capExplodeChain && !opts.noChain) {
      const t = nearestEnemy(x, y, radius + 30);
      if (t) chainLightning(x, y, t, 1 + (p.chainJumps || 0), damage * 0.6);
    }
    if (p && p.capExplodeChainLightning) {
      drawLightning(x, y, CLASS_DATA.thunder.light, true, 1.8, 0.18);
      for (const e of game.enemies) {
        if (!e.dead && dist(e.x, e.y, x, y) < radius + 24) {
          damageEnemy(e, damage * 0.45, { color: '#d9c7ff', dot: true, noCapstone: true });
        }
      }
    }
    if (p && p.capExplodeField) {
      game.fields.push({ type: 'fire', x, y, r: radius * 0.8, life: 3, maxLife: 3, damage: 6, tick: 0.5, color: '#e38b58' });
    }
    if (p && p.capFormationField) {
      game.fields.push({ type: 'frost', x, y, r: radius * 0.7, life: 3, maxLife: 3, tick: 0.4, damage: p.atk * p.damageMult * 0.25, color: '#bfe6f2' });
    }
    screenShake(opts.shake ?? 1.6);
  }

  function spawnOrbs(x, y, totalValue, count) {
    count = count || clamp(Math.round(totalValue / 2.5), 1, 3);
    const each = totalValue / count;
    for (let i = 0; i < count; i++) {
      const a = rand(0, TAU);
      game.orbs.push({
        x, y,
        vx: Math.cos(a) * rand(15, 50),
        vy: Math.sin(a) * rand(15, 50) - 10,
        value: each, age: 0, phase: rand(0, TAU), collected: false
      });
    }
  }

  // 统一治疗光点入口：基础掉落、血玉扳指、血珠都从这里生成。
  function spawnHealOrb(x, y, value, opts = {}) {
    game.orbs.push({
      x, y,
      vx: opts.vx ?? rand(-20, 20),
      vy: opts.vy ?? rand(-40, -12),
      value, kind: 'heal', bloodBead: !!opts.bloodBead,
      age: 0, phase: rand(0, TAU), collected: false
    });
  }

  function killEnemy(e) {
    if (e.dead) return;
    e.dead = true;
    const p = game.player;
    game.kills++;
    game.hitstop = Math.max(game.hitstop, e.boss ? 0.09 : 0.022);
    if (e.boss) {
      onBossDefeated(e);
      return;
    }
    const base = ENEMY_TYPES[e.type] || {};
    const color = e.elite ? '#e7c078'
      : (e.type === 'paper' || e.type === 'scroll') ? '#ead8b3'
        : e.type === 'stone' ? '#91aa83'
          : e.type === 'censer' ? '#c98a4a'
            : (e.type === 'drowned' || e.type === 'wisp') ? '#a8d4e8'
              : e.type === 'courier' ? '#d8b06a'
                : e.type === 'lantern' ? '#7fe0b0'
                  : e.type === 'shadow' ? '#b79be9'
                    : '#7aa695';
    spawnParticles(e.x, e.y, color, e.elite ? 20 : 11, e.elite ? 105 : 70, 2.6, 0.5, { drag: 2.5 });
    spawnParticles(e.x, e.y, '#0a100e', 8, 60, 3, 0.5, { drag: 3 });
    addEffect('ring', { x: e.x, y: e.y, r0: 2, r1: e.r + 12, color, life: 0.3, width: 1.2 });
    game.decals.push({
      x: e.x + rand(-3, 3), y: e.y + rand(0, 5), r: rand(3, e.r * 0.8),
      color: '#050a08', alpha: e.elite ? 0.32 : 0.2, life: 8, maxLife: 8
    });
    if (game.decals.length > 70) game.decals.shift();
    if (e.xp > 0) spawnOrbs(e.x, e.y, e.xp * (e.elite ? BALANCE.enemy.eliteXp : 1), e.elite ? 4 : undefined);
    AudioFX.kill();

    if (base.deathBomb) {
      const bombDmg = base.deathBomb.damage * (base.damage ? e.damage / base.damage : 1);
      game.hazards.push({
        x: e.x, y: e.y, r: base.deathBomb.r, delay: 0.7, maxDelay: 0.7,
        damage: bombDmg, life: 1.2, color: '#c98a4a', field: base.deathBomb.field
      });
      addEffect('target', { x: e.x, y: e.y, r: base.deathBomb.r, color: '#c98a4a', life: 0.7 });
      spawnParticles(e.x, e.y, '#e38b58', 12, 55, 2, 0.6, { drag: 2, glow: true });
    }
    if (base.split) {
      for (let i = 0; i < base.split; i++) {
        const a = (i / base.split) * TAU + rand(0, 0.6);
        spawnEnemy('wisp', e.x + Math.cos(a) * 14, e.y + Math.sin(a) * 12, {});
      }
    }
    if (base.support) {
      for (const other of game.enemies) {
        if (other.dead || other === e) continue;
        if (dist(other.x, other.y, e.x, e.y) < 96) {
          other.buffT = Math.max(other.buffT || 0, 1.5);
          spawnParticles(other.x, other.y - 4, '#7fe0b0', 3, 25, 1.5, 0.4, { drag: 2, glow: true });
        }
      }
    }
    if (p) {
      if (p.capKillHaste) p.hasteT = 3;
      if (p.relicKillHaste) p.hasteT = Math.max(p.hasteT || 0, 2.5);
      if (p.killHeal > 0) p.hp = Math.min(p.maxHp, p.hp + p.maxHp * p.killHeal);
      // 基础治疗光点掉落：让「医者」「引魂」的治疗光点加成有可加成的对象。
      if (Math.random() < BALANCE.heal.healOrbDropChance) {
        spawnHealOrb(e.x, e.y, BALANCE.heal.healOrbValue);
      }
      // 血珠：通用机缘与血络圆满共用同一掉落入口，概率与回复量都来自机缘层定义。
      if (p.bloodBeadChance > 0 && Math.random() < p.bloodBeadChance) {
        spawnHealOrb(e.x, e.y, p.maxHp * p.bloodBeadHeal, { bloodBead: true });
      }
      if (p.bloodVesselBeadChance > 0 && Math.random() < p.bloodVesselBeadChance) {
        spawnHealOrb(e.x, e.y, p.maxHp * p.bloodVesselBeadHeal, { bloodBead: true });
      }
      if (p.shieldOnKill > 0) {
        p.shield += p.shieldOnKill;
        p.shieldMax = Math.max(p.shieldMax, p.shield);
      }
      if (p.capDashReset || p.capChainKillCd) p.dashCd = 0;
      if (p.capSkillKillCd) p.skillCd = Math.max(0, p.skillCd - 0.6);
      if (p.capChainCd && game._chainDepth > 0) p.skillCd = Math.max(0, p.skillCd - 0.5);
      if (p.capSwordKillStack && p.cls === 'sword') p.swordKillStack = Math.min(10, (p.swordKillStack || 0) + 1);
      if (p.capTalismanKillStack && p.cls === 'talisman') p.talismanKillStack = Math.min(10, (p.talismanKillStack || 0) + 1);
      if (p.capThunderKillStack && p.cls === 'thunder') p.thunderKillStack = Math.min(10, (p.thunderKillStack || 0) + 1);
      if (p.capSkillXp && game.time - (p.lastSkillAt || -99) < 2) gainXp(3);
      if (p.capKillHealChance && Math.random() < 0.25) p.hp = Math.min(p.maxHp, p.hp + p.maxHp * 0.02);
      if (p.capSwordKillHeal && p.cls === 'sword') p.hp = Math.min(p.maxHp, p.hp + 1);
      if (p.capTalismanKillHeal && p.cls === 'talisman') p.hp = Math.min(p.maxHp, p.hp + 1);
      if (p.capThunderKillHeal && p.cls === 'thunder') p.hp = Math.min(p.maxHp, p.hp + 1);
      if (p.capFrostHeal && (e.freezeT > 0 || e.slowT > 0)) p.hp = Math.min(p.maxHp, p.hp + 2);
      if (p.capFrostShatter && e.freezeT > 0) {
        explodeAt(e.x, e.y, 34, p.atk * p.damageMult * 0.5, '#bfe6f2', { slow: 1, knock: 5 });
      }
      if (p.capBurnField && e.burnT > 0) {
        game.fields.push({ type: 'fire', x: e.x, y: e.y, r: 30, life: 3, maxLife: 3, damage: 6, tick: 0.5, color: '#e38b58' });
      }
      if (p.capEliteRelic && e.elite && !e.relicDrop) dropRelic();
    }
    if (p && p.capBurnSpread && e.burnT > 0) {
      let spread = null;
      let best = 80;
      for (const other of game.enemies) {
        if (other.dead || other === e || other.boss) continue;
        const dd = dist(other.x, other.y, e.x, e.y);
        if (dd < best) { best = dd; spread = other; }
      }
      if (spread) {
        spread.burnT = Math.max(spread.burnT, 3);
        spread.burnDps = Math.max(spread.burnDps || 0, e.burnDps || p.atk * p.damageMult * 0.2);
        addEffect('ring', { x: spread.x, y: spread.y, r0: 2, r1: 18, color: '#e38b58', life: 0.35, width: 1.2 });
      }
    }
    if (game.player.relicBurn && e.burnT > 0) {
      let spread = null;
      let best = 70;
      for (const other of game.enemies) {
        if (other.dead || other === e || other.boss) continue;
        const dd = dist(other.x, other.y, e.x, e.y);
        if (dd < best) { best = dd; spread = other; }
      }
      if (spread) {
        spread.burnT = Math.max(spread.burnT, 3);
        spread.burnDps = Math.max(spread.burnDps || 0, e.burnDps || 0);
        addEffect('ring', { x: spread.x, y: spread.y, r0: 2, r1: 18, color: '#e38b58', life: 0.35, width: 1.2 });
      }
    }
    if (e.relicDrop) dropRelic();
    if (e.elite) {
      screenShake(3);
      if (!e.relicDrop) showToast('精英妖物伏诛 · 修为大增');
    }
  }

  function onBossDefeated(e) {
    const chapter = CHAPTERS[game.chapterIndex];
    const final = game.chapterIndex >= CHAPTERS.length - 1;
    game.bossDefeatedThisChapter = true;
    game.chapterStats = { kills: game.kills - game.chapterKillsStart, time: Math.round(game.chapterTime) };
    game.boss = null;
    game.enemyBullets = [];
    game.hazards = [];
    game.fields = [];
    for (const other of game.enemies) {
      if (!other.dead && other !== e) {
        other.dead = true;
        spawnParticles(other.x, other.y, '#d8b06a', 5, 45, 2, 0.5, {});
      }
    }
    game.flash = 0.65;
    game.flashColor = final ? '#f4e3c3' : '#c95d48';
    screenShake(7);
    addEffect('ring', { x: e.x, y: e.y, r0: 10, r1: final ? 180 : 130, color: '#f1d59b', life: 1.0, width: 3 });
    spawnParticles(e.x, e.y, '#f1d59b', final ? 60 : 44, 150, 3, 1.4, { drag: 1.1, glow: true });
    spawnParticles(e.x, e.y, '#c95d48', final ? 36 : 26, 110, 2.6, 1.1, { drag: 1.4 });
    dom.bossWrap.classList.add('is-hidden');
    if (final) {
      game.chapterCleared = CHAPTERS.length;
      pendingVictory(e);
    } else {
      showBanner(`${chapter.bossName} 伏诛`, `${chapter.numeral} · 已清`);
      showToast('劫余 · 且缓一口气');
      AudioFX.level();
      game.pendingChapter = 1.5;
    }
  }

  function pendingVictory(e) {
    game.pendingWin = 1.45;
    showBanner('天劫已渡', '长生路启');
    AudioFX.level();
    dom.bossWrap.classList.add('is-hidden');
  }

  function checkBossPhase(e) {
    if (!e || e.dead || !e.boss) return;
    if (e.type === 'boss') {
      if (!e.enraged && e.hp < e.maxHp * 0.5) enrageBoss(e);
    } else if (e.type === 'boss2') {
      if (e.bossPhase < 2 && e.hp < e.maxHp * 0.6) enterMonkPhase2(e);
    } else if (e.type === 'boss3') {
      if (e.bossPhase < 2 && e.hp < e.maxHp * 0.66) enterHeavenPhase(e, 2);
      else if (e.bossPhase < 3 && e.hp < e.maxHp * 0.33) enterHeavenPhase(e, 3);
    } else if (e.type === 'boss4') {
      if (e.bossPhase < 2 && e.hp < e.maxHp * 0.6) enterSwordPhase(e);
    } else if (e.type === 'boss5') {
      if (e.bossPhase < 2 && e.hp < e.maxHp * 0.66) enterDanxiaPhase(e, 2);
      else if (e.bossPhase < 3 && e.hp < e.maxHp * 0.33) enterDanxiaPhase(e, 3);
    }
  }

  function enterMonkPhase2(e) {
    e.bossPhase = 2;
    e.enraged = true;
    e.invulnT = 1.2;
    e.dmgReduction = 0.25;
    e.shield = e.maxHp * 0.3;
    e.shieldMax = e.shield;
    game.enemyBullets = [];
    game.flash = 0.4;
    game.flashColor = '#f1d59b';
    screenShake(6);
    showBanner('金身不坏', '无相僧 · 二相');
    showToast('无相僧 · 金身护体');
    spawnParticles(e.x, e.y, '#f1d59b', 36, 110, 3, 0.9, { drag: 1.5, glow: true });
    addEffect('ring', { x: e.x, y: e.y, r0: 6, r1: 90, color: '#f1d59b', life: 0.7, width: 2.5 });
    AudioFX.boss();
  }

  function enterHeavenPhase(e, phase) {
    e.bossPhase = phase;
    e.invulnT = 1.2;
    e.enraged = phase >= 2;
    game.enemyBullets = [];
    game.flash = 0.5;
    game.flashColor = phase === 2 ? '#e38b58' : '#b79be9';
    screenShake(7);
    showBanner(phase === 2 ? '火劫' : '心魔劫', phase === 2 ? '焚尽八荒' : '万念俱焚');
    spawnParticles(e.x, e.y, phase === 2 ? '#e38b58' : '#b79be9', 44, 130, 3, 1.0, { drag: 1.3, glow: true });
    addEffect('ring', { x: e.x, y: e.y, r0: 8, r1: 120, color: phase === 2 ? '#e38b58' : '#b79be9', life: 0.8, width: 3 });
    AudioFX.boss();
  }

  function enterSwordPhase(e) {
    e.bossPhase = 2;
    e.enraged = true;
    e.invulnT = 1.2;
    e.dmgReduction = 0.18;
    game.enemyBullets = [];
    game.flash = 0.45;
    game.flashColor = '#bfe6f2';
    screenShake(7);
    showBanner('断剑风暴', '残剑仙 · 二相');
    showToast('残剑仙 · 万剑齐鸣');
    spawnParticles(e.x, e.y, '#bfe6f2', 40, 125, 3, 0.9, { drag: 1.4, glow: true });
    addEffect('ring', { x: e.x, y: e.y, r0: 8, r1: 110, color: '#bfe6f2', life: 0.8, width: 3 });
    AudioFX.boss();
  }

  function enterDanxiaPhase(e, phase) {
    e.bossPhase = phase;
    e.enraged = phase >= 2;
    e.invulnT = 1.2;
    game.enemyBullets = [];
    game.flash = 0.5;
    game.flashColor = phase === 2 ? '#ff9a5c' : '#f1d59b';
    screenShake(7);
    showBanner(phase === 2 ? '地火喷发' : '丹炉爆发', phase === 2 ? '丹霞老祖 · 二转' : '丹霞老祖 · 三转');
    showToast(phase === 2 ? '丹霞老祖 · 地火翻涌' : '丹霞老祖 · 丹成九转');
    spawnParticles(e.x, e.y, phase === 2 ? '#ff9a5c' : '#f1d59b', 44, 130, 3, 1.0, { drag: 1.3, glow: true });
    addEffect('ring', { x: e.x, y: e.y, r0: 8, r1: 120, color: phase === 2 ? '#ff9a5c' : '#f1d59b', life: 0.8, width: 3 });
    AudioFX.boss();
  }

  /* ============================================================
     PLAYER ACTIONS
     ============================================================ */
  function fireSword(target, opts = {}) {
    const p = game.player;
    const d = CLASS_DATA.sword;
    const speed = (p.projSpeed || 330) * (opts.speedMult || 1);
    const angle = opts.angle ?? Math.atan2(target.y - p.y, target.x - p.x);
    const damage = opts.damage ?? rollDamage(1);
    const swordDamage = damage.amount * (p.swordDamageMult || 1);
    game.projectiles.push({
      type: opts.big ? 'greatsword' : 'sword',
      x: p.x + Math.cos(angle) * 9,
      y: p.y - 1 + Math.sin(angle) * 9,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      r: opts.big ? 3 : 2,
      life: opts.life || 1.25,
      maxLife: opts.life || 1.25,
      damage: swordDamage, crit: damage.crit,
      hitsLeft: opts.pierce ?? (1 + p.pierce + (p.capPhaseSword ? 2 : 0)),
      hitIds: new Set(),
      color: d.color, trail: [], angle
    });
    addEffect('muzzle', { x: p.x + Math.cos(angle) * 7, y: p.y + Math.sin(angle) * 7, color: d.light, life: 0.18, angle });
  }

  function fireTalisman(target) {
    const p = game.player;
    const d = CLASS_DATA.talisman;
    const angle = Math.atan2(target.y - p.y, target.x - p.x);
    const roll = rollDamage(1);
    game.projectiles.push({
      type: 'talisman',
      x: p.x + Math.cos(angle) * 8,
      y: p.y - 2 + Math.sin(angle) * 8,
      vx: Math.cos(angle) * 205,
      vy: Math.sin(angle) * 205,
      r: 4, life: 2.2, maxLife: 2.2,
      damage: roll.amount, crit: roll.crit,
      target, turn: 4.8,
      radius: 26 * p.areaMult,
      color: d.color, trail: [], angle, spin: 0, hitIds: new Set()
    });
    addEffect('muzzle', { x: p.x + Math.cos(angle) * 7, y: p.y + Math.sin(angle) * 7, color: d.light, life: 0.2, angle });
  }

  function thunderStrike(target) {
    const p = game.player;
    const d = CLASS_DATA.thunder;
    const dmg = rollDamage(1);
    drawLightning(target.x, target.y, d.light, true, 2, 0.2);
    damageEnemy(target, dmg.amount, { crit: dmg.crit, color: d.light, knock: 4 });
    addEffect('flash', { x: target.x, y: target.y, r: 16, color: d.light, life: 0.14 });
    const nearby = game.enemies.filter((e) => !e.dead && e !== target && dist(e.x, e.y, target.x, target.y) < 30);
    for (const e of nearby) damageEnemy(e, dmg.amount * 0.55, { color: d.light, dot: true, knock: 3 });
    spawnParticles(target.x, target.y, d.light, 8, 65, 2, 0.35, { drag: 3, glow: true });
    screenShake(1.2);
    game.flash = Math.max(game.flash, 0.05);
    game.flashColor = d.light;
  }

  function attackTarget() {
    const p = game.player;
    const boss = game.boss;
    if (boss && !boss.dead && dist(p.x, p.y, boss.x, boss.y) < 205) return boss;
    return nearestEnemy(p.x, p.y, 380);
  }

  function doBasicAttack() {
    const p = game.player;
    const target = attackTarget();
    if (!target) return;
    p.atkTimer = p.attackInterval;
    p.attackCount++;
    p.facing = target.x < p.x ? -1 : 1;
    const baseAngle = Math.atan2(target.y - p.y, target.x - p.x);
    const fire = (t, angle) => {
      if (p.cls === 'sword') fireSword(t, angle == null ? {} : { angle });
      else if (p.cls === 'talisman') fireTalisman(t);
      else thunderStrike(t);
    };
    fire(target);
    for (let i = 0; i < (p.extraShots || 0); i++) {
      fire(target, baseAngle + (i % 2 ? 1 : -1) * (0.1 + i * 0.04));
    }
    if (p.capTripleShot && p.attackCount % 3 === 0) {
      fire(target, baseAngle - 0.12);
      fire(target, baseAngle + 0.12);
    }
    if (p.capDoubleStrike && p.attackCount % 6 === 0) fire(target);
    if (p.capSwordRain && p.attackCount % 5 === 0) {
      for (const e of game.enemies.filter((x) => !x.dead).slice(0, 3)) {
        fireSword(e, { speedMult: 1.2, life: 0.9 });
      }
    }
    if (p.capGreatSword && p.attackCount % 8 === 0) {
      fireSword(target, {
        big: true,
        damage: { amount: p.atk * p.damageMult * 2, crit: Math.random() < p.critChance },
        pierce: 2,
        speedMult: 0.9,
        life: 1.4
      });
    }
    if (p.chain > 0 && p.attackCount % 5 === 0) {
      chainLightning(
        p.x, p.y - 6, target,
        1 + p.chain + (p.chainJumps || 0),
        p.atk * p.damageMult * 0.9 * (1 + (p.chainDamage || 0) + (p.capChainDamage ? 0.5 : 0))
      );
    }
    if (p.capSwordRamp && p.cls === 'sword') p.hasteT = Math.max(p.hasteT || 0, 0.6);
    if (p.capTalismanRamp && p.cls === 'talisman') p.hasteT = Math.max(p.hasteT || 0, 0.6);
    if (p.capThunderRamp && p.cls === 'thunder') p.hasteT = Math.max(p.hasteT || 0, 0.6);
  }

  function castSkill() {
    const p = game.player;
    const d = CLASS_DATA[p.cls];
    p.skillCd = p.skillMax;
    p.invuln = Math.max(p.invuln, 0.5);
    AudioFX.cast(p.cls);
    game.flash = 0.28;
    game.flashColor = d.color;
    screenShake(3.5);
    addEffect('rune', { x: p.x, y: p.y, r: 42, color: d.light, life: 0.9 });
    addEffect('ring', { x: p.x, y: p.y, r0: 8, r1: 70, color: d.light, life: 0.55, width: 2 });
    spawnParticles(p.x, p.y, d.light, 26, 90, 2.6, 0.7, { drag: 2, glow: true });

    if (p.cls === 'sword') {
      const count = 18;
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * TAU + 0.12;
        const damage = {
          amount: p.atk * p.damageMult * p.skillPower * (0.9 + (i % 3) * 0.06),
          crit: Math.random() < p.critChance + (p.capSkillCrit ? 0.15 : 0)
        };
        game.projectiles.push({
          type: 'greatsword',
          x: p.x + Math.cos(angle) * 13,
          y: p.y + Math.sin(angle) * 13,
          vx: Math.cos(angle) * 320,
          vy: Math.sin(angle) * 320,
          r: 3, life: 1.25, maxLife: 1.25,
          damage: damage.amount * (p.swordDamageMult || 1), crit: damage.crit,
          hitsLeft: 1, hitIds: new Set(),
          color: d.light, trail: [], angle, skill: true
        });
      }
      const focus = game.boss && !game.boss.dead ? game.boss : nearestEnemy(p.x, p.y, 360);
      for (let i = 0; i < 8; i++) {
        game.tasks.push({
          t: 0.12 + i * 0.075,
          fn: () => {
            const target = focus && !focus.dead ? focus : randomEnemyIn(p.x, p.y, 230);
            const tx = target ? target.x + rand(-16, 16) : p.x + rand(-80, 80);
            const ty = target ? target.y + rand(-9, 9) : p.y + rand(-55, 55);
            addEffect('swordfall', { x: tx, y: ty, color: d.light, life: 0.38 });
            addEffect('ring', { x: tx, y: ty, r0: 2, r1: 22, color: d.light, life: 0.32, width: 1.2 });
            spawnParticles(tx, ty, d.light, 6, 58, 2, 0.36, { drag: 2.4, glow: true });
            for (const e of game.enemies) {
              if (!e.dead && dist(e.x, e.y, tx, ty) < 23 + e.r) {
                damageEnemy(e, p.atk * p.damageMult * p.skillPower * 0.82, { color: d.light, knock: 10, crit: Math.random() < p.critChance + (p.capSkillCrit ? 0.15 : 0) });
              }
            }
          }
        });
      }
      showToast('万剑归宗 · 剑雨倾天');
    } else if (p.cls === 'talisman') {
      const radius = 136;
      for (const e of game.enemies) {
        if (e.dead) continue;
        if (dist(e.x, e.y, p.x, p.y) <= radius + e.r) {
          damageEnemy(e, p.atk * p.damageMult * p.skillPower * 2.1, { color: d.light, knock: 18, crit: Math.random() < p.critChance + (p.capSkillCrit ? 0.15 : 0) });
          if (!e.boss) {
            e.freezeT = 1.9;
            e.slowT = Math.max(e.slowT || 0, 2.6);
            e.slowFactor = 0.35;
          } else {
            e.slowT = Math.max(e.slowT || 0, 2);
            e.slowFactor = 0.65;
          }
        }
      }
      game.fields.push({
        type: 'frost', x: p.x, y: p.y, r: radius, life: 4.2, maxLife: 4.2,
        tick: 0.35, damage: p.atk * p.damageMult * p.skillPower * 0.3, color: d.color
      });
      addEffect('nova', { x: p.x, y: p.y, r: radius, color: d.light, life: 0.7 });
      addEffect('frostburst', { x: p.x, y: p.y, r: radius, color: d.light, life: 0.55 });
      spawnParticles(p.x, p.y, '#d9f3ff', 40, 150, 2.4, 0.8, { drag: 1.8, glow: true });
      showToast('霜天冻地 · 寒域凝形');
    } else {
      game.fields.push({
        type: 'storm', x: p.x, y: p.y, r: 152, life: 1.8, maxLife: 1.8,
        tick: 0.11, damage: p.atk * p.damageMult * p.skillPower * 0.72, color: d.color
      });
      for (let i = 0; i < 4; i++) {
        const e = randomEnemyIn(p.x, p.y, 210) || { x: p.x + rand(-80, 80), y: p.y + rand(-60, 60) };
        game.tasks.push({
          t: 0.12 + i * 0.16,
          fn: () => {
            drawLightning(e.x, e.y, d.light, true, 2.2, 0.26);
            if (e && !e.dead) damageEnemy(e, p.atk * p.damageMult * p.skillPower * 1.05, { color: d.light });
            spawnParticles(e.x, e.y, d.light, 9, 85, 2, 0.5, { glow: true, drag: 2 });
          }
        });
      }
      showToast('九霄雷狱 · 天雷听令');
    }

    p.lastSkillAt = game.time;
    if (p.capSwordSkill && p.cls === 'sword') p.swordSkillT = 4;
    if (p.capTalismanSkill && p.cls === 'talisman') p.talismanSkillT = 4;
    if (p.capThunderSkill && p.cls === 'thunder') p.thunderSkillT = 4;
    if (p.capSkillShield) {
      p.shield += 15;
      p.shieldMax = Math.max(p.shieldMax, p.shield);
    }
    if (p.capSkillBurn || p.capSkillFreeze) {
      for (const e of game.enemies) {
        if (e.dead || e.boss || dist(e.x, e.y, p.x, p.y) > 175 + e.r) continue;
        if (p.capSkillBurn) {
          e.burnT = Math.max(e.burnT, 3);
          e.burnDps = Math.max(e.burnDps || 0, p.atk * p.damageMult * 0.3 * p.burnDpsMult);
        }
        if (p.capSkillFreeze) {
          e.freezeT = Math.max(e.freezeT, 1.0);
          e.slowT = Math.max(e.slowT, 2);
          e.slowFactor = Math.min(e.slowFactor || 1, 0.4);
        }
      }
    }
    if (p.capSkillChain) {
      const t = nearestEnemy(p.x, p.y, 230);
      if (t) chainLightning(p.x, p.y, t, 3, p.atk * p.damageMult * p.skillPower * 0.8);
    }
    if (p.capSkillExplode) {
      const t = game.boss && !game.boss.dead ? game.boss : nearestEnemy(p.x, p.y, 250);
      const ex = t ? t.x : p.x;
      const ey = t ? t.y : p.y;
      explodeAt(ex, ey, 70, p.atk * p.damageMult * p.skillPower * 1.2, d.light, { knock: 12 });
    }
    if (p.capSkillDouble && !p.skillEchoing) {
      p.skillEchoing = true;
      game.tasks.push({
        t: 0.2,
        fn: () => {
          if (game.state === 'playing') castSkill();
          p.skillEchoing = false;
        }
      });
    }
  }

  function enrageBoss(boss) {
    boss.enraged = true;
    boss.volleyTimer = Math.min(boss.volleyTimer, 1.2);
    screenShake(6);
    game.flash = 0.45;
    game.flashColor = '#c95d48';
    showBanner('山君震怒', '妖力尽释');
    showToast('墨山君 · 妖力暴涨');
    spawnParticles(boss.x, boss.y, '#d45c43', 36, 110, 3, 0.9, { drag: 1.5 });
    AudioFX.boss();
  }

  function hurtPlayer(amount, sourceX = null, sourceY = null) {
    const p = game.player;
    if (!p || game.state !== 'playing') return;
    if (p.invuln > 0 || p.dashTime > 0) return;
    if (p.capPeriodicGuard && p.periodicGuardTimer <= 0) {
      p.periodicGuardTimer = 10;
      addEffect('ring', { x: p.x, y: p.y, r0: 6, r1: 30, color: '#f1d59b', life: 0.4, width: 2 });
      addText(p.x, p.y - 18, '石心 · 免伤', '#f1d59b', 8, 0.8, -18);
      return;
    }
    if (p.capMoveDodge && (Math.abs(p.moveX) + Math.abs(p.moveY) > 0.1) && Math.random() < 0.05) return;
    let dmg = amount;
    const reduction = Math.min(0.6, (p.damageReduction || 0)
      + (p.capLowReduction && p.hp / p.maxHp < 0.3 ? 0.2 : 0)
      + (p.capThunderReduction ? 0.1 : 0));
    if (reduction > 0) dmg *= 1 - reduction;
    if (p.capThunderGuard && game.time >= (p.thunderGuardCd || 0)) {
      p.thunderGuardCd = game.time + 6;
      p.shield += 12;
      p.shieldMax = Math.max(p.shieldMax, p.shield);
      addEffect('ring', { x: p.x, y: p.y, r0: 8, r1: 26, color: CLASS_DATA.thunder.light, life: 0.35, width: 2 });
      addText(p.x, p.y - 20, '雷魄护体', CLASS_DATA.thunder.light, 8, 0.7, -18);
    }
    if (p.shield > 0) {
      const absorbed = Math.min(p.shield, dmg);
      p.shield -= absorbed;
      dmg -= absorbed;
      addEffect('ring', { x: p.x, y: p.y, r0: 10, r1: 20, color: '#c6e6ff', life: 0.25, width: 1.5 });
      if (p.shield <= 0) {
        showToast('护体玄光破碎');
        if (p.capShieldBurst) explodeAt(p.x, p.y, 48, p.atk * p.damageMult * 1.2, '#c6e6ff', { knock: 12 });
        if (p.capThunderShieldBurst) {
          drawLightning(p.x, p.y, CLASS_DATA.thunder.light, true, 2, 0.2);
          explodeAt(p.x, p.y, 44, p.atk * p.damageMult, '#d9c7ff', { knock: 10 });
        }
        if (p.capShieldFrost) {
          for (const e of game.enemies) {
            if (!e.dead && !e.boss && dist(e.x, e.y, p.x, p.y) < 70) {
              e.freezeT = Math.max(e.freezeT, 0.8);
              e.slowT = Math.max(e.slowT, 1.4);
              e.slowFactor = Math.min(e.slowFactor || 1, 0.5);
            }
          }
        }
        if (p.capShieldImmune) p.invuln = Math.max(p.invuln, 1);
        if (p.relicShieldBurst) explodeAt(p.x, p.y, 52, p.atk * p.damageMult * 1.1, '#c6e6ff', { knock: 12, shake: 2 });
      }
    }
    if (dmg > 0) {
      p.hp -= dmg;
      p.lastHurt = game.time;
      p.invuln = 0.82;
      game.shake = Math.max(game.shake, 5);
      game.flash = Math.max(game.flash, 0.18);
      game.flashColor = '#c95d48';
      addText(p.x, p.y - 16, '-' + Math.round(dmg), '#ff8a72', 9, 0.9, -22);
      spawnParticles(p.x, p.y, '#c95d48', 10, 65, 2, 0.45, { drag: 2.5 });
      AudioFX.hurt();
      if (sourceX !== null) {
        const a = Math.atan2(p.y - sourceY, p.x - sourceX);
        p.x += Math.cos(a) * 5;
        p.y += Math.sin(a) * 5;
      }
      if (p.capThorns || p.thorns > 0) {
        explodeAt(p.x, p.y, 40, 4 + (p.thorns || 0), '#d9c7ff', { knock: 8, shake: 2 });
      }
      if (p.capThunderThorns && sourceX !== null) {
        const e = randomEnemyIn(sourceX, sourceY, 90);
        if (e) {
          drawLightning(e.x, e.y, CLASS_DATA.thunder.light, true, 1.6, 0.18);
          damageEnemy(e, p.atk * p.damageMult * 0.9, { color: CLASS_DATA.thunder.light, knock: 6, dot: true });
        }
      }
      if (p.capFrostThorns && sourceX !== null) {
        const e = randomEnemyIn(sourceX, sourceY, 34);
        if (e && !e.boss) {
          e.freezeT = Math.max(e.freezeT, 0.8);
          e.slowT = Math.max(e.slowT, 1.4);
          e.slowFactor = Math.min(e.slowFactor || 1, 0.5);
        }
      }
      if (p.capHurtXp) gainXp(3);
      if (p.capHurtDash) p.dashCd = 0;
    }
    p.shieldTimer = 6;
    if (p.hp <= 0) {
      if (p.relicRevive && !p.relicReviveUsed) {
        p.relicReviveUsed = true;
        p.hp = 1;
        p.invuln = Math.max(p.invuln, 2);
        showBanner('续命灯', '一息尚存');
        showToast('续命灯 · 每章一次');
        addEffect('ring', { x: p.x, y: p.y, r0: 6, r1: 52, color: '#f1d59b', life: 0.7, width: 2.4 });
        spawnParticles(p.x, p.y, '#f1d59b', 26, 90, 2.4, 0.9, { drag: 1.8, glow: true });
        return;
      }
      p.hp = 0;
      endRun(false);
    }
  }

  /* ============================================================
     SPAWNING
     ============================================================ */
  function spawnPoint(minDistFromPlayer = 100) {
    const p = game.player;
    for (let i = 0; i < 24; i++) {
      const edge = randInt(0, 3);
      let x;
      let y;
      if (edge === 0) { x = rand(ARENA.l + 20, ARENA.r - 20); y = ARENA.t + rand(2, 12); }
      else if (edge === 1) { x = rand(ARENA.l + 20, ARENA.r - 20); y = ARENA.b - rand(2, 12); }
      else if (edge === 2) { x = ARENA.l + rand(2, 12); y = rand(ARENA.t + 10, ARENA.b - 10); }
      else { x = ARENA.r - rand(2, 12); y = rand(ARENA.t + 10, ARENA.b - 10); }
      if (dist(x, y, p.x, p.y) >= minDistFromPlayer) return { x, y };
    }
    return { x: ARENA.l + 12, y: ARENA.t + 12 };
  }

  function bossHpFor(chapter) {
    const diff = currentDifficulty();
    const levelMult = diff.id === 'tier1' ? BALANCE.boss.levelHpMultTier1 : BALANCE.boss.levelHpMultHard;
    return (chapter.bossHp + game.level * chapter.bossHpPerLevel * levelMult) * diff.hp;
  }

  function spawnEnemy(type, x = null, y = null, opts = {}) {
    const base = ENEMY_TYPES[type];
    if (!base) return null;
    let px = x;
    let py = y;
    if (px === null || py === null) {
      const point = spawnPoint(base.r >= 10 ? 120 : 95);
      px = point.x;
      py = point.y;
    }
    const chapter = CHAPTERS[game.chapterIndex] || CHAPTERS[0];
    const diff = currentDifficulty();
    const t = game.chapterTime;
    const E = BALANCE.enemy;
    const hpScale = (1 + t / E.hpTimeDivisor + Math.pow(t / E.hpQuadDivisor, 2) * E.hpQuadCoeff) * chapter.hpScale * diff.hp;
    const dmgScale = (1 + t / E.dmgTimeDivisor) * chapter.dmgScale * diff.dmg;
    const elite = opts.elite || false;
    const hp = (opts.hp ?? base.hp) * hpScale * (elite ? E.eliteHp : 1);
    const e = {
      type, name: base.name, boss: !!base.boss, x: px, y: py,
      r: base.r * (elite ? E.eliteRadius : 1),
      hp, maxHp: hp,
      speed: base.speed * (elite ? E.eliteSpeed : 1),
      damage: base.damage * dmgScale * (elite ? E.eliteDamage : 1),
      // 仅接触伤害吃削峰系数；远程弹幕与死亡爆裂保持原有伤害曲线。
      contactDamage: base.damage * dmgScale * (elite ? E.eliteDamage : 1) * (elite || base.boss ? 1 : E.contactDamageMult),
      xp: (base.xp || 0) * chapter.xpScale, elite,
      color: base.color, accent: base.accent,
      dead: false, hitFlash: 0, contactCd: 0,
      shootTimer: rand(1.1, 2.2), strafe: chance(0.5) ? 1 : -1,
      slowT: 0, slowFactor: 1, freezeT: 0, stunT: 0, buffT: 0,
      burnT: 0, burnDps: 0, burnTick: 0,
      orbitCd: 0, phase: rand(0, TAU),
      volleyTimer: 2.3, summonTimer: 5.6, stompTimer: 4.2,
      gridTimer: 3.2, fieldTimer: 3.6, shockTimer: 4.0, spiralTimer: 5.0,
      spiralBurst: 0, spiralTick: 0, spiralAngle: 0, volleyRot: rand(0, TAU),
      windT: 0, dashT: 0, restT: rand(0.8, 2.0), chargeAngle: 0,
      supportTimer: rand(0.5, 1.2),
      bossPhase: 1, invulnT: 0, dmgReduction: 0,
      enraged: false, angle: 0
    };
    if (base.shieldFrac) {
      e.shield = hp * base.shieldFrac;
      e.shieldMax = e.shield;
      e.shieldReduction = base.shieldReduction || 0;
    } else {
      e.shield = 0;
      e.shieldMax = 0;
      e.shieldReduction = 0;
    }
    if (base.boss) {
      e.hp = opts.hp ?? bossHpFor(chapter);
      e.maxHp = e.hp;
      e.damage = base.damage * diff.dmg;
      e.contactDamage = e.damage;
      e.xp = 0;
      game.boss = e;
    }
    game.enemies.push(e);
    addEffect('portal', { x: px, y: py + 3, color: elite ? '#e7c078' : base.accent, r: base.r + 6, life: 0.55 });
    spawnParticles(px, py, elite ? '#e7c078' : base.accent, elite ? 12 : 5, 35, 2, 0.45, { drag: 2 });
    return e;
  }

  function spawnBoss() {
    if (game.bossSpawned) return;
    const chapter = CHAPTERS[game.chapterIndex] || CHAPTERS[0];
    game.bossSpawned = true;
    game.stageIndex = chapter.stages.length - 1;
    BACKGROUND = getStageBackground(game.chapterIndex, game.stageIndex);
    buildWeather(chapter.theme, game.stageIndex);
    game.fields = [];
    // 妖王吞尽场上散妖，为决战留出空场。
    for (const e of game.enemies) {
      if (e.dead || e.boss) continue;
      e.dead = true;
      spawnParticles(e.x, e.y, '#d45c43', 6, 72, 2.2, 0.6, { drag: 2.2, glow: true });
      addEffect('ring', { x: e.x, y: e.y, r0: 1, r1: 12, color: '#d45c43', life: 0.3, width: 1 });
    }
    game.enemies = game.enemies.filter((e) => !e.dead || e.boss);
    const hp = bossHpFor(chapter);
    const diff = currentDifficulty();
    const boss = spawnEnemy(chapter.bossType, W / 2, ARENA.t + 52, { hp });
    if (!boss) return;
    boss.damage = chapter.bossDamage * diff.dmg;
    boss.summonTimer = 4.5;
    boss.stompTimer = 3.5;
    boss.gridTimer = 3.4;
    boss.fieldTimer = 4.5;
    boss.shockTimer = 6.0;
    boss.spiralTimer = 5.0;
    dom.bossName.textContent = chapter.bossName;
    showBanner('妖王降世', chapter.bossName);
    const last = game.chapterIndex >= CHAPTERS.length - 1;
    showToast(chapter.bossIntro || (last ? '击破妖王 · 方可问取长生' : '击破妖王 · 方可继续前行'));
    if (game.player && game.player.capBossHaste) game.player.speedBoostT = 8;
    game.flash = 0.5;
    game.flashColor = '#c95d48';
    screenShake(6);
    AudioFX.boss();
    spawnParticles(boss.x, boss.y, '#d45c43', 44, 130, 3, 1.1, { drag: 1.4 });
    addEffect('ring', { x: boss.x, y: boss.y, r0: 8, r1: 120, color: '#c95d48', life: 0.8, width: 3 });
  }

  function chooseEnemyType() {
    const chapter = CHAPTERS[game.chapterIndex] || CHAPTERS[0];
    const pool = chapter.pool
      .filter((entry) => game.chapterTime >= entry.from)
      .map((entry) => ({ type: entry.type, w: entry.w }));
    if (!pool.length) pool.push({ type: 'inkling', w: 1 });
    let total = 0;
    for (const x of pool) total += x.w;
    let roll = Math.random() * total;
    for (const x of pool) { roll -= x.w; if (roll <= 0) return x.type; }
    return pool[pool.length - 1].type;
  }

  function spawnWave() {
    const S = BALANCE.spawn;
    const alive = game.enemies.filter((e) => !e.dead).length;
    if (alive >= S.enemyCap) return;
    const t = game.chapterTime;
    const chapter = CHAPTERS[game.chapterIndex] || CHAPTERS[0];
    const willElite = t >= game.nextElite && !game.bossSpawned && t < chapter.bossTime - S.eliteBeforeBoss;
    let count = S.waveBase + (game.chapterIndex >= 1 ? S.waveChapterBonus : 0);
    for (const threshold of S.waveThresholds) if (t > threshold) count++;
    // 硬上限：整波（含可能同时出现的精英）不把存活数推过 34。
    count = Math.min(S.waveMax, count, S.enemyCap - alive - (willElite ? 1 : 0));
    for (let i = 0; i < count; i++) spawnEnemy(chooseEnemyType(), null, null, {});
    if (willElite) {
      game.nextElite = t + S.eliteEvery;
      spawnEnemy(chooseEnemyType(), null, null, { elite: true });
      showToast('精英妖物 · 现身');
    }
  }

  function spawnEliteTide() {
    const chapter = CHAPTERS[game.chapterIndex] || CHAPTERS[0];
    const cap = BALANCE.spawn.enemyCap;
    const alive = game.enemies.filter((e) => !e.dead).length;
    const room = Math.max(0, cap - alive);
    const nominal = BALANCE.spawn.eliteTideBase + game.chapterIndex * BALANCE.spawn.eliteTidePerChapter;
    // 精英潮同样不越过存活上限：给潮中精英预留 1 个位置。
    const count = Math.min(nominal, Math.max(0, room - 1));
    for (let i = 0; i < count; i++) {
      const a = (i / Math.max(1, count)) * TAU + rand(-0.15, 0.15);
      const x = clamp(game.player.x + Math.cos(a) * rand(150, 210), ARENA.l + 16, ARENA.r - 16);
      const y = clamp(game.player.y + Math.sin(a) * rand(110, 150), ARENA.t + 16, ARENA.b - 16);
      spawnEnemy(chooseEnemyType(), x, y, {});
    }
    const eliteType = chapter.pool[chapter.pool.length - 1].type;
    const elite = game.enemies.filter((e) => !e.dead).length < cap
      ? spawnEnemy(
        eliteType,
        clamp(game.player.x + rand(-60, 60), ARENA.l + 20, ARENA.r - 20),
        ARENA.t + 30,
        { elite: true }
      )
      : null;
    if (elite) {
      elite.relicDrop = true;
      elite.hp *= BALANCE.spawn.eliteTideHpBonus;
      elite.maxHp = elite.hp;
    }
    showBanner('精英潮', '妖气汹涌');
    showToast('击破潮中精英 · 必得遗物');
    game.flash = Math.max(game.flash, 0.2);
    game.flashColor = '#e7c078';
    screenShake(4);
  }

  /* ============================================================
     UPDATE
     ============================================================ */
  function update(dt) {
    game.visualTime += dt;
    if (game.shake > 0) {
      game.shake = Math.max(0, game.shake - dt * 18);
      game.shakeX = rand(-game.shake, game.shake);
      game.shakeY = rand(-game.shake, game.shake);
    } else {
      game.shakeX = 0;
      game.shakeY = 0;
    }
    if (game.flash > 0) game.flash = Math.max(0, game.flash - dt * 2.8);

    updateWeather(dt);
    if (game.state !== 'playing') return;
    if (game.hitstop > 0) {
      game.hitstop = Math.max(0, game.hitstop - dt);
      return;
    }

    game.time += dt;
    game.chapterTime += dt;
    updateStage();
    updatePlayer(dt);
    updateSpawner(dt);
    updateEnvironment(dt);
    updateEnemies(dt);
    updateProjectiles(dt);
    updateEnemyBullets(dt);
    updateOrbs(dt);
    updateFields(dt);
    updateHazards(dt);
    updateParticles(dt);
    updateEffects(dt);
    updateTexts(dt);
    updateTasks(dt);
    updateDecals(dt);

    if (game.pendingChapter > 0) {
      game.pendingChapter -= dt;
      if (game.pendingChapter <= 0) {
        enterInterlude();
        return;
      }
    }
    if (game.pendingWin > 0) {
      game.pendingWin -= dt;
      if (game.pendingWin <= 0) endRun(true);
    }

    game.enemies = game.enemies.filter((e) => !e.dead);
    updateHud();
  }

  function updateWeather(dt) {
    for (const w of game.weather) {
      w.x += (w.drift + Math.sin(game.visualTime * 0.6 + w.phase) * (4 + (w.sway || 0))) * dt;
      w.y += w.speed * dt * (w.rise ? -1 : 1);
      if (w.rise) {
        if (w.y < -4) { w.y = H + 4; w.x = rand(0, W); }
      } else if (w.y > H + 4) {
        w.y = -4;
        w.x = rand(0, W);
      }
      if (w.x < -4) w.x = W + 4;
      if (w.x > W + 4) w.x = -4;
    }
  }

  function updateStage() {
    const chapter = CHAPTERS[game.chapterIndex] || CHAPTERS[0];
    let idx = 0;
    for (let i = 0; i < chapter.stages.length; i++) if (game.chapterTime >= chapter.stages[i].t) idx = i;
    if (idx !== game.stageIndex) {
      game.stageIndex = idx;
      BACKGROUND = getStageBackground(game.chapterIndex, idx);
      buildWeather(chapter.theme, idx);
      game.envTimer = Math.min(game.envTimer, 6);
      if (idx > 0) {
        const parts = chapter.stages[idx].name.split(' · ');
        showBanner(parts[1] || chapter.stages[idx].name, parts[0] || chapter.numeral);
        game.flash = Math.max(game.flash, 0.15);
        game.flashColor = '#9fe8d3';
        const p = game.player;
        // 基础进境回血：时间驱动，不依赖清怪效率，覆盖“怪变多、清不动”的窗口。
        if (p && p.hp < p.maxHp) {
          p.hp = Math.min(p.maxHp, p.hp + p.maxHp * BALANCE.heal.stageHealPct);
          addText(p.x, p.y - 18, '进境 · 回气', '#8fe2c9', 8, 0.8, -18);
        }
        if (p && p.relicStageHeal) {
          p.hp = Math.min(p.maxHp, p.hp + p.maxHp * 0.08);
          addText(p.x, p.y - 18, '无字碑 · 回气', '#8fe2c9', 8, 0.8, -18);
        }
      }
    }
    if (!game.eliteTideDone && game.chapterTime >= chapter.eliteTideAt && !game.bossSpawned) {
      game.eliteTideDone = true;
      spawnEliteTide();
    }
    if (game.chapterTime >= chapter.bossTime && !game.bossSpawned) spawnBoss();
  }

  function updateSpawner(dt) {
    const chapter = CHAPTERS[game.chapterIndex] || CHAPTERS[0];
    const S = BALANCE.spawn;
    if (game.bossSpawned || game.bossDefeatedThisChapter || game.pendingChapter > 0 || game.chapterTime > chapter.bossTime - S.stopBeforeBoss) return;
    game.spawnTimer -= dt;
    if (game.spawnTimer <= 0) {
      spawnWave();
      game.spawnTimer = Math.max(S.intervalFloor, S.intervalBase - game.chapterTime * S.intervalTimeSlope - game.chapterIndex * S.intervalChapterSlope) * rand(S.intervalJitter[0], S.intervalJitter[1]);
    }
  }

  const ENV_NAMES = { rocks: '落石', buddha: '佛光', swords: '剑雨', fire: '地火', miasma: '瘴气' };

  function updateEnvironment(dt) {
    const chapter = CHAPTERS[game.chapterIndex] || CHAPTERS[0];
    if (!chapter.env) return;
    // 首领战期间暂停；首领战结束后恢复
    if (game.bossSpawned || game.bossDefeatedThisChapter) return;
    const p = game.player;
    if (!p) return;
    game.envTimer = (game.envTimer == null ? BALANCE.environment.firstAt : game.envTimer) - dt;
    if (game.envTimer > 0) return;

    const stage = game.stageIndex || 0;
    const diff = currentDifficulty();
    const ENV = BALANCE.environment;
    const dmg = Math.round(ENV.damageBase * (1 + game.chapterIndex * ENV.damagePerChapter + stage * ENV.damagePerStage) * diff.dmg);
    game.envTimer = Math.max(ENV.intervalFloor, ENV.intervalBase - game.chapterIndex * ENV.intervalPerChapter - stage * ENV.intervalPerStage) * rand(ENV.intervalJitter[0], ENV.intervalJitter[1]);
    game.envCount = (game.envCount || 0) + 1;
    game.envType = chapter.env;

    if (chapter.env === 'rocks') {
      const n = 2 + (stage >= 2 ? 1 : 0);
      for (let i = 0; i < n; i++) {
        const x = rand(ARENA.l + 44, ARENA.r - 44);
        const y = rand(ARENA.t + 34, ARENA.b - 24);
        game.hazards.push({ x, y, r: 30, delay: 1.1, maxDelay: 1.1, damage: dmg, life: 1.2, color: '#c9a06a', kind: 'rock' });
        addEffect('target', { x, y, r: 30, color: '#c9a06a', life: 1.1 });
      }
    } else if (chapter.env === 'buddha') {
      const spots = [{ x: p.x, y: p.y }];
      const extra = stage >= 2 ? 2 : 1;
      for (let i = 0; i < extra; i++) {
        spots.push({ x: rand(ARENA.l + 44, ARENA.r - 44), y: rand(ARENA.t + 34, ARENA.b - 24) });
      }
      for (const s of spots) {
        game.hazards.push({ x: s.x, y: s.y, r: 44, delay: 1.2, maxDelay: 1.2, damage: dmg, life: 1.4, color: '#f1d59b', kind: 'buddha' });
        addEffect('target', { x: s.x, y: s.y, r: 44, color: '#f1d59b', life: 1.2 });
      }
    } else if (chapter.env === 'swords') {
      const angle = rand(0, Math.PI);
      const x0 = clamp(p.x + rand(-60, 60), ARENA.l + 60, ARENA.r - 60);
      const y0 = clamp(p.y + rand(-40, 40), ARENA.t + 50, ARENA.b - 40);
      const n = 4 + (stage >= 3 ? 1 : 0);
      for (let i = 0; i < n; i++) {
        const t = (i - (n - 1) / 2) * 38;
        const x = clamp(x0 + Math.cos(angle) * t, ARENA.l + 22, ARENA.r - 22);
        const y = clamp(y0 + Math.sin(angle) * t, ARENA.t + 22, ARENA.b - 18);
        game.hazards.push({ x, y, r: 21, delay: 0.85 + i * 0.05, maxDelay: 0.85 + i * 0.05, damage: dmg, life: 1.2, color: '#bfe6f2', kind: 'sword' });
      }
      addEffect('line', { x1: x0 - Math.cos(angle) * 90, y1: y0 - Math.sin(angle) * 90, x2: x0 + Math.cos(angle) * 90, y2: y0 + Math.sin(angle) * 90, color: '#bfe6f2', life: 0.8 });
    } else if (chapter.env === 'fire') {
      const n = 2 + (stage >= 2 ? 1 : 0);
      for (let i = 0; i < n; i++) {
        const x = rand(ARENA.l + 50, ARENA.r - 50);
        const y = rand(ARENA.t + 40, ARENA.b - 30);
        game.hazards.push({ x, y, r: 34, delay: 1.0, maxDelay: 1.0, damage: dmg, life: 1.2, color: '#e38b58', field: 3, kind: 'fire' });
        addEffect('target', { x, y, r: 34, color: '#e38b58', life: 1.0 });
      }
    } else if (chapter.env === 'miasma') {
      game.fields.push({
        type: 'miasma', x: p.x + rand(-40, 40), y: p.y + rand(-30, 30),
        r: 54 + stage * 4, life: 6, maxLife: 6, damage: dmg, tick: 0.6,
        color: '#9ad6c0', vx: rand(-13, 13), vy: rand(-9, 9)
      });
    }
    const name = ENV_NAMES[chapter.env];
    if (name) showToast(`环境 · ${name}`);
  }

  function updatePlayer(dt) {
    const p = game.player;
    if (!p) return;
    p.invuln = Math.max(0, p.invuln - dt);
    p.dashCd = Math.max(0, p.dashCd - dt);
    p.skillCd = Math.max(0, p.skillCd - dt);
    p.hasteT = Math.max(0, (p.hasteT || 0) - dt);
    p.counterT = Math.max(0, (p.counterT || 0) - dt);
    p.atkTimer -= dt * (p.hasteT > 0 ? 1.25 : 1);
    p.orbitAngle += dt * 2.2;
    p.shieldTimer = Math.max(0, p.shieldTimer - dt);
    p.speedBoostT = Math.max(0, (p.speedBoostT || 0) - dt);
    p.envSlowT = Math.max(0, (p.envSlowT || 0) - dt);
    p.swordDashT = Math.max(0, (p.swordDashT || 0) - dt);
    p.talismanDashT = Math.max(0, (p.talismanDashT || 0) - dt);
    p.swordSkillT = Math.max(0, (p.swordSkillT || 0) - dt);
    p.talismanSkillT = Math.max(0, (p.talismanSkillT || 0) - dt);
    p.thunderSkillT = Math.max(0, (p.thunderSkillT || 0) - dt);
    if (p.capThunderRegen && p.hp < p.maxHp) p.hp = Math.min(p.maxHp, p.hp + dt * 1.5);
    if (p.shieldMax > 0 && p.shield < p.shieldMax && p.shieldTimer <= 0) {
      p.shield = Math.min(p.shieldMax, p.shield + dt * (12 + (p.shieldRegen || 0) + (p.shieldRegenBonus ? 12 : 0)));
    }
    if (p.regen > 0 && p.hp < p.maxHp) {
      // 灵泉 · 圆满：低血时回血速度翻倍。
      const regenMult = p.capLowHpRegen && p.hp / p.maxHp < BALANCE.heal.lowHpRegenThreshold
        ? BALANCE.heal.lowHpRegenMult : 1;
      p.hp = Math.min(p.maxHp, p.hp + p.regen * regenMult * dt);
    }
    if (p.capLowShield && !p.lowShieldGiven && p.hp / p.maxHp < 0.3) {
      p.lowShieldGiven = true;
      p.shieldMax += 30;
      p.shield += 30;
      addEffect('ring', { x: p.x, y: p.y, r0: 8, r1: 34, color: '#c6e6ff', life: 0.5, width: 2 });
    }

    if (p.dashTime > 0) {
      const before = p.dashTime;
      p.dashTime -= dt;
      p.x += p.dashX * 690 * dt;
      p.y += p.dashY * 690 * dt;
      if (Math.random() < 0.8) {
        addEffect('ghost', { x: p.x, y: p.y, cls: p.cls, facing: p.facing, alpha: 0.28, life: 0.24 });
      }
      if (before > 0 && p.dashTime <= 0 && p.dashBlastPending > 0) {
        const r = (42 + p.dashBlast * 8) * (p.capDashBurst ? 2 : 1);
        explodeAt(p.x, p.y, r, p.atk * p.damageMult * (0.8 + p.dashBlast * 0.25), CLASS_DATA[p.cls].color, { slow: 1.2, shake: 3 });
        p.dashBlastPending = 0;
      }
    } else {
      const mv = movementVector();
      p.moveX = mv.x;
      p.moveY = mv.y;
      const spd = p.speed * (p.speedBoostT > 0 ? 1.15 : 1) * (p.envSlowT > 0 ? 0.7 : 1);
      p.x += mv.x * spd * dt;
      p.y += mv.y * spd * dt;
      if (mv.moving) {
        p.walkT += dt * 10;
        if (Math.abs(mv.x) > 0.1) p.facing = mv.x > 0 ? 1 : -1;
      }
    }
    p.x = clamp(p.x, ARENA.l + 8, ARENA.r - 8);
    p.y = clamp(p.y, ARENA.t + 8, ARENA.b - 6);

    if (p.atkTimer <= 0 && game.enemies.some((e) => !e.dead)) doBasicAttack();

    if (p.orbit > 0) {
      for (let i = 0; i < p.orbit; i++) {
        const a = p.orbitAngle + (i / p.orbit) * TAU;
        const ox = p.x + Math.cos(a) * 28;
        const oy = p.y + Math.sin(a) * 16 + 2;
        for (const e of game.enemies) {
          if (e.dead || e.orbitCd > 0) continue;
          if (dist(ox, oy, e.x, e.y) < e.r + 5) {
            e.orbitCd = 0.48;
            const orbitCrit = p.capOrbitCrit && Math.random() < p.critChance;
            const orbitDmg = p.atk * p.damageMult * 0.75 * (p.capOrbitDamage ? 1.5 : 1) * (orbitCrit ? p.critMult : 1);
            damageEnemy(e, orbitDmg, { color: CLASS_DATA[p.cls].light, knock: p.capOrbitKnock ? 14 : 6, crit: orbitCrit });
            addEffect('slash', { x: ox, y: oy, angle: a, r: 10, color: CLASS_DATA[p.cls].light, life: 0.15 });
            if (p.capOrbitSlow && !e.boss) {
              e.slowT = Math.max(e.slowT || 0, 1.2);
              e.slowFactor = Math.min(e.slowFactor || 1, 0.6);
            }
            if (p.capOrbitExplode) {
              explodeAt(e.x, e.y, 26, p.atk * p.damageMult * 0.4, CLASS_DATA[p.cls].light, { knock: 6 });
            }
            if (p.capOrbitHeal) p.hp = Math.min(p.maxHp, p.hp + 0.5);
            if (p.capOrbitShot && Math.random() < 0.25) {
              fireSword(e, { damage: { amount: p.atk * p.damageMult * 0.4, crit: false }, life: 0.7, pierce: 1 });
            }
          }
        }
      }
    }
    updateBoonTimers(dt);
  }

  function updateBoonTimers(dt) {
    const p = game.player;
    if (!p) return;
    if (p.swordRain > 0) {
      p.swordRainTimer = (p.swordRainTimer || p.swordRain) - dt;
      if (p.swordRainTimer <= 0) {
        p.swordRainTimer = p.swordRain;
        for (const e of game.enemies.filter((x) => !x.dead).slice(0, 3)) {
          fireSword(e, {
            damage: { amount: p.atk * p.damageMult * 0.7, crit: Math.random() < p.critChance },
            speedMult: 1.3, life: 0.9
          });
        }
      }
    }
    if (p.formationTimerMax > 0) {
      p.formationTimer = (p.formationTimer || p.formationTimerMax) - dt;
      if (p.formationTimer <= 0) {
        p.formationTimer = p.formationTimerMax;
        const r = 48 * p.areaMult;
        game.fields.push({
          type: 'frost', x: p.x, y: p.y, r, life: 3.5, maxLife: 3.5, tick: 0.45,
          damage: p.atk * p.damageMult * (p.capFormationDamage ? 0.8 : 0.45), color: '#bfe6f2'
        });
        addEffect('ring', { x: p.x, y: p.y, r0: 4, r1: r, color: '#bfe6f2', life: 0.4, width: 1.5 });
        if (p.capFormationHeal) p.hp = Math.min(p.maxHp, p.hp + 2);
        if (p.capFormationShield) { p.shield += 6; p.shieldMax = Math.max(p.shieldMax, p.shield); }
        if (p.capFormationChain) {
          const t = nearestEnemy(p.x, p.y, r + 20);
          if (t) chainLightning(p.x, p.y, t, 2, p.atk * p.damageMult * 0.6);
        }
        if (p.capFormationExplode) explodeAt(p.x, p.y, r * 0.8, p.atk * p.damageMult * 0.6, '#bfe6f2', {});
        for (const e of game.enemies) {
          if (e.dead || e.boss || dist(e.x, e.y, p.x, p.y) > r + e.r) continue;
          if (p.capFormationFreeze) e.freezeT = Math.max(e.freezeT, 0.8);
          if (p.capFormationBurn) {
            e.burnT = Math.max(e.burnT, 2.5);
            e.burnDps = Math.max(e.burnDps || 0, p.atk * p.damageMult * 0.18);
          }
          if (p.capFormationSlow) {
            e.slowT = Math.max(e.slowT, 1.2);
            e.slowFactor = Math.min(e.slowFactor || 1, 0.5);
          }
        }
      }
    }
    const timer = (key, interval, fn) => {
      p[key] = (p[key] ?? interval) - dt;
      if (p[key] <= 0) { p[key] = interval; fn(); }
    };
    if (p.capMeteor) {
      timer('meteorTimer', 20, () => {
        const e = randomEnemyIn(p.x, p.y, 280);
        const x = e ? e.x : clamp(p.x + rand(-100, 100), ARENA.l + 20, ARENA.r - 20);
        const y = e ? e.y : clamp(p.y + rand(-70, 70), ARENA.t + 20, ARENA.b - 20);
        game.hazards.push({ x, y, r: 40, delay: 0.8, maxDelay: 0.8, damage: p.atk * p.damageMult * 1.5, life: 1.2, color: '#e38b58' });
        addEffect('target', { x, y, r: 40, color: '#e38b58', life: 0.8 });
      });
    }
    if (p.capPeriodicThunder) {
      timer('thunderTimer', 30, () => {
        const e = randomEnemyIn(p.x, p.y, 320);
        if (e) {
          drawLightning(e.x, e.y, CLASS_DATA.thunder.light, true, 2.2, 0.2);
          damageEnemy(e, p.atk * p.damageMult * 2, { color: '#d9c7ff', noCapstone: true });
        }
      });
    }
    if (p.capFireNova) {
      timer('fireNovaTimer', 20, () => {
        explodeAt(p.x, p.y, 60 * p.areaMult, p.atk * p.damageMult * 1.2, '#e38b58', { knock: 10 });
      });
    }
    if (p.capIceRing) {
      timer('iceRingTimer', 20, () => {
        game.fields.push({ type: 'frost', x: p.x, y: p.y, r: 56 * p.areaMult, life: 3, maxLife: 3, tick: 0.4, damage: p.atk * p.damageMult * 0.3, color: '#bfe6f2' });
        addEffect('nova', { x: p.x, y: p.y, r: 56 * p.areaMult, color: '#bfe6f2', life: 0.5 });
      });
    }
    if (p.capWindBurst) {
      timer('windTimer', 20, () => {
        explodeAt(p.x, p.y, 80, 0, '#8fd7b8', { knock: 30, shake: 3 });
      });
    }
    if (p.capStarfall) {
      timer('starfallTimer', 25, () => {
        for (let i = 0; i < 3; i++) {
          const e = randomEnemyIn(p.x, p.y, 300);
          const x = e ? e.x : rand(ARENA.l + 30, ARENA.r - 30);
          const y = e ? e.y : rand(ARENA.t + 20, ARENA.b - 20);
          game.hazards.push({ x, y, r: 34, delay: 0.9, maxDelay: 0.9, damage: p.atk * p.damageMult * 1.1, life: 1.2, color: '#d9c7ff' });
          addEffect('target', { x, y, r: 34, color: '#d9c7ff', life: 0.9 });
        }
      });
    }
    if (p.capFireRain) {
      timer('fireRainTimer', 15, () => {
        for (let i = 0; i < 4; i++) {
          const x = rand(ARENA.l + 30, ARENA.r - 30);
          const y = rand(ARENA.t + 20, ARENA.b - 20);
          game.fields.push({ type: 'fire', x, y, r: 28, life: 3, maxLife: 3, damage: 7, tick: 0.5, color: '#e38b58' });
        }
      });
    }
    if (p.capBlizzard) {
      timer('blizzardTimer', 20, () => {
        game.fields.push({ type: 'frost', x: p.x, y: p.y, r: 90, life: 4, maxLife: 4, tick: 0.4, damage: p.atk * p.damageMult * 0.25, color: '#bfe6f2' });
      });
    }
    if (p.capPeriodicGuard) p.periodicGuardTimer = Math.max(0, p.periodicGuardTimer - dt);
  }

  function updateEnemies(dt) {
    const p = game.player;
    for (const e of game.enemies) {
      if (e.dead) continue;
      e.hitFlash = Math.max(0, e.hitFlash - dt);
      e.contactCd = Math.max(0, e.contactCd - dt);
      e.slowT = Math.max(0, e.slowT - dt);
      e.freezeT = Math.max(0, e.freezeT - dt);
      e.orbitCd = Math.max(0, e.orbitCd - dt);
      e.stunT = Math.max(0, (e.stunT || 0) - dt);
      e.buffT = Math.max(0, (e.buffT || 0) - dt);
      e.supportTimer = (e.supportTimer || 1) - dt;
      if (e.freezeT <= 0 && e.slowT <= 0) e.slowFactor = 1;
      if (e.burnT > 0) {
        e.burnT -= dt;
        e.burnTick -= dt;
        if (e.burnTick <= 0) {
          e.burnTick = 0.45;
          tickEnemy(e, e.burnDps * 0.45);
          spawnParticles(e.x, e.y - 4, '#e38b58', 2, 18, 1.6, 0.4, { drag: 2, gravity: -18 });
          if (p && p.relicBurnHeal && !e.dead) p.hp = Math.min(p.maxHp, p.hp + e.burnDps * 0.45 * 0.15);
          if (e.dead) continue;
        }
      }
      if (e.hp <= 0) continue;

      const dx = p.x - e.x;
      const dy = p.y - e.y;
      const d = Math.hypot(dx, dy) || 1;
      const nx = dx / d;
      const ny = dy / d;

      const buffMul = e.buffT > 0 ? 1.1 : 1;
      const speedMul = e.freezeT > 0 ? 0 : (e.slowFactor || 1) * buffMul;
      if (p.slowAura > 0 && !e.boss && d < 90) {
        e.slowT = Math.max(e.slowT, 0.2);
        e.slowFactor = Math.min(e.slowFactor || 1, 1 - p.slowAura);
      }

      if (e.boss) {
        updateBossByType(e, dt, d, nx, ny);
      } else if (e.stunT > 0) {
        /* 金身破碎 · 短暂僵直 */
      } else if (e.type === 'paper' || e.type === 'scroll' || e.type === 'redMist') {
        e.shootTimer -= dt;
        if (e.shootTimer <= 0) {
          e.shootTimer = rand(1.8, 2.8);
          if (d < 240) {
            const lead = 0.18;
            const tx = p.x + p.moveX * p.speed * lead;
            const ty = p.y + p.moveY * p.speed * lead;
            const baseA = Math.atan2(ty - e.y, tx - e.x);
            const spread = e.type === 'scroll' || e.type === 'redMist';
            const red = e.type === 'redMist';
            const shots = spread ? 3 : 1;
            for (let s = 0; s < shots; s++) {
              const a = baseA + (s - (shots - 1) / 2) * 0.26;
              const spd = red ? 112 : (e.type === 'scroll' ? 104 : 92);
              game.enemyBullets.push({
                type: red ? 'fire' : (e.type === 'scroll' ? 'scroll' : 'paper'), x: e.x, y: e.y,
                vx: Math.cos(a) * spd,
                vy: Math.sin(a) * spd,
                r: 3.5, damage: e.damage * (shots > 1 ? 0.75 : 1), life: 4, trail: [], angle: a
              });
            }
            addEffect('muzzle', { x: e.x, y: e.y, color: red ? '#ffb08a' : (e.type === 'scroll' ? '#f1d59b' : '#d8c9a8'), life: 0.2, angle: baseA });
            AudioFX.tone(red ? 620 : (e.type === 'scroll' ? 560 : 480), 0.08, 'triangle', 0.013, 340);
          }
        }
        const moveSpeed = e.speed * speedMul;
        const keepMin = e.type === 'scroll' ? 120 : (e.type === 'redMist' ? 110 : 92);
        const keepMax = e.type === 'scroll' ? 190 : (e.type === 'redMist' ? 185 : 162);
        if (d < keepMin) { e.x -= nx * moveSpeed * dt; e.y -= ny * moveSpeed * dt; }
        else if (d > keepMax) { e.x += nx * moveSpeed * dt; e.y += ny * moveSpeed * dt; }
        else { e.x += -ny * e.strafe * moveSpeed * 0.62 * dt; e.y += nx * e.strafe * moveSpeed * 0.62 * dt; }
      } else if (e.type === 'lantern' || e.type === 'alchemyBoy') {
        if (e.supportTimer <= 0) {
          e.supportTimer = 1.4;
          let healed = 0;
          for (const other of game.enemies) {
            if (other.dead || other === e || other.boss) continue;
            if (dist(other.x, other.y, e.x, e.y) < 96) {
              other.buffT = Math.max(other.buffT || 0, 1.4);
              if (other.hp < other.maxHp) {
                other.hp = Math.min(other.maxHp, other.hp + other.maxHp * 0.02);
                healed++;
              }
            }
          }
          if (healed) addEffect('ring', { x: e.x, y: e.y, r0: 4, r1: 30, color: '#7fe0b0', life: 0.35, width: 1.2 });
        }
        const moveSpeed = e.speed * speedMul;
        if (d < 120) { e.x -= nx * moveSpeed * dt; e.y -= ny * moveSpeed * dt; }
        else if (d > 180) { e.x += nx * moveSpeed * dt; e.y += ny * moveSpeed * dt; }
        else { e.x += -ny * e.strafe * moveSpeed * 0.5 * dt; e.y += nx * e.strafe * moveSpeed * 0.5 * dt; }
      } else if (e.type === 'courier' || e.type === 'swordSpirit' || e.type === 'tombGuard') {
        if (e.windT > 0) {
          e.windT -= dt;
          e.chargeAngle = Math.atan2(p.y - e.y, p.x - e.x);
          if (e.windT <= 0) {
            e.dashT = 0.38;
            AudioFX.tone(220, 0.18, 'sawtooth', 0.02, 580);
            screenShake(2);
          }
        } else if (e.dashT > 0) {
          e.dashT -= dt;
          e.x += Math.cos(e.chargeAngle) * 270 * dt;
          e.y += Math.sin(e.chargeAngle) * 270 * dt;
          if (Math.random() < 0.5) {
            addEffect('ghost', { x: e.x, y: e.y, cls: 'sword', facing: 1, alpha: 0.2, life: 0.18 });
          }
          if (e.dashT <= 0) e.restT = 1.3;
        } else {
          e.restT -= dt;
          const moveSpeed = e.speed * 0.55 * speedMul;
          e.x += nx * moveSpeed * dt;
          e.y += ny * moveSpeed * dt;
          if (e.restT <= 0 && d < 210) {
            e.windT = 0.65;
            e.restT = 2.8;
            addEffect('target', { x: p.x, y: p.y, r: 18, color: '#d8b06a', life: 0.65 });
          }
        }
      } else if (e.type === 'forgeSlave') {
        const spd = e.speed * speedMul;
        if (d > 48) { e.x += nx * spd * dt; e.y += ny * spd * dt; }
        e.slamTimer = (e.slamTimer || 2.4) - dt;
        if (e.slamTimer <= 0) {
          e.slamTimer = 3.2;
          game.hazards.push({
            x: e.x, y: e.y + 4, r: 38, delay: 0.9, maxDelay: 0.9,
            damage: e.damage * 1.4, life: 1.2, color: '#e38b58'
          });
          addEffect('target', { x: e.x, y: e.y + 4, r: 38, color: '#e38b58', life: 0.9 });
        }
      } else {
        const spd = e.speed * speedMul;
        if (e.type === 'fireLizard') {
          e.trailTimer = (e.trailTimer || 0) - dt;
          if (e.trailTimer <= 0) {
            e.trailTimer = 0.9;
            game.fields.push({ type: 'fire', x: e.x, y: e.y, r: 18, life: 2.2, maxLife: 2.2, damage: 5, tick: 0.5, color: '#e38b58' });
          }
        }
        if (e.type === 'swift' || e.type === 'wisp' || e.type === 'shadow') {
          const wob = Math.sin(game.time * (e.type === 'wisp' ? 8 : 6) + e.phase) * 0.35;
          e.x += (nx + -ny * wob) * spd * dt;
          e.y += (ny + nx * wob) * spd * dt;
        } else {
          e.x += nx * spd * dt;
          e.y += ny * spd * dt;
        }
      }
      if (e.type !== 'boss') {
        e.x = clamp(e.x, ARENA.l, ARENA.r);
        e.y = clamp(e.y, ARENA.t, ARENA.b);
      }
      if (!e.boss && e.stunT <= 0 && d < e.r + p.r + 1 && e.contactCd <= 0) {
        const charging = (e.type === 'courier' || e.type === 'swordSpirit' || e.type === 'tombGuard') && e.dashT > 0;
        const touch = e.contactDamage ?? e.damage;
        hurtPlayer(charging ? touch * 1.5 : touch, e.x, e.y);
        e.contactCd = 0.95;
        e.x -= nx * 7;
        e.y -= ny * 7;
      }
    }

    for (let i = 0; i < game.enemies.length; i++) {
      const a = game.enemies[i];
      if (a.dead || a.boss) continue;
      for (let j = i + 1; j < game.enemies.length; j++) {
        const b = game.enemies[j];
        if (b.dead) continue;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const min = (a.r + b.r) * 0.78;
        const d2 = dx * dx + dy * dy;
        if (d2 > 0.001 && d2 < min * min) {
          const d = Math.sqrt(d2);
          const push = ((min - d) / d) * 0.45;
          const ax = dx * push;
          const ay = dy * push;
          a.x -= ax; a.y -= ay;
          if (!b.boss) { b.x += ax; b.y += ay; }
        }
      }
    }
  }

  function updateBossByType(e, dt, d, nx, ny) {
    if (e.type === 'boss2') updateBossMonk(e, dt, d, nx, ny);
    else if (e.type === 'boss3') updateBossHeaven(e, dt, d, nx, ny);
    else if (e.type === 'boss4') updateBossSword(e, dt, d, nx, ny);
    else if (e.type === 'boss5') updateBossDanxia(e, dt, d, nx, ny);
    else updateBossShan(e, dt, d, nx, ny);
  }

  function updateBossShan(e, dt, d, nx, ny) {
    const p = game.player;
    e.angle += dt * 0.5;
    e.volleyTimer -= dt;
    e.summonTimer -= dt;
    e.stompTimer -= dt;
    const speedFactor = e.freezeT > 0 ? 0 : (e.slowT > 0 ? 0.65 : 1);
    if (d > 76) { e.x += nx * e.speed * speedFactor * dt; e.y += ny * e.speed * speedFactor * dt; }
    else if (d < 48) { e.x -= nx * e.speed * 0.5 * speedFactor * dt; e.y -= ny * e.speed * 0.5 * speedFactor * dt; }
    else { e.x += -ny * e.strafe * e.speed * 0.35 * dt; e.y += nx * e.strafe * e.speed * 0.35 * dt; }
    e.x = clamp(e.x, ARENA.l + 30, ARENA.r - 30);
    e.y = clamp(e.y, ARENA.t + 30, ARENA.b - 20);

    if (d < e.r + p.r + 2 && e.contactCd <= 0) {
      hurtPlayer(e.damage, e.x, e.y);
      e.contactCd = 1.0;
    }

    if (e.volleyTimer <= 0) {
      e.volleyTimer = e.enraged ? 2.15 : 3.35;
      const count = e.enraged ? 20 : 13;
      const offset = rand(0, TAU);
      for (let i = 0; i < count; i++) {
        const a = offset + (i / count) * TAU;
        game.enemyBullets.push({
          type: 'boss', x: e.x + Math.cos(a) * 20, y: e.y + Math.sin(a) * 18,
          vx: Math.cos(a) * (e.enraged ? 82 : 68), vy: Math.sin(a) * (e.enraged ? 82 : 68),
          r: 5, damage: 10, life: 6, trail: [], angle: a
        });
      }
      addEffect('ring', { x: e.x, y: e.y, r0: 12, r1: 36, color: '#d45c43', life: 0.35, width: 2 });
      spawnParticles(e.x, e.y, '#d45c43', 12, 55, 2, 0.5, {});
      screenShake(2);
    }

    if (e.summonTimer <= 0) {
      e.summonTimer = e.enraged ? 6.8 : 9.4;
      const count = e.enraged ? 2 : 1;
      for (let i = 0; i < count; i++) {
        const a = (i / count) * TAU + rand(0, 1);
        spawnEnemy(chance(0.65) ? 'inkling' : 'swift', e.x + Math.cos(a) * 34, e.y + Math.sin(a) * 26, {});
      }
      if (game.enemies.length < 8) showToast('墨山君 · 召来山魈');
    }

    if (e.stompTimer <= 0) {
      e.stompTimer = e.enraged ? 3.5 : 5.3;
      game.hazards.push({
        x: p.x, y: p.y + 3, r: e.enraged ? 38 : 32,
        delay: 1.0, maxDelay: 1.0, damage: e.enraged ? 18 : 15,
        life: 1.2, color: '#c95d48'
      });
      addEffect('target', { x: p.x, y: p.y + 3, r: e.enraged ? 38 : 32, color: '#d45c43', life: 1.0 });
    }
  }

  function updateBossMonk(e, dt, d, nx, ny) {
    const p = game.player;
    e.angle += dt * 0.4;
    if (e.invulnT > 0) { e.invulnT = Math.max(0, e.invulnT - dt); return; }
    const speedFactor = e.freezeT > 0 ? 0 : (e.slowT > 0 ? 0.65 : 1);
    if (d > 150) { e.x += nx * e.speed * speedFactor * dt; e.y += ny * e.speed * speedFactor * dt; }
    else if (d < 90) { e.x -= nx * e.speed * 0.5 * speedFactor * dt; e.y -= ny * e.speed * 0.5 * speedFactor * dt; }
    else { e.x += -ny * e.strafe * e.speed * 0.35 * dt; e.y += nx * e.strafe * e.speed * 0.35 * dt; }
    e.x = clamp(e.x, ARENA.l + 30, ARENA.r - 30);
    e.y = clamp(e.y, ARENA.t + 30, ARENA.b - 20);

    if (d < e.r + p.r + 2 && e.contactCd <= 0) {
      hurtPlayer(e.damage, e.x, e.y);
      e.contactCd = 1.0;
    }

    e.volleyTimer -= dt;
    if (e.volleyTimer <= 0) {
      e.volleyTimer = e.enraged ? 2.6 : 3.4;
      e.volleyRot += 0.35;
      const count = e.enraged ? 18 : 14;
      for (let i = 0; i < count; i++) {
        const a = e.volleyRot + (i / count) * TAU;
        game.enemyBullets.push({
          type: 'monk', x: e.x + Math.cos(a) * 20, y: e.y + Math.sin(a) * 18,
          vx: Math.cos(a) * (e.enraged ? 76 : 66), vy: Math.sin(a) * (e.enraged ? 76 : 66),
          r: 4.5, damage: 10, life: 6, trail: [], angle: a
        });
      }
      addEffect('ring', { x: e.x, y: e.y, r0: 10, r1: 34, color: '#f1d59b', life: 0.35, width: 2 });
      spawnParticles(e.x, e.y, '#f1d59b', 12, 55, 2, 0.5, { glow: true });
      screenShake(2);
    }

    e.gridTimer -= dt;
    if (e.gridTimer <= 0) {
      e.gridTimer = e.enraged ? 6.5 : 8;
      const spots = [{ x: p.x, y: p.y + 3 }];
      for (let i = 0; i < 2; i++) {
        spots.push({ x: rand(ARENA.l + 40, ARENA.r - 40), y: rand(ARENA.t + 30, ARENA.b - 30) });
      }
      for (const s of spots) {
        game.hazards.push({ x: s.x, y: s.y, r: 30, delay: 1.0, maxDelay: 1.0, damage: 16, life: 1.2, color: '#c95d48' });
        addEffect('target', { x: s.x, y: s.y, r: 30, color: '#f1d59b', life: 1.0 });
      }
    }

    e.summonTimer -= dt;
    if (e.summonTimer <= 0) {
      e.summonTimer = e.enraged ? 8 : 9.5;
      const cap = e.enraged ? 4 : 3;
      const scrolls = game.enemies.filter((o) => !o.dead && o.type === 'scroll').length;
      if (scrolls < cap) {
        const a = rand(0, TAU);
        spawnEnemy('scroll', e.x + Math.cos(a) * 48, e.y + Math.sin(a) * 36, {});
        if (game.enemies.length < 8) showToast('无相僧 · 召来经卷灵');
      }
    }

    if (e.enraged) {
      e.spiralTimer -= dt;
      if (e.spiralTimer <= 0 && e.spiralBurst <= 0) {
        e.spiralTimer = 9;
        e.spiralBurst = 18;
        e.spiralTick = 0;
        e.spiralAngle = rand(0, TAU);
        showToast('无相僧 · 万字印');
      }
      if (e.spiralBurst > 0) {
        e.spiralTick -= dt;
        if (e.spiralTick <= 0) {
          e.spiralTick = 0.11;
          game.enemyBullets.push({
            type: 'monk',
            x: e.x + Math.cos(e.spiralAngle) * 20, y: e.y + Math.sin(e.spiralAngle) * 18,
            vx: Math.cos(e.spiralAngle) * 95, vy: Math.sin(e.spiralAngle) * 95,
            r: 4, damage: 9, life: 5, trail: [], angle: e.spiralAngle
          });
          e.spiralAngle += 0.52;
          e.spiralBurst--;
        }
      }
    }
  }

  function updateBossHeaven(e, dt, d, nx, ny) {
    const p = game.player;
    e.angle += dt * 0.6;
    if (e.invulnT > 0) { e.invulnT = Math.max(0, e.invulnT - dt); return; }
    const phase = e.bossPhase || 1;
    const speedFactor = e.freezeT > 0 ? 0 : (e.slowT > 0 ? 0.65 : 1);
    if (d > 110) { e.x += nx * e.speed * speedFactor * dt; e.y += ny * e.speed * speedFactor * dt; }
    else if (d < 70) { e.x -= nx * e.speed * 0.45 * speedFactor * dt; e.y -= ny * e.speed * 0.45 * speedFactor * dt; }
    else { e.x += -ny * e.strafe * e.speed * 0.3 * dt; e.y += nx * e.strafe * e.speed * 0.3 * dt; }
    e.x = clamp(e.x, ARENA.l + 34, ARENA.r - 34);
    e.y = clamp(e.y, ARENA.t + 34, ARENA.b - 24);

    if (d < e.r + p.r + 2 && e.contactCd <= 0) {
      hurtPlayer(e.damage, e.x, e.y);
      e.contactCd = 1.0;
    }

    e.volleyTimer -= dt;
    if (e.volleyTimer <= 0) {
      e.volleyTimer = phase === 1 ? 4.0 : phase === 2 ? 3.4 : 2.6;
      const count = phase === 1 ? 16 : phase === 2 ? 18 : 24;
      const bSpeed = phase === 3 ? 92 : 78;
      const ringColor = phase === 1 ? '#b79be9' : phase === 2 ? '#e38b58' : '#d45c43';
      const offset = e.volleyRot;
      e.volleyRot += 0.28;
      for (let i = 0; i < count; i++) {
        const a = offset + (i / count) * TAU;
        game.enemyBullets.push({
          type: phase === 2 ? 'fire' : 'heaven',
          x: e.x + Math.cos(a) * 24, y: e.y + Math.sin(a) * 20,
          vx: Math.cos(a) * bSpeed, vy: Math.sin(a) * bSpeed,
          r: 4.5, damage: 11, life: 6, trail: [], angle: a
        });
        if (phase === 2) {
          const b = a + 0.17;
          game.enemyBullets.push({
            type: 'fire',
            x: e.x + Math.cos(b) * 24, y: e.y + Math.sin(b) * 20,
            vx: Math.cos(b) * bSpeed * 0.82, vy: Math.sin(b) * bSpeed * 0.82,
            r: 4, damage: 9, life: 6, trail: [], angle: b
          });
        }
      }
      addEffect('ring', { x: e.x, y: e.y, r0: 12, r1: 40, color: ringColor, life: 0.35, width: 2 });
      spawnParticles(e.x, e.y, ringColor, 14, 60, 2, 0.5, { glow: true });
      screenShake(2);
    }

    if (phase !== 2) {
      e.stompTimer -= dt;
      if (e.stompTimer <= 0) {
        e.stompTimer = phase === 1 ? 5.0 : 3.6;
        const lead = 0.4;
        const spots = [
          { x: p.x, y: p.y + 3 },
          {
            x: clamp(p.x + p.moveX * p.speed * lead, ARENA.l + 30, ARENA.r - 30),
            y: clamp(p.y + p.moveY * p.speed * lead, ARENA.t + 20, ARENA.b - 20)
          }
        ];
        for (const s of spots) {
          game.hazards.push({ x: s.x, y: s.y, r: 30, delay: 1.1, maxDelay: 1.1, damage: 20, life: 1.2, color: '#b79be9' });
          addEffect('target', { x: s.x, y: s.y, r: 30, color: '#b79be9', life: 1.1 });
        }
      }
    }

    if (phase >= 2) {
      e.fieldTimer -= dt;
      if (e.fieldTimer <= 0) {
        e.fieldTimer = phase === 2 ? 5.6 : 4.4;
        for (let i = 0; i < 3; i++) {
          const x = rand(ARENA.l + 40, ARENA.r - 40);
          const y = rand(ARENA.t + 30, ARENA.b - 30);
          game.fields.push({ type: 'fire', x, y, r: 34, life: 4, maxLife: 4, damage: 10, tick: 0.5, color: '#e38b58' });
          addEffect('ring', { x, y, r0: 2, r1: 34, color: '#e38b58', life: 0.4, width: 1.4 });
        }
      }
    }

    e.summonTimer -= dt;
    if (e.summonTimer <= 0) {
      e.summonTimer = phase === 1 ? 10 : phase === 2 ? 9 : 8;
      const a = rand(0, TAU);
      if (phase === 1) {
        spawnEnemy('lantern', e.x + Math.cos(a) * 48, e.y + Math.sin(a) * 36, {});
      } else if (phase === 2) {
        spawnEnemy('drowned', e.x + Math.cos(a) * 48, e.y + Math.sin(a) * 36, {});
      } else {
        for (let i = 0; i < 2; i++) {
          const aa = a + i * Math.PI;
          spawnEnemy('shadow', e.x + Math.cos(aa) * 48, e.y + Math.sin(aa) * 36, {});
        }
      }
      if (game.enemies.length < 9) showToast('天劫化身 · 劫影降临');
    }

    if (phase === 3) {
      e.shockTimer -= dt;
      if (e.shockTimer <= 0) {
        e.shockTimer = 7;
        const count = 36;
        const gap = 5;
        const gapStart = Math.floor(rand(0, count));
        for (let i = 0; i < count; i++) {
          if (((i - gapStart + count) % count) < gap) continue;
          const a = (i / count) * TAU;
          game.enemyBullets.push({
            type: 'heaven',
            x: e.x + Math.cos(a) * 24, y: e.y + Math.sin(a) * 24,
            vx: Math.cos(a) * 96, vy: Math.sin(a) * 96,
            r: 4.5, damage: 12, life: 5, trail: [], angle: a
          });
        }
        addEffect('ring', { x: e.x, y: e.y, r0: 10, r1: 60, color: '#b79be9', life: 0.5, width: 2.5 });
        screenShake(3);
      }
    }
  }

  function updateBossSword(e, dt, d, nx, ny) {
    const p = game.player;
    e.angle += dt * 0.55;
    if (e.invulnT > 0) { e.invulnT = Math.max(0, e.invulnT - dt); return; }
    const phase = e.bossPhase || 1;
    const speedFactor = e.freezeT > 0 ? 0 : (e.slowT > 0 ? 0.65 : 1);

    if (e.dashT > 0) {
      e.dashT -= dt;
      e.x += Math.cos(e.chargeAngle) * 300 * dt;
      e.y += Math.sin(e.chargeAngle) * 300 * dt;
      if (Math.random() < 0.6) addEffect('ghost', { x: e.x, y: e.y, cls: 'sword', facing: 1, alpha: 0.25, life: 0.2 });
      if (e.dashT <= 0) e.restT = 1.2;
    } else if (e.windT > 0) {
      e.windT -= dt;
      e.chargeAngle = Math.atan2(p.y - e.y, p.x - e.x);
      if (e.windT <= 0) {
        e.dashT = 0.4;
        AudioFX.tone(220, 0.2, 'sawtooth', 0.025, 620);
        screenShake(2.5);
      }
    } else if (d > 90) {
      e.x += nx * e.speed * speedFactor * dt;
      e.y += ny * e.speed * speedFactor * dt;
    } else if (d < 55) {
      e.x -= nx * e.speed * 0.5 * speedFactor * dt;
      e.y -= ny * e.speed * 0.5 * speedFactor * dt;
    } else {
      e.x += -ny * e.strafe * e.speed * 0.35 * dt;
      e.y += nx * e.strafe * e.speed * 0.35 * dt;
    }
    e.x = clamp(e.x, ARENA.l + 30, ARENA.r - 30);
    e.y = clamp(e.y, ARENA.t + 30, ARENA.b - 20);

    if (d < e.r + p.r + 2 && e.contactCd <= 0) {
      hurtPlayer(e.damage, e.x, e.y);
      e.contactCd = 1.0;
    }

    e.volleyTimer -= dt;
    if (e.volleyTimer <= 0) {
      e.volleyTimer = phase === 1 ? 3.2 : 2.4;
      if (phase === 1) {
        const spots = [{ x: p.x, y: p.y + 3 }];
        for (let i = 0; i < 2; i++) {
          spots.push({ x: rand(ARENA.l + 40, ARENA.r - 40), y: rand(ARENA.t + 30, ARENA.b - 30) });
        }
        for (const s of spots) {
          game.hazards.push({
            x: s.x, y: s.y, r: 26, delay: 0.9, maxDelay: 0.9,
            damage: e.damage * 0.7, life: 1.2, color: '#bfe6f2'
          });
          addEffect('target', { x: s.x, y: s.y, r: 26, color: '#bfe6f2', life: 0.9 });
        }
      } else {
        const count = 22;
        const off = rand(0, TAU);
        for (let i = 0; i < count; i++) {
          const a = off + (i / count) * TAU;
          game.enemyBullets.push({
            type: 'sword', x: e.x + Math.cos(a) * 24, y: e.y + Math.sin(a) * 20,
            vx: Math.cos(a) * 105, vy: Math.sin(a) * 105,
            r: 4, damage: 10, life: 5, trail: [], angle: a
          });
        }
        addEffect('ring', { x: e.x, y: e.y, r0: 10, r1: 40, color: '#bfe6f2', life: 0.35, width: 2 });
      }
      screenShake(2);
    }

    e.summonTimer -= dt;
    if (e.summonTimer <= 0) {
      e.summonTimer = phase === 1 ? 8 : 6;
      const a = rand(0, TAU);
      spawnEnemy('swordSpirit', e.x + Math.cos(a) * 46, e.y + Math.sin(a) * 34, {});
      if (game.enemies.length < 9) showToast('残剑仙 · 剑灵听令');
    }

    if (phase === 2) {
      e.stormTimer = (e.stormTimer || 5) - dt;
      if (e.stormTimer <= 0) {
        e.stormTimer = 6;
        e.windT = 0.6;
        e.chargeAngle = Math.atan2(p.y - e.y, p.x - e.x);
        addEffect('target', { x: p.x, y: p.y, r: 22, color: '#bfe6f2', life: 0.6 });
        showToast('残剑仙 · 断剑冲锋');
      }
    }
  }

  function updateBossDanxia(e, dt, d, nx, ny) {
    const p = game.player;
    e.angle += dt * 0.5;
    if (e.invulnT > 0) { e.invulnT = Math.max(0, e.invulnT - dt); return; }
    const phase = e.bossPhase || 1;
    const speedFactor = e.freezeT > 0 ? 0 : (e.slowT > 0 ? 0.65 : 1);
    if (d > 115) { e.x += nx * e.speed * speedFactor * dt; e.y += ny * e.speed * speedFactor * dt; }
    else if (d < 70) { e.x -= nx * e.speed * 0.45 * speedFactor * dt; e.y -= ny * e.speed * 0.45 * speedFactor * dt; }
    else { e.x += -ny * e.strafe * e.speed * 0.3 * dt; e.y += nx * e.strafe * e.speed * 0.3 * dt; }
    e.x = clamp(e.x, ARENA.l + 34, ARENA.r - 34);
    e.y = clamp(e.y, ARENA.t + 34, ARENA.b - 24);

    if (d < e.r + p.r + 2 && e.contactCd <= 0) {
      hurtPlayer(e.damage, e.x, e.y);
      e.contactCd = 1.0;
    }

    e.volleyTimer -= dt;
    if (e.volleyTimer <= 0) {
      e.volleyTimer = phase === 1 ? 3.6 : phase === 2 ? 3.0 : 2.2;
      const count = phase === 1 ? 5 : phase === 2 ? 7 : 9;
      const baseA = Math.atan2(p.y - e.y, p.x - e.x);
      for (let i = 0; i < count; i++) {
        const a = baseA + (i - (count - 1) / 2) * 0.16;
        game.enemyBullets.push({
          type: 'fire', x: e.x + Math.cos(a) * 22, y: e.y + Math.sin(a) * 18,
          vx: Math.cos(a) * (phase === 3 ? 110 : 94),
          vy: Math.sin(a) * (phase === 3 ? 110 : 94),
          r: 4.5, damage: 10, life: 5, trail: [], angle: a
        });
      }
      addEffect('muzzle', { x: e.x, y: e.y, color: '#ff9a5c', life: 0.22, angle: baseA });
      screenShake(1.6);
    }

    e.fieldTimer -= dt;
    if (e.fieldTimer <= 0) {
      e.fieldTimer = phase === 1 ? 6 : phase === 2 ? 5 : 4;
      const spots = [{ x: p.x, y: p.y + 3 }];
      if (phase >= 2) {
        for (let i = 0; i < 2; i++) {
          spots.push({ x: rand(ARENA.l + 40, ARENA.r - 40), y: rand(ARENA.t + 30, ARENA.b - 30) });
        }
      }
      for (const s of spots) {
        game.fields.push({ type: 'fire', x: s.x, y: s.y, r: 36, life: 4, maxLife: 4, damage: 10, tick: 0.5, color: '#e38b58' });
        addEffect('target', { x: s.x, y: s.y, r: 36, color: '#e38b58', life: 0.6 });
      }
    }

    e.summonTimer -= dt;
    if (e.summonTimer <= 0) {
      e.summonTimer = phase === 1 ? 9 : phase === 2 ? 8 : 7;
      const a = rand(0, TAU);
      if (phase === 1) {
        spawnEnemy('danPuppet', e.x + Math.cos(a) * 48, e.y + Math.sin(a) * 36, {});
      } else if (phase === 2) {
        spawnEnemy('fireLizard', e.x + Math.cos(a) * 48, e.y + Math.sin(a) * 36, {});
      } else {
        spawnEnemy('danPuppet', e.x + Math.cos(a) * 48, e.y + Math.sin(a) * 36, {});
        spawnEnemy('fireLizard', e.x + Math.cos(a + Math.PI) * 48, e.y + Math.sin(a + Math.PI) * 36, {});
      }
      if (game.enemies.length < 10) showToast('丹霞老祖 · 丹傀听令');
    }

    if (phase === 3) {
      e.shockTimer -= dt;
      if (e.shockTimer <= 0) {
        e.shockTimer = 6;
        const count = 32;
        const gap = 4;
        const start = Math.floor(rand(0, count));
        for (let i = 0; i < count; i++) {
          if (((i - start + count) % count) < gap) continue;
          const a = (i / count) * TAU;
          game.enemyBullets.push({
            type: 'fire', x: e.x + Math.cos(a) * 24, y: e.y + Math.sin(a) * 20,
            vx: Math.cos(a) * 112, vy: Math.sin(a) * 112,
            r: 4.5, damage: 12, life: 5, trail: [], angle: a
          });
        }
        addEffect('ring', { x: e.x, y: e.y, r0: 10, r1: 70, color: '#f1d59b', life: 0.5, width: 2.5 });
        screenShake(3);
      }
    }
  }

  function updateProjectiles(dt) {
    const p = game.player;
    const spawnReturn = (pr) => {
      if (!p || !p.capSwordReturn || pr.returned || pr.skill) return;
      const target = nearestEnemy(pr.x, pr.y, 220);
      if (!target) return;
      const a = Math.atan2(target.y - pr.y, target.x - pr.x);
      game.projectiles.push({
        ...pr, x: pr.x, y: pr.y,
        vx: Math.cos(a) * 380, vy: Math.sin(a) * 380,
        life: 0.9, maxLife: 0.9, hitsLeft: 1, hitIds: new Set(),
        returned: true, trail: [], dead: false
      });
    };
    for (const pr of game.projectiles) {
      if (pr.dead) continue;
      pr.life -= dt;
      if (pr.life <= 0) {
        pr.dead = true;
        if (pr.type === 'sword' || pr.type === 'greatsword') spawnReturn(pr);
        continue;
      }
      if ((pr.type === 'sword' || pr.type === 'greatsword') && p && p.capSwordHoming) {
        const target = nearestEnemy(pr.x, pr.y, 170);
        if (target) {
          const speed = Math.hypot(pr.vx, pr.vy) || 1;
          const cur = Math.atan2(pr.vy, pr.vx);
          const desired = Math.atan2(target.y - pr.y, target.x - pr.x);
          let diff = desired - cur;
          while (diff > Math.PI) diff -= TAU;
          while (diff < -Math.PI) diff += TAU;
          const na = cur + clamp(diff, -4 * dt, 4 * dt);
          pr.vx = Math.cos(na) * speed;
          pr.vy = Math.sin(na) * speed;
        }
      }
      if (pr.type === 'talisman') {
        pr.spin += dt * 9;
        const target = pr.target && !pr.target.dead ? pr.target : nearestEnemy(pr.x, pr.y, 120);
        if (target) {
          const desired = Math.atan2(target.y - pr.y, target.x - pr.x);
          let diff = desired - pr.angle;
          while (diff > Math.PI) diff -= TAU;
          while (diff < -Math.PI) diff += TAU;
          pr.angle += clamp(diff, -pr.turn * dt, pr.turn * dt);
          pr.vx = Math.cos(pr.angle) * 215;
          pr.vy = Math.sin(pr.angle) * 215;
        }
      }
      pr.trail.push({ x: pr.x, y: pr.y, life: 0.18 });
      if (pr.trail.length > 10) pr.trail.shift();
      for (const t of pr.trail) t.life -= dt;
      pr.x += pr.vx * dt;
      pr.y += pr.vy * dt;
      if (pr.x < -25 || pr.x > W + 25 || pr.y < -25 || pr.y > H + 25) { pr.dead = true; continue; }

      for (const e of game.enemies) {
        if (e.dead || pr.hitIds.has(e)) continue;
        if (dist(pr.x, pr.y, e.x, e.y) < pr.r + e.r) {
          pr.hitIds.add(e);
          if (pr.type === 'sword' || pr.type === 'greatsword') {
            damageEnemy(e, pr.damage, {
              crit: pr.crit, color: pr.color,
              knock: pr.type === 'greatsword' ? 9 : 4,
              fromX: pr.x - pr.vx * 0.02, fromY: pr.y - pr.vy * 0.02
            });
            addEffect('hit', { x: pr.x, y: pr.y, angle: Math.atan2(pr.vy, pr.vx), color: pr.color, life: 0.16 });
            // 剑饮 · 圆满：飞剑命中概率回血，概率与回复量来自机缘层定义。
            if (p && p.swordDrinkLeechChance > 0 && Math.random() < p.swordDrinkLeechChance) {
              p.hp = Math.min(p.maxHp, p.hp + p.maxHp * p.swordDrinkLeechHeal);
              addText(p.x, p.y - 16, '剑饮', '#8fe2c9', 7, 0.5, -18);
            }
            pr.hitsLeft--;
            if (pr.hitsLeft <= 0) {
              pr.dead = true;
              spawnReturn(pr);
              break;
            }
          } else if (pr.type === 'talisman') {
            pr.dead = true;
            explodeAt(pr.x, pr.y, pr.radius, pr.damage, CLASS_DATA.talisman.light, { slow: 1.0, knock: 12, shake: 2, crit: pr.crit });
            break;
          }
        }
      }
    }
    game.projectiles = game.projectiles.filter((pr) => !pr.dead);
  }

  function updateEnemyBullets(dt) {
    const p = game.player;
    for (const b of game.enemyBullets) {
      b.life -= dt;
      b.trail.push({ x: b.x, y: b.y });
      if (b.trail.length > 8) b.trail.shift();
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      if (b.life <= 0 || b.x < -20 || b.x > W + 20 || b.y < -20 || b.y > H + 20) { b.dead = true; continue; }
      if (p.capOrbitBlock && p.orbit > 0) {
        for (let i = 0; i < p.orbit; i++) {
          const a = p.orbitAngle + (i / p.orbit) * TAU;
          const ox = p.x + Math.cos(a) * 28;
          const oy = p.y + Math.sin(a) * 16 + 2;
          if (dist(b.x, b.y, ox, oy) < 10 + b.r) {
            b.dead = true;
            addEffect('flash', { x: b.x, y: b.y, r: 12, color: CLASS_DATA[p.cls].light, life: 0.18 });
            spawnParticles(b.x, b.y, CLASS_DATA[p.cls].light, 4, 60, 1.4, 0.3, { drag: 2, glow: true });
            break;
          }
        }
        if (b.dead) continue;
      }
      if (dist(b.x, b.y, p.x, p.y) < b.r + p.r) {
        hurtPlayer(b.damage, b.x, b.y);
        addEffect('flash', { x: b.x, y: b.y, r: b.r * 2.4, color: b.type === 'boss' ? '#d45c43' : '#d8c9a8', life: 0.2 });
        b.dead = true;
      }
    }
    game.enemyBullets = game.enemyBullets.filter((b) => !b.dead);
  }

  function updateOrbs(dt) {
    const p = game.player;
    for (const orb of game.orbs) {
      if (orb.collected) continue;
      orb.age += dt;
      orb.phase += dt * 3;
      const d = dist(orb.x, orb.y, p.x, p.y);
      if (p.capFullMagnet || d < p.pickup) {
        const a = Math.atan2(p.y - orb.y, p.x - orb.x);
        const pull = (p.relicOrbPull || p.capOrbPull) ? 1.8 : 1;
        const base = p.capFullMagnet ? Math.max(30, 320 - d) : (p.pickup - d);
        const force = clamp(base * 18, 40, 420) * pull;
        orb.vx += Math.cos(a) * force * dt;
        orb.vy += Math.sin(a) * force * dt;
      }
      orb.vx *= Math.pow(0.16, dt);
      orb.vy *= Math.pow(0.16, dt);
      orb.x += orb.vx * dt;
      orb.y += orb.vy * dt;
      if (d < 9) {
        orb.collected = true;
        if (orb.kind === 'heal') {
          const heal = orb.value + (p.orbHeal || 0) + (p.capHealBoost ? 2 : 0);
          p.hp = Math.min(p.maxHp, p.hp + heal);
          if (p.capOverhealShield && p.hp >= p.maxHp) {
            p.shield += 4;
            p.shieldMax = Math.max(p.shieldMax, p.shield);
          }
          // 血珠 · 圆满：拾取血珠额外获得护盾，数值来自机缘层定义。
          if (orb.bloodBead && p.bloodBeadShield > 0) {
            p.shield += p.bloodBeadShield;
            p.shieldMax = Math.max(p.shieldMax, p.shield);
          }
          addText(p.x, p.y - 16, '+' + Math.round(heal), '#8fe2c9', 8, 0.7, -18);
          spawnParticles(orb.x, orb.y, '#ff8a72', 6, 40, 1.6, 0.4, { drag: 2, glow: true });
        } else {
          gainXp(orb.value * p.xpMult);
          if (p.xpShield > 0 || p.orbShield > 0) {
            p.shield += (p.xpShield || 0) + (p.orbShield || 0);
            p.shieldMax = Math.max(p.shieldMax, p.shield);
          }
          if (p.relicOrbShield) {
            p.shield += 3;
            p.shieldMax = Math.max(p.shieldMax, p.shield);
          }
          if (p.capOrbHaste) p.speedBoostT = Math.max(p.speedBoostT, 1.5);
          if (p.capOrbRelic && game.time > (p.orbRelicCd || 0) && Math.random() < 0.01) {
            p.orbRelicCd = game.time + 30;
            dropRelic();
          }
          spawnParticles(orb.x, orb.y, '#a6ebdb', 5, 40, 1.6, 0.35, { drag: 2, glow: true });
        }
        if (game.state !== 'playing') break;
      }
    }
    game.orbs = game.orbs.filter((o) => !o.collected);
  }

  function updateFields(dt) {
    const p = game.player;
    for (const f of game.fields) {
      f.life -= dt;
      if (f.type === 'miasma') {
        f.x += (f.vx || 0) * dt;
        f.y += (f.vy || 0) * dt;
        if (f.x < ARENA.l + f.r * 0.45) { f.x = ARENA.l + f.r * 0.45; f.vx = Math.abs(f.vx || 0); }
        if (f.x > ARENA.r - f.r * 0.45) { f.x = ARENA.r - f.r * 0.45; f.vx = -Math.abs(f.vx || 0); }
        if (f.y < ARENA.t + f.r * 0.35) { f.y = ARENA.t + f.r * 0.35; f.vy = Math.abs(f.vy || 0); }
        if (f.y > ARENA.b - f.r * 0.3) { f.y = ARENA.b - f.r * 0.3; f.vy = -Math.abs(f.vy || 0); }
      }
      f.tick -= dt;
      if (f.tick <= 0) {
        if (f.type === 'frost') {
          f.tick = 0.5;
          for (const e of game.enemies) {
            if (e.dead) continue;
            if (dist(e.x, e.y, f.x, f.y) < f.r + e.r) {
              damageEnemy(e, f.damage, { color: f.color, dot: true, knock: 0 });
              if (!e.boss) {
                e.slowT = Math.max(e.slowT, 0.8);
                e.slowFactor = Math.min(e.slowFactor || 1, 0.55);
              }
            }
          }
        } else if (f.type === 'storm') {
          f.tick = 0.12;
          const target = randomEnemyIn(f.x, f.y, f.r);
          if (target) {
            drawLightning(target.x, target.y, CLASS_DATA.thunder.light, true, 1.8, 0.18);
            damageEnemy(target, f.damage, { color: CLASS_DATA.thunder.light, knock: 3 });
          } else {
            const x = f.x + rand(-f.r * 0.7, f.r * 0.7);
            const y = f.y + rand(-f.r * 0.4, f.r * 0.4);
            drawLightning(x, y, CLASS_DATA.thunder.light, true, 1.2, 0.14);
          }
        } else if (f.type === 'fire') {
          f.tick = 0.55;
          if (p && dist(f.x, f.y, p.x, p.y) < f.r + p.r) hurtPlayer(f.damage, f.x, f.y);
          if (Math.random() < 0.5) spawnParticles(f.x + rand(-f.r, f.r) * 0.7, f.y + rand(-f.r, f.r) * 0.5, '#e38b58', 1, 12, 1.4, 0.5, { drag: 2, gravity: -14, glow: true });
        } else if (f.type === 'miasma') {
          f.tick = 0.6;
          if (p && dist(f.x, f.y, p.x, p.y) < f.r + p.r) {
            hurtPlayer(f.damage, f.x, f.y);
            p.envSlowT = Math.max(p.envSlowT || 0, 0.9);
          }
          if (Math.random() < 0.45) spawnParticles(f.x + rand(-f.r, f.r) * 0.7, f.y + rand(-f.r, f.r) * 0.5, '#9ad6c0', 1, 8, 1.2, 0.7, { drag: 1.6, gravity: -6, glow: true });
        }
      }
    }
    game.fields = game.fields.filter((f) => f.life > 0);
  }

  function updateHazards(dt) {
    const p = game.player;
    for (const h of game.hazards) {
      if (h.delay > 0) {
        h.delay -= dt;
        if (h.delay <= 0) {
          h.life = 0.5;
          explodeAt(h.x, h.y, h.r, h.damage, h.color, { shake: 5 });
          spawnParticles(h.x, h.y, '#2a0f0b', 26, 110, 4, 0.7, { drag: 2.6 });
          if (dist(h.x, h.y, p.x, p.y) < h.r + p.r) hurtPlayer(h.damage, h.x, h.y);
          if (h.field) {
            game.fields.push({ type: 'fire', x: h.x, y: h.y, r: h.r * 0.9, life: h.field, maxLife: h.field, damage: 6, tick: 0.5, color: '#e38b58' });
          }
          game.hitstop = Math.max(game.hitstop, 0.03);
        }
      } else {
        h.life -= dt;
      }
    }
    game.hazards = game.hazards.filter((h) => h.life > 0);
  }

  function updateParticles(dt) {
    for (const p of game.particles) {
      p.life -= dt;
      p.vy += p.gravity * dt;
      const drag = Math.pow(0.12, dt * (p.drag || 1));
      p.vx *= drag;
      p.vy *= drag;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
    }
    game.particles = game.particles.filter((p) => p.life > 0);
  }

  function updateEffects(dt) {
    for (const e of game.effects) e.life -= dt;
    game.effects = game.effects.filter((e) => e.life > 0);
  }

  function updateTexts(dt) {
    for (const t of game.texts) {
      t.life -= dt;
      t.y += t.vy * dt;
      t.vy *= Math.pow(0.2, dt);
    }
    game.texts = game.texts.filter((t) => t.life > 0);
  }

  function updateTasks(dt) {
    for (const task of game.tasks) task.t -= dt;
    const due = game.tasks.filter((t) => t.t <= 0);
    game.tasks = game.tasks.filter((t) => t.t > 0);
    for (const task of due) task.fn();
  }

  function updateDecals(dt) {
    for (const d of game.decals) d.life -= dt;
    game.decals = game.decals.filter((d) => d.life > 0);
  }
  /* ============================================================
     RENDER HELPERS
     ============================================================ */
  function alphaColor(hex, alpha) {
    const h = hex.replace('#', '');
    if (h.length === 3) {
      return `rgba(${parseInt(h[0] + h[0], 16)}, ${parseInt(h[1] + h[1], 16)}, ${parseInt(h[2] + h[2], 16)}, ${alpha})`;
    }
    return `rgba(${parseInt(h.slice(0, 2), 16)}, ${parseInt(h.slice(2, 4), 16)}, ${parseInt(h.slice(4, 6), 16)}, ${alpha})`;
  }

  function drawShadow(x, y, rx, ry, alpha = 0.36) {
    ctx.fillStyle = `rgba(0, 0, 0, ${alpha})`;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, TAU);
    ctx.fill();
  }

  function drawClassRelic(clsKey, x, y, angle, scale = 1, alpha = 1) {
    const d = CLASS_DATA[clsKey];
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.scale(scale, scale);
    ctx.globalCompositeOperation = 'lighter';
    if (clsKey === 'sword') {
      ctx.fillStyle = alphaColor(d.color, 0.22);
      ctx.fillRect(-13, -1.5, 26, 3);
      ctx.fillStyle = d.light;
      ctx.fillRect(-10, -0.5, 18, 1);
      ctx.fillStyle = d.color;
      ctx.fillRect(-14, -1, 4, 2);
      ctx.fillRect(8, -2, 2, 4);
      ctx.globalAlpha = alpha * 0.36;
      ctx.fillRect(-16, -0.5, 5, 1);
    } else if (clsKey === 'talisman') {
      ctx.fillStyle = '#e9dcba';
      ctx.fillRect(-5, -7, 10, 14);
      ctx.fillStyle = '#b94d3b';
      ctx.fillRect(-2.5, -4, 5, 1);
      ctx.fillRect(-1, -2, 2, 5);
      ctx.fillRect(-3, 4, 6, 1);
      ctx.globalAlpha = alpha * 0.4;
      ctx.strokeStyle = d.color;
      ctx.strokeRect(-7, -9, 14, 18);
    } else {
      ctx.strokeStyle = d.light;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(-8, -7);
      ctx.lineTo(-2, -2);
      ctx.lineTo(-6, 1);
      ctx.lineTo(2, 8);
      ctx.moveTo(6, -8);
      ctx.lineTo(1, -2);
      ctx.lineTo(7, 2);
      ctx.stroke();
      ctx.fillStyle = alphaColor(d.color, 0.25);
      ctx.fillRect(-10, -10, 20, 20);
    }
    ctx.restore();
  }

  function drawCultivator(x, y, clsKey, t, facing, moving, alpha = 1, scale = 1) {
    const d = CLASS_DATA[clsKey];
    const bob = moving ? Math.sin(t * 11) * 0.8 : Math.sin(t * 2.1) * 0.55;
    drawShadow(x, y + 8 * scale, 7 * scale, 2.8 * scale, 0.34 * alpha);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(Math.round(x), Math.round(y + bob));
    ctx.scale(facing * scale, scale);

    // ground aura
    ctx.globalCompositeOperation = 'lighter';
    const aura = ctx.createRadialGradient(0, 5, 1, 0, 5, 18);
    aura.addColorStop(0, alphaColor(d.color, 0.16));
    aura.addColorStop(0.55, alphaColor(d.color, 0.05));
    aura.addColorStop(1, alphaColor(d.color, 0));
    ctx.fillStyle = aura;
    ctx.fillRect(-20, -14, 40, 38);
    ctx.globalCompositeOperation = 'source-over';

    // legs
    const step = moving ? Math.sin(t * 12) * 1.6 : 0;
    ctx.fillStyle = '#111d1a';
    ctx.fillRect(-3.5, 2 + Math.max(0, step), 2.5, 5 - Math.abs(step) * 0.25);
    ctx.fillRect(1, 2 + Math.max(0, -step), 2.5, 5 - Math.abs(step) * 0.25);
    ctx.fillStyle = '#20332d';
    ctx.fillRect(-3.6, 6 + Math.max(0, step), 2.8, 1.2);
    ctx.fillRect(0.8, 6 + Math.max(0, -step), 2.8, 1.2);

    // trailing sash
    ctx.fillStyle = alphaColor(d.sash, 0.66);
    ctx.fillRect(-8 - Math.abs(step) * 0.4, -1 + Math.sin(t * 5) * 0.5, 4.5, 2);
    ctx.fillRect(-10, 0.5 + Math.sin(t * 5 + 1) * 0.8, 3, 1.4);

    // robe body
    ctx.fillStyle = d.robe;
    ctx.beginPath();
    ctx.moveTo(-3.8, -3);
    ctx.lineTo(3.8, -3);
    ctx.lineTo(5.3, 4.5);
    ctx.lineTo(-5.3, 4.5);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = d.robeDark;
    ctx.fillRect(-4.6, 1.5, 9.2, 3);
    ctx.fillStyle = d.sash;
    ctx.fillRect(-4, -0.6, 8, 1.4);
    ctx.fillStyle = 'rgba(255,255,255,.1)';
    ctx.fillRect(-2.8, -2.5, 1, 5);
    ctx.fillStyle = d.robeDark;
    ctx.fillRect(-4.6, 2.4, 1.2, 2.2);
    ctx.fillRect(3.4, 2.4, 1.2, 2.2);

    // sleeves
    ctx.fillStyle = d.robe;
    ctx.fillRect(-6.4, -1.5, 2.6, 4.6);
    ctx.fillRect(3.8, -1.5, 2.6, 4.6);
    ctx.fillStyle = d.robeDark;
    ctx.fillRect(-6.5, 2.1, 2.7, 1.1);
    ctx.fillRect(3.8, 2.1, 2.7, 1.1);

    // head
    ctx.fillStyle = '#e4c8a5';
    ctx.fillRect(-2.4, -9.4, 4.8, 4.5);
    ctx.fillStyle = '#f0d7b5';
    ctx.fillRect(-2.1, -9.1, 3.8, 1.2);
    ctx.fillStyle = '#17221d';
    ctx.fillRect(-3.1, -11.3, 6.2, 2.2);
    ctx.fillRect(-2.4, -11.9, 4.4, 1.3);
    ctx.fillRect(-3.3, -9.7, 1, 4.2);
    ctx.fillRect(2.3, -9.7, 1, 3.3);
    // hair bun
    ctx.fillRect(-1.2, -13, 2.3, 1.6);
    ctx.fillStyle = d.sash;
    ctx.fillRect(-1.4, -12.1, 2.8, 0.6);
    // eyes
    ctx.fillStyle = '#1a2420';
    ctx.fillRect(0.2, -7.7, 0.8, 0.9);
    ctx.fillRect(-1.5, -7.7, 0.8, 0.9);

    // class accessories
    if (clsKey === 'sword') {
      // sheathed longsword
      ctx.save();
      ctx.translate(5.2, 0.2);
      ctx.rotate(-0.62);
      ctx.fillStyle = '#29423b';
      ctx.fillRect(-1, -8, 2.1, 11);
      ctx.fillStyle = d.light;
      ctx.fillRect(-0.5, -10.2, 1.1, 8.4);
      ctx.fillStyle = d.color;
      ctx.fillRect(-0.9, -11, 1.9, 1.2);
      ctx.fillStyle = d.sash;
      ctx.fillRect(-1.8, 1.2, 3.6, 1.1);
      ctx.fillStyle = '#d8b06a';
      ctx.fillRect(-0.7, 2.1, 1.4, 2);
      ctx.restore();
      // sword glint
      ctx.globalCompositeOperation = 'lighter';
      ctx.fillStyle = alphaColor(d.light, 0.25 + Math.sin(t * 4) * 0.1);
      ctx.fillRect(8, -10, 1.2, 4);
    } else if (clsKey === 'talisman') {
      // floating talisman
      const bob2 = Math.sin(t * 3.6) * 1.5;
      ctx.save();
      ctx.translate(8.2, -4 + bob2);
      ctx.rotate(0.2 + Math.sin(t * 2) * 0.08);
      ctx.fillStyle = 'rgba(238, 226, 194, .92)';
      ctx.fillRect(-2.8, -4.8, 5.6, 9.6);
      ctx.fillStyle = '#b44638';
      ctx.fillRect(-1, -3.2, 2, 1);
      ctx.fillRect(-0.5, -2.2, 1, 4.2);
      ctx.fillRect(-1.5, 2.6, 3, 0.8);
      ctx.globalCompositeOperation = 'lighter';
      ctx.fillStyle = alphaColor(d.color, 0.22);
      ctx.fillRect(-4.5, -6.5, 9, 13);
      ctx.restore();
    } else {
      // crackling aura
      ctx.globalCompositeOperation = 'lighter';
      ctx.strokeStyle = alphaColor(d.color, 0.6);
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      const ph = Math.sin(t * 8) * 2;
      ctx.moveTo(-7, -3);
      ctx.lineTo(-9 + ph, -7);
      ctx.lineTo(-7, -8);
      ctx.lineTo(-10, -13);
      ctx.moveTo(7, 1);
      ctx.lineTo(9 - ph, -3);
      ctx.lineTo(7.5, -4);
      ctx.lineTo(10, -8);
      ctx.stroke();
      ctx.fillStyle = alphaColor(d.light, 0.35);
      ctx.fillRect(-1, -1, 1, 1);
      ctx.fillRect(2, -4, 1, 1);
    }
    ctx.restore();
  }

  function drawEnemy(e, t) {
    const flash = e.hitFlash > 0;
    const c = flash ? '#f6efe3' : e.color;
    const accent = flash ? '#ffffff' : e.accent;
    const bob = Math.sin(t * 4 + e.phase) * (e.type === 'paper' ? 2 : 0.8);
    const y = e.y + bob;
    if (e.elite) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.strokeStyle = 'rgba(231, 192, 120, .34)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(e.x, e.y + e.r * 0.62, e.r * 1.7, e.r * 0.7, 0, 0, TAU);
      ctx.stroke();
      ctx.restore();
    }
    drawShadow(e.x, e.y + e.r * 0.72, e.r * 1.1, e.r * 0.45, 0.34);

    if (e.type === 'boss') {
      drawBoss(e, t, flash);
      return;
    }

    ctx.save();
    ctx.translate(Math.round(e.x), Math.round(y));
    if (e.freezeT > 0) {
      ctx.globalAlpha = 0.85;
    }

    if (e.type === 'inkling') {
      // horns
      ctx.fillStyle = flash ? '#fff' : '#26332d';
      ctx.fillRect(-5, -11, 2, 4);
      ctx.fillRect(3, -11, 2, 4);
      ctx.fillStyle = accent;
      ctx.fillRect(-5, -12, 1, 1);
      ctx.fillRect(4, -12, 1, 1);
      // body blob
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.ellipse(0, -3, 7, 8, 0, 0, TAU);
      ctx.fill();
      ctx.fillRect(-6, 1, 12, 4);
      ctx.fillStyle = flash ? '#fff' : '#1e2d27';
      ctx.fillRect(-6, -4, 2, 3);
      ctx.fillRect(4, -4, 2, 3);
      // ink drips
      ctx.fillStyle = flash ? '#fff' : '#060b09';
      ctx.fillRect(-4, 4, 2, 2 + (e.phase > 3 ? 1 : 0));
      ctx.fillRect(2, 5, 1, 2);
      // eyes
      ctx.fillStyle = flash ? '#5f201a' : '#f0a06e';
      ctx.fillRect(-3.4, -5, 1.8, 1.4);
      ctx.fillRect(1.6, -5, 1.8, 1.4);
      ctx.fillStyle = accent;
      ctx.fillRect(-2.7, -4.8, 0.8, 0.7);
      ctx.fillRect(2.1, -4.8, 0.8, 0.7);
      // little arms
      ctx.fillStyle = c;
      ctx.fillRect(-8, -2, 2, 4);
      ctx.fillRect(6, -2, 2, 4);
    } else if (e.type === 'swift') {
      // tail
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.moveTo(-12, -3);
      ctx.quadraticCurveTo(-17, -8, -10, -7);
      ctx.lineTo(-5, -4);
      ctx.fill();
      // body
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.ellipse(0, -4, 8, 4, -0.18, 0, TAU);
      ctx.fill();
      // head
      ctx.beginPath();
      ctx.arc(7, -6, 4, 0, TAU);
      ctx.fill();
      // ears
      ctx.fillStyle = accent;
      ctx.fillRect(5, -12, 1.5, 4);
      ctx.fillRect(8.5, -12, 1.5, 4);
      // wind trail
      ctx.globalCompositeOperation = 'lighter';
      ctx.fillStyle = alphaColor('#8fd7b8', 0.22);
      ctx.fillRect(-19, -3, 8, 1);
      ctx.fillRect(-16, 0, 5, 1);
      // eye
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = '#e5d59e';
      ctx.fillRect(8, -7, 1.4, 1.2);
      // legs
      ctx.fillStyle = c;
      ctx.fillRect(-4, 0, 2, 4);
      ctx.fillRect(3, 0, 2, 4);
    } else if (e.type === 'paper') {
      // arms
      ctx.strokeStyle = flash ? '#fff' : '#8d7e63';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-4, -5);
      ctx.lineTo(-8, -1 + Math.sin(t * 5 + e.phase));
      ctx.moveTo(4, -5);
      ctx.lineTo(8, -1 - Math.sin(t * 5 + e.phase));
      ctx.stroke();
      // paper body
      ctx.save();
      ctx.rotate(Math.sin(t * 2 + e.phase) * 0.08);
      ctx.fillStyle = c;
      ctx.fillRect(-5, -12, 10, 14);
      ctx.fillStyle = flash ? '#f8e4d4' : '#c7b693';
      ctx.fillRect(-5, -12, 1, 14);
      ctx.fillStyle = accent;
      ctx.fillRect(-2, -9, 4, 1);
      ctx.fillRect(-1, -7, 2, 5);
      ctx.fillRect(-2.5, -2, 5, 1);
      ctx.fillStyle = '#2a2017';
      ctx.fillRect(-2, -11, 1, 1);
      ctx.fillRect(1, -11, 1, 1);
      ctx.restore();
      // tassels
      ctx.fillStyle = accent;
      ctx.fillRect(-2, 2, 1, 4);
      ctx.fillRect(2, 2, 1, 4);
      // halo
      ctx.globalCompositeOperation = 'lighter';
      ctx.fillStyle = 'rgba(216, 201, 168, .06)';
      ctx.beginPath();
      ctx.arc(0, -6, 12, 0, TAU);
      ctx.fill();
    } else if (e.type === 'stone') {
      // arms
      ctx.fillStyle = flash ? '#fff' : '#3b4842';
      ctx.fillRect(-13, -4, 5, 10);
      ctx.fillRect(8, -4, 5, 10);
      // body
      ctx.fillStyle = c;
      ctx.fillRect(-9, -9, 18, 17);
      ctx.fillStyle = flash ? '#fff' : '#596a61';
      ctx.fillRect(-8, -9, 6, 4);
      ctx.fillRect(1, -6, 7, 3);
      ctx.fillStyle = flash ? '#fff' : '#33423c';
      ctx.fillRect(-9, 5, 18, 3);
      // cracks
      ctx.fillStyle = '#22302b';
      ctx.fillRect(-3, -9, 1, 5);
      ctx.fillRect(-2, -5, 5, 1);
      ctx.fillRect(4, 1, 1, 4);
      // moss
      ctx.fillStyle = flash ? '#fff' : '#70875f';
      ctx.fillRect(-7, -10, 3, 1);
      ctx.fillRect(-6, -11, 1, 1);
      ctx.fillRect(4, -7, 2, 1);
      ctx.fillRect(-10, 3, 2, 1);
      // eyes
      ctx.fillStyle = flash ? '#6b4a2a' : '#e3b66f';
      ctx.fillRect(-4, -4, 2, 2);
      ctx.fillRect(3, -4, 2, 2);
      ctx.fillStyle = '#2d1a0d';
      ctx.fillRect(-3.4, -3.5, 1, 1);
      ctx.fillRect(3.6, -3.5, 1, 1);
    } else if (e.type === 'monk') {
      ctx.fillStyle = flash ? '#fff' : '#5a4327';
      ctx.fillRect(-6, 2, 4, 7);
      ctx.fillRect(2, 2, 4, 7);
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.moveTo(-8, -8);
      ctx.lineTo(8, -8);
      ctx.lineTo(11, 6);
      ctx.lineTo(-11, 6);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = flash ? '#fff' : '#7a5f33';
      ctx.fillRect(-8, -3, 16, 2);
      ctx.fillStyle = flash ? '#fff' : '#d8c6a1';
      ctx.beginPath();
      ctx.arc(0, -13, 6, 0, TAU);
      ctx.fill();
      ctx.fillStyle = '#2a2017';
      ctx.fillRect(-3, -14, 1.5, 1.5);
      ctx.fillRect(1.5, -14, 1.5, 1.5);
      ctx.strokeStyle = accent;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(0, -6, 7, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();
      for (let i = 0; i < 5; i++) {
        const a = 0.2 * Math.PI + i * 0.15 * Math.PI;
        ctx.fillStyle = accent;
        ctx.fillRect(Math.cos(a) * 7 - 0.7, -6 + Math.sin(a) * 7 - 0.7, 1.4, 1.4);
      }
      ctx.globalCompositeOperation = 'lighter';
      ctx.strokeStyle = 'rgba(241, 213, 155, .25)';
      ctx.beginPath();
      ctx.arc(0, -14, 10, 0, TAU);
      ctx.stroke();
      ctx.globalCompositeOperation = 'source-over';
    } else if (e.type === 'scroll') {
      ctx.save();
      ctx.rotate(Math.sin(t * 2 + e.phase) * 0.15);
      ctx.fillStyle = c;
      ctx.fillRect(-6, -12, 12, 16);
      ctx.fillStyle = flash ? '#fff' : '#efe3c6';
      ctx.fillRect(-6, -12, 1.5, 16);
      ctx.fillRect(4.5, -12, 1.5, 16);
      ctx.fillStyle = accent;
      ctx.fillRect(-8, -13, 16, 2);
      ctx.fillRect(-8, 4, 16, 2);
      ctx.fillStyle = flash ? '#fff' : '#8a6f3e';
      ctx.fillRect(-2, -8, 4, 1);
      ctx.fillRect(-1, -5, 2, 4);
      ctx.fillRect(-3, -1, 6, 1);
      ctx.restore();
      ctx.globalCompositeOperation = 'lighter';
      ctx.fillStyle = 'rgba(241, 213, 155, .07)';
      ctx.beginPath();
      ctx.arc(0, -4, 14, 0, TAU);
      ctx.fill();
      ctx.globalCompositeOperation = 'source-over';
    } else if (e.type === 'censer') {
      ctx.fillStyle = flash ? '#fff' : '#3f4a42';
      ctx.fillRect(-9, 6, 4, 4);
      ctx.fillRect(5, 6, 4, 4);
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.ellipse(0, 0, 11, 9, 0, 0, TAU);
      ctx.fill();
      ctx.fillStyle = flash ? '#fff' : '#7a8a7a';
      ctx.fillRect(-11, -6, 22, 3);
      ctx.fillStyle = accent;
      ctx.fillRect(-4, -9, 8, 4);
      ctx.fillStyle = '#ffcf8a';
      ctx.fillRect(-2, -8, 4, 2);
      ctx.strokeStyle = accent;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(-11, -1, 3, -1, 1.2);
      ctx.arc(11, -1, 3, 1.9, 4.3);
      ctx.stroke();
      ctx.globalCompositeOperation = 'lighter';
      ctx.fillStyle = 'rgba(227, 139, 88, .18)';
      for (let i = 0; i < 3; i++) {
        const yy = -12 - ((t * 12 + i * 7) % 18);
        ctx.fillRect(-2 + i * 2, yy, 2, 3);
      }
      ctx.globalCompositeOperation = 'source-over';
    } else if (e.type === 'lantern') {
      ctx.globalCompositeOperation = 'lighter';
      const glow = ctx.createRadialGradient(0, -4, 1, 0, -4, 16);
      glow.addColorStop(0, 'rgba(127, 224, 176, .28)');
      glow.addColorStop(1, 'rgba(127, 224, 176, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(-18, -20, 36, 34);
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = flash ? '#fff' : '#3a5a4a';
      ctx.lineWidth = 1;
      ctx.strokeRect(-4, -11, 8, 12);
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.ellipse(0, -5, 2.5, 4, 0, 0, TAU);
      ctx.fill();
      ctx.fillStyle = '#eafff4';
      ctx.fillRect(-0.8, -6, 1.6, 2.4);
      ctx.beginPath();
      ctx.moveTo(0, -11);
      ctx.lineTo(0, -15);
      ctx.stroke();
      ctx.fillStyle = accent;
      ctx.fillRect(-0.5, 1, 1, 4);
    } else if (e.type === 'drowned' || e.type === 'wisp') {
      if (e.type === 'wisp') {
        ctx.globalCompositeOperation = 'lighter';
        ctx.fillStyle = 'rgba(168, 212, 232, .18)';
        ctx.beginPath();
        ctx.arc(0, -4, 9, 0, TAU);
        ctx.fill();
        ctx.fillStyle = accent;
        ctx.beginPath();
        ctx.ellipse(0, -4, 4, 6, 0, 0, TAU);
        ctx.fill();
        ctx.fillStyle = '#eefaff';
        ctx.fillRect(-1, -6, 2, 3);
        ctx.globalCompositeOperation = 'source-over';
      } else {
        ctx.fillStyle = c;
        ctx.beginPath();
        ctx.ellipse(0, -3, 9, 11, 0, 0, TAU);
        ctx.fill();
        ctx.fillStyle = flash ? '#fff' : '#3c5560';
        ctx.fillRect(-8, 3, 16, 4);
        ctx.fillStyle = flash ? '#fff' : '#25343a';
        ctx.beginPath();
        ctx.arc(0, -8, 8, Math.PI, TAU);
        ctx.fill();
        ctx.fillRect(-9, -8, 2, 8);
        ctx.fillRect(7, -8, 2, 8);
        ctx.fillStyle = '#d9f2ff';
        ctx.fillRect(-4, -4, 2, 2);
        ctx.fillRect(2, -4, 2, 2);
        ctx.strokeStyle = c;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(-8, -1);
        ctx.lineTo(-13, 4 + Math.sin(t * 3 + e.phase));
        ctx.moveTo(8, -1);
        ctx.lineTo(13, 4 - Math.sin(t * 3 + e.phase));
        ctx.stroke();
        ctx.fillStyle = 'rgba(168, 212, 232, .35)';
        ctx.fillRect(-2, -14, 1.5, 1.5);
        ctx.fillRect(2, -17, 1, 1);
      }
    } else if (e.type === 'courier') {
      ctx.fillStyle = flash ? '#fff' : '#2a2233';
      ctx.fillRect(-7, -20, 14, 3);
      ctx.fillRect(-4, -26, 8, 7);
      ctx.fillStyle = flash ? '#fff' : '#d8c6a1';
      ctx.fillRect(-5, -16, 10, 7);
      ctx.fillStyle = accent;
      ctx.fillRect(-3, -14, 2, 1.5);
      ctx.fillRect(1, -14, 2, 1.5);
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.moveTo(-8, -9);
      ctx.lineTo(8, -9);
      ctx.lineTo(11, 7);
      ctx.lineTo(-11, 7);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = accent;
      ctx.fillRect(-1, -9, 2, 16);
      ctx.strokeStyle = flash ? '#fff' : '#8a7a5a';
      ctx.lineWidth = 1;
      for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        ctx.arc(-12 + i * 2, -6 + i * 4, 2, 0, TAU);
        ctx.stroke();
      }
    } else if (e.type === 'shadow') {
      ctx.globalCompositeOperation = 'lighter';
      ctx.fillStyle = 'rgba(183, 155, 233, .08)';
      ctx.beginPath();
      ctx.arc(0, -6, 15, 0, TAU);
      ctx.fill();
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.ellipse(0, -4, 8, 11, 0, 0, TAU);
      ctx.fill();
      ctx.fillStyle = flash ? '#fff' : '#35294a';
      ctx.fillRect(-8, 2, 16, 5);
      ctx.fillStyle = accent;
      ctx.fillRect(-4, -6, 2, 2);
      ctx.fillRect(2, -6, 2, 2);
      ctx.strokeStyle = 'rgba(183, 155, 233, .5)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(9, -2);
      ctx.lineTo(16, 4);
      ctx.stroke();
    }

    if (e.shield > 0) {
      ctx.globalCompositeOperation = 'lighter';
      ctx.strokeStyle = `rgba(241, 213, 155, ${0.25 + 0.15 * Math.sin(t * 4 + e.phase)})`;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(0, -3, e.r + 6, 0, TAU);
      ctx.stroke();
      ctx.globalCompositeOperation = 'source-over';
    }
    if (e.type === 'courier' && e.windT > 0) {
      ctx.strokeStyle = 'rgba(201, 93, 72, .55)';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(e.chargeAngle) * 170, Math.sin(e.chargeAngle) * 170);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    if (e.freezeT > 0) {
      ctx.globalCompositeOperation = 'lighter';
      ctx.fillStyle = 'rgba(167, 222, 246, .2)';
      ctx.fillRect(-e.r - 2, -e.r - 11, e.r * 2 + 4, e.r * 2 + 15);
      ctx.strokeStyle = 'rgba(206, 243, 255, .55)';
      ctx.lineWidth = 1;
      ctx.strokeRect(-e.r - 1, -e.r - 10, e.r * 2 + 2, e.r * 2 + 13);
      ctx.fillStyle = 'rgba(224, 248, 255, .6)';
      ctx.fillRect(-e.r - 2, -e.r - 9, 1, 1);
      ctx.fillRect(e.r + 1, 1, 1, 1);
    }
    ctx.restore();

    if (e.hp < e.maxHp) {
      const w = Math.max(14, e.r * 2.2);
      const x = e.x - w / 2;
      const barLift = (e.type === 'paper' || e.type === 'scroll') ? 19
        : e.type === 'courier' ? 30
          : e.type === 'censer' ? 18
            : e.type === 'lantern' ? 17
              : 14;
      const yb = e.y - e.r - barLift;
      ctx.fillStyle = 'rgba(3, 7, 6, .7)';
      ctx.fillRect(x, yb, w, 2);
      ctx.fillStyle = e.elite ? '#e7c078' : '#c45c49';
      ctx.fillRect(x, yb, w * clamp(e.hp / e.maxHp, 0, 1), 2);
    }
  }

  function drawBoss(e, t, flash) {
    if (e.type === 'boss2') { drawBossMonk(e, t, flash); return; }
    if (e.type === 'boss3') { drawBossHeaven(e, t, flash); return; }
    if (e.type === 'boss4') { drawBossSword(e, t, flash); return; }
    if (e.type === 'boss5') { drawBossDanxia(e, t, flash); return; }
    const c = flash ? '#f6efe3' : '#17231f';
    ctx.save();
    ctx.translate(Math.round(e.x), Math.round(e.y + Math.sin(t * 2.2) * 1.5));

    // aura
    ctx.globalCompositeOperation = 'lighter';
    const aura = ctx.createRadialGradient(0, -8, 4, 0, -8, 44);
    aura.addColorStop(0, 'rgba(201, 93, 72, .14)');
    aura.addColorStop(0.55, 'rgba(201, 93, 72, .05)');
    aura.addColorStop(1, 'rgba(201, 93, 72, 0)');
    ctx.fillStyle = aura;
    ctx.fillRect(-48, -54, 96, 96);
    if (e.enraged) {
      ctx.strokeStyle = 'rgba(220, 81, 58, .24)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(0, -6, 34 + Math.sin(t * 5) * 3, 0, TAU);
      ctx.stroke();
    }
    ctx.globalCompositeOperation = 'source-over';

    const robe = flash ? '#6f8d7a' : '#1b2823';
    const robeDark = flash ? '#536f5e' : '#0c1613';
    const bone = flash ? '#fff0c9' : '#d8c6a1';
    const boneDim = flash ? '#e8d4aa' : '#a9926d';
    const bossGold = flash ? '#ffe9a8' : '#b58b4f';
    const bossRed = flash ? '#e2755e' : '#9d392e';

    // shadow, back cloak
    drawShadow(0, 23, 31, 8, 0.5);
    ctx.fillStyle = robeDark;
    ctx.beginPath();
    ctx.moveTo(-17, -22);
    ctx.lineTo(17, -22);
    ctx.lineTo(30, 23);
    ctx.lineTo(18, 21);
    ctx.lineTo(14, 27);
    ctx.lineTo(4, 22);
    ctx.lineTo(-3, 27);
    ctx.lineTo(-10, 21);
    ctx.lineTo(-21, 26);
    ctx.lineTo(-30, 23);
    ctx.closePath();
    ctx.fill();

    // main robe
    ctx.fillStyle = robe;
    ctx.beginPath();
    ctx.moveTo(-18, -19);
    ctx.lineTo(18, -19);
    ctx.lineTo(25, 18);
    ctx.lineTo(16, 17);
    ctx.lineTo(13, 22);
    ctx.lineTo(3, 18);
    ctx.lineTo(-4, 23);
    ctx.lineTo(-12, 17);
    ctx.lineTo(-24, 20);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = flash ? '#fff' : '#2d4238';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-11, -14);
    ctx.lineTo(-14, 17);
    ctx.moveTo(11, -14);
    ctx.lineTo(15, 17);
    ctx.moveTo(-4, -8);
    ctx.lineTo(-7, 18);
    ctx.stroke();

    // inner collar and chest seal
    ctx.fillStyle = flash ? '#fff' : '#0a1310';
    ctx.beginPath();
    ctx.moveTo(-8, -19);
    ctx.lineTo(0, -5);
    ctx.lineTo(8, -19);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = bossRed;
    ctx.fillRect(-5, -2, 10, 10);
    ctx.strokeStyle = bossGold;
    ctx.strokeRect(-4.5, -1.5, 9, 9);
    ctx.fillStyle = flash ? '#7b2b22' : '#e0c489';
    ctx.fillRect(-2.5, 1, 1, 4);
    ctx.fillRect(-0.5, 0, 1, 5);
    ctx.fillRect(1.5, 1.5, 1, 3.5);
    ctx.fillRect(-2.5, 4.5, 5, 0.8);

    // belt and knots
    ctx.fillStyle = bossRed;
    ctx.fillRect(-20, 7, 40, 3);
    ctx.fillStyle = bossGold;
    ctx.fillRect(-21, 6, 4, 5);
    ctx.fillRect(17, 6, 4, 5);
    ctx.fillRect(-3, 6, 6, 4);
    ctx.fillStyle = flash ? '#fff' : '#e4cb98';
    ctx.fillRect(-1, 7, 2, 2);

    // shoulder plates
    ctx.fillStyle = robeDark;
    ctx.beginPath();
    ctx.ellipse(-19, -10, 10, 13, 0.25, 0, TAU);
    ctx.ellipse(19, -10, 10, 13, -0.25, 0, TAU);
    ctx.fill();
    ctx.fillStyle = robe;
    ctx.beginPath();
    ctx.ellipse(-19, -11, 7, 9, 0.25, 0, TAU);
    ctx.ellipse(19, -11, 7, 9, -0.25, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = bossGold;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(-19, -11, 8, -1.1, 1.8);
    ctx.arc(19, -11, 8, 1.3, 4.2);
    ctx.stroke();

    // sleeves and claws
    const armSwing = Math.sin(t * 2) * 2;
    ctx.fillStyle = robe;
    ctx.beginPath();
    ctx.moveTo(-24, -14);
    ctx.lineTo(-31, -4);
    ctx.lineTo(-35, 8 + armSwing);
    ctx.lineTo(-26, 10 + armSwing);
    ctx.lineTo(-21, 1);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(24, -14);
    ctx.lineTo(31, -4);
    ctx.lineTo(35, 8 - armSwing);
    ctx.lineTo(26, 10 - armSwing);
    ctx.lineTo(21, 1);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = boneDim;
    ctx.fillRect(-34, 9 + armSwing, 5, 4);
    ctx.fillRect(29, 9 - armSwing, 5, 4);
    ctx.strokeStyle = bone;
    ctx.lineWidth = 1.2;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(-33 + i * 2, 12 + armSwing);
      ctx.lineTo(-36 + i * 3, 18 + armSwing);
      ctx.moveTo(33 - i * 2, 12 - armSwing);
      ctx.lineTo(36 - i * 3, 18 - armSwing);
      ctx.stroke();
    }

    // horns
    ctx.fillStyle = bone;
    ctx.beginPath();
    ctx.moveTo(-10, -36);
    ctx.quadraticCurveTo(-22, -44, -26, -53);
    ctx.quadraticCurveTo(-18, -48, -5, -39);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(10, -36);
    ctx.quadraticCurveTo(22, -44, 26, -53);
    ctx.quadraticCurveTo(18, -48, 5, -39);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = flash ? '#e8cabb' : '#8f3c30';
    ctx.fillRect(-24, -49, 2, 3);
    ctx.fillRect(22, -49, 2, 3);

    // hair
    ctx.fillStyle = flash ? '#3a4f43' : '#080f0d';
    ctx.beginPath();
    ctx.ellipse(0, -29, 19, 16, 0, 0, TAU);
    ctx.fill();
    ctx.fillRect(-18, -29, 3, 17);
    ctx.fillRect(15, -29, 3, 17);
    ctx.fillStyle = flash ? '#52685b' : '#1a2621';
    ctx.fillRect(-15, -37, 5, 2);
    ctx.fillRect(10, -37, 5, 2);

    // mask
    ctx.fillStyle = bone;
    ctx.beginPath();
    ctx.moveTo(-12, -38);
    ctx.lineTo(12, -38);
    ctx.lineTo(10, -17);
    ctx.lineTo(0, -11);
    ctx.lineTo(-10, -17);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = flash ? '#b7c6b6' : '#715a3d';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = bossRed;
    ctx.beginPath();
    ctx.moveTo(-10, -31);
    ctx.lineTo(-2, -28);
    ctx.lineTo(-9, -25);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(10, -31);
    ctx.lineTo(2, -28);
    ctx.lineTo(9, -25);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = flash ? '#fff' : '#f2d79d';
    ctx.fillRect(-7.5, -30, 2.4, 1.2);
    ctx.fillRect(5.1, -30, 2.4, 1.2);
    // third eye
    ctx.fillStyle = '#c95d48';
    ctx.fillRect(-2, -35, 4, 2);
    ctx.fillStyle = '#ffe1a3';
    ctx.fillRect(-1, -34.5, 2, 1);
    // mouth and mask markings
    ctx.fillStyle = flash ? '#c78f7d' : '#5d2a22';
    ctx.fillRect(-5, -18, 10, 1.4);
    ctx.fillRect(-3, -16.5, 1, 2);
    ctx.fillRect(0, -16.5, 1, 2);
    ctx.fillRect(3, -16.5, 1, 2);
    ctx.fillStyle = flash ? '#c78f7d' : '#8e3c30';
    ctx.fillRect(-1, -23, 2, 6);
    ctx.fillRect(-7, -22, 3, 1);
    ctx.fillRect(4, -22, 3, 1);

    // floating talismans
    for (let i = 0; i < 3; i++) {
      const a = t * 1.3 + (i / 3) * TAU;
      const fx = Math.cos(a) * 34;
      const fy = -10 + Math.sin(a) * 18;
      ctx.save();
      ctx.translate(fx, fy);
      ctx.rotate(a * 0.7);
      ctx.fillStyle = 'rgba(219, 202, 166, .38)';
      ctx.fillRect(-2.5, -5, 5, 10);
      ctx.fillStyle = 'rgba(201, 93, 72, .58)';
      ctx.fillRect(-0.8, -2, 1.6, 5);
      ctx.restore();
    }
    ctx.restore();

    // HP pips not drawn; boss bar is in HUD.
  }

  function drawBossMonk(e, t, flash) {
    const gold = flash ? '#fff4cf' : '#c9a55a';
    const goldDark = flash ? '#d8c08a' : '#7a5f2e';
    const robe = flash ? '#fff' : '#5a4526';
    const skin = flash ? '#fff' : '#e0cfa8';
    const red = flash ? '#ffb9a6' : '#a94436';
    ctx.save();
    ctx.translate(Math.round(e.x), Math.round(e.y + Math.sin(t * 1.8) * 2));

    ctx.globalCompositeOperation = 'lighter';
    const aura = ctx.createRadialGradient(0, -6, 4, 0, -6, 50);
    const auraCol = e.enraged ? '241, 213, 155' : '216, 176, 106';
    aura.addColorStop(0, `rgba(${auraCol}, .16)`);
    aura.addColorStop(0.6, `rgba(${auraCol}, .05)`);
    aura.addColorStop(1, `rgba(${auraCol}, 0)`);
    ctx.fillStyle = aura;
    ctx.fillRect(-54, -60, 108, 104);
    ctx.globalCompositeOperation = 'source-over';

    ctx.fillStyle = flash ? '#fff' : '#3f4a36';
    for (let i = 0; i < 7; i++) {
      const a = Math.PI * 0.1 + i * (Math.PI * 0.8 / 6);
      ctx.beginPath();
      ctx.ellipse(Math.cos(a) * 24, 20 + Math.sin(a) * 4, 10, 5, a, 0, TAU);
      ctx.fill();
    }
    drawShadow(0, 23, 30, 8, 0.45);

    ctx.fillStyle = robe;
    ctx.beginPath();
    ctx.moveTo(-16, -16);
    ctx.lineTo(16, -16);
    ctx.lineTo(22, 16);
    ctx.lineTo(10, 20);
    ctx.lineTo(0, 15);
    ctx.lineTo(-10, 20);
    ctx.lineTo(-22, 16);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = goldDark;
    ctx.beginPath();
    ctx.moveTo(-14, -14);
    ctx.lineTo(-4, 0);
    ctx.lineTo(-7, 17);
    ctx.lineTo(-14, 10);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = gold;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-4, 0);
    ctx.lineTo(-7, 17);
    ctx.stroke();
    ctx.fillStyle = red;
    ctx.fillRect(-20, 6, 40, 3);
    ctx.fillStyle = gold;
    ctx.fillRect(-3, 5, 6, 5);
    ctx.fillStyle = goldDark;
    ctx.beginPath();
    ctx.ellipse(-17, -12, 8, 10, 0.2, 0, TAU);
    ctx.ellipse(17, -12, 8, 10, -0.2, 0, TAU);
    ctx.fill();

    ctx.fillStyle = skin;
    ctx.beginPath();
    ctx.arc(0, -24, 9, 0, TAU);
    ctx.fill();
    ctx.fillRect(-11, -26, 2, 6);
    ctx.fillRect(9, -26, 2, 6);
    ctx.strokeStyle = '#3a2c18';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-5, -25);
    ctx.lineTo(-1, -24);
    ctx.moveTo(1, -24);
    ctx.lineTo(5, -25);
    ctx.stroke();
    ctx.fillStyle = red;
    ctx.fillRect(-1, -28, 2, 2);

    ctx.strokeStyle = gold;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(0, -10, 14, 0.1 * Math.PI, 0.9 * Math.PI);
    ctx.stroke();
    for (let i = 0; i < 7; i++) {
      const a = 0.12 * Math.PI + i * (0.76 * Math.PI / 6);
      ctx.fillStyle = gold;
      ctx.beginPath();
      ctx.arc(Math.cos(a) * 14, -10 + Math.sin(a) * 14, 1.6, 0, TAU);
      ctx.fill();
    }

    ctx.fillStyle = robe;
    ctx.beginPath();
    ctx.moveTo(-20, -10);
    ctx.lineTo(-30, 2);
    ctx.lineTo(-24, 8);
    ctx.lineTo(-15, 0);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(20, -10);
    ctx.lineTo(30, 2);
    ctx.lineTo(24, 8);
    ctx.lineTo(15, 0);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = skin;
    ctx.fillRect(-31, 2, 5, 4);
    ctx.fillRect(26, 2, 5, 4);

    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 3; i++) {
      const a = t * 0.5 + i * TAU / 3;
      ctx.strokeStyle = `rgba(241, 213, 155, ${0.18 + (e.enraged ? 0.12 : 0)})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(0, -8, 34, 18, a * 0.2, 0, TAU);
      ctx.stroke();
      ctx.fillStyle = 'rgba(241, 213, 155, .5)';
      ctx.fillRect(Math.cos(a) * 34, -8 + Math.sin(a) * 18, 2, 3);
    }
    if (e.enraged) {
      ctx.strokeStyle = 'rgba(241, 213, 155, .28)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(0, -4, 30 + Math.sin(t * 4) * 3, 0, TAU);
      ctx.stroke();
    }
    ctx.globalCompositeOperation = 'source-over';
    ctx.restore();
  }

  function drawBossHeaven(e, t, flash) {
    const phase = e.bossPhase || 1;
    const accent = phase === 1 ? '#b79be9' : phase === 2 ? '#e38b58' : '#d45c43';
    const core = flash ? '#fff' : (phase === 1 ? '#241d33' : phase === 2 ? '#33201a' : '#2a1014');
    ctx.save();
    ctx.translate(Math.round(e.x), Math.round(e.y + Math.sin(t * 1.5) * 2));

    ctx.globalCompositeOperation = 'lighter';
    const aura = ctx.createRadialGradient(0, -8, 4, 0, -8, 58);
    aura.addColorStop(0, alphaColor(accent, 0.16));
    aura.addColorStop(0.6, alphaColor(accent, 0.05));
    aura.addColorStop(1, alphaColor(accent, 0));
    ctx.fillStyle = aura;
    ctx.fillRect(-62, -66, 124, 116);

    for (let i = 0; i < 4; i++) {
      const a = t * 1.1 + i * TAU / 4;
      const r0 = 30 + Math.sin(t * 3 + i) * 5;
      const x0 = Math.cos(a) * r0;
      const y0 = Math.sin(a) * r0 * 0.6 - 10;
      const x1 = Math.cos(a + 0.35) * (r0 + 18);
      const y1 = Math.sin(a + 0.35) * (r0 + 18) * 0.6 - 10;
      ctx.strokeStyle = alphaColor(accent, 0.3);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo((x0 + x1) / 2 + Math.sin(t * 9 + i) * 4, (y0 + y1) / 2 + Math.cos(t * 8 + i) * 4);
      ctx.lineTo(x1, y1);
      ctx.stroke();
    }
    ctx.globalCompositeOperation = 'source-over';
    drawShadow(0, 24, 32, 9, 0.5);

    ctx.fillStyle = core;
    ctx.beginPath();
    ctx.moveTo(-14, -30);
    ctx.lineTo(14, -30);
    ctx.lineTo(26, 4);
    ctx.lineTo(14, 20);
    ctx.lineTo(0, 14);
    ctx.lineTo(-14, 20);
    ctx.lineTo(-26, 4);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = accent;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-10, -26);
    ctx.lineTo(-6, 16);
    ctx.moveTo(10, -26);
    ctx.lineTo(6, 16);
    ctx.stroke();
    ctx.fillStyle = accent;
    ctx.fillRect(-18, 2, 36, 2);

    ctx.fillStyle = flash ? '#fff' : '#1a1424';
    ctx.beginPath();
    ctx.arc(0, -36, 11, 0, TAU);
    ctx.fill();
    ctx.fillStyle = accent;
    ctx.fillRect(-6, -38, 3, 2);
    ctx.fillRect(3, -38, 3, 2);
    ctx.fillRect(-1, -43, 2, 3);

    ctx.strokeStyle = accent;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-9, -45);
    ctx.lineTo(-5, -52);
    ctx.lineTo(0, -46);
    ctx.lineTo(5, -52);
    ctx.lineTo(9, -45);
    ctx.stroke();

    const sway = Math.sin(t * 2) * 3;
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-22, -18);
    ctx.lineTo(-34, -6 + sway);
    ctx.moveTo(22, -18);
    ctx.lineTo(34, -6 - sway);
    ctx.stroke();

    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 3; i++) {
      const k = (t * 0.4 + i / 3) % 1;
      ctx.strokeStyle = alphaColor(accent, 0.22 * (1 - k));
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(0, -8, 20 + k * 38, (20 + k * 38) * 0.35, 0, 0, TAU);
      ctx.stroke();
    }
    for (let i = 0; i < phase; i++) {
      ctx.fillStyle = alphaColor(accent, 0.7);
      ctx.beginPath();
      ctx.arc(-8 + i * 8, 14, 1.6, 0, TAU);
      ctx.fill();
    }
    ctx.globalCompositeOperation = 'source-over';
    ctx.restore();
  }

  function drawBossSword(e, t, flash) {
    const phase = e.bossPhase || 1;
    const steel = flash ? '#ffffff' : '#bfe6f2';
    const steelDim = flash ? '#e8f6ff' : '#5d8798';
    const robe = flash ? '#fff' : '#22333c';
    const robeDark = flash ? '#d8e8f0' : '#101d24';
    const rune = flash ? '#fff3cf' : (phase === 1 ? '#9fd8ea' : '#ff9a5c');
    ctx.save();
    ctx.translate(Math.round(e.x), Math.round(e.y + Math.sin(t * 2.4) * 1.6));

    ctx.globalCompositeOperation = 'lighter';
    const aura = ctx.createRadialGradient(0, -6, 4, 0, -6, 48);
    aura.addColorStop(0, phase === 1 ? 'rgba(150, 220, 240, .16)' : 'rgba(255, 140, 90, .18)');
    aura.addColorStop(1, 'rgba(120, 180, 200, 0)');
    ctx.fillStyle = aura;
    ctx.fillRect(-52, -56, 104, 100);
    ctx.globalCompositeOperation = 'source-over';

    drawShadow(0, 22, 28, 8, 0.45);

    // 背后悬浮断剑
    const blades = 4 + (phase === 2 ? 2 : 0);
    for (let i = 0; i < blades; i++) {
      const a = -Math.PI * 0.82 + (i / (blades - 1)) * Math.PI * 0.64 + Math.sin(t * 0.8 + i) * 0.05;
      const bx = Math.cos(a) * 34;
      const by = Math.sin(a) * 26 - 6;
      ctx.save();
      ctx.translate(bx, by);
      ctx.rotate(a + Math.PI / 2);
      ctx.globalCompositeOperation = 'lighter';
      ctx.fillStyle = alphaColor(steel, 0.55);
      ctx.beginPath();
      ctx.moveTo(0, -13);
      ctx.lineTo(2.4, -3);
      ctx.lineTo(1, 10);
      ctx.lineTo(-1, 10);
      ctx.lineTo(-2.4, -3);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = alphaColor(steelDim, 0.9);
      ctx.fillRect(-3, 9, 6, 1.6);
      ctx.restore();
    }

    // 长袍
    ctx.fillStyle = robeDark;
    ctx.beginPath();
    ctx.moveTo(-16, -18);
    ctx.lineTo(16, -18);
    ctx.lineTo(26, 22);
    ctx.lineTo(12, 18);
    ctx.lineTo(4, 24);
    ctx.lineTo(-6, 18);
    ctx.lineTo(-26, 22);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = robe;
    ctx.beginPath();
    ctx.moveTo(-14, -16);
    ctx.lineTo(14, -16);
    ctx.lineTo(20, 18);
    ctx.lineTo(8, 15);
    ctx.lineTo(0, 20);
    ctx.lineTo(-9, 15);
    ctx.lineTo(-20, 18);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = alphaColor(rune, 0.55);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-9, -12);
    ctx.lineTo(-12, 16);
    ctx.moveTo(9, -12);
    ctx.lineTo(12, 16);
    ctx.stroke();
    ctx.fillStyle = rune;
    ctx.fillRect(-4, 0, 8, 2);
    ctx.fillRect(-2, 2, 4, 5);

    // 肩甲与手臂
    ctx.fillStyle = robeDark;
    ctx.beginPath();
    ctx.ellipse(-17, -11, 9, 11, 0.2, 0, TAU);
    ctx.ellipse(17, -11, 9, 11, -0.2, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = alphaColor(steel, 0.4);
    ctx.beginPath();
    ctx.arc(-17, -11, 7, -1.2, 1.9);
    ctx.arc(17, -11, 7, 1.2, 4.3);
    ctx.stroke();

    // 头与剑笠
    ctx.fillStyle = flash ? '#fff' : '#d8e8ee';
    ctx.beginPath();
    ctx.arc(0, -24, 8, 0, TAU);
    ctx.fill();
    ctx.fillStyle = robeDark;
    ctx.beginPath();
    ctx.moveTo(-20, -27);
    ctx.lineTo(0, -38);
    ctx.lineTo(20, -27);
    ctx.lineTo(11, -24);
    ctx.lineTo(-11, -24);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = alphaColor(steel, 0.5);
    ctx.fillRect(-1, -36, 2, 6);
    ctx.fillStyle = phase === 1 ? '#1b2b33' : '#3a1c16';
    ctx.fillRect(-6, -25, 12, 2);

    // 手中断剑
    ctx.save();
    ctx.translate(20, -2);
    ctx.rotate(-0.35 + Math.sin(t * 2) * 0.06);
    ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = alphaColor(steel, 0.85);
    ctx.beginPath();
    ctx.moveTo(0, -34);
    ctx.lineTo(2.6, -12);
    ctx.lineTo(1.2, 14);
    ctx.lineTo(-1.2, 14);
    ctx.lineTo(-2.6, -12);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = alphaColor(steelDim, 0.9);
    ctx.fillRect(-5, 12, 10, 2);
    ctx.fillStyle = alphaColor(rune, 0.65);
    ctx.fillRect(-0.8, -30, 1.6, 20);
    ctx.restore();

    // 剑气环
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 2; i++) {
      const k = (t * 0.55 + i / 2) % 1;
      ctx.strokeStyle = alphaColor(rune, 0.18 * (1 - k));
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(0, -4, 18 + k * 34, (18 + k * 34) * 0.36, 0, 0, TAU);
      ctx.stroke();
    }
    if (e.windT > 0) {
      ctx.strokeStyle = 'rgba(255, 190, 150, .5)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(0, 0, 30 + Math.sin(t * 18) * 4, 0, TAU);
      ctx.stroke();
    }
    ctx.globalCompositeOperation = 'source-over';
    ctx.restore();
  }

  function drawBossDanxia(e, t, flash) {
    const phase = e.bossPhase || 1;
    const fire = flash ? '#fff3d8' : '#ff9a5c';
    const fireDim = flash ? '#ffd8a8' : '#b8502f';
    const robe = flash ? '#fff' : (phase === 3 ? '#3d1a14' : '#4a2323');
    const robeDark = flash ? '#e8cfb8' : '#2a1110';
    const gold = flash ? '#fff' : '#f1d59b';
    ctx.save();
    ctx.translate(Math.round(e.x), Math.round(e.y + Math.sin(t * 1.7) * 2));

    ctx.globalCompositeOperation = 'lighter';
    const aura = ctx.createRadialGradient(0, -4, 6, 0, -4, 54);
    aura.addColorStop(0, `rgba(255, 150, 90, ${0.16 + phase * 0.03})`);
    aura.addColorStop(0.6, 'rgba(220, 90, 50, .06)');
    aura.addColorStop(1, 'rgba(200, 60, 40, 0)');
    ctx.fillStyle = aura;
    ctx.fillRect(-58, -60, 116, 106);
    ctx.globalCompositeOperation = 'source-over';

    drawShadow(0, 23, 30, 8, 0.48);

    // 丹炉虚影
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.strokeStyle = alphaColor(fireDim, 0.28);
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.ellipse(0, 16, 26, 9, 0, 0, TAU);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(0, 4, 22, 7, 0, 0, TAU);
    ctx.stroke();
    for (let i = 0; i < 3; i++) {
      const a = t * 0.5 + i * TAU / 3;
      ctx.fillStyle = alphaColor(fire, 0.4);
      ctx.fillRect(Math.cos(a) * 24, 8 + Math.sin(a) * 8, 2, 2);
    }
    ctx.restore();

    // 长袍
    ctx.fillStyle = robeDark;
    ctx.beginPath();
    ctx.moveTo(-18, -16);
    ctx.lineTo(18, -16);
    ctx.lineTo(30, 22);
    ctx.lineTo(14, 18);
    ctx.lineTo(3, 24);
    ctx.lineTo(-8, 18);
    ctx.lineTo(-30, 22);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = robe;
    ctx.beginPath();
    ctx.moveTo(-15, -15);
    ctx.lineTo(15, -15);
    ctx.lineTo(23, 18);
    ctx.lineTo(9, 15);
    ctx.lineTo(0, 21);
    ctx.lineTo(-10, 15);
    ctx.lineTo(-23, 18);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = gold;
    ctx.fillRect(-16, 5, 32, 2.4);
    ctx.fillRect(-3, 4, 6, 5);
    ctx.fillStyle = fire;
    ctx.fillRect(-2, 5, 4, 3);
    ctx.strokeStyle = alphaColor(gold, 0.4);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-10, -10);
    ctx.lineTo(-13, 16);
    ctx.moveTo(10, -10);
    ctx.lineTo(13, 16);
    ctx.stroke();

    // 肩部火焰
    for (const side of [-1, 1]) {
      ctx.fillStyle = alphaColor(fireDim, 0.85);
      ctx.beginPath();
      ctx.ellipse(side * 18, -10, 8, 10, side * 0.2, 0, TAU);
      ctx.fill();
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 3; i++) {
        const h = 6 + Math.sin(t * 6 + i * 2 + side) * 4;
        ctx.fillStyle = alphaColor(fire, 0.45 + i * 0.1);
        ctx.beginPath();
        ctx.moveTo(side * 18 - 5 + i * 4, -14);
        ctx.lineTo(side * 18 - 3 + i * 4, -14 - h);
        ctx.lineTo(side * 18 - 1 + i * 4, -14);
        ctx.closePath();
        ctx.fill();
      }
      ctx.globalCompositeOperation = 'source-over';
    }

    // 头与冠
    ctx.fillStyle = flash ? '#fff' : '#e8cfb0';
    ctx.beginPath();
    ctx.arc(0, -25, 9, 0, TAU);
    ctx.fill();
    ctx.fillStyle = robeDark;
    ctx.beginPath();
    ctx.moveTo(-11, -30);
    ctx.lineTo(-6, -40);
    ctx.lineTo(6, -40);
    ctx.lineTo(11, -30);
    ctx.lineTo(6, -27);
    ctx.lineTo(-6, -27);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = gold;
    ctx.fillRect(-7, -32, 14, 2);
    ctx.fillStyle = fire;
    ctx.fillRect(-1, -38, 2, 5);
    // 长须
    ctx.strokeStyle = flash ? '#fff' : '#d8c8b0';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-4, -19);
    ctx.quadraticCurveTo(-7, -10, -3, -5);
    ctx.moveTo(4, -19);
    ctx.quadraticCurveTo(7, -10, 3, -5);
    ctx.stroke();

    // 掌中丹火
    ctx.save();
    ctx.translate(22, -2);
    ctx.globalCompositeOperation = 'lighter';
    const orb = ctx.createRadialGradient(0, 0, 1, 0, 0, 11);
    orb.addColorStop(0, 'rgba(255, 245, 210, .9)');
    orb.addColorStop(0.5, 'rgba(255, 160, 90, .6)');
    orb.addColorStop(1, 'rgba(220, 80, 40, 0)');
    ctx.fillStyle = orb;
    ctx.beginPath();
    ctx.arc(0, 0, 11 + Math.sin(t * 5) * 1.5, 0, TAU);
    ctx.fill();
    ctx.restore();

    // 三阶段火环
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < phase; i++) {
      const k = (t * 0.5 + i / Math.max(1, phase)) % 1;
      ctx.strokeStyle = alphaColor(fire, 0.2 * (1 - k));
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(0, -2, 20 + k * 40, (20 + k * 40) * 0.34, 0, 0, TAU);
      ctx.stroke();
    }
    ctx.globalCompositeOperation = 'source-over';
    ctx.restore();
  }

  function drawProjectiles() {
    for (const pr of game.projectiles) {
      ctx.save();
      if (pr.type === 'sword' || pr.type === 'greatsword') {
        ctx.globalCompositeOperation = 'lighter';
        for (let i = 0; i < pr.trail.length; i++) {
          const t = pr.trail[i];
          const a = Math.max(0, t.life / 0.18) * 0.45;
          ctx.strokeStyle = alphaColor(pr.color, a);
          ctx.lineWidth = pr.type === 'greatsword' ? 2 : 1;
          ctx.beginPath();
          ctx.moveTo(t.x, t.y);
          ctx.lineTo(t.x - pr.vx * 0.012, t.y - pr.vy * 0.012);
          ctx.stroke();
        }
        ctx.translate(pr.x, pr.y);
        ctx.rotate(Math.atan2(pr.vy, pr.vx));
        ctx.fillStyle = alphaColor(pr.color, 0.35);
        ctx.fillRect(-12, -2, pr.type === 'greatsword' ? 26 : 18, 4);
        ctx.fillStyle = pr.color;
        ctx.fillRect(-8, -1, pr.type === 'greatsword' ? 20 : 14, 2);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(-2, -0.5, 7, 1);
      } else if (pr.type === 'talisman') {
        // trail
        ctx.globalCompositeOperation = 'lighter';
        for (const t of pr.trail) {
          ctx.fillStyle = alphaColor('#a8d4e8', Math.max(0, t.life / 0.18) * 0.3);
          ctx.fillRect(t.x - 1, t.y - 1, 2, 2);
        }
        ctx.translate(pr.x, pr.y);
        ctx.rotate(pr.spin);
        ctx.fillStyle = 'rgba(238, 228, 202, .96)';
        ctx.fillRect(-3, -5.5, 6, 11);
        ctx.fillStyle = '#b9493d';
        ctx.fillRect(-2, -3.5, 4, 0.8);
        ctx.fillRect(-0.5, -2.2, 1, 4.5);
        ctx.fillRect(-2, 3, 4, 0.8);
        ctx.globalCompositeOperation = 'lighter';
        ctx.fillStyle = alphaColor('#a8d4e8', 0.2);
        ctx.fillRect(-5, -8, 10, 16);
      }
      ctx.restore();
    }
  }

  function drawOrbs(t) {
    for (const o of game.orbs) {
      const heal = o.kind === 'heal';
      const c1 = heal ? '#ff8a72' : '#72d6ba';
      const c2 = heal ? '#ffd0c2' : '#a6ebdb';
      const c3 = heal ? '#fff0ea' : '#f0fff9';
      const pulse = 0.65 + Math.sin(t * 4 + o.phase) * 0.2;
      ctx.save();
      ctx.translate(o.x, o.y + Math.sin(t * 3 + o.phase) * 1.5);
      ctx.globalCompositeOperation = 'lighter';
      ctx.fillStyle = alphaColor(c1, 0.12 * pulse);
      ctx.beginPath();
      ctx.arc(0, 0, 8, 0, TAU);
      ctx.fill();
      ctx.rotate(Math.PI / 4);
      ctx.fillStyle = alphaColor(c2, 0.9);
      ctx.fillRect(-2, -2, 4, 4);
      ctx.fillStyle = c3;
      ctx.fillRect(-0.7, -0.7, 1.4, 1.4);
      ctx.restore();
    }
  }

  function drawFields() {
    for (const f of game.fields) {
      const k = clamp(f.life / f.maxLife, 0, 1);
      if (f.type === 'frost') {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        const grad = ctx.createRadialGradient(f.x, f.y, 4, f.x, f.y, f.r);
        grad.addColorStop(0, `rgba(148, 212, 236, ${0.09 * k + 0.025})`);
        grad.addColorStop(0.7, `rgba(110, 167, 196, ${0.05 * k})`);
        grad.addColorStop(1, 'rgba(110, 167, 196, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, TAU);
        ctx.fill();
        ctx.strokeStyle = `rgba(190, 235, 250, ${0.2 * k})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r * (0.94 + Math.sin(game.visualTime * 2) * 0.02), 0, TAU);
        ctx.stroke();
        for (let i = 0; i < 8; i++) {
          const a = i / 8 * TAU + game.visualTime * 0.12;
          const rr = f.r * (0.35 + (i % 3) * 0.22);
          ctx.fillStyle = `rgba(220, 246, 255, ${0.36 * k})`;
          ctx.fillRect(f.x + Math.cos(a) * rr, f.y + Math.sin(a) * rr, 1, 1);
        }
        ctx.restore();
      } else if (f.type === 'storm') {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        const grad = ctx.createRadialGradient(f.x, f.y, 8, f.x, f.y, f.r);
        grad.addColorStop(0, `rgba(173, 132, 234, ${0.1 * k})`);
        grad.addColorStop(1, 'rgba(120, 76, 180, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, TAU);
        ctx.fill();
        ctx.strokeStyle = `rgba(201, 173, 255, ${0.25 * k})`;
        ctx.setLineDash([2, 5]);
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r * 0.84, game.visualTime, game.visualTime + TAU);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
      } else if (f.type === 'miasma') {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        const grad = ctx.createRadialGradient(f.x, f.y, 4, f.x, f.y, f.r);
        grad.addColorStop(0, `rgba(120, 210, 180, ${0.13 * k + 0.03})`);
        grad.addColorStop(0.7, `rgba(90, 160, 150, ${0.06 * k})`);
        grad.addColorStop(1, 'rgba(60, 110, 110, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, TAU);
        ctx.fill();
        ctx.strokeStyle = `rgba(160, 230, 205, ${0.2 * k})`;
        ctx.lineWidth = 1;
        ctx.setLineDash([2, 6]);
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r * (0.9 + Math.sin(game.visualTime * 1.6) * 0.03), 0, TAU);
        ctx.stroke();
        ctx.setLineDash([]);
        for (let i = 0; i < 12; i++) {
          const a = i / 12 * TAU + game.visualTime * 0.22;
          const rr = f.r * (0.25 + ((i * 5) % 10) * 0.07);
          ctx.fillStyle = `rgba(180, 245, 225, ${0.3 * k})`;
          ctx.fillRect(f.x + Math.cos(a) * rr, f.y + Math.sin(a) * rr * 0.8, 1, 1);
        }
        ctx.restore();
      } else if (f.type === 'fire') {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        const grad = ctx.createRadialGradient(f.x, f.y, 4, f.x, f.y, f.r);
        grad.addColorStop(0, `rgba(255, 180, 110, ${0.16 * k + 0.04})`);
        grad.addColorStop(0.65, `rgba(227, 110, 70, ${0.08 * k})`);
        grad.addColorStop(1, 'rgba(160, 50, 30, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, TAU);
        ctx.fill();
        ctx.strokeStyle = `rgba(255, 160, 100, ${0.3 * k})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r * (0.92 + Math.sin(game.visualTime * 4) * 0.03), 0, TAU);
        ctx.stroke();
        for (let i = 0; i < 10; i++) {
          const a = i / 10 * TAU + game.visualTime * 0.5;
          const rr = f.r * (0.2 + ((i * 7 + Math.floor(game.visualTime * 6)) % 10) * 0.08);
          ctx.fillStyle = `rgba(255, 190, 120, ${0.4 * k})`;
          ctx.fillRect(
            f.x + Math.cos(a) * rr,
            f.y + Math.sin(a) * rr - ((game.visualTime * 18 + i * 5) % 10),
            1, 2
          );
        }
        ctx.restore();
      }
    }
  }

  function drawHazards(t) {
    for (const h of game.hazards) {
      if (h.delay > 0) {
        const k = 1 - h.delay / h.maxDelay;
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        const hc = h.color || '#c95d48';
        ctx.strokeStyle = alphaColor(hc, 0.24 + k * 0.35);
        ctx.lineWidth = 1.5;
        ctx.setLineDash([3, 4]);
        ctx.beginPath();
        ctx.arc(h.x, h.y, h.r, 0, TAU);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = alphaColor(hc, 0.06 + k * 0.12);
        ctx.beginPath();
        ctx.arc(h.x, h.y, h.r * k, 0, TAU);
        ctx.fill();
        ctx.fillStyle = alphaColor(hc, 0.3 + k * 0.45);
        ctx.fillRect(h.x - 1, h.y - h.r, 1, 4);
        ctx.fillRect(h.x - 1, h.y + h.r - 4, 1, 4);
        ctx.fillRect(h.x - h.r, h.y - 1, 4, 1);
        ctx.fillRect(h.x + h.r - 4, h.y - 1, 4, 1);
        ctx.restore();
      }
    }
  }

  function drawEnemyBullets() {
    for (const b of game.enemyBullets) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const paperLike = b.type === 'paper' || b.type === 'scroll';
      const trailCol = paperLike ? '216, 201, 168'
        : b.type === 'monk' ? '241, 213, 155'
          : b.type === 'fire' ? '227, 139, 88'
            : b.type === 'heaven' ? '183, 155, 233'
              : '201, 93, 72';
      for (let i = 0; i < b.trail.length; i++) {
        const t = b.trail[i];
        const a = (i / b.trail.length) * 0.26;
        ctx.fillStyle = `rgba(${trailCol}, ${a})`;
        ctx.fillRect(t.x - 1, t.y - 1, 2, 2);
      }
      ctx.translate(b.x, b.y);
      if (paperLike) {
        ctx.rotate(Math.atan2(b.vy, b.vx) + Math.PI / 2);
        ctx.fillStyle = b.type === 'scroll' ? '#f1e6c6' : '#d8c9a8';
        ctx.fillRect(-2, -4, 4, 8);
        ctx.fillStyle = b.type === 'scroll' ? '#a88f5a' : '#b94d3b';
        ctx.fillRect(-1, -2, 2, 4);
      } else {
        const outer = b.type === 'monk' ? '241, 213, 155'
          : b.type === 'fire' ? '227, 139, 88'
            : b.type === 'heaven' ? '183, 155, 233'
              : '201, 93, 72';
        const inner = b.type === 'monk' ? '#4a3a1a'
          : b.type === 'fire' ? '#3a140c'
            : b.type === 'heaven' ? '#1a1424'
              : '#21100d';
        const core = b.type === 'monk' ? '#f1d59b'
          : b.type === 'fire' ? '#e38b58'
            : b.type === 'heaven' ? '#b79be9'
              : '#d45c43';
        ctx.fillStyle = `rgba(${outer}, .26)`;
        ctx.beginPath();
        ctx.arc(0, 0, 8, 0, TAU);
        ctx.fill();
        ctx.fillStyle = inner;
        ctx.beginPath();
        ctx.arc(0, 0, 4.2, 0, TAU);
        ctx.fill();
        ctx.fillStyle = core;
        ctx.fillRect(-1.4, -1.4, 2.8, 2.8);
        ctx.fillStyle = '#ffd2a6';
        ctx.fillRect(-0.5, -0.5, 1, 1);
      }
      ctx.restore();
    }
  }

  function drawParticles() {
    for (const p of game.particles) {
      const a = clamp(p.life / p.maxLife, 0, 1);
      if (p.glow) {
        ctx.globalCompositeOperation = 'lighter';
      } else {
        ctx.globalCompositeOperation = 'source-over';
      }
      ctx.globalAlpha = a;
      ctx.fillStyle = p.color;
      const s = Math.max(1, p.size * (0.5 + a * 0.5));
      if (p.square) ctx.fillRect(p.x - s / 2, p.y - s / 2, s, s);
      else {
        ctx.beginPath();
        ctx.arc(p.x, p.y, s / 2, 0, TAU);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
  }

  function drawEffects() {
    for (const e of game.effects) {
      const k = clamp(e.life / e.maxLife, 0, 1);
      if (e.type === 'ring') {
        const p = 1 - k;
        const r = lerp(e.r0 || 2, e.r1 || 20, 1 - Math.pow(1 - p, 2));
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.strokeStyle = alphaColor(e.color || '#fff', k * 0.72);
        ctx.lineWidth = e.width || 1;
        ctx.beginPath();
        ctx.arc(e.x, e.y, r, 0, TAU);
        ctx.stroke();
        ctx.restore();
      } else if (e.type === 'nova') {
        for (let i = 0; i < 3; i++) {
          const p = clamp(1 - k + i * 0.08, 0, 1);
          const r = lerp(8, e.r, 1 - Math.pow(1 - p, 2));
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          ctx.strokeStyle = alphaColor(e.color || '#fff', k * (0.45 - i * 0.1));
          ctx.lineWidth = 2 - i * 0.5;
          ctx.beginPath();
          ctx.arc(e.x, e.y, r, 0, TAU);
          ctx.stroke();
          ctx.restore();
        }
      } else if (e.type === 'frostburst') {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.strokeStyle = alphaColor(e.color || '#fff', k * 0.55);
        ctx.lineWidth = 1;
        for (let i = 0; i < 18; i++) {
          const a = (i / 18) * TAU + 0.12;
          const r1 = e.r * (1 - k) * 0.3;
          const r2 = e.r * (0.55 + k * 0.45);
          ctx.beginPath();
          ctx.moveTo(e.x + Math.cos(a) * r1, e.y + Math.sin(a) * r1);
          ctx.lineTo(e.x + Math.cos(a) * r2, e.y + Math.sin(a) * r2);
          ctx.stroke();
        }
        ctx.restore();
      } else if (e.type === 'lightning') {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.lineCap = 'round';
        for (let pass = 0; pass < 2; pass++) {
          ctx.strokeStyle = pass === 0 ? alphaColor(e.color || '#fff', k * 0.35) : alphaColor('#ffffff', k * 0.95);
          ctx.lineWidth = pass === 0 ? (e.width || 1.5) * 3.5 : (e.width || 1.5);
          ctx.beginPath();
          const pts = e.points;
          ctx.moveTo(pts[0].x, pts[0].y);
          for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
          ctx.stroke();
        }
        ctx.restore();
      } else if (e.type === 'flash') {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        const grad = ctx.createRadialGradient(e.x, e.y, 0, e.x, e.y, e.r || 12);
        grad.addColorStop(0, alphaColor(e.color || '#fff', k * 0.65));
        grad.addColorStop(1, alphaColor(e.color || '#fff', 0));
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.r || 12, 0, TAU);
        ctx.fill();
        ctx.restore();
      } else if (e.type === 'muzzle') {
        ctx.save();
        ctx.translate(e.x, e.y);
        ctx.rotate(e.angle || 0);
        ctx.globalCompositeOperation = 'lighter';
        ctx.fillStyle = alphaColor(e.color || '#fff', k * 0.75);
        ctx.fillRect(0, -1, 10 * k, 2);
        ctx.fillRect(2, -3, 4 * k, 1);
        ctx.fillRect(2, 2, 4 * k, 1);
        ctx.restore();
      } else if (e.type === 'slash') {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.strokeStyle = alphaColor(e.color || '#fff', k * 0.8);
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.r || 8, (e.angle || 0) - 0.9, (e.angle || 0) + 0.9);
        ctx.stroke();
        ctx.restore();
      } else if (e.type === 'hit') {
        ctx.save();
        ctx.translate(e.x, e.y);
        ctx.rotate(e.angle || 0);
        ctx.globalCompositeOperation = 'lighter';
        ctx.strokeStyle = alphaColor(e.color || '#fff', k * 0.85);
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(-2, 0);
        ctx.lineTo(9 * (0.5 + k * 0.5), 0);
        ctx.moveTo(1, -4);
        ctx.lineTo(6, -7);
        ctx.moveTo(1, 4);
        ctx.lineTo(6, 7);
        ctx.stroke();
        ctx.restore();
      } else if (e.type === 'rune') {
        ctx.save();
        ctx.translate(e.x, e.y);
        ctx.rotate(game.visualTime * 0.6);
        ctx.globalCompositeOperation = 'lighter';
        ctx.strokeStyle = alphaColor(e.color || '#fff', k * 0.34);
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(0, 0, e.r, 0, TAU);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, 0, e.r * 0.65, 0, TAU);
        ctx.stroke();
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * TAU;
          ctx.fillStyle = alphaColor(e.color || '#fff', k * 0.48);
          ctx.fillRect(Math.cos(a) * e.r - 1, Math.sin(a) * e.r - 1, 2, 2);
          ctx.fillRect(Math.cos(a) * e.r * 0.65 - 0.5, Math.sin(a) * e.r * 0.65 - 0.5, 1, 1);
        }
        ctx.restore();
      } else if (e.type === 'portal') {
        ctx.save();
        ctx.translate(e.x, e.y);
        ctx.globalCompositeOperation = 'lighter';
        ctx.strokeStyle = alphaColor(e.color || '#fff', k * 0.55);
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.ellipse(0, 0, e.r * (0.5 + (1 - k) * 0.8), e.r * 0.36 * (0.5 + (1 - k) * 0.8), 0, 0, TAU);
        ctx.stroke();
        for (let i = 0; i < 4; i++) {
          const a = (i / 4) * TAU + game.visualTime;
          ctx.fillStyle = alphaColor(e.color || '#fff', k * 0.5);
          ctx.fillRect(Math.cos(a) * e.r * 0.6, Math.sin(a) * e.r * 0.3, 1, 1);
        }
        ctx.restore();
      } else if (e.type === 'dash') {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.strokeStyle = alphaColor(e.color || '#fff', k * 0.62);
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(e.x, e.y);
        ctx.lineTo(e.x - (1 - k) * 18, e.y);
        ctx.stroke();
        ctx.restore();
      } else if (e.type === 'ghost') {
        drawCultivator(e.x, e.y, e.cls, game.visualTime, e.facing, true, (e.alpha || 0.22) * k);
      } else if (e.type === 'swordfall') {
        const p = 1 - k;
        const topY = -82 + p * 54;
        ctx.save();
        ctx.translate(e.x, e.y);
        ctx.globalCompositeOperation = 'lighter';
        ctx.fillStyle = alphaColor(e.color || '#fff', k * 0.2);
        ctx.fillRect(-3, topY, 6, Math.max(0, -topY));
        ctx.beginPath();
        ctx.moveTo(-1.2, topY);
        ctx.lineTo(1.2, topY);
        ctx.lineTo(2, -3);
        ctx.lineTo(0, 2);
        ctx.lineTo(-2, -3);
        ctx.closePath();
        ctx.fillStyle = alphaColor(e.color || '#fff', k * 0.92);
        ctx.fill();
        ctx.fillStyle = alphaColor('#ffffff', k * 0.9);
        ctx.fillRect(-0.7, topY + 2, 1.4, 44);
        ctx.fillStyle = alphaColor(e.color || '#fff', k * 0.36);
        ctx.fillRect(-12, 0, 24, 1);
        ctx.restore();
      } else if (e.type === 'target') {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.strokeStyle = alphaColor(e.color || '#c95d48', k * 0.3);
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.r * (1.05 - k * 0.08), 0, TAU);
        ctx.stroke();
        ctx.restore();
      } else if (e.type === 'line') {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.strokeStyle = alphaColor(e.color || '#fff', k * 0.42);
        ctx.lineWidth = 1.4;
        ctx.setLineDash([4, 5]);
        ctx.beginPath();
        ctx.moveTo(e.x1, e.y1);
        ctx.lineTo(e.x2, e.y2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
      }
    }
  }

  function drawWeather() {
    for (const w of game.weather) {
      ctx.fillStyle = w.color + (w.alpha * (0.7 + Math.sin(game.visualTime * 2 + w.phase) * 0.3)).toFixed(3) + ')';
      if (w.size > 1) {
        ctx.fillRect(Math.round(w.x), Math.round(w.y), 2, 1);
      } else {
        ctx.fillRect(Math.round(w.x), Math.round(w.y), 1, 1);
      }
    }
  }

  function drawArenaFrame() {
    ctx.save();
    ctx.strokeStyle = 'rgba(216, 176, 106, .085)';
    ctx.lineWidth = 1;
    ctx.setLineDash([1, 7]);
    ctx.strokeRect(ARENA.l + 1, ARENA.t + 1, ARENA.r - ARENA.l - 2, ARENA.b - ARENA.t - 2);
    ctx.setLineDash([]);
    const corners = [
      [ARENA.l + 1, ARENA.t + 1, 1, 1],
      [ARENA.r - 1, ARENA.t + 1, -1, 1],
      [ARENA.l + 1, ARENA.b - 1, 1, -1],
      [ARENA.r - 1, ARENA.b - 1, -1, -1]
    ];
    ctx.strokeStyle = 'rgba(216, 176, 106, .24)';
    ctx.lineWidth = 1.3;
    for (const [x, y, sx, sy] of corners) {
      ctx.beginPath();
      ctx.moveTo(x, y + sy * 14);
      ctx.lineTo(x, y);
      ctx.lineTo(x + sx * 14, y);
      ctx.stroke();
      ctx.fillStyle = 'rgba(216, 176, 106, .15)';
      ctx.fillRect(x + sx * 4 - 1, y + sy * 4 - 1, 2, 2);
    }
    ctx.restore();
  }

  function drawDecals() {
    for (const d of game.decals) {
      const a = clamp(d.life / d.maxLife, 0, 1);
      ctx.globalAlpha = d.alpha * a;
      ctx.fillStyle = d.color;
      ctx.beginPath();
      ctx.ellipse(d.x, d.y, d.r * 1.6, d.r * 0.65, 0, 0, TAU);
      ctx.fill();
      ctx.globalAlpha = 1;
    }
  }

  function drawTexts() {
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (const t of game.texts) {
      const a = clamp(t.life / t.maxLife, 0, 1);
      ctx.globalAlpha = a;
      ctx.font = `bold ${t.size}px "Courier New", monospace`;
      ctx.fillStyle = 'rgba(2, 5, 4, .8)';
      ctx.fillText(t.text, t.x + 1, t.y + 1);
      ctx.fillStyle = t.color;
      ctx.fillText(t.text, t.x, t.y);
    }
    ctx.globalAlpha = 1;
  }

  function drawPlayer() {
    const p = game.player;
    if (!p) return;
    if (p.invuln > 0 && p.dashTime <= 0 && Math.floor(game.visualTime * 22) % 2 === 0) {
      ctx.globalAlpha = 0.45;
    }
    const moving = p.dashTime > 0 || Math.abs(p.moveX) + Math.abs(p.moveY) > 0.1;
    if (p.shield > 0) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const sr = 16 + Math.sin(game.visualTime * 3) * 1.2;
      ctx.strokeStyle = `rgba(174, 222, 255, ${0.16 + (p.shield / Math.max(1, p.shieldMax)) * 0.18})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(p.x, p.y - 2, sr, 0, TAU);
      ctx.stroke();
      ctx.restore();
    }
    if (p.orbit > 0) {
      for (let i = 0; i < p.orbit; i++) {
        const a = p.orbitAngle + (i / p.orbit) * TAU;
        const ox = p.x + Math.cos(a) * 28;
        const oy = p.y + Math.sin(a) * 16 + 2;
        drawClassRelic(p.cls, ox, oy, a + Math.PI / 2, 0.7, 0.9);
      }
    }
    // 脚下法环，确保混战中也能看清自身位置
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.translate(p.x, p.y + 7);
    ctx.strokeStyle = alphaColor(CLASS_DATA[p.cls].color, 0.42);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(0, 0, 12, 4.6, 0, 0, TAU);
    ctx.stroke();
    ctx.strokeStyle = alphaColor(CLASS_DATA[p.cls].light, 0.42);
    for (let i = 0; i < 4; i++) {
      const a = game.visualTime * 1.35 + (i / 4) * TAU;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * 9, Math.sin(a) * 3.5);
      ctx.lineTo(Math.cos(a) * 13, Math.sin(a) * 5);
      ctx.stroke();
    }
    ctx.restore();
    drawCultivator(p.x, p.y, p.cls, game.visualTime, p.facing, moving);
    ctx.globalAlpha = 1;
  }

  function drawTitleScene() {
    const t = game.visualTime;
    const cx = 490;
    const cy = 171;
    // ritual circle
    ctx.save();
    ctx.translate(cx, cy + 8);
    ctx.globalCompositeOperation = 'lighter';
    ctx.strokeStyle = 'rgba(216, 176, 106, .1)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(0, 0, 83, 0, TAU);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(143, 226, 201, .055)';
    ctx.beginPath();
    ctx.arc(0, 0, 71, 0, TAU);
    ctx.stroke();
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * TAU + t * 0.05;
      ctx.fillStyle = 'rgba(216, 176, 106, .16)';
      ctx.fillRect(Math.cos(a) * 83 - 1, Math.sin(a) * 83 - 1, 2, 2);
      ctx.fillStyle = 'rgba(143, 226, 201, .1)';
      ctx.fillRect(Math.cos(a) * 71 - 0.5, Math.sin(a) * 71 - 0.5, 1, 1);
    }
    const pulse = 0.5 + Math.sin(t * 1.6) * 0.12;
    const aura = ctx.createRadialGradient(0, 0, 5, 0, 0, 74);
    aura.addColorStop(0, alphaColor(CLASS_DATA[game.cls].color, 0.08 * pulse));
    aura.addColorStop(1, alphaColor(CLASS_DATA[game.cls].color, 0));
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(0, 0, 74, 0, TAU);
    ctx.fill();
    ctx.restore();

    drawCultivator(cx, cy + 10, game.cls, t, -1, false, 0.9, 1.85);

    for (let i = 0; i < 3; i++) {
      const a = t * 0.55 + (i / 3) * TAU;
      const rx = Math.cos(a) * 60;
      const ry = Math.sin(a) * 28;
      const behind = Math.sin(a) < 0;
      if (behind) drawClassRelic(game.cls, cx + rx, cy + 6 + ry, a + Math.PI / 2, 0.72, 0.42);
    }
    // floating ink strokes
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 7; i++) {
      const a = t * 0.18 + i * 1.7;
      const r = 52 + Math.sin(t * 0.9 + i) * 13;
      ctx.fillStyle = alphaColor(CLASS_DATA[game.cls].light, 0.14);
      ctx.fillRect(cx + Math.cos(a) * r, cy + 6 + Math.sin(a) * r * 0.55, 1, 1);
    }
    ctx.restore();
    for (let i = 0; i < 3; i++) {
      const a = t * 0.55 + (i / 3) * TAU;
      const rx = Math.cos(a) * 60;
      const ry = Math.sin(a) * 28;
      if (Math.sin(a) >= 0) drawClassRelic(game.cls, cx + rx, cy + 6 + ry, a + Math.PI / 2, 0.72, 0.62);
    }
  }

  /* ============================================================
     MAIN RENDER
     ============================================================ */
  function render() {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = '#07100e';
    ctx.fillRect(0, 0, W, H);

    if (BACKGROUND) ctx.drawImage(BACKGROUND, 0, 0);

    if (game.state === 'title') {
      drawWeather();
      drawTitleScene();
      game.shakeX = 0;
      game.shakeY = 0;
    } else {
      ctx.save();
      ctx.translate(game.shakeX, game.shakeY);
      drawArenaFrame();
      drawDecals();
      drawFields();
      drawHazards(game.visualTime);
      drawOrbs(game.visualTime);
      for (const e of game.enemies) {
        if (!e.dead) drawEnemy(e, game.visualTime);
      }
      drawPlayer();
      drawProjectiles();
      drawEnemyBullets();
      drawEffects();
      drawParticles();
      drawTexts();
      drawWeather();
      ctx.restore();
    }

    if (game.flash > 0) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = Math.min(0.32, game.flash * 0.6);
      ctx.fillStyle = game.flashColor;
      ctx.fillRect(0, 0, W, H);
      ctx.restore();
    }

    // subtle low-health rim
    if (game.player && game.player.hp > 0 && game.player.hp / game.player.maxHp < 0.28 && game.state === 'playing') {
      const a = 0.08 + Math.sin(game.visualTime * 4) * 0.035;
      const grad = ctx.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H * 0.72);
      grad.addColorStop(0, 'rgba(140, 20, 14, 0)');
      grad.addColorStop(1, `rgba(140, 20, 14, ${a})`);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);
    }
  }

  /* ============================================================
     BOOT
     ============================================================ */
  dom.startBtn.addEventListener('click', startRun);
  dom.classGrid.querySelectorAll('.class-card').forEach((card) => {
    card.addEventListener('click', () => selectClass(card.dataset.class));
  });
  dom.muteBtn.addEventListener('click', () => {
    game.muted = !game.muted;
    AudioFX.muted = game.muted;
    dom.muteBtn.classList.toggle('muted', game.muted);
    dom.muteBtn.textContent = game.muted ? '静' : '音';
    if (!game.muted) {
      AudioFX.init();
      AudioFX.tone(660, 0.08, 'sine', 0.025);
    }
  });
  $('resume-btn').addEventListener('click', resumeGame);
  $('restart-pause-btn').addEventListener('click', restartRun);
  $('home-pause-btn').addEventListener('click', goHome);
  $('again-btn').addEventListener('click', restartRun);
  $('home-btn').addEventListener('click', goHome);
  if (dom.rerollBtn) dom.rerollBtn.addEventListener('click', rerollChoices);
  if (dom.resetSave) dom.resetSave.addEventListener('click', resetSave);

  window.addEventListener('pointerdown', () => AudioFX.init(), { once: true });

  BACKGROUND = makeBackground();
  buildWeather();
  selectClass('sword');
  renderMetaUI();
  game.state = 'title';

  // Expose a tiny debug surface for automated screenshots / balancing.
  window.__INK__ = {
    game,
    get meta() { return meta; },
    chapters: CHAPTERS,
    difficulties: DIFFICULTIES,
    balance: BALANCE,
    arena: ARENA,
    keys,
    setFramePaused: (value) => { framePaused = !!value; },
    tryDash,
    relics: RELICS,
    upgrades: UPGRADES,
    daoStats,
    daoOtherStats,
    renderDaojiPanel,
    startRun,
    selectClass,
    chooseUpgrade: chooseByIndex,
    makeUpgradeChoices,
    rerollChoices,
    boonWeight,
    selectRunBoons,
    grantUpgrade: (id) => {
      const u = UPGRADES.find((x) => x.id === id);
      if (!u || !game.player) return false;
      if ((game.player.taken[u.id] || 0) >= u.max) return false;
      applyUpgradeEffect(u);
      updateHud();
      return true;
    },
    previewUpgrade: (id) => {
      const u = UPGRADES.find((x) => x.id === id);
      if (!u || !game.player) return false;
      dom.upgradeGrid.innerHTML = upgradeCardHtml(u, 0, { kind: 'upgrade' });
      game.choices = [u];
      return true;
    },
    spawnBoss: () => {
      const chapter = CHAPTERS[game.chapterIndex];
      game.chapterTime = chapter.bossTime;
      if (!game.boss) spawnBoss();
    },
    jumpChapter: (index) => {
      if (!game.player) resetRun(game.cls);
      game.state = 'playing';
      dom.start.classList.add('is-hidden');
      dom.end.classList.add('is-hidden');
      dom.interludeScreen.classList.add('is-hidden');
      dom.starterScreen.classList.add('is-hidden');
      dom.hud.classList.remove('is-hidden');
      startChapter(clamp(index, 0, CHAPTERS.length - 1));
    },
    grantRelic: (id) => acquireRelic(id),
    spawnEnemy,
    spawnWave,
    updateSpawner,
    enemyTypes: ENEMY_TYPES,
    spawnEliteTide,
    enterInterlude,
    chooseInterlude,
    levelUp: showLevelUp,
    setRng,
    getPoolStats,
    damageEnemy,
    castSkill,
    updateProjectiles,
    starterRelics: STARTER_RELICS,
    relicPool: () => RELICS.map((r) => r.id),
    environment: () => ({
      env: (CHAPTERS[game.chapterIndex] || CHAPTERS[0]).env || null,
      timer: game.envTimer,
      count: game.envCount || 0,
      hazards: game.hazards.length,
      fields: game.fields.length,
      paused: !!(game.bossSpawned || game.bossDefeatedThisChapter)
    }),
    triggerEnvironment: () => { game.envTimer = 0; },
    stageBackgroundCount: () => STAGE_BG_CACHE.size,
    hasStageBackground: (chapterIndex, stageIndex) => STAGE_BG_CACHE.has(`${chapterIndex}:${stageIndex}`),
    getStageBackground,
    hurt: hurtPlayer,
    advance: (seconds, autoPick = true, opts = {}) => {
      if (game.state === 'paused') resumeGame();
      let elapsed = 0;
      let steps = 0;
      while (elapsed < seconds && steps < 60 * 400) {
        if (game.state === 'starter') {
          chooseStarter(opts.starter || STARTER_RELICS[0]);
          continue;
        }
        if (game.state === 'interlude') {
          if (!autoPick) break;
          if (game.interludeStep === 'root') {
            const pick = typeof opts.interlude === 'function' ? opts.interlude(game) : (opts.interlude ?? 0);
            chooseInterlude(pick);
          } else if (game.interludeStep === 'relic') {
            const rid = game.interludeRelics[0] && game.interludeRelics[0].id;
            if (rid) pickInterludeRelic(rid);
            else { game.interludeStep = 'root'; chooseInterlude(2); }
          } else {
            const idx = typeof opts.pick === 'function' ? opts.pick(game.interludeUpgrades, game) : 0;
            pickInterludeUpgrade(idx);
          }
          continue;
        }
        if (typeof opts.dir === 'function') {
          const d = opts.dir(game, elapsed) || { x: 0, y: 0 };
          keys.clear();
          if (d.x < -0.38) keys.add('ArrowLeft');
          if (d.x > 0.38) keys.add('ArrowRight');
          if (d.y < -0.38) keys.add('ArrowUp');
          if (d.y > 0.38) keys.add('ArrowDown');
        }
        update(1 / 60);
        elapsed += 1 / 60;
        steps++;
        if (game.state === 'levelup' && autoPick) {
          const idx = typeof opts.pick === 'function' ? opts.pick(game.choices, game) : 0;
          applyUpgrade(game.choices[idx] || game.choices[0]);
        }
        if (autoPick && game.state === 'playing' && game.player && game.player.skillCd <= 0 && game.enemies.length) castSkill();
        if (typeof opts.onStep === 'function') opts.onStep(game, elapsed);
        if (game.state === 'over' || game.state === 'victory') break;
      }
      if (opts.dir) keys.clear();
      render();
      return {
        state: game.state, chapter: game.chapterIndex, time: +game.time.toFixed(1),
        chapterTime: +game.chapterTime.toFixed(1), kills: game.kills,
        level: game.level, hp: Math.round(game.player?.hp || 0),
        relics: game.player ? game.player.relics.length : 0,
        enemies: game.enemies.length, bossHp: Math.round(game.boss?.hp || 0)
      };
    }
  };

  function frame(now) {
    const dt = clamp((now - lastFrame) / 1000, 0, 0.05);
    lastFrame = now;
    if (!framePaused) {
      update(dt);
      render();
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
