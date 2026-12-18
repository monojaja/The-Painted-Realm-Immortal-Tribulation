/* ============================================================
   墨境仙劫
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
  const SAVE_VERSION = 2;
  const SAVE_BACKUP_KEY = 'ink-rogue-save-v1-backup';
  const SAVE_CORRUPT_KEY = 'ink-rogue-save-v1-corrupt';
  const CHECKPOINT_KEY = 'ink-rogue-checkpoint-v1';
  const HISTORY_LIMIT = 40;
  const AUDIO_PREF_KEY = 'ink_rogue_audio_v1';
  const UI_PREF_KEY = 'ink-rogue-ui-v1';
  const DISPLAY_PREF_KEY = 'ink-rogue-display-v1';
  const TIPS_KEY = 'ink-rogue-tips-v1';
  const AUDIO_BASE_GAIN = 0.22;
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
      bossHp: 3670, bossHpPerLevel: 58, bossDamage: 22,
      hpScale: 1, dmgScale: 1, xpScale: 1.55,
      eliteTideAt: 88,
      trial: { tideName: '墨潮', eliteType: 'swift', tidePool: ['inkling','inkling','swift','inkling'], respite: 5.0, eliteAffix: { regular: 0, tideLead: 0 }, affixOrder: ['swift','blast'] },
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
      bossHp: 3950, bossHpPerLevel: 72, bossDamage: 26,
      hpScale: 1, dmgScale: 1.12, xpScale: 0.44,
      eliteTideAt: 100,
      trial: { tideName: '经潮', eliteType: 'scroll', tidePool: ['monk','paper','scroll','monk'], respite: 4.0, eliteAffix: { regular: 1, tideLead: 1 }, affixOrder: ['swift','blast'] },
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
      bossHp: 8750, bossHpPerLevel: 84, bossDamage: 28,
      hpScale: 1.17, dmgScale: 1.25, xpScale: 0.34,
      eliteTideAt: 110,
      trial: { tideName: '剑潮', eliteType: 'swordPuppet', tidePool: ['swordSpirit','swordPuppet','forgeSlave','swordSpirit'], respite: 4.6, eliteAffix: { regular: 1, tideLead: 1 }, affixOrder: ['blast','swift'] },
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
      bossHp: 17600, bossHpPerLevel: 96, bossDamage: 31,
      hpScale: 1.38, dmgScale: 1.4, xpScale: 0.36,
      eliteTideAt: 120,
      trial: { tideName: '丹潮', eliteType: 'redMist', tidePool: ['fireLizard','danPuppet','redMist','fireLizard'], respite: 4.0, eliteAffix: { regular: 1, tideLead: 2 }, affixOrder: ['swift','blast'] },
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
      bossHp: 29350, bossHpPerLevel: 108, bossDamage: 34,
      hpScale: 1.62, dmgScale: 1.58, xpScale: 0.32,
      eliteTideAt: 130,
      trial: { tideName: '冥潮', eliteType: 'courier', tidePool: ['drowned','lantern','paper','courier'], respite: 3.4, eliteAffix: { regular: 1, tideLead: 2 }, affixOrder: ['blast','swift'] },
      pool: [
        { type: 'lantern', w: 36, from: 0 },
        { type: 'swift', w: 12, from: 15 },
        { type: 'drowned', w: 26, from: 25 },
        { type: 'paper', w: 10, from: 40 },
        { type: 'courier', w: 22, from: 55 }
      ]
    }
  ];
  for (const ch of CHAPTERS) deepFreeze(ch.trial);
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
  let rngManualSeed = null;
  function setRng(seed) {
    rng = seed == null ? Math.random : mulberry32(seed);
    rngManualSeed = seed == null ? null : (Number(seed) >>> 0);
    return seed;
  }

  function parseSeedText(raw) {
    const text = String(raw == null ? '' : raw).trim();
    if (!text) return { empty: true, seed: null, valid: true };
    let value = null;
    if (/^0x[0-9a-fA-F]{1,8}$/.test(text)) value = parseInt(text.slice(2), 16);
    else if (/^[0-9]{1,10}$/.test(text)) value = Number(text);
    if (!Number.isFinite(value) || value < 0 || value > 0xFFFFFFFF) {
      return { empty: false, seed: null, valid: false };
    }
    return { empty: false, seed: value >>> 0, valid: true };
  }

  function randomRunSeed() {
    return ((Math.random() * 0xFFFFFFFF) >>> 0) || 1;
  }

  function fmtSeed(seed) {
    return String((Number(seed) >>> 0));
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
    levelupBody: $('levelup-body'),
    levelupTabs: $('levelup-tabs'),
    pause: $('pause-screen'),
    daojiLevelup: $('daoji-levelup'),
    daojiPause: $('daoji-pause'),
    daojiEnd: $('daoji-end'),
    end: $('end-screen'),
    endModal: $('end-screen') ? $('end-screen').querySelector('.end-modal') : null,
    endDaojiBtn: $('end-daoji-btn'),
    againBtn: $('again-btn'),
    homeBtn: $('home-btn'),
    resumeBtn: $('resume-btn'),
    pauseMuteBtn: $('pause-mute-btn'),
    volumeSlider: $('volume-slider'),
    volumeValue: $('volume-value'),
    classGrid: $('class-grid'),
    chosenName: $('chosen-name'),
    startBtn: $('start-btn'),
    pathConfig: $('path-config'),
    pathRow: $('path-row'),
    pathNote: $('path-note'),
    starterLine: $('starter-line'),
    starterChosen: $('starter-chosen'),
    starterChangeBtn: $('starter-change-btn'),
    timer: $('timer'),
    stageName: $('stage-name'),
    kills: $('kill-count'),
    hpFill: $('hp-fill'),
    hpMeter: $('hp-fill') ? $('hp-fill').parentElement : null,
    shieldFill: $('shield-fill'),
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
    dashCdText: $('dash-cd-text'),
    bossWrap: $('boss-wrap'),
    bossFill: $('boss-fill'),
    bossPct: $('boss-pct'),
    bossName: $('boss-name'),
    bossPoiseTrack: $('boss-poise-track'),
    bossPoiseFill: $('boss-poise-fill'),
    bossRageBadge: $('boss-rage-badge'),
    respiteChip: $('respite-chip'),
    respiteText: $('respite-text'),
    pauseDamageBtn: $('pause-damage-numbers-btn'),
    pauseSettingsBtn: $('pause-settings-btn'),
    pauseGuideBtn: $('pause-guide-btn'),
    openSettingsBtn: $('open-settings-btn'),
    openGuideBtn: $('open-guide-btn'),
    settingsScreen: $('settings-screen'),
    settingsModal: $('settings-modal'),
    settingsCloseBtn: $('settings-close-btn'),
    settingsQualityStandard: $('settings-quality-standard'),
    settingsQualityLite: $('settings-quality-lite'),
    settingsQualityNote: $('settings-quality-note'),
    settingsMotionBtn: $('settings-motion-btn'),
    settingsShakeBtn: $('settings-shake-btn'),
    settingsFlashBtn: $('settings-flash-btn'),
    settingsHitstopBtn: $('settings-hitstop-btn'),
    settingsDamageBtn: $('settings-damage-btn'),
    settingsResetBtn: $('settings-reset-btn'),
    settingsAdvanced: $('settings-advanced'),
    settingsVolume: $('settings-volume'),
    settingsVolumeValue: $('settings-volume-value'),
    settingsMuteBtn: $('settings-mute-btn'),
    guideScreen: $('guide-screen'),
    guideModal: $('guide-modal'),
    guideCloseBtn: $('guide-close-btn'),
    guideBody: $('guide-body'),
    guideResetTipsBtn: $('guide-reset-tips-btn'),
    guideSkipTipsBtn: $('guide-skip-tips-btn'),
    guideNote: $('guide-note'),
    tipBanner: $('tip-banner'),
    tipText: $('tip-text'),
    tipOkBtn: $('tip-ok-btn'),
    tipSkipBtn: $('tip-skip-btn'),
    endNext: $('end-next'),
    toast: $('toast'),
    banner: $('banner'),
    upgradeGrid: $('upgrade-grid'),
    fusionOffer: $('fusion-offer'),
    rerollBtn: $('reroll-btn'),
    rerollNote: $('reroll-note'),
    luLevel: $('lu-level'),
    endEyebrow: $('end-eyebrow'),
    endTitle: $('end-title'),
    endCopy: $('end-copy'),
    endRecap: $('end-recap'),
    endEmblem: $('end-emblem'),
    endKills: $('end-kills'),
    endLevel: $('end-level'),
    endTime: $('end-time'),
    endClass: $('end-class'),
    endChapter: $('end-chapter'),
    endDao: $('end-dao'),
    endUnlock: $('end-unlock'),
    endSeed: $('end-seed'),
    endSeedCopy: $('end-seed-copy'),
    endSeedNote: $('end-seed-note'),
    recordScreen: $('record-screen'),
    recordModal: $('record-modal'),
    recordCloseBtn: $('record-close-btn'),
    recordTabs: $('record-tabs'),
    recordBody: $('record-body'),
    recordPanelHistory: $('record-panel-history'),
    recordPanelCodex: $('record-panel-codex'),
    recordPanelAchievements: $('record-panel-achievements'),
    recordPanelSave: $('record-panel-save'),
    openRecordBtn: $('open-record-btn'),
    recordBadge: $('record-badge'),
    checkpointRow: $('checkpoint-row'),
    checkpointText: $('checkpoint-text'),
    metaIssue: $('meta-issue'),
    resumeCheckpointBtn: $('resume-checkpoint-btn'),
    seedInput: $('seed-input'),
    seedMsg: $('seed-msg'),
    muteBtn: $('mute-btn'),
    pauseBtn: $('pause-btn'),
    touchZone: $('touch-zone'),
    joystick: $('joystick'),
    joystickBase: $('joystick-base'),
    joystickStick: $('joystick-stick'),
    stageSub: $('stage-sub'),
    relicBar: $('relic-bar'),
    relicPopover: $('relic-popover'),
    daoValue: $('dao-value'),
    diffRow: $('diff-row'),
    openUnlockBtn: $('open-unlock-btn'),
    unlockBadge: $('unlock-badge'),
    metaMsg: $('meta-msg'),
    resetSave: $('reset-save'),
    unlockScreen: $('unlock-screen'),
    unlockModal: $('unlock-modal'),
    unlockCloseBtn: $('unlock-close-btn'),
    unlockDaoValue: $('unlock-dao-value'),
    unlockMsg: $('unlock-msg'),
    unlockGrid: $('unlock-grid'),
    unlockPreview: $('unlock-preview'),
    interludeScreen: $('interlude-screen'),
    interludeTabs: $('interlude-tabs'),
    interludeBody: $('interlude-body'),
    interludeGrid: $('interlude-grid'),
    daojiInterlude: $('daoji-interlude'),
    interludeCopy: $('interlude-copy'),
    interludeHint: $('interlude-hint'),
    starterScreen: $('starter-screen'),
    starterGrid: $('starter-grid'),
    starterBackBtn: $('starter-back-btn'),
    confirmScreen: $('confirm-screen'),
    confirmModal: $('confirm-modal'),
    confirmEyebrow: $('confirm-eyebrow'),
    confirmTitle: $('confirm-title'),
    confirmMessage: $('confirm-message'),
    confirmOkBtn: $('confirm-ok-btn'),
    confirmOkText: $('confirm-ok-text'),
    confirmCancelBtn: $('confirm-cancel-btn')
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
      contactDamageMult: 0.51,
      // 普通妖物远程弹幕的伤害系数；首领弹幕走招式表，不受此系数影响。
      rangedDamageMult: 0.6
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
    },
    // 体修（磐岳宗）近战与罡气：罡气复用现有护盾；可校准数值集中于此。
    body: {
      shieldMax: 30,
      punchShield: 3,
      meleeRange: 120,
      splashRadius: 36,
      skillRadius: 190,
      skillDamageMult: 2.4,
      skillKnock: 16,
      // 拳掌（及以其为基准的震波）伤害倍率：校准近身普攻输出，使体修输出上限与远程三脉同档。
      punchDamageMult: 0.86,
      // 第三阶段「万法相生」体修试点：自然联动与融合神通数值集中于此，原有字段不变。
      synergy: {
        minGangqiStacks: 1,
        maxShieldReturn: 3
      },
      gangzhen: {
        minStacks: 2,
        cooldown: 2,
        radius: 56,
        damageMult: 0.6,
        knock: 8,
        skillSuffix: '·罡震'
      }
    }
  };
  function deepFreeze(o) {
    if (!o || typeof o !== 'object' || Object.isFrozen(o)) return o;
    Object.freeze(o);
    for (const v of Object.values(o)) deepFreeze(v);
    return o;
  }
  deepFreeze(BALANCE);

  // 第四阶段「五章试炼」：分脉智能索敌、受控召唤与首领战机制参数集中登记。
  const TARGETING = {
    range: 380,
    bossFocusRange: 205,
    swordExecuteRatio: 0.35,
    thunderSplashRadius: 30,
    bodySplashRadius: BALANCE.body.splashRadius,
    lockRange: 420,
    tapMaxMs: 240,
    tapMoveSlop: 8,
    tapHitPad: 14,
    tapMinHitRadius: 18
  };
  const ENEMY_ROLES = {
    support: ['lantern', 'alchemyBoy'],
    ranged: ['paper', 'scroll', 'redMist'],
    charger: ['courier', 'swordSpirit', 'tombGuard']
  };
  const ROLE_RANK = { support: 0, ranged: 1, charger: 2, other: 3 };
  const AFFIXES = [
    {
      id: 'swift', name: '疾行印', glyph: '疾', color: '#f1d59b', speedMult: 1.3,
      description: '精英移动速度提升 30%，周身拖曳金色残影。'
    },
    {
      id: 'blast', name: '爆裂印', glyph: '爆', color: '#f1d59b', damageColor: '#d45c43',
      firstMin: 2.8, firstMax: 4.4, cycle: 4.8, charge: 1.1,
      radius: 44, delay: 0.25, damageMult: 0.85,
      description: '精英短暂蓄力后原地留下延迟爆裂红圈，范围 44，伤害为精英攻击的 85%。'
    }
  ];
  const AFFIX_BY_ID = Object.fromEntries(AFFIXES.map((a) => [a.id, a]));
  const AFFIX_FONT = '700 9px "Noto Serif SC", "Songti SC", "SimSun", serif';
  const BOSS_COMBAT = {
    poiseMax: 100,
    minionCap: 4,
    minionKillPoise: 20,
    controlStunRate: 18,
    controlSlowRate: 6,
    staggerDuration: 1.6,
    staggerDamageMult: 1.15,
    softRageBaseAt: 80,
    softRageWarnLead: 8,
    softRageStep: 25,
    softRageMax: 2,
    softRageCooldownPerStack: 0.1,
    softRageCooldownFloor: 0.8
  };
  deepFreeze(TARGETING);
  deepFreeze(ENEMY_ROLES);
  deepFreeze(ROLE_RANK);
  deepFreeze(AFFIXES);
  deepFreeze(AFFIX_BY_ID);
  deepFreeze(BOSS_COMBAT);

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
    },
    body: {
      name: '磐岳宗', tag: '体修', glyph: '拳',
      color: '#e8c07a', light: '#fff3d6', deep: '#8a5a1f',
      robe: '#d9c09a', robeDark: '#6b4a25', sash: '#8a3b2a',
      hp: 140, speed: 103, atk: 20, interval: 0.5, crit: 0.12,
      skill: '磐石镇岳', skillGlyph: '岳', skillMax: 9.5
    }
  };

  // 融合神通登记（第三阶段 · 万法相生）：判定、文案、道基、HUD 与探针共用这一份定义；
  // 所有可校准数值来自 BALANCE.body.gangzhen，本期只登记体修「罡震共鸣」一条。
  const FUSIONS = deepFreeze([
    (() => {
      const gz = BALANCE.body.gangzhen;
      const skillName = `${CLASS_DATA.body.skill}${gz.skillSuffix}`;
      return {
        id: 'gangzhen',
        name: '罡震共鸣',
        category: '融合神通',
        cls: 'body',
        requires: [
          { branch: '罡气', minStacks: gz.minStacks },
          { branch: '震地', minStacks: gz.minStacks }
        ],
        desc: `护盾实际吸收伤害时释放一圈罡震冲击波（拳掌 ${Math.round(gz.damageMult * 100)}% 伤害、半径 ${gz.radius}、击退 ${gz.knock}，随范围倍率），冷却 ${gz.cooldown} 秒；施放「${CLASS_DATA.body.skill}」时额外释放一次并强化为「${skillName}」。不暴击，不触发追加效果。`,
        skillBaseName: CLASS_DATA.body.skill,
        skillName,
        skillSuffix: gz.skillSuffix,
        costLabel: '放弃本次选卡',
        actionLabel: '参悟融合',
        cooldown: gz.cooldown,
        radius: gz.radius,
        damageMult: gz.damageMult,
        knock: gz.knock
      };
    })()
  ]);
  const FUSION_BY_ID = new Map(FUSIONS.map((f) => [f.id, f]));

  function fusionById(id) {
    return id ? (FUSION_BY_ID.get(id) || null) : null;
  }

  function branchStackCount(p, branch) {
    if (!p || !branch || !p.taken) return 0;
    let total = 0;
    for (const u of UPGRADES) {
      if (!u || u.branch !== branch) continue;
      if (Array.isArray(u.classes) && u.classes.length && !u.classes.includes(p.cls)) continue;
      if (Array.isArray(u.requires) && u.requires.length && !u.requires.includes(p.cls)) continue;
      const stack = Number(p.taken[u.id]) || 0;
      if (stack > 0) total += Math.floor(stack);
    }
    return total;
  }

  function branchStacks(p) {
    return { 罡气: branchStackCount(p, '罡气'), 震地: branchStackCount(p, '震地') };
  }

  function learnedFusions(p) {
    if (!p || !Array.isArray(p.fusions)) return [];
    const out = [];
    for (const id of p.fusions) {
      const f = fusionById(id);
      if (f && (!f.cls || f.cls === p.cls)) out.push(f);
    }
    return out;
  }

  function hasLearnedFusion(p, id) {
    if (!p || !Array.isArray(p.fusions)) return false;
    return p.fusions.includes(id);
  }

  function fusionSkillName(p) {
    if (!p) return '';
    const f = learnedFusions(p).find((x) => x.skillName);
    return f ? f.skillName : '';
  }

  function fusionRequirementsMet(p, f) {
    if (!p || !f || p.cls !== f.cls) return false;
    return (f.requires || []).every((req) => branchStackCount(p, req.branch) >= req.minStacks);
  }

  // 仅正常悟道且本次有候选卡时可参悟；纯读取，不消耗随机数、不改候选/保底/重掷。
  function fusionAvailable(p, f) {
    if (!p || !f || game.state !== 'levelup' || game.previewingBoon) return false;
    if (!Array.isArray(game.choices) || !game.choices.length) return false;
    if (hasLearnedFusion(p, f.id)) return false;
    return fusionRequirementsMet(p, f);
  }

  function availableFusionFor(p) {
    for (const f of FUSIONS) {
      if (fusionAvailable(p, f)) return f;
    }
    return null;
  }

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
    // 体修：出拳命中时额外获得的罡气（每拳一次，叠加在 BALANCE.body.punchShield 上）。
    punchShield: (p, v) => { p.punchShieldBonus = (p.punchShieldBonus || 0) + v; },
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
      } else if (v === 'capTalismanShield' || v === 'capThunderShield' || v === 'capThunderShieldBoost' || v === 'capBodyShield') {
        p.shieldMax += 20;
        p.shield = Math.min(p.shieldMax, p.shield + 20);
      }
    }
  };

  /* 效果键注册表：声明每个原语的合并方式、目标字段与读取点。
     combine 是多个效果源写同一目标时的结算规则，测试与卡面文案都以此为准。 */
  const FX_SPEC = {
    dmg: { combine: 'mul', target: 'damageMult', reads: 'damageEnemy（所有伤害结算）', synergy: ['crit', 'critDmg', 'atkSpd', 'swordDmg'] },
    crit: { combine: 'add', target: 'critChance', reads: 'damageEnemy（暴击判定）', synergy: ['critDmg', 'critHeal', 'critThunder'] },
    critDmg: { combine: 'add', target: 'critMult', reads: 'damageEnemy（暴击倍率）' },
    atkSpd: { combine: 'mul', target: 'attackInterval', reads: 'updatePlayer（攻击间隔）', invert: true },
    speed: { combine: 'mul', target: 'speed', reads: 'updatePlayer（移速）' },
    hp: { combine: 'add', target: 'hp', also: ['maxHp'], reads: 'takeDamage / updateHud（气血上限）' },
    regen: { combine: 'add', target: 'regen', reads: 'updatePlayer（每秒回血）' },
    shield: { combine: 'add', target: 'shield', also: ['shieldMax'], reads: 'takeDamage（护盾上限与当前护盾）', synergy: ['shieldRegen', 'shieldOnKill'] },
    punchShield: { combine: 'add', target: 'punchShieldBonus', reads: 'bodyPunch（出拳命中获得护盾）' },
    pickup: { combine: 'mul', target: 'pickup', reads: 'collectXp（拾取范围）' },
    xp: { combine: 'add', target: 'xpMult', reads: 'gainXp（修为获取）' },
    skillCd: { combine: 'mul', target: 'skillMax', reads: 'useSkill（功法冷却）', invert: true },
    skillDmg: { combine: 'mul', target: 'skillPower', reads: 'useSkill（功法伤害）' },
    lifesteal: { combine: 'add', target: 'lifesteal', reads: 'damageEnemy（吸血）', synergy: ['dmg', 'atkSpd'] },
    execute: { combine: 'add', target: 'execute', reads: 'damageEnemy（低血增伤）', synergy: ['crit'] },
    pierce: { combine: 'add', target: 'pierce', reads: 'fireProjectile（穿透）' },
    projSpeed: { combine: 'mul', target: 'projSpeed', reads: 'fireProjectile（弹速）' },
    area: { combine: 'mul', target: 'areaMult', reads: 'explodeAt（范围）', synergy: ['explode', 'frostNova'] },
    orbit: { combine: 'add', target: 'orbit', reads: 'updateOrbs（环绕法剑数量）', synergy: ['orbHeal', 'orbShield'] },
    dashBlast: { combine: 'add', target: 'dashBlast', reads: 'dash（闪避爆炸）' },
    chain: { combine: 'add', target: 'chain', reads: 'damageEnemy（连锁次数）', synergy: ['chainJumps', 'chainDamage'] },
    burn: { combine: 'add', target: 'burnChance', reads: 'damageEnemy（点燃概率）', synergy: ['burnDps'] },
    frost: { combine: 'max', target: 'frostPower', also: ['frostOnHit'], reads: 'damageEnemy（命中减速）', synergy: ['slowAura'] },
    extraShots: { combine: 'add', target: 'extraShots', reads: 'fireProjectile（额外弹幕）' },
    swordRain: { combine: 'set', target: 'swordRain', reads: 'updateSwordRain（剑雨间隔）' },
    explode: { combine: 'add', target: 'explodeChance', reads: 'damageEnemy（爆炸概率）' },
    frostNova: { combine: 'add', target: 'frostNovaChance', reads: 'damageEnemy（冰爆概率）' },
    formation: { combine: 'set', target: 'formationTimerMax', reads: 'updateFormation（符阵间隔）' },
    chainJumps: { combine: 'add', target: 'chainJumps', reads: 'damageEnemy（连锁跳数）' },
    chainDamage: { combine: 'add', target: 'chainDamage', reads: 'damageEnemy（连锁伤害）' },
    storm: { combine: 'add', target: 'stormChance', reads: 'damageEnemy（风暴概率）' },
    thunderBody: { combine: 'add', target: 'damageReduction', reads: 'takeDamage（减伤，结算上限 60%）', cap: 0.6 },
    thorns: { combine: 'add', target: 'thorns', reads: 'takeDamage（反伤）' },
    burnDps: { combine: 'add', target: 'burnDpsMult', reads: 'burnTick（燃烧伤害）' },
    shieldRegen: { combine: 'add', target: 'shieldRegen', reads: 'updateShield（护盾回复）' },
    shieldOnKill: { combine: 'add', target: 'shieldOnKill', reads: 'killEnemy（击杀护盾）' },
    critHeal: { combine: 'add', target: 'critHeal', reads: 'damageEnemy（暴击回血）' },
    lowHp: { combine: 'add', target: 'lowHpDamage', reads: 'damageEnemy（低血增伤）' },
    fullHp: { combine: 'add', target: 'fullHpDamage', reads: 'damageEnemy（满血增伤）' },
    firstHit: { combine: 'add', target: 'firstHitDamage', reads: 'damageEnemy（首次命中增伤）' },
    xpShield: { combine: 'add', target: 'xpShield', reads: 'gainXp（修为转护盾）' },
    rarityBoost: { combine: 'add', target: 'rarityBoost', reads: 'selectRunBoons（品阶权重）' },
    slowAura: { combine: 'max', target: 'slowAura', reads: 'updateSlowAura（减速光环）' },
    orbHeal: { combine: 'add', target: 'orbHeal', reads: 'updateOrbs（法剑回血）' },
    orbShield: { combine: 'add', target: 'orbShield', reads: 'updateOrbs（法剑护盾）' },
    bossDamage: { combine: 'add', target: 'bossDamage', reads: 'damageEnemy（首领增伤）' },
    killHeal: { combine: 'add', target: 'killHeal', reads: 'killEnemy（击杀回血）' },
    heal: { combine: 'add', target: 'hp', reads: 'applyUpgrade（立即回血）' },
    beadDrop: { combine: 'add', target: 'bloodBeadChance', reads: 'killEnemy（血珠掉落）' },
    beadHeal: { combine: 'add', target: 'bloodBeadHeal', reads: 'collectBead（血珠回复）' },
    bloodVesselBeadChance: { combine: 'set', target: 'bloodVesselBeadChance', reads: 'killEnemy（血玉扳指掉落覆盖）' },
    bloodVesselBeadHeal: { combine: 'set', target: 'bloodVesselBeadHeal', reads: 'collectBead（血玉扳指回复覆盖）' },
    bloodBeadShield: { combine: 'set', target: 'bloodBeadShield', reads: 'collectBead（血珠护盾覆盖）' },
    swordDrinkLeechChance: { combine: 'set', target: 'swordDrinkLeechChance', reads: 'damageEnemy（剑饮吸血触发覆盖）' },
    swordDrinkLeechHeal: { combine: 'set', target: 'swordDrinkLeechHeal', reads: 'damageEnemy（剑饮吸血回复覆盖）' },
    swordDmg: { combine: 'mul', target: 'swordDamageMult', reads: 'damageEnemy（飞剑伤害）', synergy: ['extraShots', 'swordRain'] },
    dashCd: { combine: 'mul', target: 'dashCdMax', reads: 'dash（闪避冷却）', invert: true },
    invuln: { combine: 'add', target: 'invulnBonus', reads: 'tryDash（闪避无敌时长）' },
    critThunder: { combine: 'bool', target: 'critThunder', reads: 'damageEnemy（暴击引雷）' },
    startOrbit: { combine: 'add', target: 'orbit', also: ['capStartOrbit'], reads: 'updateOrbs（开局法剑）' },
    flag: { combine: 'bool', target: 'flag', reads: 'FLAG_SPEC（按标记消费）' }
  };

  /* 效果键的卡面数字格式。模板只写 {键名}，数值与格式都从效果声明来，
     改平衡数值时不需要同步改文案。 */
  const FX_FORMAT = {
    dmg: 'pct', crit: 'pct', critDmg: 'pct', atkSpd: 'pct', speed: 'pct', pickup: 'pct',
    xp: 'pct', skillCd: 'pct', skillDmg: 'pct', lifesteal: 'pct', execute: 'pct',
    burn: 'pct', frost: 'pct', explode: 'pct', frostNova: 'pct', storm: 'pct',
    chainDamage: 'pct', thunderBody: 'pct', burnDps: 'pct', critHeal: 'pct',
    lowHp: 'pct', fullHp: 'pct', firstHit: 'pct', rarityBoost: 'pct', slowAura: 'pct',
    swordDmg: 'pct', dashCd: 'pct', killHeal: 'pct', bossDamage: 'pct', area: 'pct',
    projSpeed: 'pct', beadDrop: 'pct', beadHeal: 'pct',
    bloodVesselBeadChance: 'pct', bloodVesselBeadHeal: 'pct',
    swordDrinkLeechChance: 'pct', swordDrinkLeechHeal: 'pct',
    hp: 'num', regen: 'num', shield: 'num', punchShield: 'num', shieldRegen: 'num', shieldOnKill: 'num',
    orbHeal: 'num', orbShield: 'num', heal: 'num', chain: 'num', chainJumps: 'num',
    pierce: 'num', orbit: 'num', extraShots: 'num', dashBlast: 'num', thorns: 'num',
    xpShield: 'num', swordRain: 'num', formation: 'num', bloodBeadShield: 'num',
    invuln: 'sec'
  };

  /* 卡面选前→选后数值的统一标签、读取字段与格式登记。
     读取的是实际结算字段（乘算读倍率，反转乘算读间隔/冷却），与道基及既有格式器同源。 */
  const fxTrimText = (v, digits = 2) => String(Number(Number(v || 0).toFixed(digits)));
  const fxPctText = (v, digits = 0) => (Number(v || 0) * 100).toFixed(digits) + '%';
  const fxMultText = (v) => '×' + Number(v || 0).toFixed(2);
  const fxSecText = (v) => fxTrimText(v, 2) + 's';
  const fxRateText = (v) => fxTrimText(v, 2) + ' / 秒';
  const fxIntText = (v) => String(Math.round(Number(v || 0)));
  const fxCeilText = (v) => String(Math.ceil(Number(v || 0)));
  const FX_DISPLAY = {
    dmg: { label: '伤害倍率', read: (p) => p.damageMult, fmt: fxMultText },
    crit: { label: '暴击率', read: (p) => p.critChance, fmt: (v) => fxPctText(v, 0) },
    critDmg: { label: '暴击伤害', read: (p) => p.critMult, fmt: (v) => fxPctText(v, 0) },
    atkSpd: { label: '出招间隔', read: (p) => p.attackInterval, fmt: fxSecText },
    speed: { label: '移速', read: (p) => p.speed, fmt: fxIntText },
    hp: { label: '气血上限', read: (p) => p.maxHp, fmt: fxCeilText },
    regen: { label: '回血', read: (p) => p.regen, fmt: fxRateText },
    shield: { label: '护盾上限', read: (p) => p.shieldMax, fmt: fxCeilText },
    punchShield: { label: '出拳罡气', read: (p) => p.punchShieldBonus || 0, fmt: fxTrimText },
    pickup: { label: '拾取范围', read: (p) => p.pickup, fmt: fxIntText },
    xp: { label: '修为获取', read: (p) => p.xpMult, fmt: fxMultText },
    skillCd: { label: '功法冷却', read: (p) => p.skillMax, fmt: fxSecText },
    skillDmg: { label: '功法伤害', read: (p) => p.skillPower, fmt: fxMultText },
    lifesteal: { label: '吸血', read: (p) => p.lifesteal, fmt: (v) => fxPctText(v, 1) },
    execute: { label: '低血增伤', read: (p) => p.execute, fmt: (v) => fxPctText(v, 0) },
    pierce: { label: '穿透', read: (p) => p.pierce, fmt: fxIntText },
    projSpeed: { label: '弹道速度', read: (p) => (p.projSpeed || 330) / 330, fmt: fxMultText },
    area: { label: '范围倍率', read: (p) => p.areaMult, fmt: fxMultText },
    orbit: { label: '环绕法剑', read: (p) => p.orbit, fmt: fxIntText },
    dashBlast: { label: '闪避震波', read: (p) => p.dashBlast, fmt: fxIntText },
    chain: { label: '连锁天雷', read: (p) => p.chain, fmt: fxIntText },
    burn: { label: '点燃几率', read: (p) => p.burnChance, fmt: (v) => fxPctText(v, 0) },
    frost: { label: '霜寒减速', read: (p) => p.frostPower, fmt: (v) => fxPctText(v, 0) },
    extraShots: { label: '额外弹道', read: (p) => p.extraShots, fmt: fxIntText },
    swordRain: { label: '剑雨间隔', read: (p) => p.swordRain, fmt: fxSecText },
    explode: { label: '爆炸几率', read: (p) => p.explodeChance, fmt: (v) => fxPctText(v, 0) },
    frostNova: { label: '冰爆几率', read: (p) => p.frostNovaChance, fmt: (v) => fxPctText(v, 0) },
    formation: { label: '符阵间隔', read: (p) => p.formationTimerMax, fmt: fxSecText },
    chainJumps: { label: '连锁跳数', read: (p) => p.chainJumps, fmt: fxIntText },
    chainDamage: { label: '连锁伤害', read: (p) => p.chainDamage, fmt: (v) => fxPctText(v, 0) },
    storm: { label: '雷暴几率', read: (p) => p.stormChance, fmt: (v) => fxPctText(v, 0) },
    thunderBody: { label: '减伤', read: (p) => p.damageReduction, fmt: (v) => fxPctText(v, 0) },
    thorns: { label: '反伤', read: (p) => p.thorns, fmt: fxTrimText },
    burnDps: { label: '燃烧强度', read: (p) => p.burnDpsMult, fmt: fxMultText },
    shieldRegen: { label: '护盾恢复', read: (p) => p.shieldRegen, fmt: fxRateText },
    shieldOnKill: { label: '击杀护盾', read: (p) => p.shieldOnKill, fmt: fxTrimText },
    critHeal: { label: '暴击回血', read: (p) => p.critHeal, fmt: (v) => fxPctText(v, 1) },
    lowHp: { label: '低气血增伤', read: (p) => p.lowHpDamage, fmt: (v) => fxPctText(v, 0) },
    fullHp: { label: '满血增伤', read: (p) => p.fullHpDamage, fmt: (v) => fxPctText(v, 0) },
    firstHit: { label: '首次命中增伤', read: (p) => p.firstHitDamage, fmt: (v) => fxPctText(v, 0) },
    xpShield: { label: '修为转护盾', read: (p) => p.xpShield, fmt: fxTrimText },
    rarityBoost: { label: '稀有度加成', read: (p) => p.rarityBoost, fmt: (v) => fxPctText(v, 0) },
    slowAura: { label: '减速光环', read: (p) => p.slowAura, fmt: (v) => fxPctText(v, 0) },
    orbHeal: { label: '治疗光点回复', read: (p) => p.orbHeal, fmt: fxTrimText },
    orbShield: { label: '法剑护盾', read: (p) => p.orbShield, fmt: fxTrimText },
    bossDamage: { label: '首领增伤', read: (p) => p.bossDamage, fmt: (v) => fxPctText(v, 0) },
    killHeal: { label: '击杀回血', read: (p) => p.killHeal, fmt: (v) => fxPctText(v, 1) },
    heal: { label: '回复气血', read: (p) => p.hp, fmt: fxCeilText },
    beadDrop: { label: '血珠掉落率', read: (p) => p.bloodBeadChance, fmt: (v) => fxPctText(v, 0) },
    beadHeal: { label: '血珠回复', read: (p) => p.bloodBeadHeal, fmt: (v) => fxPctText(v, 0) },
    bloodVesselBeadChance: { label: '血珠掉落率', read: (p) => p.bloodVesselBeadChance, fmt: (v) => fxPctText(v, 0) },
    bloodVesselBeadHeal: { label: '血珠回复', read: (p) => p.bloodVesselBeadHeal, fmt: (v) => fxPctText(v, 0) },
    bloodBeadShield: { label: '血珠护盾', read: (p) => p.bloodBeadShield, fmt: fxTrimText },
    swordDrinkLeechChance: { label: '剑饮触发率', read: (p) => p.swordDrinkLeechChance, fmt: (v) => fxPctText(v, 0) },
    swordDrinkLeechHeal: { label: '剑饮回复', read: (p) => p.swordDrinkLeechHeal, fmt: (v) => fxPctText(v, 1) },
    swordDmg: { label: '飞剑伤害倍率', read: (p) => p.swordDamageMult, fmt: fxMultText },
    dashCd: { label: '闪避冷却', read: (p) => p.dashCdMax, fmt: fxSecText },
    invuln: { label: '无敌时间', read: (p) => p.invulnBonus || 0, fmt: fxSecText }
  };
  function fxCompareRows(p, tier) {
    if (!p || !tier || !Array.isArray(tier.ops)) return [];
    const keys = [];
    const numeric = [];
    for (const op of tier.ops) {
      if (!Array.isArray(op)) continue;
      const [key, val] = op;
      if (key === 'flag' || typeof val !== 'number' || !FX[key] || !FX_DISPLAY[key]) continue;
      numeric.push(op);
      if (!keys.includes(key)) keys.push(key);
    }
    if (!keys.length) return [];
    const sim = Object.assign({}, p);
    const before = {};
    for (const key of keys) before[key] = FX_DISPLAY[key].read(p);
    for (const [key, val] of numeric) FX[key](sim, val);
    return keys.map((key) => {
      const def = FX_DISPLAY[key];
      const label = key === 'extraShots' && p.cls === 'body' ? '追加出拳' : def.label;
      const beforeValue = before[key];
      const afterValue = def.read(sim);
      return {
        key,
        label,
        beforeValue,
        afterValue,
        before: def.fmt(beforeValue),
        after: def.fmt(afterValue)
      };
    });
  }

  /* 卡面文案模板语法：
     {key}        本层累计展示值（add / mul 求和，max 取最大，set 取当前）
     {key:op}     只取本层数值
     {key:fmt}    指定格式，fmt 为 pct / num / sec / x / int
     {=n}         固定常量（阈值、持续时间等），反向校验时按有意保留的字面量登记
     {cap}        圆满前缀
     **文本**     加粗；渲染后与旧文案的 <b> 完全等价。
     不含标记的旧文案原样输出，迁移期间互不影响。 */
  function fxNumber(value, fmt) {
    // 文案的加减号由模板固定书写（「+」「-」表达增益/代价），这里只输出数值大小。
    const n = Math.abs(Number(value));
    if (fmt === 'pct') return String(Number((n * 100).toFixed(2)));
    if (fmt === 'int') return String(Math.round(n));
    if (fmt === 'sec') return `${Number(n.toFixed(4))}s`;
    return String(Number(n.toFixed(4)));
  }

  function accumulateFx(cum, key, value) {
    if (typeof value !== 'number') return;
    const combine = FX_SPEC[key] ? FX_SPEC[key].combine : 'add';
    if (combine === 'set') cum[key] = value;
    else if (combine === 'max') cum[key] = Math.max(cum[key] || 0, value);
    else cum[key] = (cum[key] || 0) + value;
  }

  function renderTierDesc(template, ops, cum) {
    const opTotal = (key) => {
      let total = 0;
      let found = false;
      for (const [k, v] of ops) {
        if (k === key && typeof v === 'number') { total += v; found = true; }
      }
      return found ? total : 0;
    };
    const text = String(template).replace(/\{([^}]+)\}/g, (match, body) => {
      if (body === 'cap') return '圆满 · ';
      if (body[0] === '=') return body.slice(1);
      const [key, second, third] = body.split(':');
      const fromOp = second === 'op';
      const fmt = fromOp ? third : second;
      const value = fromOp ? opTotal(key) : (cum[key] !== undefined ? cum[key] : opTotal(key));
      return fxNumber(value, fmt || FX_FORMAT[key] || 'num');
    });
    return text.replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
  }

  /* 标记注册表：一次性数值质变在取得时结算；其余标记必须由战斗逻辑读取。
     前缀规则按效果族给出消费者；新增标记若不属于任何族会落到 missing。 */
  const FLAG_ONCE = {
    capShieldBoost: '护盾上限 ×1.2，立即获得 12 护盾',
    capTalismanShield: '护盾上限 +20，立即获得 20 护盾',
    capThunderShield: '护盾上限 +20，立即获得 20 护盾',
    capThunderShieldBoost: '护盾上限 +20，立即获得 20 护盾',
    capBodyShield: '护盾上限 +20，立即获得 20 护盾'
  };
  const FLAG_READ = {
    capBossHaste: 'spawnBoss（首领出现时获得 8 秒加速）'
  };
  const FLAG_PREFIX = [
    ['capSword', '剑修战斗逻辑（剑气 / 飞剑 / 剑阵）'],
    ['capRift', '剑修剑气逻辑（裂空）'],
    ['capTalisman', '符修战斗逻辑（符咒 / 符阵 / 连锁）'],
    ['capThunder', '雷修战斗逻辑（雷击 / 雷体 / 护盾）'],
    ['capBody', '体修战斗逻辑（拳掌 / 崩拳 / 罡气 / 功法 / 震地）'],
    ['capGangqi', '体修罡气逻辑（护盾 / 反打）'],
    ['capStorm', '雷修风暴逻辑'],
    ['capOrbit', '环绕法剑逻辑'],
    ['capOrb', '环绕法剑逻辑'],
    ['capFrost', '冰霜逻辑'],
    ['capIce', '冰霜逻辑'],
    ['capBlizzard', '冰霜逻辑'],
    ['capBurn', '燃烧逻辑'],
    ['capFire', '燃烧 / 火焰逻辑'],
    ['capMeteor', '火焰逻辑'],
    ['capExplode', '爆炸逻辑'],
    ['capFormation', '符阵逻辑'],
    ['capChain', '连锁逻辑'],
    ['capShield', '护盾逻辑'],
    ['capCrit', '暴击逻辑'],
    ['capDash', '身法 / 闪避逻辑'],
    ['capMove', '身法逻辑'],
    ['capHurt', '受击逻辑'],
    ['capLow', '低气血逻辑'],
    ['capFull', '满血 / 拾取逻辑'],
    ['capOverheal', '过量治疗逻辑'],
    ['capHeal', '回复逻辑'],
    ['capSkill', '功法逻辑'],
    ['capLevel', '升重逻辑'],
    ['capXp', '修为逻辑'],
    ['capChapter', '章节逻辑'],
    ['capBoss', '首领逻辑'],
    ['capPeriodic', '周期触发逻辑'],
    ['capKill', '击杀逻辑'],
    ['capElite', '精英逻辑'],
    ['capExtra', '悟道选项逻辑'],
    ['capThorns', '反伤逻辑'],
    ['capFirst', '首次命中逻辑'],
    ['capFourth', '命中计数逻辑'],
    ['capDouble', '双倍伤害逻辑'],
    ['capTriple', '多重射击逻辑'],
    ['capPhase', '相位 / 飞剑逻辑'],
    ['capGreat', '巨剑逻辑'],
    ['capEpic', '品阶权重逻辑'],
    ['capWind', '风爆逻辑'],
    ['capStar', '星落逻辑'],
    ['capQuake', '体修震地逻辑（冲击波 / 击退 / 眩晕）'],
    ['sample', '示例圆满逻辑']
  ];
  function flagSpecOf(flag) {
    if (FLAG_ONCE[flag]) return { mode: 'once', effect: FLAG_ONCE[flag] };
    if (FLAG_READ[flag]) return { mode: 'read', consumer: FLAG_READ[flag] };
    for (const [prefix, consumer] of FLAG_PREFIX) {
      if (flag.startsWith(prefix)) return { mode: 'read', consumer };
    }
    return { mode: 'missing' };
  }

  /* 效果键到支脉的软协同映射：只用于给通用效果源标出「它偏向哪条支脉」，
     不改变硬门槛；硬门槛始终由 requires 决定。 */
  const KEY_BRANCH = {
    orbit: ['剑阵'],
    startOrbit: ['剑阵'],
    swordDmg: ['飞剑'],
    swordRain: ['飞剑'],
    swordDrinkLeechChance: ['飞剑'],
    swordDrinkLeechHeal: ['飞剑'],
    formation: ['符阵'],
    chain: ['雷链'],
    chainJumps: ['雷链'],
    chainDamage: ['雷链'],
    storm: ['雷暴'],
    critThunder: ['雷暴'],
    thunderBody: ['雷体'],
    frost: ['冰符', '剑气'],
    frostNova: ['冰符'],
    slowAura: ['冰符', '剑阵'],
    explode: ['爆符'],
    burn: ['火符'],
    burnDps: ['火符']
  };
  const CLASS_FLAVOR_KEYS = new Set(Object.keys(KEY_BRANCH));

  function universalSynergy(keys) {
    const out = new Set();
    let unknown = false;
    for (const key of keys) {
      const branches = KEY_BRANCH[key];
      if (branches) {
        for (const branch of branches) out.add(branch);
      } else if (CLASS_FLAVOR_KEYS.has(key)) {
        unknown = true;
      }
    }
    if (unknown) out.add('unknown');
    return [...out];
  }

  function boonAllowedForClass(u, cls) {
    const requires = u.requires || u.classes || [];
    return !requires.length || requires.includes(cls);
  }

  function boonAllowedForBranch(u, openBranches) {
    return !u.branch || openBranches.includes(u.branch);
  }

  /* 状态与会持续一段时间的减益 / 增益登记。状态不是机缘，但同样会改写战斗行为。 */
  const STATUS_SPEC = {
    slow: { appliesTo: 'enemy', target: 'slowT', combine: 'max', reads: 'updateEnemies（移速降低）' },
    freeze: { appliesTo: 'enemy', target: 'freezeT', combine: 'max', reads: 'updateEnemies（移速归零）' },
    stun: { appliesTo: 'enemy', target: 'stunT', combine: 'max', reads: 'updateEnemies（停止行动）' },
    burn: { appliesTo: 'enemy', target: 'burnT', combine: 'max', reads: 'updateEnemies（持续伤害）' },
    invuln: { appliesTo: 'player', target: 'invuln', combine: 'max', reads: 'hurtPlayer（免疫伤害）' },
    shield: { appliesTo: 'player', target: 'shieldTimer', combine: 'max', reads: 'updatePlayer（护盾回复）' },
    haste: { appliesTo: 'player', target: 'speedBoostT', combine: 'max', reads: 'updatePlayer（移速提升）' }
  };

  /* 场地效果登记：fire / frost / storm 由玩家或环境生成，miasma 由黄泉环境生成。 */
  const FIELD_SPEC = {
    fire: { combine: 'stack', target: 'game.fields', reads: 'updateFields（火焰持续伤害）' },
    frost: { combine: 'stack', target: 'game.fields', reads: 'updateFields（冰霜减速与伤害）' },
    storm: { combine: 'stack', target: 'game.fields', reads: 'updateFields（雷击）' },
    miasma: { combine: 'stack', target: 'game.fields', reads: 'updateFields（毒雾伤害与减速）' }
  };

  /* 五章环境机制登记；具体落点与伤害在 updateEnvironment 中按 env 分派。 */
  const ENV_SPEC = {
    rocks: { name: '落石', kind: 'hazard', reads: 'updateEnvironment（预警后落石伤害）' },
    buddha: { name: '佛光', kind: 'hazard', reads: 'updateEnvironment（佛光落点伤害）' },
    swords: { name: '剑雨', kind: 'hazard', reads: 'updateEnvironment（剑雨落点伤害）' },
    fire: { name: '地火', kind: 'hazard+field', reads: 'updateEnvironment / updateFields（地火落点与火焰场地）' },
    miasma: { name: '毒雾', kind: 'field', reads: 'updateEnvironment / updateFields（毒雾漂移与伤害）' }
  };

  const ENEMY_PASSIVE_KEYS = [
    'ranged', 'spread', 'shieldFrac', 'shieldReduction', 'deathBomb',
    'support', 'split', 'charger', 'slam', 'fireTrail', 'boss'
  ];

  const UPGRADES = [];
  function B(id, name, glyph, kind, rarity, cls, branch, tiers) {
    const max = rarity === 'epic' ? 1 : 3;
    const cum = {};
    const list = tiers.slice(0, max).map((t, i) => {
      const template = t[0];
      const fx = t.slice(1);
      for (const [key, val] of fx) accumulateFx(cum, key, val);
      const desc = renderTierDesc(template, fx, cum);
      return {
        desc,
        template,
        // 保留第一层的效果键，供「严格回血机缘」判定使用，避免另维护 id 列表。
        keys: fx.map(([key]) => key),
        // 标记值单独留一份，供注册表 lint 与测试枚举，不用反解文案。
        flags: fx.filter(([key]) => key === 'flag').map(([, val]) => val),
        // 效果原语保留数值，供逐层断言与文案模板化复算，不用反解描述里的数字。
        ops: fx.map(([key, val]) => [key, val]),
        apply(p) {
          for (const [key, val] of fx) {
            const fn = FX[key];
            if (!fn) continue;
            if (!attributionOn) { fn(p, val); continue; }
            const spec = FX_SPEC[key];
            const field = spec && spec.target;
            const before = field && Object.prototype.hasOwnProperty.call(p, field) ? p[field] : undefined;
            fn(p, val);
            const after = field ? p[field] : undefined;
            const kind = key === 'heal' ? 'heal' : (key === 'shield' ? 'shield' : 'stat');
            attribute(kind, {
              source: id,
              tier: i + 1,
              key,
              declared: val,
              field: key === 'flag' ? val : field,
              before,
              after,
              delta: typeof before === 'number' && typeof after === 'number' ? after - before : null
            });
          }
        },
        ...(max > 1 && i === max - 1 ? { capstone: true } : {})
      };
    });
    const allKeys = [];
    for (const tier of list) {
      for (const key of tier.keys) if (!allKeys.includes(key)) allKeys.push(key);
    }
    UPGRADES.push({
      id, name, glyph, kind, rarity,
      ...(cls ? { classes: [cls] } : {}),
      requires: cls ? [cls] : [],
      synergy: branch ? [branch] : universalSynergy(allKeys),
      exclusive: [],
      branch: branch || '',
      max,
      tiers: list
    });
  }

  /* ---------- 通用 · 攻伐（10） ---------- */
  B('edge', '剑意精进', '锋', '攻伐', 'common', null, '', [
    ['所有伤害 **+{dmg}%**', ['dmg', 0.18]],
    ['所有伤害 **+{dmg}%**，暴击率 **+{crit}%**', ['dmg', 0.18], ['crit', 0.03]],
    ['{cap}每第 {=5} 次命中追加一道剑气', ['flag', 'capSwordQi']]
  ]);
  B('blood', '饮血剑心', '噬', '攻伐', 'rare', null, '', [
    ['造成伤害的 **{lifesteal}%** 转化为气血', ['lifesteal', 0.025]],
    ['造成伤害的 **{lifesteal}%** 转化为气血', ['lifesteal', 0.025]],
    ['{cap}暴击额外回复 {=2}% 最大气血', ['flag', 'capCritHeal']]
  ]);
  B('execute', '斩尽杀绝', '斩', '攻伐', 'epic', null, '', [
    ['对气血低于 **{=30}%** 的妖物伤害 **+{execute}%**', ['execute', 0.38]]
  ]);
  B('pierceArmor', '破甲', '破', '攻伐', 'common', null, '', [
    ['所有伤害 **+{dmg}%**', ['dmg', 0.08]],
    ['所有伤害 **+{dmg}%**', ['dmg', 0.08]],
    ['{cap}对精英与首领伤害 **+{=20}%**', ['flag', 'capBossDamage']]
  ]);
  B('firstStrike', '先声夺人', '先', '攻伐', 'rare', null, '', [
    ['对满血妖物伤害 **+{fullHp}%**', ['fullHp', 0.15]],
    ['对满血妖物伤害 **+{fullHp}%**', ['fullHp', 0.15]],
    ['{cap}满血妖物首击必定暴击', ['flag', 'capFirstCrit']]
  ]);
  B('lowBurn', '背水', '背', '攻伐', 'rare', null, '', [
    ['气血低于 {=35}% 时伤害 **+{lowHp}%**', ['lowHp', 0.12]],
    ['气血低于 {=35}% 时伤害 **+{lowHp}%**', ['lowHp', 0.12]],
    ['{cap}低血时吸血 **+{=5}%**', ['flag', 'capLowHpLeech']]
  ]);
  B('critFlow', '锋芒毕露', '芒', '攻伐', 'common', null, '', [
    ['暴击率 **+{crit}%**', ['crit', 0.03]],
    ['暴击率 **+{crit}%**，暴击伤害 **+{critDmg}%**', ['crit', 0.03], ['critDmg', 0.1]],
    ['{cap}暴击时弹射一道连锁雷', ['flag', 'capCritChain']]
  ]);
  B('heavyBlow', '力透纸背', '力', '攻伐', 'common', null, '', [
    ['伤害 **+{dmg}%**，出招间隔 **-{atkSpd}%**', ['dmg', 0.1], ['atkSpd', 0.04]],
    ['伤害 **+{dmg}%**', ['dmg', 0.1]],
    ['{cap}每第 {=4} 次命中造成双倍伤害', ['flag', 'capFourthDouble']]
  ]);
  B('executeMark', '索命印', '索', '攻伐', 'rare', null, '', [
    ['对低血妖物伤害 **+{execute}%**，暴击率 **+{crit}%**', ['execute', 0.1], ['crit', 0.02]],
    ['对低血妖物伤害 **+{execute}%**', ['execute', 0.1]],
    ['{cap}击杀刷新闪避', ['flag', 'capDashReset']]
  ]);
  B('bloodMoon', '血月', '月', '攻伐', 'epic', null, '', [
    ['吸血 **+{lifesteal}%**，所有伤害 **+{dmg}%**', ['lifesteal', 0.03], ['dmg', 0.1]]
  ]);

  /* ---------- 通用 · 身法（10） ---------- */
  B('haste', '疾风诀', '疾', '身法', 'common', null, '', [
    ['出招间隔 **-{atkSpd}%**，移速 **+{speed}%**', ['atkSpd', 0.12], ['speed', 0.03]],
    ['出招间隔 **-{atkSpd}%**，移速 **+{speed}%**', ['atkSpd', 0.12], ['speed', 0.03]],
    ['{cap}每第 {=6} 次攻击额外出手一次', ['flag', 'capDoubleStrike']]
  ]);
  B('step', '踏雪无痕', '行', '身法', 'common', null, '', [
    ['移速 **+{speed}%**，闪避冷却 **-{dashCd}%**', ['speed', 0.09], ['dashCd', 0.1]],
    ['移速 **+{speed}%**，闪避冷却 **-{dashCd}%**', ['speed', 0.09], ['dashCd', 0.1]],
    ['{cap}闪避留下伤害残影', ['flag', 'capDashTrail']]
  ]);
  B('dashblast', '惊鸿留影', '鸿', '身法', 'rare', null, '', [
    ['闪避结束震开四周妖物并造成伤害', ['dashBlast', 1]],
    ['震波范围与伤害提升', ['dashBlast', 1]],
    ['{cap}闪避震波范围翻倍', ['flag', 'capDashBurst']]
  ]);
  B('windStep', '风行', '风', '身法', 'common', null, '', [
    ['移速 **+{speed}%**', ['speed', 0.07]],
    ['移速 **+{speed}%**', ['speed', 0.07]],
    ['{cap}移动时获得 {=5}% 闪避', ['flag', 'capMoveDodge']]
  ]);
  B('shadowStep', '影步', '影', '身法', 'rare', null, '', [
    ['闪避冷却 **-{dashCd}%**，无敌时间 **+{invuln}**', ['dashCd', 0.1], ['invuln', 0.05]],
    ['闪避冷却 **-{dashCd}%**', ['dashCd', 0.1]],
    ['{cap}闪避后下一击 **+{=80}%**', ['flag', 'capDashCounter']]
  ]);
  B('swiftStrike', '迅击', '迅', '身法', 'common', null, '', [
    ['出招间隔 **-{atkSpd}%**', ['atkSpd', 0.07]],
    ['出招间隔 **-{atkSpd}%**', ['atkSpd', 0.07]],
    ['{cap}击杀后攻速 **+{=20}%**，持续 {=3} 秒', ['flag', 'capKillHaste']]
  ]);
  B('windOrbit', '风环', '环', '身法', 'rare', null, '', [
    ['移速 **+{speed}%**，环绕法剑 **+{orbit}**', ['speed', 0.05], ['orbit', 1]],
    ['环绕法剑 **+{orbit:op}**', ['orbit', 1]],
    ['{cap}环绕法剑命中时击退', ['flag', 'capOrbitKnock']]
  ]);
  B('feather', '轻羽', '羽', '身法', 'common', null, '', [
    ['移速 **+{speed}%**，拾取范围 **+{pickup}%**', ['speed', 0.05], ['pickup', 0.1]],
    ['移速 **+{speed}%**', ['speed', 0.05]],
    ['{cap}拾取修为时短暂加速', ['flag', 'capOrbHaste']]
  ]);
  B('dashMaster', '踏虚', '虚', '身法', 'epic', null, '', [
    ['闪避冷却 **-{dashCd}%**，闪避震波 **+{dashBlast}**', ['dashCd', 0.2], ['dashBlast', 1]]
  ]);
  B('ghostWalk', '游魂步', '游', '身法', 'rare', null, '', [
    ['移速 **+{speed}%**，无敌时间 **+{invuln}**', ['speed', 0.06], ['invuln', 0.1]],
    ['移速 **+{speed}%**', ['speed', 0.06]],
    ['{cap}受击时闪避冷却清零', ['flag', 'capHurtDash']]
  ]);

  /* ---------- 通用 · 体魄（10） ---------- */
  B('vital', '金刚护体', '御', '体魄', 'common', null, '', [
    ['气血上限 **+{hp}**，并回复等量气血', ['hp', 26]],
    ['气血上限 **+{hp}**，并回复等量气血', ['hp', 26]],
    ['{cap}气血低于 {=30}% 时获得 {=30} 护盾', ['flag', 'capLowShield']]
  ]);
  B('regen', '春木回生', '生', '体魄', 'rare', null, '', [
    ['每秒回复 **{regen}** 点气血', ['regen', 0.45]],
    ['每秒回复 **{regen}** 点气血', ['regen', 0.45]],
    ['{cap}溢出治疗转为护盾', ['flag', 'capOverhealShield']]
  ]);
  B('shield', '玄光罩', '罡', '体魄', 'rare', null, '', [
    ['获得 **{shield}** 点护盾，脱战后自行恢复', ['shield', 32]],
    ['护盾上限 **+{shield:op}**', ['shield', 32]],
    ['{cap}护盾破碎时震开四周', ['flag', 'capShieldBurst']]
  ]);
  B('ironSkin', '铁骨', '铁', '体魄', 'common', null, '', [
    ['气血上限 **+{hp}**，受到伤害 **-{thunderBody}%**', ['hp', 14], ['thunderBody', 0.03]],
    ['气血上限 **+{hp}**', ['hp', 14]],
    ['{cap}受击反弹伤害', ['flag', 'capThorns']]
  ]);
  B('stoneHeart', '石心', '石', '体魄', 'common', null, '', [
    ['气血上限 **+{hp}**', ['hp', 16]],
    ['气血上限 **+{hp}**', ['hp', 16]],
    ['{cap}每 {=10} 秒免疫一次伤害', ['flag', 'capPeriodicGuard']]
  ]);
  B('bloodVessel', '血络', '络', '体魄', 'rare', null, '', [
    ['击杀回复 **{killHeal}%** 最大气血，气血上限 **+{hp}**', ['killHeal', 0.006], ['hp', 12]],
    ['击杀回复 **{killHeal}%** 最大气血', ['killHeal', 0.006]],
    ['{cap}击杀有 **{bloodVesselBeadChance}%** 概率掉落血珠（回复 **{bloodVesselBeadHeal}%** 最大气血）', ['bloodVesselBeadChance', 0.2], ['bloodVesselBeadHeal', 0.06]]
  ]);
  B('jadeBone', '玉骨', '玉', '体魄', 'rare', null, '', [
    ['护盾 **+{shield}**，每秒回复 **+{regen}**', ['shield', 18], ['regen', 0.15]],
    ['护盾 **+{shield:op}**', ['shield', 18]],
    ['{cap}护盾上限 **+{=20}%**', ['flag', 'capShieldBoost']]
  ]);
  B('mountainBody', '山岳体', '山', '体魄', 'common', null, '', [
    ['气血上限 **+{hp}**，移速 **-{speed}%**', ['hp', 20], ['speed', -0.02]],
    ['气血上限 **+{hp}**', ['hp', 20]],
    ['{cap}低血时减伤 **{=20}%**', ['flag', 'capLowReduction']]
  ]);
  B('undying', '不灭', '灭', '体魄', 'epic', null, '', [
    ['气血上限 **+{hp}**，每秒回复 **+{regen}**', ['hp', 30], ['regen', 0.4]]
  ]);
  B('lifeLink', '生机', '机', '体魄', 'common', null, '', [
    ['每秒回复 **+{regen}**', ['regen', 0.25]],
    ['每秒回复 **+{regen}**', ['regen', 0.25]],
    ['{cap}治疗光点额外回复 {orbHeal} 点', ['orbHeal', 2]]
  ]);

  /* ---------- 通用 · 术法（10） ---------- */
  B('frost', '寒霜附刃', '霜', '术法', 'rare', null, '', [
    ['攻击使妖物减速 **{frost}%**，持续 {=1} 秒', ['frost', 0.25]],
    ['减速提升至 **{frost}%**', ['frost', 0.35]],
    ['{cap}冰冻妖物死亡时碎裂', ['flag', 'capFrostShatter']]
  ]);
  B('burn', '焚心符火', '焚', '术法', 'rare', null, '', [
    ['攻击有 **{burn}%** 几率点燃妖物', ['burn', 0.18]],
    ['点燃几率 **+{burn:op}%**', ['burn', 0.18]],
    ['{cap}燃烧蔓延至附近妖物', ['flag', 'capBurnSpread']]
  ]);
  B('chain', '雷纹缠身', '雷', '术法', 'rare', null, '', [
    ['每第 **{=5}** 次攻击引落一道连锁天雷', ['chain', 1]],
    ['连锁天雷 **+{chain:op}**', ['chain', 1]],
    ['{cap}连锁天雷使目标眩晕', ['flag', 'capChainStun']]
  ]);
  B('orbit', '御剑环身', '御', '术法', 'rare', null, '', [
    ['召来一柄环绕自身的护道法剑', ['orbit', 1]],
    ['再召来一柄护道法剑', ['orbit', 1]],
    ['{cap}环绕法剑发射剑气', ['flag', 'capOrbitShot']]
  ]);
  B('frostNova', '霜华爆', '华', '术法', 'common', null, '', [
    ['攻击有 **{frostNova}%** 几率引发冰爆', ['frostNova', 0.1]],
    ['冰爆几率 **+{frostNova:op}%**', ['frostNova', 0.1]],
    ['{cap}冰爆冻结目标', ['flag', 'capFrostFreeze']]
  ]);
  B('burnField', '火种', '种', '术法', 'common', null, '', [
    ['点燃几率 **+{burn}%**，燃烧伤害 **+{burnDps}%**', ['burn', 0.08], ['burnDps', 0.2]],
    ['点燃几率 **+{burn:op}%**', ['burn', 0.08]],
    ['{cap}燃烧妖物死亡留下火场', ['flag', 'capBurnField']]
  ]);
  B('chainMaster', '雷引', '引', '术法', 'common', null, '', [
    ['连锁天雷 **+{chain}**，连锁伤害 **+{chainDamage}%**', ['chain', 1], ['chainDamage', 0.15]],
    ['连锁天雷 **+{chain:op}**', ['chain', 1]],
    ['{cap}连锁目标 **+{chainJumps}**', ['chainJumps', 2]]
  ]);
  B('arcaneEcho', '术回', '回', '术法', 'rare', null, '', [
    ['功法冷却 **-{skillCd}%**', ['skillCd', 0.08]],
    ['功法冷却 **-{skillCd}%**', ['skillCd', 0.08]],
    ['{cap}功法命中额外引爆', ['flag', 'capSkillExplode']]
  ]);
  B('elemental', '五行', '行', '术法', 'epic', null, '', [
    ['点燃 **+{burn}%**，减速 **+{frost}%**，连锁 **+{chain}**', ['burn', 0.1], ['frost', 0.2], ['chain', 1]]
  ]);
  B('void', '虚空', '空', '术法', 'rare', null, '', [
    ['爆炸范围 **+{area}%**，飞行速度 **+{projSpeed}%**', ['area', 0.12], ['projSpeed', 0.08]],
    ['爆炸范围 **+{area}%**', ['area', 0.12]],
    ['{cap}攻击有 {explode}% 几率爆炸', ['explode', 0.1]]
  ]);

  /* ---------- 通用 · 功法（10） ---------- */
  B('art', '道法自然', '道', '功法', 'epic', null, '', [
    ['功法冷却 **-{skillCd}%**，功法伤害 **+{skillDmg}%**', ['skillCd', 0.14], ['skillDmg', 0.22]]
  ]);
  B('skillHaste', '心诀', '诀', '功法', 'common', null, '', [
    ['功法冷却 **-{skillCd}%**', ['skillCd', 0.06]],
    ['功法冷却 **-{skillCd}%**', ['skillCd', 0.06]],
    ['{cap}功法击杀减少冷却', ['flag', 'capSkillKillCd']]
  ]);
  B('skillPower', '法威', '威', '功法', 'common', null, '', [
    ['功法伤害 **+{skillDmg}%**', ['skillDmg', 0.12]],
    ['功法伤害 **+{skillDmg}%**', ['skillDmg', 0.12]],
    ['{cap}功法暴击率 **+{=15}%**', ['flag', 'capSkillCrit']]
  ]);
  B('skillEcho', '回响', '响', '功法', 'rare', null, '', [
    ['功法伤害 **+{skillDmg}%**，冷却 **-{skillCd}%**', ['skillDmg', 0.1], ['skillCd', 0.04]],
    ['功法伤害 **+{skillDmg}%**', ['skillDmg', 0.1]],
    ['{cap}功法额外释放一次', ['flag', 'capSkillDouble']]
  ]);
  B('skillShield', '法盾', '盾', '功法', 'rare', null, '', [
    ['功法冷却 **-{skillCd}%**，护盾 **+{shield}**', ['skillCd', 0.05], ['shield', 12]],
    ['护盾 **+{shield:op}**', ['shield', 12]],
    ['{cap}释放功法获得护盾', ['flag', 'capSkillShield']]
  ]);
  B('skillBurn', '法火', '火', '功法', 'common', null, '', [
    ['功法伤害 **+{skillDmg}%**，点燃 **+{burn}%**', ['skillDmg', 0.1], ['burn', 0.06]],
    ['功法伤害 **+{skillDmg}%**', ['skillDmg', 0.1]],
    ['{cap}功法附加燃烧', ['flag', 'capSkillBurn']]
  ]);
  B('skillFrost', '法霜', '霜', '功法', 'common', null, '', [
    ['功法伤害 **+{skillDmg}%**，减速 **+{frost}%**', ['skillDmg', 0.1], ['frost', 0.15]],
    ['功法伤害 **+{skillDmg}%**', ['skillDmg', 0.1]],
    ['{cap}功法冻结目标', ['flag', 'capSkillFreeze']]
  ]);
  B('skillChain', '法雷', '雷', '功法', 'rare', null, '', [
    ['功法伤害 **+{skillDmg}%**，连锁 **+{chain}**', ['skillDmg', 0.1], ['chain', 1]],
    ['连锁 **+{chain:op}**', ['chain', 1]],
    ['{cap}功法引落天雷', ['flag', 'capSkillChain']]
  ]);
  B('daoHeart', '道心', '心', '功法', 'epic', null, '', [
    ['功法冷却 **-{skillCd}%**，功法伤害 **+{skillDmg}%**', ['skillCd', 0.18], ['skillDmg', 0.3]]
  ]);
  B('ritual', '法仪', '仪', '功法', 'common', null, '', [
    ['功法冷却 **-{skillCd}%**，修为获取 **+{xp}%**', ['skillCd', 0.05], ['xp', 0.05]],
    ['功法冷却 **-{skillCd}%**', ['skillCd', 0.05]],
    ['{cap}功法击杀额外修为', ['flag', 'capSkillXp']]
  ]);

  /* ---------- 通用 · 心法（10） ---------- */
  B('crit', '灵台清明', '目', '心法', 'rare', null, '', [
    ['暴击率 **+{crit}%**，暴击伤害 **+{critDmg}%**', ['crit', 0.08], ['critDmg', 0.12]],
    ['暴击率 **+{crit}%**，暴击伤害 **+{critDmg}%**', ['crit', 0.08], ['critDmg', 0.12]],
    ['{cap}暴击回复 **{critHeal}%** 最大气血', ['critHeal', 0.005]]
  ]);
  B('pickup', '纳灵入怀', '纳', '心法', 'common', null, '', [
    ['拾取范围 **+{pickup}%**，修为获取 **+{xp}%**', ['pickup', 0.38], ['xp', 0.1]],
    ['拾取范围 **+{pickup}%**，修为获取 **+{xp}%**', ['pickup', 0.38], ['xp', 0.1]],
    ['{cap}拾取修为获得护盾', ['xpShield', 2]]
  ]);
  B('keenEye', '明察', '察', '心法', 'common', null, '', [
    ['暴击率 **+{crit}%**', ['crit', 0.03]],
    ['暴击率 **+{crit}%**', ['crit', 0.03]],
    ['{cap}暴击额外弹射一道剑气', ['flag', 'capCritEcho']]
  ]);
  B('calmMind', '静心', '静', '心法', 'common', null, '', [
    ['修为获取 **+{xp}%**', ['xp', 0.08]],
    ['修为获取 **+{xp}%**', ['xp', 0.08]],
    ['{cap}升级时回复 {=10}% 气血', ['flag', 'capLevelHeal']]
  ]);
  B('fortune', '福缘', '福', '心法', 'rare', null, '', [
    ['玄品与秘品权重 **+{rarityBoost}%**', ['rarityBoost', 0.2]],
    ['玄品与秘品权重 **+{rarityBoost}%**', ['rarityBoost', 0.2]],
    ['{cap}秘品权重翻倍', ['flag', 'capEpicBoost']]
  ]);
  B('soulPull', '引魂', '魂', '心法', 'rare', null, '', [
    ['拾取范围 **+{pickup}%**，治疗光点 **+{orbHeal}**', ['pickup', 0.3], ['orbHeal', 1]],
    ['拾取范围 **+{pickup}%**', ['pickup', 0.3]],
    ['{cap}修为光点吸引范围翻倍', ['flag', 'capOrbPull']]
  ]);
  B('focus', '专一', '专', '心法', 'common', null, '', [
    ['暴击伤害 **+{critDmg}%**', ['critDmg', 0.15]],
    ['暴击伤害 **+{critDmg}%**', ['critDmg', 0.15]],
    ['{cap}连续暴击伤害递增', ['flag', 'capCritRamp']]
  ]);
  B('insight', '悟性', '悟', '心法', 'rare', null, '', [
    ['修为获取 **+{xp}%**，功法冷却 **-{skillCd}%**', ['xp', 0.1], ['skillCd', 0.03]],
    ['修为获取 **+{xp}%**', ['xp', 0.1]],
    ['{cap}每级获得 {=1}% 伤害', ['flag', 'capLevelDamage']]
  ]);
  B('omniscient', '通玄', '玄', '心法', 'epic', null, '', [
    ['暴击率 **+{crit}%**，修为获取 **+{xp}%**', ['crit', 0.08], ['xp', 0.15]]
  ]);
  B('mirror', '明镜', '镜', '心法', 'common', null, '', [
    ['暴击率 **+{crit}%**，暴击伤害 **+{critDmg}%**', ['crit', 0.02], ['critDmg', 0.1]],
    ['暴击率 **+{crit}%**', ['crit', 0.02]],
    ['{cap}暴击时获得 {=1} 点护盾', ['flag', 'capCritShield']]
  ]);

  /* ---------- 通用 · 功能（10） ---------- */
  B('magnet', '聚灵', '聚', '功能', 'common', null, '', [
    ['拾取范围 **+{pickup}%**', ['pickup', 0.25]],
    ['拾取范围 **+{pickup}%**', ['pickup', 0.25]],
    ['{cap}自动吸取全屏修为', ['flag', 'capFullMagnet']]
  ]);
  B('swiftLearn', '速悟', '速', '功能', 'common', null, '', [
    ['修为获取 **+{xp}%**', ['xp', 0.1]],
    ['修为获取 **+{xp}%**', ['xp', 0.1]],
    [`{cap}此后悟道与淬炼的机缘候选上限由 {=${BALANCE.boons.baseChoices}} 张增至 {=${BALANCE.boons.extraChoice}} 张，仍只选 {=1} 张。`, ['flag', 'capExtraChoice']]
  ]);
  B('relicHunter', '寻宝', '宝', '功能', 'rare', null, '', [
    ['玄品与秘品权重 **+{rarityBoost}%**', ['rarityBoost', 0.15]],
    ['玄品与秘品权重 **+{rarityBoost}%**', ['rarityBoost', 0.15]],
    ['{cap}精英必掉遗物', ['flag', 'capEliteRelic']]
  ]);
  B('healer', '医者', '医', '功能', 'common', null, '', [
    ['每秒回复 **+{regen}**，治疗光点 **+{orbHeal}**', ['regen', 0.2], ['orbHeal', 1]],
    ['每秒回复 **+{regen}**', ['regen', 0.2]],
    ['{cap}治疗光点额外回复', ['flag', 'capHealBoost']]
  ]);
  B('guardian', '护法', '护', '功能', 'rare', null, '', [
    ['护盾 **+{shield}**，护盾恢复 **+{shieldRegen}/s**', ['shield', 16], ['shieldRegen', 2]],
    ['护盾 **+{shield:op}**', ['shield', 16]],
    ['{cap}护盾破碎免疫 {=1} 秒', ['flag', 'capShieldImmune']]
  ]);
  B('collector', '拾遗', '拾', '功能', 'common', null, '', [
    ['拾取范围 **+{pickup}%**，修为获取 **+{xp}%**', ['pickup', 0.2], ['xp', 0.05]],
    ['拾取范围 **+{pickup}%**', ['pickup', 0.2]],
    ['{cap}拾取时小概率获得遗物', ['flag', 'capOrbRelic']]
  ]);
  B('alchemist', '丹术', '丹', '功能', 'rare', null, '', [
    ['气血上限 **+{hp}**，每秒回复 **+{regen}**', ['hp', 12], ['regen', 0.2]],
    ['气血上限 **+{hp}**', ['hp', 12]],
    ['{cap}每章开始获得护盾', ['flag', 'capChapterShield']]
  ]);
  B('scout', '探路', '探', '功能', 'common', null, '', [
    ['移速 **+{speed}%**，拾取范围 **+{pickup}%**', ['speed', 0.04], ['pickup', 0.15]],
    ['移速 **+{speed}%**', ['speed', 0.04]],
    ['{cap}首领出现时获得加速', ['flag', 'capBossHaste']]
  ]);
  B('merchant', '商贾', '商', '功能', 'epic', null, '', [
    ['修为获取 **+{xp}%**，玄品秘品权重 **+{rarityBoost}%**', ['xp', 0.2], ['rarityBoost', 0.25]]
  ]);
  B('ascetic', '苦修', '修', '功能', 'rare', null, '', [
    ['气血上限 **+{hp}**，修为获取 **+{xp}%**', ['hp', 10], ['xp', 0.1]],
    ['气血上限 **+{hp}**', ['hp', 10]],
    ['{cap}受伤后获得修为', ['flag', 'capHurtXp']]
  ]);

  /* ---------- 通用 · 奇遇（10） ---------- */
  B('meteor', '天降', '陨', '奇遇', 'rare', null, '', [
    ['所有伤害 **+{dmg}%**', ['dmg', 0.08]],
    ['所有伤害 **+{dmg}%**', ['dmg', 0.08]],
    ['{cap}每 {=20} 秒天降陨石', ['flag', 'capMeteor']]
  ]);
  B('spring', '灵泉', '泉', '奇遇', 'common', null, '', [
    ['每秒回复 **+{regen}**', ['regen', 0.3]],
    ['每秒回复 **+{regen}**', ['regen', 0.3]],
    ['{cap}气血低于 **{=40}%** 时，回血速度翻倍', ['flag', 'capLowHpRegen']]
  ]);
  B('swordTomb', '剑冢遗风', '冢', '奇遇', 'rare', null, '', [
    ['环绕法剑 **+{orbit}**', ['orbit', 1]],
    ['环绕法剑 **+{orbit:op}**', ['orbit', 1]],
    ['{cap}获得 {=2} 柄环绕法剑', ['startOrbit']]
  ]);
  B('thunderPool', '雷池', '池', '奇遇', 'common', null, '', [
    ['连锁天雷 **+{chain}**', ['chain', 1]],
    ['连锁天雷 **+{chain:op}**', ['chain', 1]],
    ['{cap}每 {=30} 秒引落天雷', ['flag', 'capPeriodicThunder']]
  ]);
  B('fireCave', '火窟', '窟', '奇遇', 'common', null, '', [
    ['点燃几率 **+{burn}%**', ['burn', 0.08]],
    ['点燃几率 **+{burn}%**', ['burn', 0.08]],
    ['{cap}每 {=20} 秒火焰新星', ['flag', 'capFireNova']]
  ]);
  B('iceField', '冰原', '冰', '奇遇', 'rare', null, '', [
    ['减速 **+{frost}%**', ['frost', 0.2]],
    ['减速 **+{frost}%**', ['frost', 0.4]],
    ['{cap}每 {=20} 秒释放冰环', ['flag', 'capIceRing']]
  ]);
  B('windCave', '风穴', '穴', '奇遇', 'common', null, '', [
    ['移速 **+{speed}%**', ['speed', 0.05]],
    ['移速 **+{speed}%**', ['speed', 0.05]],
    ['{cap}每 {=20} 秒击退周围妖物', ['flag', 'capWindBurst']]
  ]);
  B('starfall', '星陨', '星', '奇遇', 'rare', null, '', [
    ['爆炸范围 **+{area}%**', ['area', 0.12]],
    ['爆炸范围 **+{area}%**', ['area', 0.12]],
    ['{cap}每 {=25} 秒星落', ['flag', 'capStarfall']]
  ]);
  B('ancient', '古缘', '古', '奇遇', 'epic', null, '', [
    ['所有伤害 **+{dmg}%**，气血上限 **+{hp}**', ['dmg', 0.12], ['hp', 20]]
  ]);
  B('karma', '因果', '因', '奇遇', 'rare', null, '', [
    ['吸血 **+{lifesteal}%**，修为获取 **+{xp}%**', ['lifesteal', 0.015], ['xp', 0.06]],
    ['吸血 **+{lifesteal}%**', ['lifesteal', 0.015]],
    ['{cap}击杀有概率回复气血', ['flag', 'capKillHealChance']]
  ]);
  B('bloodBead', '血珠', '珠', '奇遇', 'rare', null, '', [
    ['击杀有 **{beadDrop}%** 概率掉落血珠（回复 **{beadHeal}%** 最大气血）', ['beadDrop', 0.15], ['beadHeal', 0.05]],
    ['掉落概率提升至 **{beadDrop}%**', ['beadDrop', 0.10]],
    ['{cap}血珠额外给予 **{bloodBeadShield}** 点护盾', ['bloodBeadShield', 8]]
  ]);

  /* ---------- 剑修 · 飞剑（10） ---------- */
  B('sampleTiered', '试锋', '试', '攻伐', 'common', 'sword', '飞剑', [
    ['所有伤害 **+{dmg}%**', ['dmg', 0.06]],
    ['所有伤害 **+{dmg}%**，暴击率 **+{crit}%**', ['dmg', 0.06], ['crit', 0.04]],
    ['{cap}暴击时额外弹射一道剑气', ['flag', 'sampleCapstone']]
  ]);
  B('fly01', '穿云', '穿', '攻伐', 'common', 'sword', '飞剑', [
    ['伤害 **+{dmg}%**，飞剑速度 **+{projSpeed}%**', ['dmg', 0.06], ['projSpeed', 0.06]],
    ['伤害 **+{dmg}%**', ['dmg', 0.06]],
    ['{cap}飞剑命中后弹射一道剑气', ['flag', 'capSwordEcho']]
  ]);
  B('fly02', '追风', '追', '身法', 'common', 'sword', '飞剑', [
    ['出招间隔 **-{atkSpd}%**', ['atkSpd', 0.05]],
    ['出招间隔 **-{atkSpd}%**', ['atkSpd', 0.05]],
    ['{cap}飞剑自动追踪妖物', ['flag', 'capSwordHoming']]
  ]);
  B('fly03', '双锋', '双', '攻伐', 'rare', 'sword', '飞剑', [
    ['每次出手额外发射 **{extraShots}** 柄飞剑', ['extraShots', 1]],
    ['额外飞剑 **+{extraShots:op}**', ['extraShots', 1]],
    ['{cap}每第 {=3} 次攻击三连发', ['flag', 'capTripleShot']]
  ]);
  B('fly04', '破空', '破', '攻伐', 'rare', 'sword', '飞剑', [
    ['贯穿 **+{pierce}**，飞剑速度 **+{projSpeed}%**', ['pierce', 1], ['projSpeed', 0.1]],
    ['贯穿 **+{pierce:op}**', ['pierce', 1]],
    ['{cap}穿透后的飞剑回返', ['flag', 'capSwordReturn']]
  ]);
  B('fly05', '锐金', '锐', '攻伐', 'common', 'sword', '飞剑', [
    ['暴击率 **+{crit}%**，伤害 **+{dmg}%**', ['crit', 0.03], ['dmg', 0.04]],
    ['暴击率 **+{crit}%**', ['crit', 0.03]],
    ['{cap}飞剑暴击额外弹射', ['flag', 'capSwordCritEcho']]
  ]);
  B('fly06', '流云', '流', '身法', 'common', 'sword', '飞剑', [
    ['移速 **+{speed}%**，出招间隔 **-{atkSpd}%**', ['speed', 0.04], ['atkSpd', 0.04]],
    ['移速 **+{speed}%**', ['speed', 0.04]],
    ['{cap}移动时飞剑伤害 **+{=20}%**', ['flag', 'capMoveSword']]
  ]);
  B('fly07', '星驰', '星', '攻伐', 'rare', 'sword', '飞剑', [
    ['飞剑速度 **+{projSpeed}%**', ['projSpeed', 0.12]],
    ['飞剑速度 **+{projSpeed}%**', ['projSpeed', 0.12]],
    ['{cap}飞剑命中生成星芒爆炸', ['flag', 'capSwordExplode']]
  ]);
  B('fly08', '剑雨', '雨', '功法', 'epic', 'sword', '飞剑', [
    ['每 **{swordRain}** 秒自动降下一阵剑雨', ['swordRain', 6]]
  ]);
  B('fly09', '万刃', '刃', '攻伐', 'rare', 'sword', '飞剑', [
    ['额外飞剑 **+{extraShots}**，速度 **+{projSpeed}%**', ['extraShots', 1], ['projSpeed', 0.08]],
    ['额外飞剑 **+{extraShots:op}**', ['extraShots', 1]],
    ['{cap}每 {=5} 次攻击发射剑雨', ['flag', 'capSwordRain']]
  ]);

  /* ---------- 剑修 · 剑阵（10） ---------- */
  B('array01', '环阵', '环', '术法', 'common', 'sword', '剑阵', [
    ['环绕法剑 **+{orbit}**', ['orbit', 1]],
    ['环绕法剑 **+{orbit:op}**', ['orbit', 1]],
    ['{cap}环绕法剑伤害 **+{=50}%**', ['flag', 'capOrbitDamage']]
  ]);
  B('array02', '守阵', '守', '体魄', 'common', 'sword', '剑阵', [
    ['环绕法剑 **+{orbit}**，护盾 **+{shield}**', ['orbit', 1], ['shield', 8]],
    ['环绕法剑 **+{orbit:op}**', ['orbit', 1]],
    ['{cap}环绕法剑格挡子弹', ['flag', 'capOrbitBlock']]
  ]);
  B('array03', '杀阵', '杀', '攻伐', 'rare', 'sword', '剑阵', [
    ['环绕法剑 **+{orbit}**，伤害 **+{dmg}%**', ['orbit', 1], ['dmg', 0.05]],
    ['环绕法剑 **+{orbit:op}**', ['orbit', 1]],
    ['{cap}环绕法剑可以暴击', ['flag', 'capOrbitCrit']]
  ]);
  B('array04', '困阵', '困', '术法', 'rare', 'sword', '剑阵', [
    ['环绕法剑 **+{orbit}**，减速光环 **{slowAura}%**', ['orbit', 1], ['slowAura', 0.15]],
    ['环绕法剑 **+{orbit:op}**', ['orbit', 1]],
    ['{cap}环绕法剑命中减速', ['flag', 'capOrbitSlow']]
  ]);
  B('array05', '剑轮', '轮', '术法', 'common', 'sword', '剑阵', [
    ['环绕法剑 **+{orbit}**', ['orbit', 1]],
    ['环绕法剑 **+{orbit:op}**', ['orbit', 1]],
    ['{cap}额外获得 {orbit:op} 柄环绕法剑', ['orbit', 2]]
  ]);
  B('array06', '阵眼', '眼', '功法', 'common', 'sword', '剑阵', [
    ['环绕法剑 **+{orbit}**，功法冷却 **-{skillCd}%**', ['orbit', 1], ['skillCd', 0.04]],
    ['环绕法剑 **+{orbit:op}**', ['orbit', 1]],
    ['{cap}环绕法剑发射飞剑', ['flag', 'capOrbitShot']]
  ]);
  B('array07', '天罗', '罗', '术法', 'rare', 'sword', '剑阵', [
    ['环绕法剑 **+{orbit}**，爆炸范围 **+{area}%**', ['orbit', 1], ['area', 0.08]],
    ['环绕法剑 **+{orbit:op}**', ['orbit', 1]],
    ['{cap}环绕法剑命中爆炸', ['flag', 'capOrbitExplode']]
  ]);
  B('array08', '地网', '网', '身法', 'common', 'sword', '剑阵', [
    ['环绕法剑 **+{orbit}**，移速 **+{speed}%**', ['orbit', 1], ['speed', 0.03]],
    ['环绕法剑 **+{orbit:op}**', ['orbit', 1]],
    ['{cap}环绕法剑命中击退', ['flag', 'capOrbitKnock']]
  ]);
  B('array09', '万剑阵', '万', '术法', 'epic', 'sword', '剑阵', [
    ['环绕法剑 **+{orbit}**，伤害 **+{dmg}%**', ['orbit', 2], ['dmg', 0.08]]
  ]);
  B('array10', '剑域', '域', '体魄', 'rare', 'sword', '剑阵', [
    ['环绕法剑 **+{orbit}**，护盾 **+{shield}**', ['orbit', 1], ['shield', 12]],
    ['环绕法剑 **+{orbit:op}**', ['orbit', 1]],
    ['{cap}环绕法剑命中回复气血', ['flag', 'capOrbitHeal']]
  ]);

  /* ---------- 剑修 · 剑气（10） ---------- */
  B('pierce', '剑气长虹', '贯', '攻伐', 'rare', 'sword', '剑气', [
    ['飞剑贯穿 **+{pierce}**，飞行速度 **+{projSpeed}%**', ['pierce', 1], ['projSpeed', 0.1]],
    ['飞剑贯穿 **+{pierce:op}**', ['pierce', 1]],
    ['{cap}穿透飞剑回返', ['flag', 'capSwordReturn']]
  ]);
  B('qi01', '裂空', '裂', '攻伐', 'common', 'sword', '剑气', [
    ['伤害 **+{dmg}%**，暴击率 **+{crit}%**', ['dmg', 0.06], ['crit', 0.02]],
    ['伤害 **+{dmg}%**', ['dmg', 0.06]],
    ['{cap}命中时 **{=25}%** 概率产生剑气', ['flag', 'capRiftQi']]
  ]);
  B('qi02', '断岳', '断', '攻伐', 'common', 'sword', '剑气', [
    ['所有伤害 **+{dmg}%**', ['dmg', 0.08]],
    ['所有伤害 **+{dmg}%**', ['dmg', 0.08]],
    ['{cap}对满血目标伤害 **+{firstHit}%**', ['firstHit', 0.3]]
  ]);
  B('qi03', '追命', '命', '攻伐', 'rare', 'sword', '剑气', [
    ['暴击率 **+{crit}%**', ['crit', 0.04]],
    ['暴击率 **+{crit}%**', ['crit', 0.04]],
    ['{cap}暴击弹射剑气', ['flag', 'capCritSword']]
  ]);
  B('qi04', '无形', '无', '攻伐', 'rare', 'sword', '剑气', [
    ['飞剑速度 **+{projSpeed}%**，贯穿 **+{pierce}**', ['projSpeed', 0.1], ['pierce', 1]],
    ['贯穿 **+{pierce:op}**', ['pierce', 1]],
    ['{cap}飞剑飞行时不会触发接触伤害', ['flag', 'capPhaseSword']]
  ]);
  B('qi05', '斩月', '月', '术法', 'common', 'sword', '剑气', [
    ['爆炸范围 **+{area}%**', ['area', 0.1]],
    ['爆炸范围 **+{area}%**', ['area', 0.1]],
    ['{cap}飞剑命中爆炸', ['flag', 'capSwordExplode']]
  ]);
  B('qi06', '寒芒', '寒', '术法', 'common', 'sword', '剑气', [
    ['减速 **+{frost}%**，伤害 **+{dmg}%**', ['frost', 0.15], ['dmg', 0.04]],
    ['减速 **+{frost}%**', ['frost', 0.3]],
    ['{cap}飞剑冻结目标', ['flag', 'capSwordFreeze']]
  ]);
  B('qi07', '焚锋', '焚', '术法', 'rare', 'sword', '剑气', [
    ['点燃 **+{burn}%**，伤害 **+{dmg}%**', ['burn', 0.1], ['dmg', 0.04]],
    ['点燃 **+{burn}%**', ['burn', 0.1]],
    ['{cap}飞剑点燃目标', ['flag', 'capSwordBurn']]
  ]);
  B('qi08', '雷切', '雷', '功法', 'epic', 'sword', '剑气', [
    ['连锁 **+{chain}**，所有伤害 **+{dmg}%**', ['chain', 1], ['dmg', 0.08]]
  ]);
  B('qi09', '归一', '一', '攻伐', 'rare', 'sword', '剑气', [
    ['伤害 **+{dmg}%**，出招间隔 **+{atkSpd}%**', ['dmg', 0.1], ['atkSpd', -0.03]],
    ['伤害 **+{dmg}%**', ['dmg', 0.1]],
    ['{cap}每第 {=8} 击释放巨型剑气', ['flag', 'capGreatSword']]
  ]);

  /* ---------- 剑修 · 脉内通用（10） ---------- */
  B('swordGen01', '剑心', '心', '攻伐', 'common', 'sword', '', [
    ['伤害 **+{dmg}%**，暴击率 **+{crit}%**', ['dmg', 0.05], ['crit', 0.02]],
    ['伤害 **+{dmg}%**', ['dmg', 0.05]],
    ['{cap}剑修伤害 **+{=10}%**', ['flag', 'capSwordMastery']]
  ]);
  B('swordDrink', '剑饮', '饮', '体魄', 'rare', 'sword', '', [
    ['击杀回复 **{killHeal}%** 最大气血，飞剑伤害 **+{swordDmg}%**', ['killHeal', 0.005], ['swordDmg', 0.04]],
    ['击杀回复 **{killHeal}%** 最大气血', ['killHeal', 0.005]],
    ['{cap}飞剑命中有 **{swordDrinkLeechChance}%** 概率回复 **{swordDrinkLeechHeal}%** 最大气血', ['swordDrinkLeechChance', 0.1], ['swordDrinkLeechHeal', 0.005]]
  ]);
  B('swordGen03', '剑步', '步', '身法', 'common', 'sword', '', [
    ['移速 **+{speed}%**，闪避冷却 **-{dashCd}%**', ['speed', 0.04], ['dashCd', 0.04]],
    ['移速 **+{speed}%**', ['speed', 0.04]],
    ['{cap}闪避后飞剑伤害 **+{=30}%**', ['flag', 'capSwordDash']]
  ]);
  B('swordGen04', '剑意', '意', '攻伐', 'rare', 'sword', '', [
    ['伤害 **+{dmg}%**', ['dmg', 0.07]],
    ['伤害 **+{dmg}%**', ['dmg', 0.07]],
    ['{cap}击杀叠加剑意', ['flag', 'capSwordKillStack']]
  ]);
  B('swordGen05', '剑胆', '胆', '心法', 'common', 'sword', '', [
    ['暴击率 **+{crit}%**，气血 **+{hp}**', ['crit', 0.03], ['hp', 8]],
    ['暴击率 **+{crit}%**', ['crit', 0.03]],
    ['{cap}低血时暴击率 **+{=20}%**', ['flag', 'capSwordLowCrit']]
  ]);
  B('swordGen06', '剑律', '律', '身法', 'rare', 'sword', '', [
    ['出招间隔 **-{atkSpd}%**', ['atkSpd', 0.05]],
    ['出招间隔 **-{atkSpd}%**', ['atkSpd', 0.05]],
    ['{cap}连续攻击逐渐加速', ['flag', 'capSwordRamp']]
  ]);
  B('swordGen07', '剑罡', '罡', '体魄', 'common', 'sword', '', [
    ['护盾 **+{shield}**，伤害 **+{dmg}%**', ['shield', 10], ['dmg', 0.03]],
    ['护盾 **+{shield}**', ['shield', 10]],
    ['{cap}有护盾时伤害 **+{=15}%**', ['flag', 'capSwordShieldDamage']]
  ]);
  B('swordGen08', '剑魄', '魄', '体魄', 'rare', 'sword', '', [
    ['吸血 **+{lifesteal}%**，伤害 **+{dmg}%**', ['lifesteal', 0.01], ['dmg', 0.04]],
    ['吸血 **+{lifesteal}%**', ['lifesteal', 0.01]],
    ['{cap}击杀回复剑气', ['flag', 'capSwordKillHeal']]
  ]);
  B('swordGen09', '剑道', '道', '攻伐', 'epic', 'sword', '', [
    ['伤害 **+{dmg}%**，暴击率 **+{crit}%**', ['dmg', 0.1], ['crit', 0.05]]
  ]);
  B('swordGen10', '剑劫', '劫', '功法', 'rare', 'sword', '', [
    ['伤害 **+{dmg}%**，功法冷却 **-{skillCd}%**', ['dmg', 0.06], ['skillCd', 0.04]],
    ['伤害 **+{dmg}%**', ['dmg', 0.06]],
    ['{cap}释放功法后飞剑强化', ['flag', 'capSwordSkill']]
  ]);

  /* ---------- 符修 · 爆符（10） ---------- */
  B('boom01', '爆炎', '爆', '术法', 'common', 'talisman', '爆符', [
    ['爆炸范围 **+{area}%**，伤害 **+{dmg}%**', ['area', 0.08], ['dmg', 0.04]],
    ['爆炸范围 **+{area}%**', ['area', 0.08]],
    ['{cap}爆炸留下火场', ['flag', 'capExplodeField']]
  ]);
  B('boom02', '连环', '连', '术法', 'common', 'talisman', '爆符', [
    ['攻击有 **{explode}%** 几率引发爆炸', ['explode', 0.08]],
    ['爆炸几率 **+{explode:op}%**', ['explode', 0.08]],
    ['{cap}爆炸可以连锁', ['flag', 'capExplodeChain']]
  ]);
  B('boom03', '震天', '震', '术法', 'rare', 'talisman', '爆符', [
    ['爆炸范围 **+{area}%**', ['area', 0.12]],
    ['爆炸范围 **+{area}%**', ['area', 0.12]],
    ['{cap}爆炸击退妖物', ['flag', 'capExplodeKnock']]
  ]);
  B('boom04', '焚尽', '焚', '术法', 'common', 'talisman', '爆符', [
    ['点燃 **+{burn}%**，爆炸范围 **+{area}%**', ['burn', 0.1], ['area', 0.06]],
    ['点燃 **+{burn}%**', ['burn', 0.1]],
    ['{cap}爆炸点燃目标', ['flag', 'capExplodeBurn']]
  ]);
  B('boom05', '碎星', '碎', '攻伐', 'rare', 'talisman', '爆符', [
    ['暴击率 **+{crit}%**，爆炸范围 **+{area}%**', ['crit', 0.03], ['area', 0.08]],
    ['暴击率 **+{crit}%**', ['crit', 0.03]],
    ['{cap}爆炸可以暴击', ['flag', 'capExplodeCrit']]
  ]);
  B('boom06', '火雨', '雨', '术法', 'common', 'talisman', '爆符', [
    ['爆炸范围 **+{area}%**，点燃 **+{burn}%**', ['area', 0.08], ['burn', 0.06]],
    ['爆炸范围 **+{area}%**', ['area', 0.08]],
    ['{cap}每 {=15} 秒降下火雨', ['flag', 'capFireRain']]
  ]);
  B('boom07', '熔核', '核', '攻伐', 'rare', 'talisman', '爆符', [
    ['伤害 **+{dmg}%**，爆炸范围 **+{area}%**', ['dmg', 0.06], ['area', 0.08]],
    ['伤害 **+{dmg}%**', ['dmg', 0.06]],
    ['{cap}爆炸中心造成双倍伤害', ['flag', 'capExplodeCenter']]
  ]);
  B('boom08', '轰雷', '轰', '术法', 'common', 'talisman', '爆符', [
    ['爆炸范围 **+{area}%**，连锁 **+{chain}**', ['area', 0.08], ['chain', 1]],
    ['爆炸范围 **+{area}%**', ['area', 0.08]],
    ['{cap}爆炸引落天雷', ['flag', 'capExplodeChainLightning']]
  ]);
  B('boom09', '天崩', '崩', '术法', 'epic', 'talisman', '爆符', [
    ['爆炸范围 **+{area}%**，伤害 **+{dmg}%**', ['area', 0.18], ['dmg', 0.08]]
  ]);
  B('boom10', '地裂', '裂', '术法', 'rare', 'talisman', '爆符', [
    ['爆炸范围 **+{area}%**，减速光环 **{slowAura}%**', ['area', 0.1], ['slowAura', 0.1]],
    ['爆炸范围 **+{area}%**', ['area', 0.1]],
    ['{cap}爆炸减速目标', ['flag', 'capExplodeSlow']]
  ]);

  /* ---------- 符修 · 冰符（10） ---------- */
  B('ice01', '寒霜', '寒', '术法', 'common', 'talisman', '冰符', [
    ['减速 **+{frost}%**', ['frost', 0.15]],
    ['减速 **+{frost}%**', ['frost', 0.3]],
    ['{cap}冰爆冻结目标', ['flag', 'capFrostFreeze']]
  ]);
  B('ice02', '冰甲', '甲', '体魄', 'common', 'talisman', '冰符', [
    ['护盾 **+{shield}**，减速 **+{frost}%**', ['shield', 10], ['frost', 0.1]],
    ['护盾 **+{shield}**', ['shield', 10]],
    ['{cap}护盾破碎释放冰环', ['flag', 'capShieldFrost']]
  ]);
  B('ice03', '霜刃', '刃', '攻伐', 'rare', 'talisman', '冰符', [
    ['减速 **+{frost}%**，伤害 **+{dmg}%**', ['frost', 0.2], ['dmg', 0.04]],
    ['减速 **+{frost}%**', ['frost', 0.4]],
    ['{cap}冰冻目标受伤 **+{=20}%**', ['flag', 'capFrostDamage']]
  ]);
  B('ice04', '冰封', '封', '术法', 'rare', 'talisman', '冰符', [
    ['攻击有 **{frostNova}%** 几率引发冰爆', ['frostNova', 0.12]],
    ['冰爆几率 **+{frostNova:op}%**', ['frostNova', 0.12]],
    ['{cap}冰环范围 **+{=50}%**', ['flag', 'capFrostNovaBoost']]
  ]);
  B('ice05', '雪落', '雪', '术法', 'common', 'talisman', '冰符', [
    ['减速 **+{frost}%**，爆炸范围 **+{area}%**', ['frost', 0.1], ['area', 0.06]],
    ['减速 **+{frost}%**', ['frost', 0.2]],
    ['{cap}每 {=20} 秒降下暴雪', ['flag', 'capBlizzard']]
  ]);
  B('ice06', '寒心', '心', '体魄', 'common', 'talisman', '冰符', [
    ['减速 **+{frost}%**，气血 **+{hp}**', ['frost', 0.1], ['hp', 8]],
    ['减速 **+{frost}%**', ['frost', 0.2]],
    ['{cap}冰冻妖物死亡回复气血', ['flag', 'capFrostHeal']]
  ]);
  B('ice07', '霜甲', '霜', '体魄', 'rare', 'talisman', '冰符', [
    ['护盾 **+{shield}**，减速 **+{frost}%**', ['shield', 14], ['frost', 0.1]],
    ['护盾 **+{shield}**', ['shield', 14]],
    ['{cap}受击冰冻攻击者', ['flag', 'capFrostThorns']]
  ]);
  B('ice08', '冰狱', '狱', '术法', 'rare', 'talisman', '冰符', [
    ['冰爆几率 **+{frostNova}%**，范围 **+{area}%**', ['frostNova', 0.1], ['area', 0.08]],
    ['冰爆几率 **+{frostNova:op}%**', ['frostNova', 0.1]],
    ['{cap}冰爆留下持续冰狱', ['flag', 'capFrostField']]
  ]);
  B('ice09', '玄冰', '玄', '术法', 'epic', 'talisman', '冰符', [
    ['减速 **+{frost}%**，爆炸范围 **+{area}%**', ['frost', 0.3], ['area', 0.12]]
  ]);
  B('ice10', '凝霜', '凝', '身法', 'common', 'talisman', '冰符', [
    ['减速 **+{frost}%**，移速 **+{speed}%**', ['frost', 0.12], ['speed', 0.03]],
    ['减速 **+{frost}%**', ['frost', 0.24]],
    ['{cap}冰冻目标移速归零', ['flag', 'capFrostStop']]
  ]);

  /* ---------- 符修 · 符阵（10） ---------- */
  B('area', '符阵扩张', '阵', '术法', 'rare', 'talisman', '符阵', [
    ['符箓爆炸范围 **+{area}%**', ['area', 0.24]],
    ['符箓爆炸范围 **+{area}%**', ['area', 0.24]],
    ['{cap}爆炸留下符阵', ['flag', 'capFormationField']]
  ]);
  B('form01', '聚灵阵', '聚', '功能', 'common', 'talisman', '符阵', [
    ['每 **{formation}** 秒布下聚灵阵', ['formation', 8]],
    ['符阵间隔缩短', ['formation', 7]],
    ['{cap}符阵回复气血', ['flag', 'capFormationHeal']]
  ]);
  B('form02', '困阵', '困', '术法', 'common', 'talisman', '符阵', [
    ['每 **{formation}** 秒布下困阵，减速 **{slowAura}%**', ['formation', 8], ['slowAura', 0.1]],
    ['符阵间隔缩短', ['formation', 7]],
    ['{cap}符阵大幅减速', ['flag', 'capFormationSlow']]
  ]);
  B('form03', '杀阵', '杀', '攻伐', 'rare', 'talisman', '符阵', [
    ['每 **{formation}** 秒布下杀阵，伤害 **+{dmg}%**', ['formation', 8], ['dmg', 0.04]],
    ['符阵间隔缩短', ['formation', 7]],
    ['{cap}符阵伤害 **+{=50}%**', ['flag', 'capFormationDamage']]
  ]);
  B('form04', '雷阵', '雷', '术法', 'rare', 'talisman', '符阵', [
    ['每 **{formation}** 秒布下雷阵，连锁 **+{chain}**', ['formation', 8], ['chain', 1]],
    ['符阵间隔缩短', ['formation', 7]],
    ['{cap}符阵引落天雷', ['flag', 'capFormationChain']]
  ]);
  B('form05', '火阵', '火', '术法', 'common', 'talisman', '符阵', [
    ['每 **{formation}** 秒布下火阵，点燃 **+{burn}%**', ['formation', 8], ['burn', 0.08]],
    ['符阵间隔缩短', ['formation', 7]],
    ['{cap}符阵点燃目标', ['flag', 'capFormationBurn']]
  ]);
  B('form06', '冰阵', '冰', '术法', 'common', 'talisman', '符阵', [
    ['每 **{formation}** 秒布下冰阵，减速 **+{frost}%**', ['formation', 8], ['frost', 0.1]],
    ['符阵间隔缩短', ['formation', 7]],
    ['{cap}符阵冻结目标', ['flag', 'capFormationFreeze']]
  ]);
  B('form07', '护阵', '护', '体魄', 'rare', 'talisman', '符阵', [
    ['每 **{formation}** 秒布下护阵，护盾 **+{shield}**', ['formation', 8], ['shield', 10]],
    ['符阵间隔缩短', ['formation', 7]],
    ['{cap}符阵提供护盾', ['flag', 'capFormationShield']]
  ]);
  B('form08', '万阵', '万', '术法', 'epic', 'talisman', '符阵', [
    ['每 **{formation}** 秒布下符阵，范围 **+{area}%**', ['formation', 6], ['area', 0.1]]
  ]);
  B('form09', '阵心', '心', '功法', 'rare', 'talisman', '符阵', [
    ['每 **{formation}** 秒布下符阵，功法冷却 **-{skillCd}%**', ['formation', 8], ['skillCd', 0.04]],
    ['符阵间隔缩短', ['formation', 7]],
    ['{cap}符阵爆炸', ['flag', 'capFormationExplode']]
  ]);

  /* ---------- 符修 · 脉内通用（10） ---------- */
  B('taliGen01', '符心', '心', '攻伐', 'common', 'talisman', '', [
    ['伤害 **+{dmg}%**，爆炸范围 **+{area}%**', ['dmg', 0.05], ['area', 0.05]],
    ['伤害 **+{dmg}%**', ['dmg', 0.05]],
    ['{cap}符修伤害 **+{=10}%**', ['flag', 'capTalismanMastery']]
  ]);
  B('taliGen02', '符骨', '骨', '体魄', 'common', 'talisman', '', [
    ['气血 **+{hp}**，护盾 **+{shield}**', ['hp', 10], ['shield', 8]],
    ['气血 **+{hp}**', ['hp', 10]],
    ['{cap}符修护盾 **+{=20}**', ['flag', 'capTalismanShield']]
  ]);
  B('taliGen03', '符步', '步', '身法', 'common', 'talisman', '', [
    ['移速 **+{speed}%**，闪避冷却 **-{dashCd}%**', ['speed', 0.04], ['dashCd', 0.04]],
    ['移速 **+{speed}%**', ['speed', 0.04]],
    ['{cap}闪避后符箓伤害 **+{=30}%**', ['flag', 'capTalismanDash']]
  ]);
  B('taliGen04', '符意', '意', '攻伐', 'rare', 'talisman', '', [
    ['爆炸范围 **+{area}%**', ['area', 0.07]],
    ['爆炸范围 **+{area}%**', ['area', 0.07]],
    ['{cap}击杀叠加符意', ['flag', 'capTalismanKillStack']]
  ]);
  B('taliGen05', '符胆', '胆', '心法', 'common', 'talisman', '', [
    ['暴击率 **+{crit}%**，气血 **+{hp}**', ['crit', 0.03], ['hp', 8]],
    ['暴击率 **+{crit}%**', ['crit', 0.03]],
    ['{cap}低血时爆炸范围 **+{=30}%**', ['flag', 'capTalismanLowArea']]
  ]);
  B('taliGen06', '符律', '律', '身法', 'rare', 'talisman', '', [
    ['出招间隔 **-{atkSpd}%**', ['atkSpd', 0.05]],
    ['出招间隔 **-{atkSpd}%**', ['atkSpd', 0.05]],
    ['{cap}连续攻击逐渐加速', ['flag', 'capTalismanRamp']]
  ]);
  B('taliGen07', '符罡', '罡', '体魄', 'common', 'talisman', '', [
    ['护盾 **+{shield}**，伤害 **+{dmg}%**', ['shield', 10], ['dmg', 0.03]],
    ['护盾 **+{shield}**', ['shield', 10]],
    ['{cap}有护盾时爆炸伤害 **+{=15}%**', ['flag', 'capTalismanShieldDamage']]
  ]);
  B('taliGen08', '符魄', '魄', '体魄', 'rare', 'talisman', '', [
    ['吸血 **+{lifesteal}%**，爆炸范围 **+{area}%**', ['lifesteal', 0.01], ['area', 0.04]],
    ['吸血 **+{lifesteal}%**', ['lifesteal', 0.01]],
    ['{cap}击杀回复符能', ['flag', 'capTalismanKillHeal']]
  ]);
  B('taliGen09', '符道', '道', '术法', 'epic', 'talisman', '', [
    ['爆炸范围 **+{area}%**，功法冷却 **-{skillCd}%**', ['area', 0.12], ['skillCd', 0.08]]
  ]);
  B('taliGen10', '符劫', '劫', '功法', 'rare', 'talisman', '', [
    ['伤害 **+{dmg}%**，功法冷却 **-{skillCd}%**', ['dmg', 0.06], ['skillCd', 0.04]],
    ['伤害 **+{dmg}%**', ['dmg', 0.06]],
    ['{cap}释放功法后符箓强化', ['flag', 'capTalismanSkill']]
  ]);

  /* ---------- 雷修 · 雷链（10） ---------- */
  B('chain01', '连锁', '锁', '术法', 'common', 'thunder', '雷链', [
    ['连锁天雷 **+{chain}**', ['chain', 1]],
    ['连锁天雷 **+{chain:op}**', ['chain', 1]],
    ['{cap}连锁目标 **+{chainJumps}**', ['chainJumps', 2]]
  ]);
  B('chain02', '导电', '导', '术法', 'common', 'thunder', '雷链', [
    ['连锁伤害 **+{chainDamage}%**', ['chainDamage', 0.15]],
    ['连锁伤害 **+{chainDamage}%**', ['chainDamage', 0.15]],
    ['{cap}连锁伤害 **+{=50}%**', ['flag', 'capChainDamage']]
  ]);
  B('chain03', '雷缚', '缚', '术法', 'rare', 'thunder', '雷链', [
    ['连锁 **+{chain}**，连锁伤害 **+{chainDamage}%**', ['chain', 1], ['chainDamage', 0.1]],
    ['连锁 **+{chain:op}**', ['chain', 1]],
    ['{cap}连锁天雷眩晕目标', ['flag', 'capChainStun']]
  ]);
  B('chain04', '引雷', '引', '攻伐', 'common', 'thunder', '雷链', [
    ['连锁 **+{chain}**，伤害 **+{dmg}%**', ['chain', 1], ['dmg', 0.03]],
    ['连锁 **+{chain:op}**', ['chain', 1]],
    ['{cap}连锁天雷可以暴击', ['flag', 'capChainCrit']]
  ]);
  B('chain05', '雷网', '网', '术法', 'rare', 'thunder', '雷链', [
    ['连锁 **+{chain}**，范围 **+{area}%**', ['chain', 1], ['area', 0.06]],
    ['连锁 **+{chain:op}**', ['chain', 1]],
    ['{cap}连锁范围 **+{=40}%**', ['flag', 'capChainArea']]
  ]);
  B('chain06', '雷印', '印', '功法', 'common', 'thunder', '雷链', [
    ['连锁 **+{chain}**，功法冷却 **-{skillCd}%**', ['chain', 1], ['skillCd', 0.03]],
    ['连锁 **+{chain:op}**', ['chain', 1]],
    ['{cap}连锁击杀减少冷却', ['flag', 'capChainCd']]
  ]);
  B('chain07', '雷噬', '噬', '体魄', 'rare', 'thunder', '雷链', [
    ['连锁 **+{chain}**，吸血 **+{lifesteal}%**', ['chain', 1], ['lifesteal', 0.01]],
    ['连锁 **+{chain:op}**', ['chain', 1]],
    ['{cap}连锁命中回复气血', ['flag', 'capChainHeal']]
  ]);
  B('chain08', '雷爆', '爆', '术法', 'common', 'thunder', '雷链', [
    ['连锁 **+{chain}**，爆炸几率 **+{explode}%**', ['chain', 1], ['explode', 0.06]],
    ['连锁 **+{chain:op}**', ['chain', 1]],
    ['{cap}连锁目标爆炸', ['flag', 'capChainExplode']]
  ]);
  B('chain09', '天罚', '罚', '术法', 'epic', 'thunder', '雷链', [
    ['连锁 **+{chain}**，连锁伤害 **+{chainDamage}%**', ['chain', 2], ['chainDamage', 0.2]]
  ]);
  B('chain10', '雷劫', '劫', '攻伐', 'rare', 'thunder', '雷链', [
    ['连锁 **+{chain}**，伤害 **+{dmg}%**', ['chain', 1], ['dmg', 0.05]],
    ['连锁 **+{chain:op}**', ['chain', 1]],
    ['{cap}连锁击杀刷新闪避', ['flag', 'capChainKillCd']]
  ]);

  /* ---------- 雷修 · 雷暴（10） ---------- */
  B('thundercrit', '惊雷落印', '霆', '功法', 'epic', 'thunder', '雷暴', [
    ['暴击时召来一道 **天雷** 惩击目标', ['critThunder']]
  ]);
  B('storm01', '雷云', '云', '术法', 'common', 'thunder', '雷暴', [
    ['攻击有 **{storm}%** 几率引发雷暴', ['storm', 0.08]],
    ['雷暴几率 **+{storm:op}%**', ['storm', 0.08]],
    ['{cap}雷暴范围 **+{=30}%**', ['flag', 'capStormArea']]
  ]);
  B('storm02', '落雷', '落', '术法', 'common', 'thunder', '雷暴', [
    ['雷暴几率 **+{storm}%**，伤害 **+{dmg}%**', ['storm', 0.08], ['dmg', 0.03]],
    ['雷暴几率 **+{storm:op}%**', ['storm', 0.08]],
    ['{cap}落雷眩晕目标', ['flag', 'capStormStun']]
  ]);
  B('storm03', '雷暴', '暴', '术法', 'rare', 'thunder', '雷暴', [
    ['雷暴几率 **+{storm}%**', ['storm', 0.1]],
    ['雷暴几率 **+{storm}%**', ['storm', 0.1]],
    ['{cap}雷暴可以连锁', ['flag', 'capStormChain']]
  ]);
  B('storm04', '天雷', '天', '攻伐', 'common', 'thunder', '雷暴', [
    ['雷暴几率 **+{storm}%**，暴击率 **+{crit}%**', ['storm', 0.08], ['crit', 0.02]],
    ['雷暴几率 **+{storm:op}%**', ['storm', 0.08]],
    ['{cap}雷暴可以暴击', ['flag', 'capStormCrit']]
  ]);
  B('storm05', '雷池', '池', '术法', 'rare', 'thunder', '雷暴', [
    ['雷暴几率 **+{storm}%**，范围 **+{area}%**', ['storm', 0.1], ['area', 0.06]],
    ['雷暴几率 **+{storm:op}%**', ['storm', 0.1]],
    ['{cap}雷暴留下雷池', ['flag', 'capStormField']]
  ]);
  B('storm06', '雷罚', '罚', '功法', 'common', 'thunder', '雷暴', [
    ['雷暴几率 **+{storm}%**，功法伤害 **+{skillDmg}%**', ['storm', 0.08], ['skillDmg', 0.05]],
    ['雷暴几率 **+{storm:op}%**', ['storm', 0.08]],
    ['{cap}雷罚伤害 **+{=50}%**', ['flag', 'capStormDamage']]
  ]);
  B('storm07', '雷音', '音', '身法', 'rare', 'thunder', '雷暴', [
    ['雷暴几率 **+{storm}%**，移速 **+{speed}%**', ['storm', 0.1], ['speed', 0.03]],
    ['雷暴几率 **+{storm:op}%**', ['storm', 0.1]],
    ['{cap}雷音击退目标', ['flag', 'capStormKnock']]
  ]);
  B('storm08', '九霄', '霄', '术法', 'epic', 'thunder', '雷暴', [
    ['雷暴几率 **+{storm}%**，范围 **+{area}%**', ['storm', 0.2], ['area', 0.1]]
  ]);
  B('storm09', '雷劫', '劫', '术法', 'common', 'thunder', '雷暴', [
    ['雷暴几率 **+{storm}%**，连锁 **+{chain}**', ['storm', 0.08], ['chain', 1]],
    ['雷暴几率 **+{storm:op}%**', ['storm', 0.08]],
    ['{cap}雷劫引落连锁天雷', ['flag', 'capStormChainLightning']]
  ]);

  /* ---------- 雷修 · 雷体（10） ---------- */
  B('body01', '雷身', '身', '体魄', 'common', 'thunder', '雷体', [
    ['减伤 **+{thunderBody}%**，气血 **+{hp}**', ['thunderBody', 0.03], ['hp', 8]],
    ['减伤 **+{thunderBody}%**', ['thunderBody', 0.03]],
    ['{cap}受击反弹雷伤', ['flag', 'capThunderThorns']]
  ]);
  B('body02', '雷骨', '骨', '体魄', 'common', 'thunder', '雷体', [
    ['气血 **+{hp}**，减伤 **+{thunderBody}%**', ['hp', 10], ['thunderBody', 0.02]],
    ['气血 **+{hp}**', ['hp', 10]],
    ['{cap}护盾上限 **+{=20}**，立即获得 **{=20}** 护盾', ['flag', 'capThunderShield']]
  ]);
  B('body03', '雷血', '血', '体魄', 'rare', 'thunder', '雷体', [
    ['吸血 **+{lifesteal}%**，减伤 **+{thunderBody}%**', ['lifesteal', 0.01], ['thunderBody', 0.03]],
    ['吸血 **+{lifesteal}%**', ['lifesteal', 0.01]],
    ['{cap}雷体吸血 **+{=3}%**', ['flag', 'capThunderLeech']]
  ]);
  B('body04', '雷步', '步', '身法', 'common', 'thunder', '雷体', [
    ['移速 **+{speed}%**，减伤 **+{thunderBody}%**', ['speed', 0.04], ['thunderBody', 0.02]],
    ['移速 **+{speed}%**', ['speed', 0.04]],
    ['{cap}雷体闪避', ['flag', 'capThunderDash']]
  ]);
  B('body05', '雷心', '心', '体魄', 'rare', 'thunder', '雷体', [
    ['减伤 **+{thunderBody}%**，每秒回复 **+{regen}**', ['thunderBody', 0.04], ['regen', 0.2]],
    ['减伤 **+{thunderBody}%**', ['thunderBody', 0.04]],
    ['{cap}雷体持续回血', ['flag', 'capThunderRegen']]
  ]);
  B('body06', '雷甲', '甲', '体魄', 'common', 'thunder', '雷体', [
    ['护盾 **+{shield}**，减伤 **+{thunderBody}%**', ['shield', 10], ['thunderBody', 0.02]],
    ['护盾 **+{shield}**', ['shield', 10]],
    ['{cap}护盾破碎释放雷爆', ['flag', 'capThunderShieldBurst']]
  ]);
  B('body07', '雷魂', '魂', '功法', 'rare', 'thunder', '雷体', [
    ['减伤 **+{thunderBody}%**，功法冷却 **-{skillCd}%**', ['thunderBody', 0.04], ['skillCd', 0.04]],
    ['减伤 **+{thunderBody}%**', ['thunderBody', 0.04]],
    ['{cap}雷魂减伤 **+{=10}%**', ['flag', 'capThunderReduction']]
  ]);
  B('body08', '雷魄', '魄', '体魄', 'common', 'thunder', '雷体', [
    ['气血 **+{hp}**，减伤 **+{thunderBody}%**', ['hp', 12], ['thunderBody', 0.02]],
    ['气血 **+{hp}**', ['hp', 12]],
    ['{cap}雷魄护体', ['flag', 'capThunderGuard']]
  ]);
  B('body09', '雷劫体', '劫', '体魄', 'epic', 'thunder', '雷体', [
    ['减伤 **+{thunderBody}%**，气血 **+{hp}**', ['thunderBody', 0.08], ['hp', 20]]
  ]);
  B('body10', '雷罡', '罡', '体魄', 'rare', 'thunder', '雷体', [
    ['护盾 **+{shield}**，反伤 **+{thorns}**', ['shield', 12], ['thorns', 2]],
    ['护盾 **+{shield}**', ['shield', 12]],
    ['{cap}雷罡反伤', ['flag', 'capThorns']]
  ]);

  /* ---------- 雷修 · 脉内通用（10） ---------- */
  B('thunGen01', '雷心', '心', '攻伐', 'common', 'thunder', '', [
    ['伤害 **+{dmg}%**，连锁 **+{chain}**', ['dmg', 0.05], ['chain', 1]],
    ['伤害 **+{dmg}%**', ['dmg', 0.05]],
    ['{cap}雷修伤害 **+{=10}%**', ['flag', 'capThunderMastery']]
  ]);
  B('thunGen02', '雷骨', '骨', '体魄', 'common', 'thunder', '', [
    ['气血 **+{hp}**，护盾 **+{shield}**', ['hp', 10], ['shield', 8]],
    ['气血 **+{hp}**', ['hp', 10]],
    ['{cap}雷修护盾 **+{=20}**', ['flag', 'capThunderShieldBoost']]
  ]);
  B('thunGen03', '雷步', '步', '身法', 'common', 'thunder', '', [
    ['移速 **+{speed}%**，闪避冷却 **-{dashCd}%**', ['speed', 0.04], ['dashCd', 0.04]],
    ['移速 **+{speed}%**', ['speed', 0.04]],
    ['{cap}闪避后引落雷击', ['flag', 'capThunderDashStrike']]
  ]);
  B('thunGen04', '雷意', '意', '攻伐', 'rare', 'thunder', '', [
    ['连锁 **+{chain}**，伤害 **+{dmg}%**', ['chain', 1], ['dmg', 0.03]],
    ['连锁 **+{chain:op}**', ['chain', 1]],
    ['{cap}击杀叠加雷意', ['flag', 'capThunderKillStack']]
  ]);
  B('thunGen05', '雷胆', '胆', '心法', 'common', 'thunder', '', [
    ['暴击率 **+{crit}%**，气血 **+{hp}**', ['crit', 0.03], ['hp', 8]],
    ['暴击率 **+{crit}%**', ['crit', 0.03]],
    ['{cap}低血时雷暴几率 **+{=20}%**', ['flag', 'capThunderLowStorm']]
  ]);
  B('thunGen06', '雷律', '律', '身法', 'rare', 'thunder', '', [
    ['出招间隔 **-{atkSpd}%**', ['atkSpd', 0.05]],
    ['出招间隔 **-{atkSpd}%**', ['atkSpd', 0.05]],
    ['{cap}连续攻击逐渐加速', ['flag', 'capThunderRamp']]
  ]);
  B('thunGen07', '雷罡', '罡', '体魄', 'common', 'thunder', '', [
    ['护盾 **+{shield}**，伤害 **+{dmg}%**', ['shield', 10], ['dmg', 0.03]],
    ['护盾 **+{shield}**', ['shield', 10]],
    ['{cap}有护盾时雷伤 **+{=15}%**', ['flag', 'capThunderShieldDamage']]
  ]);
  B('thunGen08', '雷魄', '魄', '体魄', 'rare', 'thunder', '', [
    ['吸血 **+{lifesteal}%**，连锁 **+{chain}**', ['lifesteal', 0.01], ['chain', 1]],
    ['吸血 **+{lifesteal}%**', ['lifesteal', 0.01]],
    ['{cap}击杀回复雷能', ['flag', 'capThunderKillHeal']]
  ]);
  B('thunGen09', '雷道', '道', '功法', 'epic', 'thunder', '', [
    ['伤害 **+{dmg}%**，功法冷却 **-{skillCd}%**', ['dmg', 0.1], ['skillCd', 0.1]]
  ]);
  B('thunGen10', '雷劫', '劫', '功法', 'rare', 'thunder', '', [
    ['伤害 **+{dmg}%**，功法冷却 **-{skillCd}%**', ['dmg', 0.06], ['skillCd', 0.04]],
    ['伤害 **+{dmg}%**', ['dmg', 0.06]],
    ['{cap}释放功法后雷暴强化', ['flag', 'capThunderSkill']]
  ]);

  /* ======================================================================
     体修（磐岳宗）专属机缘（40 条）：3 支脉 × 10 + 10 条脉内通用。
     四个小节分别由任务单 02–05 填充；每个任务单只改自己小节内，避免并行合入冲突。
     ====================================================================== */

  /* ---------- 体修 · 崩拳（10） ---------- */
  // 崩拳：近战直伤与连击——伤害、暴击、攻速、重拳、破防、连续命中。
  B('beng01', '寸劲', '寸', '攻伐', 'common', 'body', '崩拳', [
    ['伤害 **+{dmg}%**', ['dmg', 0.10]],
    ['伤害 **+{dmg}%**', ['dmg', 0.10]],
    ['{cap}每第 {=4} 次命中造成双倍伤害', ['flag', 'capFourthDouble']]
  ]);
  B('beng02', '疾拳', '疾', '身法', 'common', 'body', '崩拳', [
    ['出招间隔 **-{atkSpd}%**', ['atkSpd', 0.05]],
    ['出招间隔 **-{atkSpd}%**', ['atkSpd', 0.05]],
    ['{cap}每第 {=6} 次攻击额外出手一次', ['flag', 'capDoubleStrike']]
  ]);
  B('beng03', '破甲拳', '破', '攻伐', 'common', 'body', '崩拳', [
    ['伤害 **+{dmg}%**', ['dmg', 0.08]],
    ['暴击率 **+{crit}%**', ['crit', 0.03]],
    ['{cap}拳掌破防：无视妖物护盾与减伤', ['flag', 'capBodyPierce']]
  ]);
  B('beng04', '暴拳', '暴', '心法', 'common', 'body', '崩拳', [
    ['暴击率 **+{crit}%**，暴击伤害 **+{critDmg}%**', ['crit', 0.03], ['critDmg', 0.10]],
    ['暴击率 **+{crit}%**', ['crit', 0.03]],
    ['{cap}连续暴击伤害递增', ['flag', 'capCritRamp']]
  ]);
  B('beng05', '血勇', '勇', '体魄', 'common', 'body', '崩拳', [
    ['暴击率 **+{crit}%**', ['crit', 0.03]],
    ['暴击伤害 **+{critDmg}%**', ['critDmg', 0.12]],
    ['{cap}暴击额外回复 {=2}% 最大气血', ['flag', 'capCritHeal']]
  ]);
  B('beng06', '碎甲', '碎', '攻伐', 'rare', 'body', '崩拳', [
    ['对气血低于 {=30}% 的妖物伤害 **+{execute}%**', ['execute', 0.15]],
    ['暴击率 **+{crit}%**', ['crit', 0.04]],
    ['{cap}对精英与首领伤害 **+{=20}%**', ['flag', 'capBossDamage']]
  ]);
  B('beng07', '先手拳', '先', '攻伐', 'rare', 'body', '崩拳', [
    ['对满血妖物伤害 **+{fullHp}%**', ['fullHp', 0.15]],
    ['暴击伤害 **+{critDmg}%**', ['critDmg', 0.18]],
    ['{cap}满血妖物首击必定暴击', ['flag', 'capFirstCrit']]
  ]);
  B('beng08', '连环崩', '连', '身法', 'rare', 'body', '崩拳', [
    ['每次出拳额外追加 **{extraShots}** 拳', ['extraShots', 1]],
    ['出招间隔 **-{atkSpd}%**', ['atkSpd', 0.06]],
    ['{cap}暴击时获得 {=1} 点护盾', ['flag', 'capCritShield']]
  ]);
  B('beng09', '崩山劲', '山', '功法', 'rare', 'body', '崩拳', [
    ['功法伤害 **+{skillDmg}%**', ['skillDmg', 0.12]],
    ['功法冷却 **-{skillCd}%**', ['skillCd', 0.05]],
    ['{cap}功法暴击率 **+{=15}%**', ['flag', 'capSkillCrit']]
  ]);
  B('beng10', '崩岳拳', '岳', '攻伐', 'epic', 'body', '崩拳', [
    ['每第 {=5} 次命中引发崩拳震波，对周围妖物造成 **{=80}%** 拳掌伤害', ['flag', 'capBodyQuake']]
  ]);

  // ----------------------------------------------------------------------
  // ----------------------------------------------------------------------
  // ----------------------------------------------------------------------

  /* ---------- 体修 · 罡气（10） ---------- */
  B('gang01', '纳罡', '纳', '体魄', 'common', 'body', '罡气', [
    ['护盾 **+{shield}**，护盾恢复 **+{shieldRegen}/s**', ['shield', 8], ['shieldRegen', 1]],
    ['护盾 **+{shield:op}**，护盾恢复 **+{shieldRegen:op}/s**', ['shield', 8], ['shieldRegen', 1]],
    ['{cap}护盾上限 **+{=20}%**', ['flag', 'capShieldBoost']]
  ]);
  B('gang02', '铁衣', '衣', '体魄', 'common', 'body', '罡气', [
    ['气血 **+{hp}**，减伤 **+{thunderBody}%**', ['hp', 12], ['thunderBody', 0.03]],
    ['气血 **+{hp}**，减伤 **+{thunderBody}%**', ['hp', 12], ['thunderBody', 0.03]],
    ['{cap}低血时减伤 **{=20}%**', ['flag', 'capLowReduction']]
  ]);
  B('gang03', '回气', '回', '体魄', 'common', 'body', '罡气', [
    ['击杀获得 **{shieldOnKill}** 点护盾，护盾恢复 **+{shieldRegen}/s**', ['shieldOnKill', 2], ['shieldRegen', 1]],
    ['击杀获得 **{shieldOnKill:op}** 点护盾，护盾恢复 **+{shieldRegen:op}/s**', ['shieldOnKill', 2], ['shieldRegen', 1]],
    ['{cap}护盾破碎时震开四周', ['flag', 'capShieldBurst']]
  ]);
  B('gang04', '反震', '震', '体魄', 'common', 'body', '罡气', [
    ['护盾 **+{shield}**，气血 **+{hp}**', ['shield', 8], ['hp', 10]],
    ['护盾 **+{shield:op}**，气血 **+{hp:op}**', ['shield', 8], ['hp', 10]],
    ['{cap}受击反弹伤害，反伤 **+{thorns}**', ['flag', 'capThorns'], ['thorns', 4]]
  ]);
  B('gang05', '凝罡', '凝', '心法', 'common', 'body', '罡气', [
    ['护盾 **+{shield}**，暴击率 **+{crit}%**', ['shield', 6], ['crit', 0.02]],
    ['护盾 **+{shield:op}**，暴击率 **+{crit:op}%**', ['shield', 6], ['crit', 0.02]],
    ['{cap}暴击时获得 **{=1}** 点护盾', ['flag', 'capCritShield']]
  ]);
  B('gang06', '回锋', '锋', '攻伐', 'rare', 'body', '罡气', [
    ['伤害 **+{dmg}%**，护盾 **+{shield}**', ['dmg', 0.05], ['shield', 8]],
    ['伤害 **+{dmg}%**，护盾 **+{shield:op}**', ['dmg', 0.05], ['shield', 8]],
    ['{cap}有护盾时伤害 **+{=15}%**', ['flag', 'capGangqiShieldDamage']]
  ]);
  B('gang07', '磐石体', '磐', '体魄', 'rare', 'body', '罡气', [
    ['减伤 **+{thunderBody}%**，气血 **+{hp}**', ['thunderBody', 0.04], ['hp', 20]],
    ['减伤 **+{thunderBody}%**，气血 **+{hp}**', ['thunderBody', 0.04], ['hp', 20]],
    ['{cap}护盾破碎免疫 **{=1}** 秒', ['flag', 'capShieldImmune']]
  ]);
  B('gang08', '归元', '元', '体魄', 'rare', 'body', '罡气', [
    ['出拳命中额外获得 **+{punchShield}** 点罡气', ['punchShield', 1]],
    ['出拳命中额外获得 **+{punchShield}** 点罡气', ['punchShield', 1]],
    ['{cap}气血低于 **{=30}%** 时获得 **{=30}** 护盾', ['flag', 'capLowShield']]
  ]);
  B('gang09', '罡涌', '涌', '功法', 'rare', 'body', '罡气', [
    ['功法冷却 **-{skillCd}%**，护盾 **+{shield}**', ['skillCd', 0.06], ['shield', 10]],
    ['功法冷却 **-{skillCd}%**，护盾 **+{shield}**', ['skillCd', 0.06], ['shield', 10]],
    ['{cap}释放功法获得护盾', ['flag', 'capSkillShield']]
  ]);
  B('gang10', '金钟反震', '钟', '体魄', 'epic', 'body', '罡气', [
    ['护盾 **+{shield}**，反伤 **+{thorns}**；护盾吸收伤害时震开四周妖物', ['shield', 24], ['thorns', 3], ['flag', 'capGangqiReflect']]
  ]);

  // ----------------------------------------------------------------------
  // ----------------------------------------------------------------------
  // ----------------------------------------------------------------------

  /* ---------- 体修 · 震地（10） ---------- */
  B('quake01', '震山步', '山', '攻伐', 'common', 'body', '震地', [
    ['拳掌与震地冲击范围 **+{area}%**', ['area', 0.1]],
    ['拳掌与震地冲击范围 **+{area}%**', ['area', 0.1]],
    ['{cap}每第 {=4} 次出拳追加一道震波', ['flag', 'capQuakeWave']]
  ]);
  B('quake02', '震岳势', '岳', '术法', 'common', 'body', '震地', [
    ['震击使妖物减速 **+{frost}%**', ['frost', 0.1]],
    ['震击使妖物减速 **+{frost}%**', ['frost', 0.2]],
    ['{cap}拳掌命中使妖物短暂眩晕', ['flag', 'capQuakePunchStun']]
  ]);
  B('quake03', '撼地拳', '撼', '攻伐', 'common', 'body', '震地', [
    ['伤害 **+{dmg}%**', ['dmg', 0.05]],
    ['伤害 **+{dmg}%**', ['dmg', 0.05]],
    ['{cap}被击退的妖物短暂眩晕', ['flag', 'capQuakeKnockStun']]
  ]);
  B('quake04', '震步', '步', '身法', 'common', 'body', '震地', [
    ['出招间隔 **-{atkSpd}%**', ['atkSpd', 0.05]],
    ['出招间隔 **-{atkSpd}%**，移速 **+{speed}%**', ['atkSpd', 0.05], ['speed', 0.03]],
    ['{cap}闪避结束时震退周围妖物', ['flag', 'capQuakeDash']]
  ]);
  B('quake05', '裂地劲', '裂', '术法', 'common', 'body', '震地', [
    ['功法伤害 **+{skillDmg}%**', ['skillDmg', 0.08]],
    ['功法伤害 **+{skillDmg}%**', ['skillDmg', 0.08]],
    ['{cap}磐石镇岳留下余震', ['flag', 'capQuakeAftershock']]
  ]);
  B('quake06', '山崩', '崩', '攻伐', 'rare', 'body', '震地', [
    ['震地冲击范围 **+{area}%**，伤害 **+{dmg}%**', ['area', 0.1], ['dmg', 0.05]],
    ['震地冲击范围 **+{area}%**，伤害 **+{dmg}%**，暴击率 **+{crit}%**', ['area', 0.1], ['dmg', 0.05], ['crit', 0.03]],
    ['{cap}对眩晕或减速的妖物伤害 **+{=30}%**', ['flag', 'capQuakeRend']]
  ]);
  B('quake07', '镇岳', '镇', '功法', 'rare', 'body', '震地', [
    ['磐石镇岳冷却 **-{skillCd}%**，功法伤害 **+{skillDmg}%**', ['skillCd', 0.06], ['skillDmg', 0.06]],
    ['磐石镇岳冷却 **-{skillCd}%**，功法伤害 **+{skillDmg}%**', ['skillCd', 0.06], ['skillDmg', 0.06]],
    ['{cap}磐石镇岳使范围内妖物减速 {=40}%，非首领额外眩晕 {=0.8} 秒', ['flag', 'capQuakeSkillControl']]
  ]);
  B('quake08', '地动', '动', '攻伐', 'rare', 'body', '震地', [
    ['暴击率 **+{crit}%**，暴击伤害 **+{critDmg}%**', ['crit', 0.03], ['critDmg', 0.1]],
    ['暴击率 **+{crit}%**，暴击伤害 **+{critDmg}%**', ['crit', 0.03], ['critDmg', 0.1]],
    ['{cap}暴击时引发小范围震波', ['flag', 'capQuakeCritWave']]
  ]);
  B('quake09', '万壑', '壑', '术法', 'rare', 'body', '震地', [
    ['震地冲击范围 **+{area}%**，减速 **+{frost}%**', ['area', 0.08], ['frost', 0.1]],
    ['震地冲击范围 **+{area}%**，减速 **+{frost}%**', ['area', 0.08], ['frost', 0.2]],
    ['{cap}命中被减速或眩晕的妖物时引发震荡', ['flag', 'capQuakeShatter']]
  ]);
  B('quake10', '天崩地裂', '天', '术法', 'epic', 'body', '震地', [
    ['释放磐石镇岳后 {=6} 秒内，每次出拳引发地裂震波', ['flag', 'capQuakeEruption']]
  ]);

  // ----------------------------------------------------------------------
  // ----------------------------------------------------------------------
  // ----------------------------------------------------------------------

  /* ---------- 体修 · 脉内通用（10） ---------- */
  B('bodyGen01', '体心', '心', '攻伐', 'common', 'body', '', [
    ['伤害 **+{dmg}%**，暴击率 **+{crit}%**', ['dmg', 0.05], ['crit', 0.02]],
    ['伤害 **+{dmg}%**', ['dmg', 0.05]],
    ['{cap}体修伤害 **+{=10}%**', ['flag', 'capBodyMastery']]
  ]);
  B('bodyGen02', '体骨', '骨', '体魄', 'common', 'body', '', [
    ['气血 **+{hp}**，护盾 **+{shield}**', ['hp', 12], ['shield', 8]],
    ['气血 **+{hp}**', ['hp', 12]],
    ['{cap}体修护盾 **+{=20}**', ['flag', 'capBodyShield']]
  ]);
  B('bodyGen03', '体步', '步', '身法', 'common', 'body', '', [
    ['移速 **+{speed}%**，闪避冷却 **-{dashCd}%**', ['speed', 0.04], ['dashCd', 0.04]],
    ['移速 **+{speed}%**', ['speed', 0.04]],
    ['{cap}闪避后体修伤害 **+{=30}%**', ['flag', 'capBodyDash']]
  ]);
  B('bodyGen04', '体意', '意', '攻伐', 'rare', 'body', '', [
    ['伤害 **+{dmg}%**', ['dmg', 0.07]],
    ['伤害 **+{dmg}%**', ['dmg', 0.07]],
    ['{cap}击杀叠加体意（每层伤害 **+{=2}%**，至多 {=10} 层）', ['flag', 'capBodyKillStack']]
  ]);
  B('bodyGen05', '体胆', '胆', '心法', 'common', 'body', '', [
    ['暴击率 **+{crit}%**，气血 **+{hp}**', ['crit', 0.03], ['hp', 8]],
    ['暴击率 **+{crit}%**', ['crit', 0.03]],
    ['{cap}低血时暴击率 **+{=20}%**', ['flag', 'capBodyLowCrit']]
  ]);
  B('bodyGen06', '体律', '律', '身法', 'rare', 'body', '', [
    ['出招间隔 **-{atkSpd}%**', ['atkSpd', 0.05]],
    ['出招间隔 **-{atkSpd}%**', ['atkSpd', 0.05]],
    ['{cap}连续攻击逐渐加速', ['flag', 'capBodyRamp']]
  ]);
  B('bodyGen07', '体罡', '罡', '体魄', 'common', 'body', '', [
    ['护盾 **+{shield}**，伤害 **+{dmg}%**', ['shield', 10], ['dmg', 0.03]],
    ['护盾 **+{shield}**', ['shield', 10]],
    ['{cap}有护盾时体修伤害 **+{=15}%**', ['flag', 'capBodyShieldDamage']]
  ]);
  B('bodyGen08', '体魄', '魄', '体魄', 'rare', 'body', '', [
    ['吸血 **+{lifesteal}%**，伤害 **+{dmg}%**', ['lifesteal', 0.01], ['dmg', 0.04]],
    ['吸血 **+{lifesteal}%**', ['lifesteal', 0.01]],
    ['{cap}击杀回复 **{=1}** 点气血', ['flag', 'capBodyKillHeal']]
  ]);
  B('bodyGen09', '体道', '道', '功法', 'epic', 'body', '', [
    ['伤害 **+{dmg}%**，功法冷却 **-{skillCd}%**', ['dmg', 0.1], ['skillCd', 0.1]]
  ]);
  B('bodyGen10', '体劫', '劫', '功法', 'rare', 'body', '', [
    ['伤害 **+{dmg}%**，功法冷却 **-{skillCd}%**', ['dmg', 0.06], ['skillCd', 0.04]],
    ['伤害 **+{dmg}%**', ['dmg', 0.06]],
    ['{cap}释放功法后体修伤害 **+{=30}%**', ['flag', 'capBodySkill']]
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
    tier1: {
      id: 'tier1', name: '一劫', hp: 1, dmg: 0.85, dao: 1,
      mechanics: { affixBonus: 0, respiteMult: 1, poiseRateMult: 1, softRageAtMult: 1 },
      desc: '标准墨境 · 伤害 -15% · 试炼机制按基准值'
    },
    tier2: {
      id: 'tier2', name: '二劫', hp: 1.2, dmg: 1.2, dao: 1.5,
      mechanics: { affixBonus: 1, respiteMult: 0.75, poiseRateMult: 0.9, softRageAtMult: 0.9 },
      desc: '妖物气血与伤害 +20% · 道行 ×1.5 · 精英词缀 +1 · 清场喘息 ×0.75 · 破势积累 ×0.9 · 战意更早降临'
    },
    tier3: {
      id: 'tier3', name: '三劫', hp: 1.45, dmg: 1.45, dao: 2.2,
      mechanics: { affixBonus: 2, respiteMult: 0.5, poiseRateMult: 0.75, softRageAtMult: 0.8 },
      desc: '妖物气血与伤害 +45% · 道行 ×2.2 · 精英词缀 +2 · 清场喘息 ×0.5 · 破势积累 ×0.75 · 战意大幅提前'
    }
  };
  for (const d of Object.values(DIFFICULTIES)) deepFreeze(d.mechanics);
  const UNLOCKS = {
    starter: {
      id: 'starter',
      name: '传家宝',
      tag: '山门秘藏',
      cost: 25,
      prereq: '无前置条件',
      desc: '开局可从三件传家宝中择一带入。',
      detail: '解锁后每次踏入墨境前，可从三件祖师遗物中择一带入开局。'
    },
    tier2: {
      id: 'tier2',
      name: '二劫',
      tag: '劫数试炼',
      cost: 45,
      prereq: '需先通关一劫（五章道成）',
      desc: '解锁二劫难度，需先通关一次。',
      detail: '妖物气血与伤害 +20%，结算道行收益提升至 1.5 倍；精英潮词缀 +1，清场窗口 ×0.75，破势积累 ×0.9，首领战意更早降临。'
    },
    tier3: {
      id: 'tier3',
      name: '三劫',
      tag: '劫数试炼',
      cost: 90,
      prereq: '需先通关二劫（五章道成）',
      desc: '解锁三劫难度，需先通关二劫。',
      detail: '妖物气血与伤害 +45%，结算道行收益提升至 2.2 倍；精英潮词缀 +2，清场窗口 ×0.5，破势积累 ×0.75，首领战意大幅提前。'
    }
  };

  const CLASS_KEYS = ['sword', 'talisman', 'thunder', 'body'];

  const ACHIEVEMENTS = deepFreeze([
    { id: 'firstRun', name: '初入墨境', glyph: '初', desc: '完成一局试炼（无论道成或道陨）。' },
    { id: 'firstVictory', name: '五章道成', glyph: '成', desc: '首次渡尽五章，道成通关。' },
    { id: 'fourSchools', name: '四脉同证', glyph: '脉', desc: '四脉各自完成一次五章道成。' },
    { id: 'slayer100', name: '百妖斩', glyph: '百', desc: '在任意一局中斩妖达到 100。' },
    { id: 'slayer1000', name: '千妖斩', glyph: '千', desc: '轮回录累计斩妖达到 1000。' },
    { id: 'tombReach', name: '剑冢留痕', glyph: '冢', desc: '任意一局抵达第三章 · 剑冢。' },
    { id: 'tier2Clear', name: '二劫已渡', glyph: '劫', desc: '在二劫难度下完成一次五章道成。' },
    { id: 'fusionFirst', name: '融会贯通', glyph: '融', desc: '在一局中参悟任意一门融合神通。' },
    { id: 'codexCollector', name: '博览群法', glyph: '藏', desc: '道藏收录 60 条机缘或全部 20 件遗物。' }
  ]);
  const ACHIEVEMENT_BY_ID = new Map(ACHIEVEMENTS.map((a) => [a.id, a]));

  const UPGRADE_ID_SET = new Set(UPGRADES.map((u) => u.id));
  const RELIC_ID_SET = new Set(RELICS.map((r) => r.id));
  const FUSION_ID_SET = new Set(FUSIONS.map((f) => f.id));
  const ENEMY_ID_SET = new Set(Object.keys(ENEMY_TYPES));
  const CODEX_DEFS = [
    { kind: 'boons', ids: UPGRADE_ID_SET },
    { kind: 'relics', ids: RELIC_ID_SET },
    { kind: 'enemies', ids: ENEMY_ID_SET },
    { kind: 'fusions', ids: FUSION_ID_SET }
  ];

  const DEFAULT_BEST = { chapter: 1, kills: 0, time: 0 };

  function defaultClassStats() {
    return { runs: 0, clears: 0, victories: 0, bestChapter: 0, bestKills: 0, bestTime: 0 };
  }

  function defaultStats() {
    const byClass = {};
    for (const cls of CLASS_KEYS) byClass[cls] = defaultClassStats();
    return { runs: 0, kills: 0, deaths: 0, victories: 0, time: 0, fusions: 0, byClass };
  }

  function defaultMeta() {
    return {
      saveVersion: SAVE_VERSION,
      dao: 0,
      unlocks: { starter: false, tier2: false, tier3: false },
      difficulty: 'tier1',
      best: { chapter: 1, kills: 0, time: 0 },
      clears: 0,
      victories: 0,
      tier2Victories: 0,
      stats: defaultStats(),
      history: [],
      codex: { boons: [], relics: [], enemies: [], fusions: [] },
      achievements: {}
    };
  }

  const safeCount = (v, max = 1e9) => {
    const n = Number(v);
    return Number.isFinite(n) ? clamp(Math.round(n), 0, max) : 0;
  };
  const safeTime = (v) => {
    const n = Number(v);
    return Number.isFinite(n) ? clamp(n, 0, 1e9) : 0;
  };
  const safeStamp = (v) => {
    const n = Number(v);
    return Number.isFinite(n) && n > 0 ? Math.round(n) : 0;
  };

  function sanitizeClassStats(raw) {
    const out = defaultClassStats();
    if (!raw || typeof raw !== 'object') return out;
    out.runs = safeCount(raw.runs);
    out.clears = safeCount(raw.clears);
    out.victories = safeCount(raw.victories);
    out.bestChapter = safeCount(raw.bestChapter, CHAPTERS.length);
    out.bestKills = safeCount(raw.bestKills);
    out.bestTime = safeTime(raw.bestTime);
    return out;
  }

  function sanitizeStats(raw) {
    const out = defaultStats();
    if (!raw || typeof raw !== 'object') return out;
    out.runs = safeCount(raw.runs);
    out.kills = safeCount(raw.kills);
    out.deaths = safeCount(raw.deaths);
    out.victories = safeCount(raw.victories);
    out.time = safeTime(raw.time);
    out.fusions = safeCount(raw.fusions);
    const byClass = raw.byClass && typeof raw.byClass === 'object' ? raw.byClass : {};
    for (const cls of CLASS_KEYS) out.byClass[cls] = sanitizeClassStats(byClass[cls]);
    return out;
  }

  function sanitizeHistoryEntry(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const cls = CLASS_KEYS.includes(raw.cls) ? raw.cls : null;
    if (!cls) return null;
    const chapter = clamp(safeCount(raw.chapter, CHAPTERS.length) || 1, 1, CHAPTERS.length);
    return {
      at: safeStamp(raw.at),
      cls,
      difficulty: DIFFICULTIES[raw.difficulty] ? raw.difficulty : 'tier1',
      chapter,
      chapterName: CHAPTERS[chapter - 1].name,
      victory: !!raw.victory,
      kills: safeCount(raw.kills),
      time: safeTime(raw.time),
      level: Math.max(1, safeCount(raw.level || 1, 99)),
      dao: safeCount(raw.dao),
      seed: safeCount(raw.seed, 4294967295),
      fixedSeed: !!raw.fixedSeed,
      relics: safeCount(raw.relics, 6),
      fusions: safeCount(raw.fusions, FUSIONS.length)
    };
  }

  function sanitizeCodexList(kind, list) {
    const def = CODEX_DEFS.find((d) => d.kind === kind);
    const seen = new Set();
    if (!Array.isArray(list)) return [];
    for (const id of list) {
      if (typeof id === 'string' && def && def.ids.has(id) && !seen.has(id)) seen.add(id);
      if (seen.size >= def.ids.size) break;
    }
    return [...seen];
  }

  function sanitizeCodex(raw) {
    const src = raw && typeof raw === 'object' ? raw : {};
    const out = {};
    for (const { kind } of CODEX_DEFS) out[kind] = sanitizeCodexList(kind, src[kind]);
    return out;
  }

  function sanitizeAchievements(raw) {
    const out = {};
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return out;
    for (const a of ACHIEVEMENTS) {
      if (!Object.prototype.hasOwnProperty.call(raw, a.id)) continue;
      const val = raw[a.id];
      if (val === false || val == null) continue;
      const stamp = val === true ? Date.now() : safeStamp(val);
      if (stamp > 0) out[a.id] = stamp;
    }
    return out;
  }

  function sanitizeMeta(raw) {
    const base = defaultMeta();
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return base;
    const unlocks = raw.unlocks && typeof raw.unlocks === 'object' ? raw.unlocks : {};
    const bestRaw = raw.best && typeof raw.best === 'object' ? raw.best : {};
    const best = {
      chapter: clamp(safeCount(bestRaw.chapter, CHAPTERS.length) || 1, 1, CHAPTERS.length),
      kills: safeCount(bestRaw.kills),
      time: safeTime(bestRaw.time)
    };
    const history = Array.isArray(raw.history)
      ? raw.history.map(sanitizeHistoryEntry).filter(Boolean).slice(-HISTORY_LIMIT)
      : [];
    return {
      saveVersion: SAVE_VERSION,
      dao: safeCount(raw.dao),
      unlocks: {
        starter: unlocks.starter === true,
        tier2: unlocks.tier2 === true,
        tier3: unlocks.tier3 === true
      },
      difficulty: DIFFICULTIES[raw.difficulty] ? raw.difficulty : base.difficulty,
      best,
      clears: safeCount(raw.clears),
      victories: safeCount(raw.victories),
      tier2Victories: safeCount(raw.tier2Victories),
      stats: sanitizeStats(raw.stats),
      history,
      codex: sanitizeCodex(raw.codex),
      achievements: sanitizeAchievements(raw.achievements)
    };
  }

  function readRawStorage(key) {
    try { return localStorage.getItem(key); } catch (err) { return null; }
  }

  function writeRawStorage(key, value) {
    try { localStorage.setItem(key, value); return true; } catch (err) { return false; }
  }

  function removeRawStorage(key) {
    try { localStorage.removeItem(key); } catch (err) { /* ignore */ }
  }

  function backupExistingSave(reason, keepFirst = false) {
    const raw = readRawStorage(SAVE_KEY);
    if (!raw) return false;
    if (keepFirst && readRawStorage(SAVE_BACKUP_KEY)) return false;
    let version = 1;
    try {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object' && Number.isFinite(Number(parsed.saveVersion))) version = Number(parsed.saveVersion);
    } catch (err) { /* 原文照存 */ }
    return writeRawStorage(SAVE_BACKUP_KEY, JSON.stringify({ version, savedAt: Date.now(), reason, raw }));
  }

  let metaLoadIssue = null;
  let pendingSaveMigration = false;

  function loadMeta() {
    metaLoadIssue = null;
    pendingSaveMigration = false;
    let raw = null;
    try { raw = localStorage.getItem(SAVE_KEY); } catch (err) { return defaultMeta(); }
    if (!raw) return defaultMeta();
    let saved = null;
    try { saved = JSON.parse(raw); } catch (err) { saved = null; }
    if (!saved || typeof saved !== 'object' || Array.isArray(saved)) {
      metaLoadIssue = 'corrupt';
      if (readRawStorage(SAVE_CORRUPT_KEY) !== raw) writeRawStorage(SAVE_CORRUPT_KEY, raw);
      return defaultMeta();
    }
    const normalized = sanitizeMeta(saved);
    const storedVersion = Number(saved.saveVersion);
    if (storedVersion !== SAVE_VERSION) {
      if (!readRawStorage(SAVE_BACKUP_KEY)) {
        writeRawStorage(SAVE_BACKUP_KEY, JSON.stringify({
          version: Number.isFinite(storedVersion) && storedVersion > 0 ? storedVersion : 1,
          savedAt: Date.now(),
          reason: 'migrate-v1',
          raw
        }));
      }
      pendingSaveMigration = true;
    }
    return normalized;
  }

  let meta = loadMeta();

  const codexSeen = {
    boons: new Set(meta.codex.boons),
    relics: new Set(meta.codex.relics),
    enemies: new Set(meta.codex.enemies),
    fusions: new Set(meta.codex.fusions)
  };

  let codexDirty = false;
  function reseedCodexFromMeta() {
    codexDirty = false;
    for (const { kind } of CODEX_DEFS) {
      codexSeen[kind].clear();
      for (const id of meta.codex[kind] || []) codexSeen[kind].add(id);
    }
  }

  function discoverCodex(kind, id) {
    const def = CODEX_DEFS.find((d) => d.kind === kind);
    if (!def || typeof id !== 'string' || !def.ids.has(id)) return false;
    if (codexSeen[kind].has(id)) return false;
    codexSeen[kind].add(id);
    codexDirty = true;
    return true;
  }

  // 收录只在真实流程或显式测试入口触发；不立即写 localStorage，随下一次 saveMeta 落盘；
  // 离开页面（刷新/关闭）与隐藏页面时补一次落盘，保证局中发现的道藏不丢失。
  function identifyForCodex(kind, id) {
    const added = discoverCodex(kind, id);
    return added;
  }

  function syncCodexToMeta() {
    for (const { kind } of CODEX_DEFS) {
      meta.codex[kind] = sanitizeCodexList(kind, [...codexSeen[kind]]);
    }
    codexDirty = false;
  }

  function writeSaveRaw(force = false) {
    if (metaLoadIssue === 'corrupt' && !force) {
      const raw = readRawStorage(SAVE_KEY);
      if (raw && readRawStorage(SAVE_CORRUPT_KEY) !== raw) writeRawStorage(SAVE_CORRUPT_KEY, raw);
    }
    meta.saveVersion = SAVE_VERSION;
    pendingSaveMigration = false;
    return writeRawStorage(SAVE_KEY, JSON.stringify(meta));
  }

  function saveMeta(opts = {}) {
    syncCodexToMeta();
    writeSaveRaw(!!(opts && opts.force));
  }

  if (pendingSaveMigration) {
    syncCodexToMeta();
    writeSaveRaw(true);
    pendingSaveMigration = false;
  }

  /* ---------- 轮回录 / 成就 / 检查点 / 导入导出 ---------- */
  function recordRunStats(victory, daoGain) {
    const p = game.player;
    const cls = CLASS_DATA[game.cls] ? game.cls : 'sword';
    const chapterReached = victory ? CHAPTERS.length : clamp(game.chapterIndex + 1, 1, CHAPTERS.length);
    const fusionsCount = p && Array.isArray(p.fusions) ? p.fusions.length : 0;
    const stats = meta.stats;
    stats.runs += 1;
    stats.kills += game.kills;
    stats.time += game.time;
    stats.fusions += fusionsCount;
    if (victory) stats.victories += 1;
    else stats.deaths += 1;
    const cs = stats.byClass[cls];
    cs.runs += 1;
    cs.bestChapter = Math.max(cs.bestChapter, chapterReached);
    cs.bestKills = Math.max(cs.bestKills, game.kills);
    if (victory) {
      cs.victories += 1;
      cs.clears += 1;
      if (!cs.bestTime || game.time < cs.bestTime) cs.bestTime = game.time;
    }
    const entry = sanitizeHistoryEntry({
      at: Date.now(),
      cls,
      difficulty: game.runDifficulty || meta.difficulty,
      chapter: chapterReached,
      victory,
      kills: game.kills,
      time: game.time,
      level: game.level,
      dao: daoGain,
      seed: game.runSeed,
      fixedSeed: !!game.seedFixed,
      relics: p && Array.isArray(p.relics) ? p.relics.length : 0,
      fusions: fusionsCount
    });
    if (entry) {
      meta.history.push(entry);
      while (meta.history.length > HISTORY_LIMIT) meta.history.shift();
    }
    evaluateAchievements();
  }

  function achievementMet(def) {
    const stats = meta.stats;
    switch (def.id) {
      case 'firstRun': return stats.runs >= 1;
      case 'firstVictory': return meta.victories >= 1;
      case 'fourSchools': return CLASS_KEYS.every((cls) => (stats.byClass[cls] || {}).victories >= 1);
      case 'slayer100': return meta.history.some((h) => h.kills >= 100);
      case 'slayer1000': return stats.kills >= 1000;
      case 'tombReach': return meta.history.some((h) => h.chapter >= 3);
      case 'tier2Clear': return meta.tier2Victories >= 1;
      case 'fusionFirst': return stats.fusions >= 1;
      case 'codexCollector': return codexSeen.boons.size >= 60 || codexSeen.relics.size >= RELICS.length;
      default: return false;
    }
  }

  function evaluateAchievements() {
    const earned = [];
    for (const def of ACHIEVEMENTS) {
      if (meta.achievements[def.id]) continue;
      if (achievementMet(def)) {
        meta.achievements[def.id] = Date.now();
        earned.push(def.id);
      }
    }
    return earned;
  }

  function earnedAchievementCount() {
    let n = 0;
    for (const a of ACHIEVEMENTS) if (meta.achievements[a.id]) n++;
    return n;
  }

  function readBackupInfo() {
    const raw = readRawStorage(SAVE_BACKUP_KEY);
    if (!raw) return { exists: false, version: null, reason: null, at: null };
    try {
      const parsed = JSON.parse(raw);
      return {
        exists: true,
        version: Number.isFinite(Number(parsed.version)) ? Number(parsed.version) : null,
        reason: typeof parsed.reason === 'string' ? parsed.reason : null,
        at: safeStamp(parsed.savedAt)
      };
    } catch (err) {
      return { exists: true, version: null, reason: 'unreadable', at: null };
    }
  }

  function parseImportPayload(text) {
    let parsed = null;
    try { parsed = JSON.parse(String(text == null ? '' : text)); } catch (err) {
      return { ok: false, error: '文本不是合法 JSON' };
    }
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return { ok: false, error: '存档需为对象' };
    let candidate = parsed;
    if (parsed.format === 'ink-rogue-save') {
      candidate = parsed.meta;
      if (!candidate || typeof candidate !== 'object' || Array.isArray(candidate)) return { ok: false, error: '缺少 meta 数据' };
    }
    const known = ['dao', 'unlocks', 'difficulty', 'best', 'clears', 'victories', 'tier2Victories', 'stats', 'history', 'codex', 'achievements'];
    if (!known.some((key) => Object.prototype.hasOwnProperty.call(candidate, key))) {
      return { ok: false, error: '未找到可识别的存档字段' };
    }
    return { ok: true, meta: sanitizeMeta(candidate) };
  }

  function exportSaveText() {
    syncCodexToMeta();
    return JSON.stringify({
      format: 'ink-rogue-save',
      version: SAVE_VERSION,
      exportedAt: new Date().toISOString(),
      meta: sanitizeMeta(meta)
    }, null, 2);
  }

  function applyImportedMeta(next) {
    meta = next;
    metaLoadIssue = null;
    reseedCodexFromMeta();
    writeSaveRaw(true);
    clearCheckpoint();
    renderMetaUI();
    if (isRecordOpen()) renderRecordModal(recordActiveTab);
  }

  function importSaveText(text) {
    const parsed = parseImportPayload(text);
    if (!parsed.ok) return { ok: false, error: parsed.error };
    backupExistingSave('before-import');
    applyImportedMeta(parsed.meta);
    setMetaMsg('存档已导入');
    return { ok: true, meta: sanitizeMeta(meta) };
  }

  function restoreBackup() {
    const backupRaw = readRawStorage(SAVE_BACKUP_KEY);
    if (!backupRaw) return { ok: false, error: '没有可用备份' };
    let wrapper = null;
    try { wrapper = JSON.parse(backupRaw); } catch (err) { wrapper = null; }
    const inner = wrapper && typeof wrapper === 'object' ? wrapper.raw : null;
    if (typeof inner !== 'string') return { ok: false, error: '备份内容不可读' };
    const parsed = parseImportPayload(inner);
    if (!parsed.ok) return { ok: false, error: `备份损坏：${parsed.error}` };
    backupExistingSave('before-restore');
    applyImportedMeta(parsed.meta);
    setMetaMsg('已还原备份');
    return { ok: true, meta: sanitizeMeta(meta) };
  }

  function sanitizeCheckpoint(raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
    const chapterIndex = Number(raw.chapterIndex);
    if (!Number.isInteger(chapterIndex) || chapterIndex < 1 || chapterIndex >= CHAPTERS.length) return null;
    const setup = sanitizeRunSetup(raw.setup || {});
    if (!setup) return null;
    const taken = {};
    if (raw.taken && typeof raw.taken === 'object' && !Array.isArray(raw.taken)) {
      for (const [id, count] of Object.entries(raw.taken)) {
        const u = UPGRADE_BY_ID.get(id);
        if (!u) continue;
        const n = Math.min(safeCount(count), u.max);
        if (n > 0) taken[id] = n;
      }
    }
    const relicIds = Array.isArray(raw.relicIds)
      ? [...new Set(raw.relicIds.filter((id) => typeof id === 'string' && RELIC_ID_SET.has(id)))].slice(0, 6)
      : [];
    const fusions = Array.isArray(raw.fusions)
      ? [...new Set(raw.fusions.filter((id) => typeof id === 'string' && FUSION_ID_SET.has(id)))]
      : [];
    return {
      version: 1,
      savedAt: safeStamp(raw.savedAt),
      setup,
      starter: validStarterRelic(raw.starter) || null,
      chapterIndex,
      chapterCleared: safeCount(raw.chapterCleared, CHAPTERS.length),
      time: safeTime(raw.time),
      kills: safeCount(raw.kills),
      level: Math.max(1, safeCount(raw.level || 1, 99)),
      xp: safeTime(raw.xp),
      xpNext: Math.max(1, safeTime(raw.xpNext) || BALANCE.xp.firstNext),
      hp: safeTime(raw.hp),
      maxHp: safeTime(raw.maxHp),
      shield: safeTime(raw.shield),
      taken,
      relicIds,
      fusions,
      rerolls: safeCount(raw.rerolls === undefined ? BALANCE.boons.rerolls : raw.rerolls, BALANCE.boons.rerolls),
      runSeed: safeCount(raw.runSeed, 4294967295),
      seedFixed: !!raw.seedFixed
    };
  }

  function loadCheckpoint() {
    const raw = readRawStorage(CHECKPOINT_KEY);
    if (!raw) return null;
    try { return sanitizeCheckpoint(JSON.parse(raw)); } catch (err) { return null; }
  }

  function clearCheckpoint() {
    if (readRawStorage(CHECKPOINT_KEY) != null) removeRawStorage(CHECKPOINT_KEY);
  }

  function saveCheckpointAtChapterStart() {
    const p = game.player;
    if (!p || !game.runSetup || game.chapterIndex < 1) return false;
    const payload = {
      version: 1,
      savedAt: Date.now(),
      setup: { ...game.runSetup },
      starter: validStarterRelic(game.starterRelic) || null,
      chapterIndex: game.chapterIndex,
      chapterCleared: game.chapterCleared,
      time: game.time,
      kills: game.kills,
      level: game.level,
      xp: game.xp,
      xpNext: game.xpNext,
      hp: p.hp,
      maxHp: p.maxHp,
      shield: p.shield,
      taken: { ...p.taken },
      relicIds: Array.isArray(p.relics) ? p.relics.slice(0, 6) : [],
      fusions: Array.isArray(p.fusions) ? p.fusions.slice() : [],
      rerolls: p.rerolls,
      runSeed: game.runSeed,
      seedFixed: !!game.seedFixed
    };
    return writeRawStorage(CHECKPOINT_KEY, JSON.stringify(payload));
  }

  function resumeCheckpoint() {
    if (game.state !== 'title') return false;
    const cp = loadCheckpoint();
    if (!cp) { renderTitleSetup(); return false; }
    closeConfirmDialog(false);
    closeUnlockModal();
    closeRecordModal();
    const setup = sanitizeRunSetup({ ...cp.setup, starter: cp.starter }) || cp.setup;
    game.runSetup = { ...setup, starter: cp.starter };
    game.runDifficulty = setup.difficulty;
    game.runSeed = cp.runSeed;
    game.seedFixed = cp.seedFixed;
    rng = mulberry32(((cp.runSeed + cp.chapterIndex * 7919) >>> 0));
    rngManualSeed = null;
    resetRun(setup.cls, { mode: setup.mode, primary: setup.primary });
    game.starterRelic = cp.starter;
    if (dom.daojiPause) dom.daojiPause.innerHTML = '';
    dom.end.classList.remove('victory');
    screenStack.setBase('hud', { restoreFocus: false });
    const p = game.player;
    if (cp.starter) acquireRelic(cp.starter, { silent: true });
    for (const id of cp.relicIds) {
      if (id !== cp.starter) acquireRelic(id, { silent: true });
    }
    for (const [id, count] of Object.entries(cp.taken)) {
      const u = UPGRADE_BY_ID.get(id);
      if (u && count > 0) applyBoonStacks(u, count, { quiet: true });
    }
    p.fusions = cp.fusions.slice();
    p.rerolls = cp.rerolls;
    game.time = cp.time;
    game.kills = cp.kills;
    game.level = cp.level;
    game.xp = cp.xp;
    game.xpNext = cp.xpNext;
    game.chapterCleared = cp.chapterCleared;
    startChapter(cp.chapterIndex);
    p.hp = clamp(cp.hp > 0 ? cp.hp : p.maxHp, 1, p.maxHp);
    p.shield = clamp(cp.shield, 0, Math.max(p.shieldMax || 0, 0));
    addEffect('portal', { x: p.x, y: p.y + 8, color: CLASS_DATA[game.cls].color, r: 26, life: 0.8 });
    showToast(`续行 · ${CHAPTERS[cp.chapterIndex].numeral} · ${CHAPTERS[cp.chapterIndex].name}`);
    return true;
  }

  function resolveRunSeed() {
    const input = dom.seedInput;
    const parsed = parseSeedText(input ? input.value : '');
    if (!parsed.valid) {
      if (dom.seedMsg) dom.seedMsg.textContent = '种子需为 0～4294967295 的数字或 0x 十六进制';
      if (input) input.classList.add('is-invalid');
      return { ok: false };
    }
    if (input) input.classList.remove('is-invalid');
    if (dom.seedMsg) dom.seedMsg.textContent = '';
    if (!parsed.empty) {
      const seed = parsed.seed;
      rng = mulberry32(seed);
      rngManualSeed = null;
      return { ok: true, seed, fixed: true };
    }
    if (rngManualSeed != null) {
      return { ok: true, seed: rngManualSeed, fixed: true };
    }
    const seed = randomRunSeed();
    rng = mulberry32(seed);
    return { ok: true, seed, fixed: false };
  }

  function copyTextToClipboard(text) {
    const fallback = () => {
      try {
        const ta = document.createElement('textarea');
        ta.value = String(text);
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.top = '-1000px';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        const ok = !!(document.execCommand && document.execCommand('copy'));
        document.body.removeChild(ta);
        return ok;
      } catch (err) { return false; }
    };
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        return navigator.clipboard.writeText(String(text)).then(() => true).catch(() => fallback());
      }
    } catch (err) { /* fall through */ }
    return Promise.resolve(fallback());
  }

  function currentDifficulty() {
    const id = (game && game.runDifficulty) || meta.difficulty;
    return DIFFICULTIES[id] || DIFFICULTIES.tier1;
  }

  function mechanicsFor(diff) {
    const d = diff || currentDifficulty();
    const m = d && d.mechanics;
    if (m && Number.isFinite(m.affixBonus) && Number.isFinite(m.respiteMult) && Number.isFinite(m.poiseRateMult) && Number.isFinite(m.softRageAtMult)) return m;
    return DIFFICULTIES.tier1.mechanics;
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
    rubble: [],
    swordRings: [],
    fireCorridor: null,
    furnaceZone: null,
    arenaZone: null,
    tasks: [],
    weather: [],
    boss: null,
    bossSpawned: false,
    bossDefeated: false,
    respiteT: 0,
    respiteTotal: 0,
    tideActive: false,
    tideLead: null,
    tideLeadType: null,
    lockedTarget: null,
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
    starterPickMode: 'start',
    pendingRunSetup: null,
    runSetup: null,
    runSeed: 0,
    seedFixed: false,
    runDifficulty: null,
    runDao: 0,
    pendingXp: 0,
    pendingInterludeLevel: false,
    shake: 0,
    shakeX: 0,
    shakeY: 0,
    flash: 0,
    flashColor: '#ffffff',
    hitstop: 0,
    visualTime: 0,
    choices: [],
    lockedBoonId: null,
    previewingBoon: false,
    muted: false
  };

  let BACKGROUND = null;
  let lastFrame = performance.now();
  let framePaused = false;
  let toastTimeout = null;
  let metaMsgTimer = null;
  let lastRelicSig = '';
  let hudCache = createHudCache();
  let skillChipCache = new WeakMap();

  function createHudCache() {
    return {
      timer: null,
      kills: null,
      stageName: null,
      stageSub: null,
      hpWidth: null,
      shieldWidth: null,
      hasShield: null,
      hpText: null,
      hpTextIsHtml: null,
      xpWidth: null,
      levelText: null,
      artName: null,
      lowHp: null,
      bossActive: null,
      bossName: null,
      bossWidth: null,
      bossPct: null,
      bossPoiseWidth: null,
      bossPoiseNow: null,
      bossPoiseStagger: null,
      bossRageLevel: null,
      respiteVisible: null,
      respiteText: null
    };
  }

  /** Reset HUD dirty-check snapshots when starting/resetting a run or returning home. */
  function resetHudCache() {
    hudCache = createHudCache();
    skillChipCache = new WeakMap();
  }

  /**
   * Sync boss HUD visibility and title with `hudCache` so callers never patch `hudCache` manually.
   */
  function syncBossHud({ active, name } = {}) {
    if (active !== undefined && active !== hudCache.bossActive) {
      dom.bossWrap.classList.toggle('is-hidden', !active);
      hudCache.bossActive = active;
    }
    if (name !== undefined && name !== hudCache.bossName) {
      dom.bossName.textContent = name;
      hudCache.bossName = name;
    }
    if (active === false && dom.bossWrap) dom.bossWrap.classList.remove('is-staggered');
  }

  /* ============================================================
     ATTRIBUTION
     诊断开关默认关闭；关闭时除一次布尔判断外不对行为、随机序列或性能产生影响。
     ============================================================ */
  const ATTRIBUTION_LIMIT = 500;
  let attributionOn = false;
  let attributionStrict = false;
  let attributionSeq = 0;
  const attributionBuffer = [];

  function attribute(type, detail) {
    if (!attributionOn) return null;
    attributionSeq++;
    const entry = { seq: attributionSeq, time: game.time, type, ...detail };
    attributionBuffer.push(entry);
    while (attributionBuffer.length > ATTRIBUTION_LIMIT) attributionBuffer.shift();
    return entry;
  }

  function attributionRead() {
    const out = attributionBuffer.map((entry) => ({ ...entry }));
    attributionBuffer.length = 0;
    return out;
  }

  /* ============================================================
     AUDIO
     ============================================================ */
  function loadAudioPrefs() {
    try {
      const raw = localStorage.getItem(AUDIO_PREF_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        const vol = Number.isFinite(Number(parsed.volume)) ? clamp(Math.round(Number(parsed.volume)), 0, 100) : 100;
        return { volume: vol, muted: !!parsed.muted };
      }
    } catch (err) { /* 本地存储不可用时静默降级 */ }
    return { volume: 100, muted: false };
  }

  function saveAudioPrefs() {
    try {
      localStorage.setItem(AUDIO_PREF_KEY, JSON.stringify({
        volume: AudioFX.volume,
        muted: AudioFX.muted
      }));
    } catch (err) { /* ignore */ }
  }

  const initialAudioPrefs = loadAudioPrefs();
  const AudioFX = {
    ctx: null,
    master: null,
    muted: initialAudioPrefs.muted,
    volume: initialAudioPrefs.volume,
    _lastKillAt: -Infinity,
    applyGain() {
      if (!this.master) return;
      const target = this.muted ? 0 : AUDIO_BASE_GAIN * (this.volume / 100);
      if (this.ctx && typeof this.master.gain.setValueAtTime === 'function') {
        this.master.gain.setValueAtTime(target, this.ctx.currentTime);
      } else {
        this.master.gain.value = target;
      }
    },
    init() {
      if (this.ctx) return;
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.applyGain();
      this.master.connect(this.ctx.destination);
    },
    setVolume(pct) {
      const num = Number(pct);
      this.volume = Number.isFinite(num) ? clamp(Math.round(num), 0, 100) : 100;
      this.applyGain();
      saveAudioPrefs();
      return this.volume;
    },
    setMuted(muted) {
      this.muted = !!muted;
      game.muted = this.muted;
      this.applyGain();
      saveAudioPrefs();
      return this.muted;
    },
    tone(freq, dur, type = 'sine', vol = 0.08, slideTo = null) {
      if (!this.ctx || this.muted || this.volume <= 0) return;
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
      if (!this.ctx || this.muted || this.volume <= 0) return;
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
      } else if (cls === 'thunder') {
        this.noise(0.32, 0.09, 1600);
        this.tone(130, 0.45, 'sawtooth', 0.05, 62);
      } else if (cls === 'body') {
        // 体修：低沉击地闷响，与雷修的高频噪声音色区分。
        this.noise(0.42, 0.11, 300);
        this.tone(96, 0.5, 'sine', 0.065, 48);
        this.tone(184, 0.28, 'triangle', 0.035, 64);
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
      // 高频限流：密集清场时同一瞬间只保留一次击杀短音，避免叠成噪音（Q81）。
      const now = (typeof performance !== 'undefined' && typeof performance.now === 'function') ? performance.now() : Date.now();
      if (now - this._lastKillAt < 45) return;
      this._lastKillAt = now;
      this.tone(220, 0.07, 'triangle', 0.014, 160);
    }
  };
  game.muted = AudioFX.muted;

  function syncAudioUI() {
    const muted = !!AudioFX.muted;
    const rawVol = Number(AudioFX.volume);
    const volume = clamp(Math.round(Number.isFinite(rawVol) ? rawVol : 100), 0, 100);
    game.muted = muted;
    if (dom.muteBtn) {
      dom.muteBtn.classList.toggle('muted', muted);
      dom.muteBtn.textContent = muted ? '静' : '音';
      dom.muteBtn.setAttribute('aria-pressed', muted ? 'true' : 'false');
    }
    if (dom.pauseMuteBtn) {
      dom.pauseMuteBtn.classList.toggle('is-muted', muted);
      dom.pauseMuteBtn.textContent = muted ? '已静音' : '音效：开';
      dom.pauseMuteBtn.setAttribute('aria-pressed', muted ? 'true' : 'false');
    }
    if (dom.volumeSlider) {
      dom.volumeSlider.value = String(volume);
      dom.volumeSlider.style.setProperty('--vol-pct', `${volume}%`);
    }
    if (dom.volumeValue) {
      dom.volumeValue.textContent = `${volume}%`;
    }
    if (dom.settingsMuteBtn) {
      dom.settingsMuteBtn.classList.toggle('is-muted', muted);
      dom.settingsMuteBtn.textContent = muted ? '已静音' : '音效：开';
      dom.settingsMuteBtn.setAttribute('aria-pressed', muted ? 'true' : 'false');
    }
    if (dom.settingsVolume) {
      dom.settingsVolume.value = String(volume);
      dom.settingsVolume.style.setProperty('--vol-pct', `${volume}%`);
    }
    if (dom.settingsVolumeValue) {
      dom.settingsVolumeValue.textContent = `${volume}%`;
    }
  }

  function toggleMute(forceMuted) {
    const nextMuted = typeof forceMuted === 'boolean' ? forceMuted : !AudioFX.muted;
    AudioFX.setMuted(nextMuted);
    syncAudioUI();
    if (!AudioFX.muted && AudioFX.volume > 0) {
      AudioFX.init();
      if (AudioFX.ctx && AudioFX.ctx.state === 'suspended') AudioFX.ctx.resume();
      AudioFX.tone(660, 0.08, 'sine', 0.025);
    }
  }

  /* ============================================================
     UI 偏好（独立于存档 / 路径 / 音量）
     ============================================================ */
  function loadUiPrefs() {
    const fallback = { damageNumbers: true };
    try {
      const raw = localStorage.getItem(UI_PREF_KEY);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object' && typeof parsed.damageNumbers === 'boolean') {
        return { damageNumbers: parsed.damageNumbers };
      }
    } catch (err) { /* 损坏或不可用时回退默认值 */ }
    return fallback;
  }
  let uiPrefs = loadUiPrefs();
  const lockTapCandidates = new Map();

  function saveUiPrefs() {
    try {
      localStorage.setItem(UI_PREF_KEY, JSON.stringify({ damageNumbers: uiPrefs.damageNumbers !== false }));
    } catch (err) { /* ignore */ }
  }

  function damageNumbersOn() {
    return uiPrefs.damageNumbers !== false;
  }

  function syncUiPrefsUI() {
    const on = damageNumbersOn();
    if (dom.pauseDamageBtn) {
      dom.pauseDamageBtn.textContent = on ? '伤害数字：开' : '伤害数字：关';
      dom.pauseDamageBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
      dom.pauseDamageBtn.classList.toggle('is-off', !on);
    }
    if (dom.settingsDamageBtn) {
      dom.settingsDamageBtn.textContent = on ? '伤害数字：开' : '伤害数字：关';
      dom.settingsDamageBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
      dom.settingsDamageBtn.classList.toggle('is-off', !on);
    }
  }

  function toggleDamageNumbers(force) {
    const next = typeof force === 'boolean' ? force : !damageNumbersOn();
    uiPrefs.damageNumbers = next;
    saveUiPrefs();
    syncUiPrefsUI();
    return next;
  }

  /* ============================================================
     显示偏好（第六阶段 · 丹青入境：只影响表现，不改规则）
     ============================================================ */
  const DISPLAY_PREF_DEFAULTS = Object.freeze({
    version: 1,
    quality: 'standard',
    reduceMotion: false,
    screenShake: true,
    screenFlash: true,
    hitstop: true
  });

  function sanitizeDisplayPrefs(raw) {
    const out = { ...DISPLAY_PREF_DEFAULTS };
    if (!raw || typeof raw !== 'object') return out;
    if (raw.quality === 'standard' || raw.quality === 'lite') out.quality = raw.quality;
    ['reduceMotion', 'screenShake', 'screenFlash', 'hitstop'].forEach((key) => {
      if (typeof raw[key] === 'boolean') out[key] = raw[key];
    });
    return out;
  }

  function loadDisplayPrefs() {
    try {
      const raw = localStorage.getItem(DISPLAY_PREF_KEY);
      if (!raw) return { ...DISPLAY_PREF_DEFAULTS };
      return sanitizeDisplayPrefs(JSON.parse(raw));
    } catch (err) {
      return { ...DISPLAY_PREF_DEFAULTS };
    }
  }

  let displayPrefs = loadDisplayPrefs();
  const systemReducedMq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;

  function saveDisplayPrefs() {
    try {
      localStorage.setItem(DISPLAY_PREF_KEY, JSON.stringify(sanitizeDisplayPrefs(displayPrefs)));
    } catch (err) { /* ignore */ }
  }

  function qualityLite() { return displayPrefs.quality === 'lite'; }
  function motionReduced() { return !!displayPrefs.reduceMotion || !!(systemReducedMq && systemReducedMq.matches); }
  function shakeActive() { return !!displayPrefs.screenShake && !motionReduced(); }
  function flashActive() { return !!displayPrefs.screenFlash && !motionReduced(); }
  function hitstopActive() { return !!displayPrefs.hitstop && !motionReduced(); }

  function effectiveMotion() {
    return {
      qualityLite: qualityLite(),
      motionReduced: motionReduced(),
      shake: shakeActive(),
      flash: flashActive(),
      hitstop: hitstopActive()
    };
  }

  function applyDisplayPrefsDom() {
    const lite = qualityLite();
    const reduced = motionReduced();
    [document.documentElement, document.body].forEach((el) => {
      if (!el) return;
      el.classList.toggle('quality-lite', lite);
      el.classList.toggle('reduce-motion', reduced);
    });
    syncDisplayUI();
    syncUiPrefsUI();
  }

  function syncDisplayUI() {
    const p = displayPrefs;
    if (dom.settingsQualityStandard) {
      const on = p.quality === 'standard';
      dom.settingsQualityStandard.setAttribute('aria-pressed', on ? 'true' : 'false');
      dom.settingsQualityStandard.classList.toggle('is-active', on);
    }
    if (dom.settingsQualityLite) {
      const on = p.quality === 'lite';
      dom.settingsQualityLite.setAttribute('aria-pressed', on ? 'true' : 'false');
      dom.settingsQualityLite.classList.toggle('is-active', on);
    }
    if (dom.settingsQualityNote) {
      dom.settingsQualityNote.textContent = p.quality === 'lite'
        ? '简约：减少粒子、天气、墨渍与光晕模糊；战斗规则与随机流不变。'
        : '标准：完整水墨粒子、天气、光晕与动效。';
    }
    const setToggle = (el, on, label) => {
      if (!el) return;
      el.textContent = `${label}：${on ? '开' : '关'}`;
      el.setAttribute('aria-pressed', on ? 'true' : 'false');
      el.classList.toggle('is-off', !on);
    };
    setToggle(dom.settingsMotionBtn, !!p.reduceMotion, '减少动态效果');
    setToggle(dom.settingsShakeBtn, !!p.screenShake, '震屏');
    setToggle(dom.settingsFlashBtn, !!p.screenFlash, '闪光');
    setToggle(dom.settingsHitstopBtn, !!p.hitstop, '命中顿帧');
  }

  function setDisplayPref(key, value) {
    if (key === 'quality') {
      displayPrefs.quality = value === 'lite' ? 'lite' : 'standard';
    } else if (key === 'reduceMotion' || key === 'screenShake' || key === 'screenFlash' || key === 'hitstop') {
      displayPrefs[key] = !!value;
    } else {
      return undefined;
    }
    saveDisplayPrefs();
    applyDisplayPrefsDom();
    return displayPrefs[key];
  }

  function toggleDisplayPref(key, force) {
    const cur = key === 'quality' ? qualityLite() : !!displayPrefs[key];
    const next = typeof force === 'boolean' ? force : !cur;
    setDisplayPref(key, key === 'quality' ? (next ? 'lite' : 'standard') : next);
    return key === 'quality' ? qualityLite() : !!displayPrefs[key];
  }

  function resetDisplayPrefs() {
    displayPrefs = { ...DISPLAY_PREF_DEFAULTS };
    saveDisplayPrefs();
    toggleDamageNumbers(true);
    applyDisplayPrefsDom();
    return { ...displayPrefs };
  }

  /* ============================================================
     指南与情境新手提示（第六阶段 · 丹青入境）
     ============================================================ */
  const TIP_TEXTS = Object.freeze({
    move: '初入墨境：靠近妖物会自动出招；WASD／左侧摇杆移动，空格／闪避键踏风。',
    levelup: '悟道择一门机缘：点击卡牌或按 1/2/3；按 R 重掷，卡角可锁定灵光。',
    interlude: '劫余已过：续行点已留存；结算、新局或清档会清除它。'
  });
  const TIP_KEYS = Object.keys(TIP_TEXTS);

  function sanitizeTips(raw) {
    const out = { version: 1, skipped: false, seen: {} };
    if (!raw || typeof raw !== 'object') return out;
    out.skipped = raw.skipped === true;
    if (raw.seen && typeof raw.seen === 'object') {
      TIP_KEYS.forEach((key) => { if (raw.seen[key] === true) out.seen[key] = true; });
    }
    return out;
  }

  function loadTips() {
    try {
      const raw = localStorage.getItem(TIPS_KEY);
      if (!raw) return { version: 1, skipped: false, seen: {} };
      return sanitizeTips(JSON.parse(raw));
    } catch (err) {
      return { version: 1, skipped: false, seen: {} };
    }
  }

  let tipsState = loadTips();
  let tipsDirty = false;
  let tipsForce = false;
  let activeTipKey = null;

  function isVeteranPlayer() { return !!(meta && meta.stats && meta.stats.runs > 0); }

  function saveTips() {
    try {
      localStorage.setItem(TIPS_KEY, JSON.stringify(sanitizeTips(tipsState)));
      tipsDirty = false;
    } catch (err) { /* ignore */ }
  }

  function hideTipBanner() {
    activeTipKey = null;
    if (dom.tipBanner) dom.tipBanner.classList.add('is-hidden');
  }

  function maybeShowTip(key) {
    if (!TIP_TEXTS[key] || game.state !== 'playing') return false;
    if (!dom.tipBanner || !dom.tipText) return false;
    if (isVeteranPlayer() && !tipsForce) return false;
    if (tipsState.skipped || tipsState.seen[key]) return false;
    tipsState.seen[key] = true;
    tipsDirty = true;
    activeTipKey = key;
    dom.tipText.textContent = TIP_TEXTS[key];
    dom.tipBanner.classList.remove('is-hidden');
    return true;
  }

  function dismissTip() {
    if (activeTipKey) tipsState.seen[activeTipKey] = true;
    saveTips();
    hideTipBanner();
  }

  function skipAllTips() {
    tipsState.skipped = true;
    saveTips();
    hideTipBanner();
  }

  function resetTips() {
    tipsState = { version: 1, skipped: false, seen: {} };
    tipsForce = true;
    saveTips();
    hideTipBanner();
  }

  function clearLockTapCandidates() {
    if (lockTapCandidates.size) lockTapCandidates.clear();
  }

  function chapterTrial() {
    const ch = CHAPTERS[game.chapterIndex] || CHAPTERS[0];
    return ch.trial;
  }

  function respiteDuration() {
    const trial = chapterTrial();
    const mech = mechanicsFor(currentDifficulty());
    return Math.max(0.1, trial.respite * (Number.isFinite(mech.respiteMult) ? mech.respiteMult : 1));
  }

  function syncRespiteHud() {
    if (!dom.respiteChip || !dom.respiteText || !hudCache) return;
    const visible = game.state === 'playing' && !!game.player && game.respiteT > 0 && !game.bossSpawned && !game.boss;
    const text = visible ? `${Math.max(0, game.respiteT).toFixed(1)}s` : '';
    if (visible !== hudCache.respiteVisible) {
      dom.respiteChip.classList.toggle('is-hidden', !visible);
      dom.respiteChip.setAttribute('aria-hidden', visible ? 'false' : 'true');
      hudCache.respiteVisible = visible;
      if (!visible) hudCache.respiteText = null;
    }
    if (visible && text !== hudCache.respiteText) {
      dom.respiteText.textContent = text;
      dom.respiteChip.setAttribute('aria-label', `清场窗口喘息 ${text}`);
      hudCache.respiteText = text;
    }
  }

  function startRespite() {
    const trial = chapterTrial();
    const duration = respiteDuration();
    game.respiteT = duration;
    game.respiteTotal = duration;
    showBanner('清场窗口', `${trial.tideName} · 喘息 ${duration.toFixed(1)} 秒`);
    showToast(`清场窗口开启 · 喘息 ${duration.toFixed(1)}s`);
    if (game.player) addEffect('ring', { x: game.player.x, y: game.player.y, r0: 10, r1: 62, color: '#f1d59b', life: 0.5, width: 1.6 });
    game.flash = Math.max(game.flash, 0.1);
    game.flashColor = '#f1d59b';
    syncRespiteHud();
  }

  function resetTrialState() {
    game.respiteT = 0;
    game.respiteTotal = 0;
    game.tideActive = false;
    game.tideLead = null;
    game.tideLeadType = null;
    syncRespiteHud();
  }

  function resetLockState() {
    game.lockedTarget = null;
    clearLockTapCandidates();
  }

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
    const baseShieldMax = clsKey === 'body' ? BALANCE.body.shieldMax : 0;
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
      shield: 0, shieldMax: baseShieldMax, shieldTimer: 0,
      relics: [], relicIds: new Set(),
      relicBurn: false, relicChain: false, relicCritHeal: false, relicBossDamage: false,
      relicRevive: false, relicReviveUsed: false, shieldRegenBonus: false,
      relicDashSpeed: false, speedBoostT: 0, relicOrbPull: false, relicStageHeal: false, relicDao: false,
      hitCount: 0, boonHitCount: 0,
      critThunder: false, sampleCapstone: false, taken: {}, upgradeCount: 0, lastHurt: 0,
      // 本局机缘池：只开两条支脉 + 本脉通用 + 随机通用；重掷与保底按局重置。
      boonPool: null, openBranches: [], path: null, boonPity: 0, rerolls: BALANCE.boons.rerolls,
      // 融合神通仅属本局：已悟 id 与罡震剩余冷却，新局/重开/回山门归零，不写入存档。
      fusions: [], fusionCd: 0,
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
      bodyDashT: 0, bodySkillT: 0,
      swordKillStack: 0, talismanKillStack: 0, thunderKillStack: 0, bodyKillStack: 0,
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
  /* ============================================================
     道途配置（主修 / 随机兼修 / 随缘）与入道偏好
     ============================================================ */
  const PATH_PREF_KEY = 'ink-rogue-path-v1';

  function classBranches(clsKey) {
    const out = [];
    for (const u of UPGRADES) {
      if ((u.requires || []).includes(clsKey) && u.branch && !out.includes(u.branch)) out.push(u.branch);
    }
    return out;
  }

  function validStarterRelic(id) {
    return typeof id === 'string' && meta.unlocks.starter && STARTER_RELICS.includes(id) ? id : null;
  }

  function defaultPathPref() {
    return { cls: 'sword', mode: 'random', primary: null, starter: null };
  }

  function sanitizePathPref(raw) {
    const base = defaultPathPref();
    if (!raw || typeof raw !== 'object') return base;
    const cls = CLASS_DATA[raw.cls] ? raw.cls : 'sword';
    let mode = raw.mode === 'directed' ? 'directed' : 'random';
    let primary = null;
    if (mode === 'directed' && typeof raw.primary === 'string' && classBranches(cls).includes(raw.primary)) {
      primary = raw.primary;
    } else {
      mode = 'random';
    }
    return { cls, mode, primary, starter: validStarterRelic(raw.starter) };
  }

  function loadPathPref() {
    try {
      const raw = localStorage.getItem(PATH_PREF_KEY);
      return sanitizePathPref(raw ? JSON.parse(raw) : null);
    } catch (err) {
      return defaultPathPref();
    }
  }

  let pathPref = loadPathPref();

  function savePathPref() {
    try { localStorage.setItem(PATH_PREF_KEY, JSON.stringify(pathPref)); } catch (err) { /* 偏好读写失败不阻断游戏 */ }
  }

  function selectRunBoons(p, cfg = {}) {
    if (!p) return null;
    const classBoons = UPGRADES.filter((u) => (u.requires || []).length && boonAllowedForClass(u, p.cls));
    const branches = [...new Set(classBoons.filter((u) => u.branch).map((u) => u.branch))];
    let openBranches;
    let runPath = { mode: 'random', primary: null, secondary: null, open: [] };
    if (cfg && cfg.mode === 'directed' && branches.includes(cfg.primary)) {
      const others = branches.filter((b) => b !== cfg.primary);
      const secondary = others.length ? others[Math.floor(rng() * others.length)] : null;
      openBranches = secondary ? [cfg.primary, secondary] : [cfg.primary];
      runPath = { mode: 'directed', primary: cfg.primary, secondary, open: openBranches.slice() };
    } else {
      openBranches = shuffled(branches).slice(0, BALANCE.boons.branchesOpen);
      runPath = { mode: 'random', primary: null, secondary: null, open: openBranches.slice() };
    }
    const classPool = classBoons.filter((u) => boonAllowedForBranch(u, openBranches));
    const universal = UPGRADES.filter((u) => !(u.requires || []).length);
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
    p.path = runPath;
    p.boonPool = new Set([...classPool, ...generalPool].map((u) => u.id));
    p.boonPity = 0;
    p.rerolls = BALANCE.boons.rerolls;
    return p.boonPool;
  }

  function renderPathRow() {
    if (!dom.pathRow) return;
    const activeEl = document.activeElement && dom.pathRow.contains(document.activeElement) ? document.activeElement : null;
    const activeKey = activeEl ? `${activeEl.dataset.mode}|${activeEl.dataset.primary}` : '';
    const branches = classBranches(game.cls);
    const selectedPrimary = pathPref.mode === 'directed' && branches.includes(pathPref.primary) ? pathPref.primary : null;
    const buttons = [{
      mode: 'random', primary: '', label: '随缘', active: !selectedPrimary
    }, ...branches.map((b) => ({ mode: 'directed', primary: b, label: b, active: selectedPrimary === b }))];
    dom.pathRow.innerHTML = buttons.map((b) =>
      `<button class="path-btn${b.active ? ' is-active' : ''}" type="button" data-mode="${b.mode}" data-primary="${b.primary}" aria-pressed="${b.active}">${b.label}</button>`
    ).join('');
    dom.pathRow.querySelectorAll('.path-btn').forEach((btn) => {
      bindGuardedClick(btn, () => choosePath(btn.dataset.mode, btn.dataset.primary));
      if (activeKey && `${btn.dataset.mode}|${btn.dataset.primary}` === activeKey && typeof btn.focus === 'function') btn.focus();
    });
    if (dom.pathNote) {
      dom.pathNote.textContent = selectedPrimary
        ? `主修「${selectedPrimary}」必定开放；兼修于入道时在其余 ${Math.max(0, branches.length - 1)} 条支脉中随机确定。`
        : '两条支脉于入道时随机开放。';
    }
  }

  function choosePath(mode, primary) {
    if (game.state !== 'title') return;
    if (mode === 'directed' && typeof primary === 'string' && classBranches(game.cls).includes(primary)) {
      pathPref.mode = 'directed';
      pathPref.primary = primary;
    } else {
      pathPref.mode = 'random';
      pathPref.primary = null;
    }
    pathPref.cls = game.cls;
    savePathPref();
    renderPathRow();
  }

  function renderStarterLine() {
    if (!dom.starterLine) return;
    const unlocked = !!meta.unlocks.starter;
    dom.starterLine.classList.toggle('is-hidden', !unlocked);
    if (!unlocked) return;
    const id = validStarterRelic(pathPref.starter);
    const relic = id ? relicById(id) : null;
    if (dom.starterChosen) dom.starterChosen.textContent = relic ? relic.name : '尚未选择 · 首次入道三选一';
    if (dom.starterChangeBtn) dom.starterChangeBtn.textContent = relic ? '更换传承' : '选择传承';
  }

  function renderTitleSetup() {
    renderPathRow();
    renderStarterLine();
    renderCheckpointRow();
    renderMetaIssue();
  }

  function runPathLabel(p) {
    const path = p && p.path;
    const open = p && Array.isArray(p.openBranches) ? p.openBranches : [];
    if (path && path.mode === 'directed' && path.primary) {
      return path.secondary ? `主修 ${path.primary} · 兼修 ${path.secondary}` : `主修 ${path.primary}`;
    }
    return open.length ? `随缘 · 支脉 ${open.join(' / ')}` : '';
  }

  function clearRunRecap() {
    recentHits = [];
    dom.endCopy.textContent = '';
    renderEndRecap([]);
  }

  function clearWorldState() {
    clearRunRecap();
    game.enemies = [];
    game.projectiles = [];
    game.enemyBullets = [];
    game.orbs = [];
    game.particles = [];
    game.effects = [];
    game.texts = [];
    game.decals = [];
    game.fields = [];
    game.rubble = [];
    game.swordRings = [];
    game.fireCorridor = null;
    game.furnaceZone = null;
    game.arenaZone = null;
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
    game.pendingInterludeLevel = false;
    game.shake = 0;
    game.flash = 0;
    game.hitstop = 0;
    game.choices = [];
    game.lockedBoonId = null;
    game.previewingBoon = false;
    resetTrialState();
    resetLockState();
  }

  /* ============================================================
     Screen Stack, Inert Isolation & Modal Focus Trap
     ============================================================ */
  const FOCUSABLE_SELECTOR = [
    'a[href]',
    'button:not([disabled])',
    'input:not([disabled]):not([type="hidden"])',
    'select:not([disabled])',
    'textarea:not([disabled])',
    'details > summary',
    '[tabindex]:not([tabindex="-1"])'
  ].join(',');

  function isElementVisibleForFocus(el, boundaryEl) {
    if (!el || el.disabled) return false;
    if (el.closest && el.closest('.is-hidden, [inert], [hidden]')) return false;
    let cur = el;
    while (cur && cur !== boundaryEl) {
      const parent = cur.parentElement;
      if (parent && parent.tagName === 'DETAILS' && !parent.open && !(parent.hasAttribute && parent.hasAttribute('open'))) {
        if (cur.tagName !== 'SUMMARY') return false;
      }
      if (typeof window.getComputedStyle === 'function') {
        const cs = window.getComputedStyle(cur);
        if (cs && (cs.display === 'none' || cs.visibility === 'hidden')) return false;
      }
      cur = parent;
    }
    return true;
  }

  function getFocusableElements(container) {
    if (!container || typeof container.querySelectorAll !== 'function') return [];
    const nodes = Array.from(container.querySelectorAll(FOCUSABLE_SELECTOR));
    return nodes.filter((el) => isElementVisibleForFocus(el, container));
  }

  function setContainerInert(el, inert) {
    if (!el) return;
    el.inert = !!inert;
    if (typeof el.setAttribute === 'function' && typeof el.removeAttribute === 'function') {
      if (inert) el.setAttribute('inert', '');
      else el.removeAttribute('inert');
    }
  }

  const screenStack = (() => {
    const BASE_SCREENS = {
      title: () => dom.start,
      hud: () => dom.hud
    };

    const MODAL_DEFS = {
      unlock: {
        getEl: () => dom.unlockScreen,
        hideBase: false,
        getDefaultFocus: () => {
          const firstAffordable = dom.unlockGrid ? dom.unlockGrid.querySelector('.unlock-card.is-affordable:not([disabled])') : null;
          return firstAffordable || dom.unlockCloseBtn;
        }
      },
      record: {
        getEl: () => dom.recordScreen,
        hideBase: false,
        getDefaultFocus: () => dom.recordCloseBtn || (dom.recordTabs ? dom.recordTabs.querySelector('.modal-tab.is-active') : null)
      },
      settings: {
        getEl: () => dom.settingsScreen,
        hideBase: false,
        getDefaultFocus: () => dom.settingsCloseBtn || dom.settingsQualityStandard
      },
      guide: {
        getEl: () => dom.guideScreen,
        hideBase: false,
        getDefaultFocus: () => dom.guideCloseBtn || (dom.guideBody ? dom.guideBody.querySelector('h3') : null)
      },
      starter: {
        getEl: () => dom.starterScreen,
        hideBase: true,
        getDefaultFocus: () => {
          const firstCard = dom.starterGrid ? dom.starterGrid.querySelector('.reward-card:not([disabled])') : null;
          return firstCard || dom.starterBackBtn;
        }
      },
      interlude: {
        getEl: () => dom.interludeScreen,
        hideBase: false,
        getDefaultFocus: () => {
          const firstCard = dom.interludeGrid ? dom.interludeGrid.querySelector('.reward-card:not([disabled])') : null;
          return firstCard || $('interlude-back');
        }
      },
      levelup: {
        getEl: () => dom.levelup,
        hideBase: false,
        getDefaultFocus: () => {
          const firstCard = dom.upgradeGrid ? dom.upgradeGrid.querySelector('.upgrade-card:not([disabled])') : null;
          return firstCard || dom.rerollBtn;
        }
      },
      pause: {
        getEl: () => dom.pause,
        hideBase: false,
        getDefaultFocus: () => dom.resumeBtn
      },
      end: {
        getEl: () => dom.end,
        hideBase: true,
        getDefaultFocus: () => dom.againBtn || dom.homeBtn
      },
      confirm: {
        getEl: () => dom.confirmScreen,
        hideBase: false,
        getDefaultFocus: () => dom.confirmCancelBtn || dom.confirmOkBtn
      }
    };

    let baseId = 'title';
    let modalStack = [];

    function topEntry() {
      return modalStack.length ? modalStack[modalStack.length - 1] : null;
    }

    function getActiveContainer() {
      const top = topEntry();
      if (top && MODAL_DEFS[top.id]) return MODAL_DEFS[top.id].getEl();
      return BASE_SCREENS[baseId] ? BASE_SCREENS[baseId]() : null;
    }

    function syncDom() {
      const hideBase = modalStack.some((entry) => MODAL_DEFS[entry.id] && MODAL_DEFS[entry.id].hideBase);
      const activeEl = getActiveContainer();

      Object.keys(BASE_SCREENS).forEach((id) => {
        const el = BASE_SCREENS[id]();
        if (!el) return;
        const visible = (id === baseId) && !hideBase;
        el.classList.toggle('is-hidden', !visible);
        setContainerInert(el, el !== activeEl);
      });

      Object.keys(MODAL_DEFS).forEach((id) => {
        const el = MODAL_DEFS[id].getEl();
        if (!el) return;
        const inStack = modalStack.some((entry) => entry.id === id);
        el.classList.toggle('is-hidden', !inStack);
        setContainerInert(el, el !== activeEl);
      });
    }

    function focusModalDefault(id, customTarget) {
      const def = MODAL_DEFS[id];
      if (!def) return false;
      const modalEl = def.getEl();
      if (!modalEl) return false;
      let target = typeof customTarget === 'function' ? customTarget() : customTarget;
      if (!target || !modalEl.contains(target) || !isElementVisibleForFocus(target, modalEl)) {
        target = def.getDefaultFocus ? def.getDefaultFocus() : null;
      }
      if (!target || !modalEl.contains(target) || !isElementVisibleForFocus(target, modalEl)) {
        const focusables = getFocusableElements(modalEl);
        target = focusables[0] || null;
      }
      if (target && typeof target.focus === 'function') {
        target.focus();
        return true;
      }
      return false;
    }

    function blurStrayFocus(activeEl) {
      const cur = document.activeElement;
      if (cur && cur !== document.body && (!activeEl || !activeEl.contains(cur)) && typeof cur.blur === 'function') {
        cur.blur();
      }
    }

    function setBase(nextBaseId, opts = {}) {
      if (!BASE_SCREENS[nextBaseId]) return;
      const prevTop = topEntry();
      baseId = nextBaseId;
      modalStack = [];
      syncDom();
      syncViewportMode();
      const activeEl = getActiveContainer();
      if (opts.restoreFocus !== false) {
        const opener = prevTop ? prevTop.opener : null;
        if (opener && activeEl && activeEl.contains(opener) && isElementVisibleForFocus(opener, activeEl) && typeof opener.focus === 'function') {
          opener.focus();
          return;
        }
        if (opts.fallbackFocus && activeEl && activeEl.contains(opts.fallbackFocus) && isElementVisibleForFocus(opts.fallbackFocus, activeEl) && typeof opts.fallbackFocus.focus === 'function') {
          opts.fallbackFocus.focus();
          return;
        }
      }
      blurStrayFocus(activeEl);
    }

    function pushModal(id, opts = {}) {
      if (!MODAL_DEFS[id]) return;
      const opener = opts.opener !== undefined
        ? opts.opener
        : (document.activeElement instanceof HTMLElement ? document.activeElement : null);
      if (opts.base && BASE_SCREENS[opts.base]) {
        baseId = opts.base;
      }
      if (opts.clearExisting) {
        modalStack = [{ id, opener }];
      } else {
        const existingIdx = modalStack.findIndex((entry) => entry.id === id);
        if (existingIdx >= 0) {
          const existing = modalStack.splice(existingIdx, 1)[0];
          modalStack.push({
            id,
            opener: opts.opener !== undefined ? opts.opener : existing.opener
          });
        } else {
          modalStack.push({ id, opener });
        }
      }
      syncDom();
      syncViewportMode();
      focusModalDefault(id, opts.focusTarget);
    }

    function popModal(id, opts = {}) {
      const idx = id ? modalStack.findIndex((entry) => entry.id === id) : (modalStack.length - 1);
      if (idx < 0) return false;
      const [removed] = modalStack.splice(idx, 1);
      syncDom();
      syncViewportMode();
      const activeEl = getActiveContainer();
      const top = topEntry();
      if (opts.restoreFocus !== false && removed && removed.opener) {
        if (activeEl && activeEl.contains(removed.opener) && isElementVisibleForFocus(removed.opener, activeEl) && typeof removed.opener.focus === 'function') {
          removed.opener.focus();
          return true;
        }
      }
      if (top) {
        focusModalDefault(top.id);
      } else {
        blurStrayFocus(activeEl);
      }
      return true;
    }

    function ensureModalFocus(id) {
      const top = topEntry();
      if (!top || top.id !== id) return false;
      const def = MODAL_DEFS[id];
      const modalEl = def ? def.getEl() : null;
      if (!modalEl) return false;
      const cur = document.activeElement;
      if (cur && cur !== document.body && modalEl.contains(cur) && isElementVisibleForFocus(cur, modalEl)) {
        return false;
      }
      return focusModalDefault(id);
    }

    function handleTabTrap(e) {
      if ((e.key !== 'Tab' && e.code !== 'Tab') || e.ctrlKey || e.metaKey || e.altKey) return false;
      const top = topEntry();
      if (!top || !MODAL_DEFS[top.id]) return false;
      const modalEl = MODAL_DEFS[top.id].getEl();
      if (!modalEl) return false;
      e.preventDefault();
      const focusables = getFocusableElements(modalEl);
      if (!focusables.length) {
        if (typeof modalEl.focus === 'function') {
          if (typeof modalEl.hasAttribute === 'function' && !modalEl.hasAttribute('tabindex')) {
            modalEl.setAttribute('tabindex', '-1');
          }
          modalEl.focus();
        }
        return true;
      }
      const idx = focusables.indexOf(document.activeElement);
      const nextIdx = idx === -1
        ? (e.shiftKey ? focusables.length - 1 : 0)
        : (idx + (e.shiftKey ? -1 : 1) + focusables.length) % focusables.length;
      if (typeof focusables[nextIdx].focus === 'function') focusables[nextIdx].focus();
      return true;
    }

    return {
      setBase,
      pushModal,
      popModal,
      focusModalDefault,
      ensureModalFocus,
      handleTabTrap,
      activeContainer: getActiveContainer,
      isOpen: (id) => modalStack.some((entry) => entry.id === id),
      hasModal: () => modalStack.length > 0,
      topModalId: () => {
        const top = topEntry();
        return top ? top.id : null;
      },
      snapshot: () => ({ base: baseId, modals: modalStack.map((e) => e.id) })
    };
  })();

  function resetRun(clsKey, cfg = {}) {
    if (!CLASS_DATA[clsKey]) clsKey = 'sword';
    game.cls = clsKey;
    game.time = 0;
    game.level = 1;
    game.xp = 0;
    game.xpNext = BALANCE.xp.firstNext;
    game.kills = 0;
    clearWorldState();
    game.player = makePlayer(clsKey);
    selectRunBoons(game.player, cfg);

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
    if (dom.shieldFill) dom.shieldFill.style.width = '0%';
    if (dom.hpMeter) dom.hpMeter.classList.remove('has-shield');
    dom.xpFill.style.width = '0%';
    syncBossHud({ active: false });
    dom.hud.classList.remove('low-hp');
    closeRelicPopover();
    renderRelicBar(true);
    resetHudCache();
    updateHud();
  }

  function selectClass(clsKey) {
    if (!CLASS_DATA[clsKey]) return;
    game.cls = clsKey;
    const branches = classBranches(clsKey);
    const prefChanged = pathPref.cls !== clsKey
      || (pathPref.mode === 'directed' && !branches.includes(pathPref.primary));
    if (prefChanged) {
      pathPref.cls = clsKey;
      if (pathPref.mode === 'directed' && !branches.includes(pathPref.primary)) {
        pathPref.mode = 'random';
        pathPref.primary = null;
      }
      savePathPref();
    }
    dom.classGrid.querySelectorAll('.class-card').forEach((card) => {
      card.classList.toggle('is-active', card.dataset.class === clsKey);
    });
    dom.chosenName.textContent = clsKey === 'body'
      ? `${CLASS_DATA[clsKey].name} · ${CLASS_DATA[clsKey].tag}`
      : CLASS_DATA[clsKey].name;
    renderTitleSetup();
  }

  function sanitizeRunSetup(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const cls = CLASS_DATA[raw.cls] ? raw.cls : null;
    if (!cls) return null;
    const branches = classBranches(cls);
    const directed = raw.mode === 'directed' && branches.includes(raw.primary);
    return {
      cls,
      mode: directed ? 'directed' : 'random',
      primary: directed ? raw.primary : null,
      starter: validStarterRelic(raw.starter),
      difficulty: DIFFICULTIES[raw.difficulty] ? raw.difficulty : 'tier1'
    };
  }

  function currentTitleSetup() {
    const cls = CLASS_DATA[game.cls] ? game.cls : (CLASS_DATA[pathPref.cls] ? pathPref.cls : 'sword');
    const branches = classBranches(cls);
    const directed = pathPref.mode === 'directed' && branches.includes(pathPref.primary);
    return {
      cls,
      mode: directed ? 'directed' : 'random',
      primary: directed ? pathPref.primary : null,
      starter: validStarterRelic(pathPref.starter),
      difficulty: DIFFICULTIES[meta.difficulty] ? meta.difficulty : 'tier1'
    };
  }

  function persistPathSetup(setup) {
    if (!setup) return;
    pathPref.cls = setup.cls;
    pathPref.mode = setup.mode === 'directed' && setup.primary ? 'directed' : 'random';
    pathPref.primary = pathPref.mode === 'directed' ? setup.primary : null;
    pathPref.starter = validStarterRelic(setup.starter);
    savePathPref();
  }

  function startRun(opts = {}) {
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    AudioFX.init();
    if (AudioFX.ctx && AudioFX.ctx.state === 'suspended') AudioFX.ctx.resume();
    const restart = !!(opts && opts.restart);
    const snapshot = restart ? sanitizeRunSetup(game.runSetup) : null;
    if (snapshot) {
      persistPathSetup(snapshot);
      if (meta.unlocks.starter && !snapshot.starter) {
        game.pendingRunSetup = snapshot;
        showStarterSelect(opener, { mode: 'start' });
        return;
      }
      if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
      beginRun(snapshot.starter, snapshot);
      return;
    }
    const setup = currentTitleSetup();
    if (meta.unlocks.starter && !setup.starter) {
      game.pendingRunSetup = setup;
      showStarterSelect(opener, { mode: 'start' });
      return;
    }
    game.pendingRunSetup = null;
    persistPathSetup(setup);
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    beginRun(setup.starter, setup);
  }

  function showStarterSelect(opener, opts = {}) {
    closeUnlockModal();
    clearEndDaoji();
    clearRunRecap();
    game.state = 'starter';
    game.starterPickMode = opts && opts.mode === 'change' ? 'change' : 'start';
    game.starterRelic = null;
    if (dom.daojiPause) dom.daojiPause.innerHTML = '';
    dom.starterGrid.innerHTML = STARTER_RELICS.map((id, i) => relicCardHtml(relicById(id), i)).join('');
    dom.starterGrid.querySelectorAll('.reward-card').forEach((card) => {
      bindGuardedClick(card, () => chooseStarter(card.dataset.id));
    });
    screenStack.pushModal('starter', {
      base: 'title',
      clearExisting: true,
      opener
    });
  }

  function openStarterChange() {
    if (game.state !== 'title' || !meta.unlocks.starter) return;
    const opener = dom.starterChangeBtn || (document.activeElement instanceof HTMLElement ? document.activeElement : null);
    showStarterSelect(opener, { mode: 'change' });
  }

  function chooseStarter(id) {
    if (game.state !== 'starter' || !relicById(id) || !validStarterRelic(id)) return;
    game.starterRelic = id;
    pathPref.starter = id;
    savePathPref();
    if (game.starterPickMode === 'change') {
      game.starterPickMode = 'start';
      game.starterRelic = null;
      game.pendingRunSetup = null;
      game.state = 'title';
      screenStack.popModal('starter');
      renderTitleSetup();
      return;
    }
    const pending = game.pendingRunSetup
      ? sanitizeRunSetup({ ...game.pendingRunSetup, starter: id })
      : null;
    game.pendingRunSetup = null;
    const setup = pending || sanitizeRunSetup({ ...currentTitleSetup(), starter: id }) || {
      cls: CLASS_DATA[game.cls] ? game.cls : 'sword',
      mode: 'random',
      primary: null,
      starter: id,
      difficulty: DIFFICULTIES[meta.difficulty] ? meta.difficulty : 'tier1'
    };
    persistPathSetup(setup);
    beginRun(id, setup);
  }

  function beginRun(starterId, setup) {
    closeConfirmDialog(false);
    closeUnlockModal();
    closeRecordModal();
    clearEndDaoji();
    const seedInfo = resolveRunSeed();
    if (!seedInfo.ok) {
      setMetaMsg('命盘种子无效，请改为 0～4294967295 或留空');
      if (game.state === 'starter') {
        game.state = 'title';
        screenStack.popModal('starter');
        if (dom.daojiPause) dom.daojiPause.innerHTML = '';
      }
      renderTitleSetup();
      return;
    }
    clearCheckpoint();
    game.runSeed = seedInfo.seed;
    game.seedFixed = seedInfo.fixed;
    const resolved = sanitizeRunSetup(setup || { ...currentTitleSetup(), starter: starterId || pathPref.starter }) || {
      cls: CLASS_DATA[game.cls] ? game.cls : 'sword',
      mode: 'random',
      primary: null,
      starter: validStarterRelic(starterId),
      difficulty: DIFFICULTIES[meta.difficulty] ? meta.difficulty : 'tier1'
    };
    const starter = validStarterRelic(starterId || resolved.starter);
    const runSetup = { ...resolved, starter };
    game.runSetup = runSetup;
    game.runDifficulty = runSetup.difficulty;
    game.starterPickMode = 'start';
    game.pendingRunSetup = null;
    resetRun(runSetup.cls, { mode: runSetup.mode, primary: runSetup.primary });
    game.starterRelic = starter;
    if (dom.daojiPause) dom.daojiPause.innerHTML = '';
    dom.end.classList.remove('victory');
    screenStack.setBase('hud', { restoreFocus: false });
    if (starter) acquireRelic(starter, { silent: true });
    startChapter(0);
    addEffect('portal', { x: game.player.x, y: game.player.y + 8, color: CLASS_DATA[game.cls].color, r: 26, life: 0.8 });
    showToast('妖气自四方而来 · 自动出招已开启');
    maybeShowTip('move');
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
    game.rubble = [];
    game.swordRings = [];
    game.fireCorridor = null;
    game.furnaceZone = null;
    game.arenaZone = null;
    game.interlude = null;
    game.interludeStep = 'root';
    game.envTimer = idx === 0 ? BALANCE.environment.firstAt : BALANCE.environment.firstOtherAt;
    game.envCount = 0;
    resetTrialState();
    resetLockState();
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
    syncBossHud({ active: false });
    if (screenStack.topModalId()) screenStack.setBase('hud', { restoreFocus: false });
    game.state = 'playing';
    syncViewportMode();
    const stageParts = chapter.stages[0].name.split(' · ');
    showBanner(stageParts[1] || chapter.name, chapter.numeral);
    if (idx > 0) showToast(chapter.intro || `${chapter.name} · 妖气更盛`);
    if (game.pendingXp > 0) {
      const amount = game.pendingXp;
      game.pendingXp = 0;
      gainXp(amount, { interlude: true });
    }
    resetHudCache();
    updateHud();
  }

  function goHome() {
    closeConfirmDialog(false);
    closeUnlockModal();
    hideTipBanner();
    clearEndDaoji();
    clearRunRecap();
    closeRelicPopover();
    game.lockedBoonId = null;
    game.player = null;
    game.enemies = [];
    game.projectiles = [];
    game.enemyBullets = [];
    game.orbs = [];
    game.fields = [];
    game.rubble = [];
    game.swordRings = [];
    game.fireCorridor = null;
    game.furnaceZone = null;
    game.arenaZone = null;
    game.hazards = [];
    game.particles = [];
    game.effects = [];
    game.texts = [];
    game.boss = null;
    game.bossSpawned = false;
    game.pendingWin = 0;
    game.pendingChapter = 0;
    game.interlude = null;
    game.starterRelic = null;
    game.starterPickMode = 'start';
    game.pendingRunSetup = null;
    game.runSetup = null;
    game.runDifficulty = null;
    game.state = 'title';
    resetTrialState();
    resetLockState();
    if (dom.daojiPause) dom.daojiPause.innerHTML = '';
    resetHudCache();
    syncBossHud({ active: false });
    screenStack.setBase('title', { fallbackFocus: dom.startBtn });
    const homeCls = CLASS_DATA[pathPref.cls] ? pathPref.cls : 'sword';
    selectClass(homeCls);
    dom.artName.textContent = CLASS_DATA[homeCls].skill;
    renderMetaUI();
  }

  function pauseGame() {
    if (game.state !== 'playing') return;
    closeRelicPopover();
    hideTipBanner();
    game.state = 'paused';
    clearLockTapCandidates();
    syncAudioUI();
    syncRespiteHud();
    renderDaojiPanel(dom.daojiPause, game.player);
    screenStack.pushModal('pause', { base: 'hud' });
  }

  function resumeGame() {
    if (game.state !== 'paused') return;
    game.state = 'playing';
    screenStack.popModal('pause');
    syncRespiteHud();
    if (dom.daojiPause) dom.daojiPause.innerHTML = '';
    if (game.player) game.player.invuln = Math.max(game.player.invuln, 0.8);
  }

  function setEndDaojiExpanded(expanded) {
    const open = !!expanded && !!game.player;
    if (dom.daojiEnd) {
      if (open) {
        if (!dom.daojiEnd.innerHTML) {
          renderDaojiPanel(dom.daojiEnd, game.player, { fold: false });
        }
        dom.daojiEnd.classList.remove('is-hidden');
      } else {
        dom.daojiEnd.classList.add('is-hidden');
      }
    }
    if (dom.endModal) dom.endModal.classList.toggle('has-daoji', open);
    if (dom.endDaojiBtn) {
      dom.endDaojiBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      dom.endDaojiBtn.textContent = open ? '收起本局道基' : '查看本局道基';
    }
  }

  function clearEndDaoji() {
    setEndDaojiExpanded(false);
    if (dom.daojiEnd) dom.daojiEnd.innerHTML = '';
  }

  function toggleEndDaoji() {
    if (!dom.daojiEnd) return;
    const isOpen = !dom.daojiEnd.classList.contains('is-hidden');
    setEndDaojiExpanded(!isOpen);
  }

  function formatHitHp(value) {
    return value > 0 && value < 0.1 ? '<0.1' : String(+value.toFixed(1));
  }

  function deathOverview(hits) {
    const hit = hits[hits.length - 1];
    if (!hit) return '无受击记录';
    if (!hit.fatal) return '致命来源未知';
    return `致命一击：${hit.source.label}，实扣 ${formatHitHp(hit.hpLoss)}，受击前气血 ${formatHitHp(hit.hpBefore)} / ${formatHitHp(hit.maxHp)}。`;
  }

  function renderEndRecap(hits) {
    const recap = dom.endRecap;
    recap.open = false;
    recap.hidden = !hits.length;
    recap.querySelector('summary').textContent = hits.length ? `临终${cnNum(hits.length)}击` : '';
    recap.querySelector('ol').replaceChildren(...hits.map(hit => {
      const row = document.createElement('li');
      const when = document.createElement('small');
      when.textContent = `${CHAPTERS[hit.chapterIndex].name} · ${formatTime(hit.time)}`;
      const source = document.createElement('span');
      source.textContent = hit.source.label;
      const loss = document.createElement('b');
      loss.textContent = `实扣 ${formatHitHp(hit.hpLoss)}`;
      row.append(when, source);
      if (hit.fatal || hit.revived) {
        const mark = document.createElement('em');
        mark.className = hit.fatal ? 'fatal' : 'revived';
        mark.textContent = hit.fatal ? '致命' : '已续命';
        row.append(mark);
      }
      row.append(loss);
      return row;
    }));
  }

  function isSettingsOpen() { return screenStack.isOpen('settings'); }

  function openSettingsModal() {
    if (!dom.settingsScreen) return;
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    syncDisplayUI();
    syncAudioUI();
    syncUiPrefsUI();
    screenStack.pushModal('settings', { opener });
  }

  function closeSettingsModal() {
    return screenStack.popModal('settings');
  }

  function isGuideOpen() { return screenStack.isOpen('guide'); }

  function openGuideModal() {
    if (!dom.guideScreen) return;
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    if (dom.guideNote) dom.guideNote.textContent = '';
    screenStack.pushModal('guide', { opener });
  }

  function closeGuideModal() {
    return screenStack.popModal('guide');
  }

  function endNextHint(victory) {
    const ready = affordableUnlocks();
    if (victory) {
      return ready.length
        ? `下一步：道成已记入轮回录；回山门可在藏宝解锁研习 ${ready.length} 项新传承，或再入墨境换一脉。`
        : '下一步：道成已记入轮回录；可再入墨境换一脉，或回山门查看本局复盘与新劫数。';
    }
    return ready.length
      ? `下一步：道行已入账；回山门可在藏宝解锁研习 ${ready.length} 项新传承，或按 R 再入墨境。`
      : '下一步：道行已入账；回山门可调整脉与传承，或按 R 再入墨境再战。';
  }

  function endRun(victory) {
    if (game.state === 'over' || game.state === 'victory') return;
    closeRelicPopover();
    hideTipBanner();
    clearCheckpoint();
    game.lockedBoonId = null;
    if (victory) game.chapterCleared = CHAPTERS.length;
    else game.chapterCleared = Math.max(game.chapterCleared, game.chapterIndex);
    const daoGain = awardDao(victory);
    game.state = victory ? 'victory' : 'over';
    resetTrialState();
    resetLockState();
    clearEndDaoji();
    if (dom.endDaojiBtn) dom.endDaojiBtn.classList.toggle('is-hidden', !game.player);
    dom.end.classList.remove('victory');
    if (victory) dom.end.classList.add('victory');
    dom.endEyebrow.textContent = victory ? '天劫已渡 · 长生可期' : '魂归墨海 · 道心不灭';
    dom.endTitle.textContent = victory ? '道 成' : '道 陨';
    dom.endCopy.textContent = victory
      ? '五章连渡，墨境清明。天劫已散，长生自在脚下。'
      : deathOverview(recentHits);
    renderEndRecap(victory ? [] : recentHits);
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
    if (dom.endSeed) dom.endSeed.textContent = (game.runSeed || game.seedFixed) ? `${fmtSeed(game.runSeed)}${game.seedFixed ? ' · 指定' : ''}` : '—';
    if (dom.endSeedNote) dom.endSeedNote.textContent = '';
    if (dom.endNext) dom.endNext.textContent = endNextHint(victory);
    screenStack.pushModal('end', { base: 'hud', clearExisting: true, opener: null });
    dom.end.querySelector('.end-report').scrollTop = 0;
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
    recordRunStats(victory, dao);
    saveMeta();
    renderMetaUI();
    return dao;
  }

  /**
   * Compute prerequisite, affordability, and display state for one meta unlock.
   */
  function getUnlockStatus(id) {
    const def = UNLOCKS[id];
    if (!def) return null;
    const unlocked = !!meta.unlocks[id];
    const prereqMet = id === 'tier2'
      ? meta.victories >= 1
      : id === 'tier3'
        ? meta.tier2Victories >= 1
        : true;
    const affordable = !unlocked && prereqMet && meta.dao >= def.cost;
    const state = unlocked
      ? 'unlocked'
      : !prereqMet
        ? 'locked'
        : affordable
          ? 'affordable'
          : 'insufficient';
    const stateLabel = state === 'unlocked'
      ? '已解锁'
      : state === 'locked'
        ? '未达成前置'
        : state === 'affordable'
          ? '可解锁'
          : '道行不足';
    return { def, unlocked, prereqMet, affordable, state, stateLabel };
  }

  function affordableUnlocks() {
    return Object.keys(UNLOCKS)
      .map(getUnlockStatus)
      .filter((s) => s && s.affordable);
  }

  function nextUnlockHint() {
    const names = affordableUnlocks().map((s) => s.def.name);
    return names.length ? `可解锁 · ${names.join(' / ')}` : '';
  }

  function setMetaMsg(text) {
    if (dom.metaMsg) dom.metaMsg.textContent = text;
    if (dom.unlockMsg) dom.unlockMsg.textContent = text;
    clearTimeout(metaMsgTimer);
    metaMsgTimer = setTimeout(() => {
      if (dom.metaMsg) dom.metaMsg.textContent = '';
      if (dom.unlockMsg) dom.unlockMsg.textContent = '';
    }, 2400);
  }

  function buyUnlock(id) {
    const status = getUnlockStatus(id);
    if (!status || status.unlocked) return false;
    if (!status.prereqMet) {
      setMetaMsg(id === 'tier2' ? '需先通关一次' : '需先通关二劫');
      return false;
    }
    if (!status.affordable) {
      setMetaMsg('道行不足');
      return false;
    }
    meta.dao -= status.def.cost;
    meta.unlocks[id] = true;
    if (id === 'tier2') meta.difficulty = 'tier2';
    if (id === 'tier3') meta.difficulty = 'tier3';
    saveMeta();
    renderMetaUI();
    screenStack.ensureModalFocus('unlock');
    setMetaMsg(`已解锁 · ${status.def.name}`);
    AudioFX.level();
    return true;
  }

  function selectDifficulty(id) {
    if (!DIFFICULTIES[id]) return;
    if (id === 'tier2' && !meta.unlocks.tier2) return;
    if (id === 'tier3' && !meta.unlocks.tier3) return;
    const keepDiffFocus = !!(dom.diffRow && dom.diffRow.contains(document.activeElement));
    meta.difficulty = id;
    saveMeta();
    renderMetaUI();
    if (keepDiffFocus && dom.diffRow) {
      const btn = dom.diffRow.querySelector(`.diff-btn[data-diff="${id}"]`);
      if (btn && typeof btn.focus === 'function') btn.focus();
    }
  }

  function unlockCardHtml(status) {
    const d = status.def;
    const footText = status.state === 'affordable'
      ? '点击消耗道行解锁'
      : status.state === 'unlocked'
        ? '已纳入山门传承'
        : status.state === 'locked'
          ? '未达成前置条件'
          : `还差 ${Math.max(0, d.cost - meta.dao)} 道行`;
    return `<button class="unlock-card is-${status.state}" data-unlock="${d.id}" data-state="${status.state}" type="button" ${status.unlocked ? 'disabled' : ''} aria-disabled="${status.state !== 'affordable'}">
      <div class="unlock-card-top">
        <span class="unlock-tag">${d.tag}</span>
        <span class="unlock-status is-${status.state}">${status.stateLabel}</span>
      </div>
      <div class="unlock-card-head">
        <h3>${d.name}</h3>
        <span class="unlock-cost"><em>道行</em><b>${d.cost}</b></span>
      </div>
      <p class="unlock-desc">${d.detail || d.desc}</p>
      <div class="unlock-prereq ${status.prereqMet ? 'is-met' : 'is-unmet'}">
        <span>前置</span><b>${d.prereq}</b>
      </div>
      <div class="unlock-card-foot">
        <span>${footText}</span>
        ${status.state === 'affordable' ? '<i>开启 →</i>' : ''}
      </div>
    </button>`;
  }

  function starterPreviewHtml() {
    const unlocked = !!meta.unlocks.starter;
    const items = STARTER_RELICS.map((id) => relicById(id)).filter(Boolean).map((r) => `
      <div class="unlock-relic-item" data-relic="${r.id}">
        <span class="unlock-relic-glyph">${r.glyph}</span>
        <div class="unlock-relic-body">
          <div class="unlock-relic-title"><b>${r.name}</b><small>${r.kind}</small></div>
          <p>${r.desc}</p>
        </div>
      </div>
    `).join('');
    return `<div class="unlock-preview-head">
        <span>传家宝一览</span>
        <small>${unlocked ? '已解锁 · 开局三选一' : '解锁「传家宝」后可于开局择一带入'}</small>
      </div>
      <div class="unlock-relic-list">${items}</div>`;
  }

  /**
   * Render all meta unlocks and starter relic previews inside #unlock-screen.
   */
  function renderUnlockModal() {
    if (dom.unlockDaoValue) dom.unlockDaoValue.textContent = String(meta.dao);
    if (dom.unlockGrid) {
      const cards = Object.keys(UNLOCKS)
        .map(getUnlockStatus)
        .filter(Boolean)
        .map(unlockCardHtml)
        .join('');
      dom.unlockGrid.innerHTML = cards;
      dom.unlockGrid.querySelectorAll('.unlock-card').forEach((btn) => {
        btn.addEventListener('click', () => buyUnlock(btn.dataset.unlock));
      });
    }
    if (dom.unlockPreview) {
      dom.unlockPreview.classList.toggle('is-unlocked', !!meta.unlocks.starter);
      dom.unlockPreview.innerHTML = starterPreviewHtml();
    }
  }

  function renderMetaUI() {
    if (!dom.daoValue) return;
    dom.daoValue.textContent = String(meta.dao);
    if (dom.diffRow) {
      const diffButtons = Object.values(DIFFICULTIES).map((d) => {
        const unlocked = d.id === 'tier1' || (d.id === 'tier2' ? meta.unlocks.tier2 : meta.unlocks.tier3);
        const active = meta.difficulty === d.id;
        const lockNote = d.id === 'tier2'
          ? (meta.victories < 1 ? '（需先通关一劫后解锁）' : '（可于藏宝解锁开启）')
          : d.id === 'tier3'
            ? (meta.tier2Victories < 1 ? '（需先通关二劫后解锁）' : '（可于藏宝解锁开启）')
            : '';
        const title = unlocked ? d.desc : `${d.desc}${lockNote}`;
        return `<button class="diff-btn${active ? ' active' : ''}${unlocked ? '' : ' is-locked'}" data-diff="${d.id}" type="button" ${unlocked ? '' : 'disabled'} title="${title}">${d.name}${unlocked ? '' : '<span class="diff-lock" aria-hidden="true">锁</span>'}</button>`;
      }).join('');
      dom.diffRow.innerHTML = diffButtons;
      dom.diffRow.querySelectorAll('.diff-btn').forEach((btn) => {
        bindGuardedClick(btn, () => selectDifficulty(btn.dataset.diff));
      });
    }
    const ready = affordableUnlocks();
    const hint = nextUnlockHint();
    if (dom.openUnlockBtn) {
      dom.openUnlockBtn.classList.toggle('has-unlock', ready.length > 0);
      dom.openUnlockBtn.title = hint || '查看传家宝与劫数解锁进度';
    }
    if (dom.unlockBadge) {
      dom.unlockBadge.classList.toggle('is-hidden', ready.length === 0);
      dom.unlockBadge.textContent = ready.length > 0 ? String(ready.length) : '';
    }
    const honorCount = earnedAchievementCount();
    if (dom.recordBadge) {
      dom.recordBadge.classList.toggle('is-hidden', honorCount === 0);
      dom.recordBadge.textContent = honorCount > 0 ? `${honorCount}/${ACHIEVEMENTS.length}` : '';
    }
    renderUnlockModal();
    renderTitleSetup();
    if (isRecordOpen()) renderRecordModal(recordActiveTab);
  }

  function reloadSaveState() {
    meta = loadMeta();
    reseedCodexFromMeta();
    if (pendingSaveMigration) {
      syncCodexToMeta();
      writeSaveRaw(true);
      pendingSaveMigration = false;
    }
    renderMetaUI();
    if (isRecordOpen()) renderRecordModal(recordActiveTab);
    return probe.saveState();
  }

  function isUnlockOpen() {
    return screenStack.isOpen('unlock');
  }

  /**
   * Open the meta unlocks modal (#unlock-screen) and focus an actionable control.
   */
  function openUnlockModal() {
    if (!dom.unlockScreen || game.state !== 'title') return;
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    if (dom.unlockMsg) dom.unlockMsg.textContent = '';
    renderUnlockModal();
    screenStack.pushModal('unlock', { base: 'title', opener });
    if (dom.unlockModal) dom.unlockModal.scrollTop = 0;
  }

  function closeUnlockModal() {
    return screenStack.popModal('unlock');
  }

  /* ---------- 轮回录 / 道藏 / 成就 / 存档 UI ---------- */
  let recordActiveTab = 'history';
  let recordCodexKind = 'boons';
  let saveIoMsg = '';

  function setSaveIoMsg(text) {
    saveIoMsg = text || '';
    const el = $('save-io-msg');
    if (el) el.textContent = saveIoMsg;
  }

  function stampLabel(ts) {
    if (!ts) return '';
    const d = new Date(ts);
    if (Number.isNaN(d.getTime())) return '';
    const p2 = (n) => String(n).padStart(2, '0');
    return `${p2(d.getMonth() + 1)}-${p2(d.getDate())} ${p2(d.getHours())}:${p2(d.getMinutes())}`;
  }

  function dateLabel(ts) {
    if (!ts) return '';
    const d = new Date(ts);
    if (Number.isNaN(d.getTime())) return '';
    const p2 = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
  }

  function renderCheckpointRow() {
    if (!dom.checkpointRow) return;
    const cp = loadCheckpoint();
    if (!cp) {
      dom.checkpointRow.classList.add('is-hidden');
      return;
    }
    dom.checkpointRow.classList.remove('is-hidden');
    if (dom.resumeCheckpointBtn) {
      dom.resumeCheckpointBtn.textContent = `续行 · ${CHAPTERS[cp.chapterIndex].numeral}`;
    }
    if (dom.checkpointText) {
      dom.checkpointText.textContent = `${CHAPTERS[cp.chapterIndex].name} · ${CLASS_DATA[cp.setup.cls].name} · 斩妖 ${cp.kills} · 命盘 ${fmtSeed(cp.runSeed)}`;
    }
  }

  function renderMetaIssue() {
    if (!dom.metaIssue) return;
    if (metaLoadIssue === 'corrupt') {
      dom.metaIssue.classList.remove('is-hidden');
      dom.metaIssue.textContent = '旧存档无法解析，原文已另存备份；可在「轮回录 · 存档」导入或还原。';
    } else {
      dom.metaIssue.classList.add('is-hidden');
      dom.metaIssue.textContent = '';
    }
  }

  function recordHistoryHtml() {
    const s = meta.stats;
    const summary = `
      <div class="record-summary">
        <div><span>总对局</span><b>${s.runs}</b></div>
        <div><span>道成</span><b>${s.victories}</b></div>
        <div><span>道陨</span><b>${s.deaths}</b></div>
        <div><span>总斩妖</span><b>${s.kills}</b></div>
        <div><span>总时长</span><b>${formatTime(s.time)}</b></div>
        <div><span>融合次数</span><b>${s.fusions}</b></div>
      </div>`;
    const classCards = CLASS_KEYS.map((cls) => {
      const c = s.byClass[cls];
      const data = CLASS_DATA[cls];
      return `<div class="record-class-card" data-cls="${cls}">
        <div class="record-class-head"><i>${data.tag}</i><b>${data.name}</b></div>
        <div class="record-class-stats">
          <span>局数 <b>${c.runs}</b></span>
          <span>通关 <b>${c.victories}</b></span>
          <span>最高章 <b>${c.bestChapter ? CHAPTERS[c.bestChapter - 1].name : '—'}</b></span>
          <span>单局斩妖 <b>${c.bestKills}</b></span>
          <span>最快通关 <b>${c.bestTime ? formatTime(c.bestTime) : '—'}</b></span>
        </div>
      </div>`;
    }).join('');
    const entries = meta.history.slice().reverse();
    const list = entries.length
      ? entries.map((e) => `<li class="record-run ${e.victory ? 'is-victory' : 'is-fall'}">
          <span class="run-seal" data-cls="${e.cls}">${e.victory ? '成' : '陨'}</span>
          <div class="run-main">
            <div class="run-title"><b>${CLASS_DATA[e.cls].name}</b><span>${CHAPTERS[e.chapter - 1].numeral} · ${e.chapterName}</span><em>${e.victory ? '道成' : '道陨'}</em></div>
            <div class="run-meta"><span>斩妖 ${e.kills}</span><span>存活 ${formatTime(e.time)}</span><span>${cnNum(e.level)}重</span><span>道行 +${e.dao}</span><span>遗物 ${e.relics}</span><span>命盘 ${fmtSeed(e.seed)}${e.fixedSeed ? ' · 指定' : ''}</span></div>
          </div>
          <small class="run-at">${stampLabel(e.at)}</small>
        </li>`).join('')
      : '<li class="record-empty">尚无对局记录。踏入墨境完成一局后，摘要会留在这里。</li>';
    return `${summary}
      <h3 class="record-subhead">四脉修行里程碑</h3>
      <div class="record-class-grid">${classCards}</div>
      <h3 class="record-subhead">最近对局 <small>最多保留近 ${HISTORY_LIMIT} 局 · 现有 ${meta.history.length} 条</small></h3>
      <ol class="record-history-list">${list}</ol>`;
  }

  function enemyChapterNames(type) {
    const names = [];
    for (const ch of CHAPTERS) {
      if ((ch.pool || []).some((p) => p.type === type) || (ch.trial && ch.trial.eliteType === type) || ch.bossType === type) names.push(ch.name);
    }
    return names.length ? names.join(' / ') : '游荡妖物';
  }

  function enemyTraitLabels(def) {
    const labels = [];
    if (def.boss) labels.push('首领');
    if (def.ranged) labels.push('远程');
    if (def.charger) labels.push('冲锋');
    if (def.slam) labels.push('砸地');
    if (def.deathBomb) labels.push('自爆');
    if (def.split) labels.push('分裂');
    if (def.support) labels.push('支援');
    if (def.shieldFrac) labels.push(`护盾 ${Math.round(def.shieldFrac * 100)}%`);
    if (def.fireTrail) labels.push('地火');
    return labels;
  }

  function codexBoonsHtml() {
    return UPGRADES.map((u) => {
      const known = codexSeen.boons.has(u.id);
      const clsTag = upgradeClassTag(u);
      const branch = u.branch ? ` · ${u.branch}` : '';
      const rarity = RARITY[u.rarity] ? RARITY[u.rarity].label : '';
      const body = known
        ? `<p class="codex-desc">${u.tiers.map((t) => stripTags(t.desc)).join('；')}</p>`
        : '<p class="codex-desc is-unknown">未遇 · 首次悟得后揭示完整效果</p>';
      return `<li class="codex-item ${known ? 'is-known' : 'is-unknown'}" data-id="${u.id}">
        <div class="codex-item-head"><span class="codex-glyph">${u.glyph}</span><b>${u.name}</b><small>${rarity} · ${clsTag}${branch} · 至多 ${u.max} 层</small><em>${known ? '已录' : '未遇'}</em></div>
        ${body}
      </li>`;
    }).join('');
  }

  function codexRelicsHtml() {
    return RELICS.map((r) => {
      const known = codexSeen.relics.has(r.id);
      return `<li class="codex-item ${known ? 'is-known' : 'is-unknown'}" data-id="${r.id}">
        <div class="codex-item-head"><span class="codex-glyph">${r.glyph}</span><b>${r.name}</b><small>${r.kind} · 遗物</small><em>${known ? '已录' : '未遇'}</em></div>
        <p class="codex-desc${known ? '' : ' is-unknown'}">${known ? stripTags(r.desc) : '未遇 · 首次收取后揭示完整效果'}</p>
      </li>`;
    }).join('');
  }

  function codexEnemiesHtml() {
    return Object.entries(ENEMY_TYPES).map(([id, def]) => {
      const known = codexSeen.enemies.has(id);
      const traits = enemyTraitLabels(def);
      return `<li class="codex-item ${known ? 'is-known' : 'is-unknown'}" data-id="${id}">
        <div class="codex-item-head"><span class="codex-glyph">${def.boss ? '王' : '妖'}</span><b>${def.name}</b><small>${enemyChapterNames(id)}</small><em>${known ? '已录' : '未遇'}</em></div>
        <p class="codex-desc${known ? '' : ' is-unknown'}">${known
          ? `气血 ${def.hp} · 伤害 ${def.damage} · 修为 ${def.xp}${traits.length ? ` · ${traits.join(' / ')}` : ''}`
          : '未遇 · 遭遇后揭示气血、伤害与行为特性'}</p>
      </li>`;
    }).join('');
  }

  function codexFusionsHtml() {
    return FUSIONS.map((f) => {
      const known = codexSeen.fusions.has(f.id);
      const reqs = (f.requires || []).map((r) => `${r.branch} ≥${r.minStacks} 层`).join(' 且 ');
      return `<li class="codex-item ${known ? 'is-known' : 'is-unknown'}" data-id="${f.id}">
        <div class="codex-item-head"><span class="codex-glyph">融</span><b>${f.name}</b><small>${f.category}${reqs ? ` · ${reqs}` : ''}</small><em>${known ? '已录' : '未遇'}</em></div>
        <p class="codex-desc${known ? '' : ' is-unknown'}">${known ? stripTags(f.desc) : '未遇 · 于悟道中参悟后揭示完整效果'}</p>
      </li>`;
    }).join('');
  }

  function recordCodexHtml() {
    const kinds = [
      { id: 'boons', label: '机缘', total: UPGRADES.length },
      { id: 'relics', label: '遗物', total: RELICS.length },
      { id: 'enemies', label: '妖物', total: ENEMY_ID_SET.size },
      { id: 'fusions', label: '融合神通', total: FUSIONS.length }
    ];
    const buttons = kinds.map((k) => `<button class="codex-kind-btn${k.id === recordCodexKind ? ' is-active' : ''}" type="button" data-kind="${k.id}" aria-pressed="${k.id === recordCodexKind ? 'true' : 'false'}">${k.label} <b>${codexSeen[k.id].size}/${k.total}</b></button>`).join('');
    let list = '';
    if (recordCodexKind === 'boons') list = codexBoonsHtml();
    else if (recordCodexKind === 'relics') list = codexRelicsHtml();
    else if (recordCodexKind === 'enemies') list = codexEnemiesHtml();
    else list = codexFusionsHtml();
    return `<div class="codex-kinds" role="group" aria-label="道藏类别">${buttons}</div>
      <p class="codex-note">基础分类始终可见；完整效果、妖物特性与数值在首次获得或遭遇后揭示。</p>
      <ul class="codex-list">${list}</ul>`;
  }

  function recordAchievementsHtml() {
    const earned = earnedAchievementCount();
    const list = ACHIEVEMENTS.map((a) => {
      const at = meta.achievements[a.id];
      return `<li class="achievement-item ${at ? 'is-earned' : 'is-locked'}" data-id="${a.id}">
        <span class="achievement-seal">${a.glyph}</span>
        <div class="achievement-main"><b>${a.name}</b><p>${a.desc}</p></div>
        <em>${at ? `已得 · ${dateLabel(at)}` : '未得'}</em>
      </li>`;
    }).join('');
    return `<div class="record-summary achievement-summary"><div><span>已得荣誉</span><b>${earned}/${ACHIEVEMENTS.length}</b></div><div class="achievement-note">成就只授予荣誉印章，不发放道行，不影响战斗数值。</div></div>
      <ul class="achievement-list">${list}</ul>`;
  }

  function recordSaveHtml() {
    const backup = readBackupInfo();
    const complete = meta.unlocks.starter && meta.unlocks.tier2 && meta.unlocks.tier3;
    const issue = metaLoadIssue === 'corrupt'
      ? '<p class="save-warning">检测到旧存档无法解析，原文已另存损坏副本。</p>'
      : '';
    const backupText = backup.exists
      ? `备份存在${backup.version != null ? ` · 版本 v${backup.version}` : ''}${backup.at ? ` · ${stampLabel(backup.at)}` : ''}${backup.reason ? ` · ${backup.reason}` : ''}`
      : '尚无备份';
    return `<div class="save-state">
        ${issue}
        <div class="save-state-row"><span>存档结构</span><b>v${meta.saveVersion || SAVE_VERSION}</b><span>解锁</span><b>${complete ? '全部' : `${meta.unlocks.starter ? 1 : 0}·${meta.unlocks.tier2 ? 1 : 0}·${meta.unlocks.tier3 ? 1 : 0}`}</b><span>状态</span><b>${backupText}</b></div>
        <p class="save-hint">导入、还原或清档前会先备份当前主存档；备份只保留最近一次自动留底。</p>
      </div>
      <label class="save-io-label" for="save-io-text">存档文本（导出后可复制保存；导入时粘贴后点「导入」）</label>
      <textarea id="save-io-text" class="save-io-text" rows="7" spellcheck="false" aria-describedby="save-io-msg"></textarea>
      <div class="save-io-actions">
        <button id="save-export-btn" class="ghost-button tiny" type="button">导出</button>
        <button id="save-copy-btn" class="ghost-button tiny" type="button">复制</button>
        <button id="save-import-btn" class="ghost-button tiny" type="button">导入</button>
        <button id="save-restore-btn" class="ghost-button tiny" type="button" ${backup.exists ? '' : 'disabled'}>还原备份</button>
      </div>
      <p id="save-io-msg" class="save-io-msg" role="status" aria-live="polite">${saveIoMsg}</p>`;
  }

  function bindRecordSavePanel() {
    const ta = $('save-io-text');
    const exportBtn = $('save-export-btn');
    const copyBtn = $('save-copy-btn');
    const importBtn = $('save-import-btn');
    const restoreBtn = $('save-restore-btn');
    if (exportBtn) bindGuardedClick(exportBtn, () => {
      if (ta) {
        ta.value = exportSaveText();
        ta.focus();
        if (typeof ta.select === 'function') ta.select();
      }
      setSaveIoMsg('已生成存档文本');
    });
    if (copyBtn) bindGuardedClick(copyBtn, () => {
      const text = ta && ta.value ? ta.value : exportSaveText();
      copyTextToClipboard(text).then((ok) => setSaveIoMsg(ok ? '已复制存档文本' : '复制失败，请手动全选复制'));
    });
    if (importBtn) bindGuardedClick(importBtn, () => {
      const text = ta ? ta.value : '';
      const parsed = parseImportPayload(text);
      if (!parsed.ok) { setSaveIoMsg(`导入失败：${parsed.error}`); return; }
      const unlocked = [parsed.meta.unlocks.starter ? '传家宝' : null, parsed.meta.unlocks.tier2 ? '二劫' : null, parsed.meta.unlocks.tier3 ? '三劫' : null].filter(Boolean);
      openConfirmDialog({
        eyebrow: '存档导入',
        title: '覆盖当前进度',
        message: `将导入 道行 ${parsed.meta.dao}、解锁 ${unlocked.length ? unlocked.join(' / ') : '无'}、轮回录 ${parsed.meta.history.length} 条。当前主存档会先写入备份，检查点将清除。`,
        confirmText: '确认导入',
        danger: true,
        onConfirm: () => {
          const res = importSaveText(text);
          setSaveIoMsg(res.ok ? '已导入并保存' : `导入失败：${res.error}`);
          renderRecordModal('save');
        }
      });
    });
    if (restoreBtn) bindGuardedClick(restoreBtn, () => {
      const backup = readBackupInfo();
      if (!backup.exists) { setSaveIoMsg('没有可用备份'); return; }
      openConfirmDialog({
        eyebrow: '还原备份',
        title: '还原上次备份',
        message: `将用备份${backup.version != null ? `（v${backup.version}）` : ''}覆盖当前进度；当前主存档会先写入备份。`,
        confirmText: '确认还原',
        danger: true,
        onConfirm: () => {
          const res = restoreBackup();
          setSaveIoMsg(res.ok ? '已还原备份' : `还原失败：${res.error}`);
          renderRecordModal('save');
        }
      });
    });
  }

  function renderRecordModal(tab) {
    if (!dom.recordModal) return;
    const validTabs = ['history', 'codex', 'achievements', 'save'];
    if (tab && validTabs.includes(tab)) recordActiveTab = tab;
    if (dom.recordTabs) {
      dom.recordTabs.querySelectorAll('.modal-tab').forEach((btn) => {
        const on = btn.dataset.tab === recordActiveTab;
        btn.classList.toggle('is-active', on);
        btn.setAttribute('aria-selected', on ? 'true' : 'false');
      });
    }
    if (dom.recordBody) dom.recordBody.dataset.activeTab = recordActiveTab;
    const panels = [
      ['history', dom.recordPanelHistory],
      ['codex', dom.recordPanelCodex],
      ['achievements', dom.recordPanelAchievements],
      ['save', dom.recordPanelSave]
    ];
    for (const [name, el] of panels) {
      if (!el) continue;
      const on = name === recordActiveTab;
      el.classList.toggle('is-hidden', !on);
      if (!on) continue;
      if (name === 'history') el.innerHTML = recordHistoryHtml();
      else if (name === 'codex') {
        el.innerHTML = recordCodexHtml();
        el.querySelectorAll('.codex-kind-btn').forEach((btn) => {
          bindGuardedClick(btn, () => {
            recordCodexKind = btn.dataset.kind;
            renderRecordModal('codex');
          });
        });
      } else if (name === 'achievements') el.innerHTML = recordAchievementsHtml();
      else if (name === 'save') {
        el.innerHTML = recordSaveHtml();
        bindRecordSavePanel();
      }
    }
  }

  function isRecordOpen() {
    return screenStack.isOpen('record');
  }

  function openRecordModal(tab) {
    if (!dom.recordScreen || game.state !== 'title' || isConfirmOpen()) return false;
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    saveIoMsg = '';
    renderRecordModal(tab || recordActiveTab);
    screenStack.pushModal('record', { base: 'title', opener });
    if (dom.recordModal) dom.recordModal.scrollTop = 0;
    return true;
  }

  function closeRecordModal() {
    return screenStack.popModal('record');
  }

  const mobileViewportMq = window.matchMedia ? window.matchMedia('(max-width: 900px), (max-height: 610px)') : null;
  const coarsePointerMq = window.matchMedia ? window.matchMedia('(pointer: coarse)') : null;
  let isTouchMode = !!(coarsePointerMq && coarsePointerMq.matches)
    || (typeof navigator !== 'undefined' && navigator.maxTouchPoints > 0);
  let savedModalScrollY = 0;

  /** Update input-mode class (`is-touch`) on body so keyboard hints adapt cleanly. */
  function setTouchMode(enabled) {
    isTouchMode = !!enabled;
    document.body.classList.toggle('is-touch', isTouchMode);
  }

  /** Sync viewport layout classes (`is-playing`, `is-portrait-battle`, `is-mobile-scroll`, `is-modal-open`, `is-touch`). */
  function syncViewportMode() {
    const isPlaying = game.state === 'playing';
    const isNarrowOrShort = mobileViewportMq ? mobileViewportMq.matches : (window.innerWidth <= 900 || window.innerHeight <= 610);
    const isPortraitBattle = isPlaying && window.innerHeight > window.innerWidth;
    const isModalOpen = screenStack.hasModal();
    const wasModalOpen = document.body.classList.contains('is-modal-open');
    if (isModalOpen && !wasModalOpen && !isPlaying) {
      savedModalScrollY = window.scrollY || window.pageYOffset || 0;
    }
    document.documentElement.classList.toggle('is-playing', isPlaying);
    document.body.classList.toggle('is-playing', isPlaying);
    document.body.classList.toggle('is-portrait-battle', isPortraitBattle);
    document.body.classList.toggle('is-mobile-scroll', game.state === 'title' && isNarrowOrShort && !isModalOpen);
    document.documentElement.classList.toggle('is-modal-open', isModalOpen);
    document.body.classList.toggle('is-modal-open', isModalOpen);
    document.body.classList.toggle('is-touch', isTouchMode);
    if (!isModalOpen && wasModalOpen) {
      const restoreY = game.state === 'title' ? savedModalScrollY : 0;
      savedModalScrollY = 0;
      if (restoreY > 0 && typeof window.scrollTo === 'function') {
        window.scrollTo(0, restoreY);
      }
    }
    if (!isPlaying) {
      resetJoystick();
      closeRelicPopover();
      clearLockTapCandidates();
    }
    syncRespiteHud();
  }

  let confirmState = null;

  function isConfirmOpen() {
    return screenStack.isOpen('confirm');
  }

  /**
   * Open the reusable ink-styled confirmation dialog.
   * Supports OK/Cancel buttons, backdrop click, Enter confirm, and ESC cancel.
   */
  function openConfirmDialog(opts = {}) {
    if (!dom.confirmScreen) {
      if (typeof opts.onConfirm === 'function') opts.onConfirm();
      return;
    }
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const danger = !!opts.danger;
    if (dom.confirmEyebrow) dom.confirmEyebrow.textContent = opts.eyebrow || '慎重抉择';
    if (dom.confirmTitle) dom.confirmTitle.textContent = opts.title || '确 认';
    if (dom.confirmMessage) dom.confirmMessage.textContent = opts.message || '';
    if (dom.confirmOkText) dom.confirmOkText.textContent = opts.confirmText || '确认';
    if (dom.confirmCancelBtn) dom.confirmCancelBtn.textContent = opts.cancelText || '取消';
    if (dom.confirmModal) dom.confirmModal.classList.toggle('is-danger', danger);
    if (dom.confirmOkBtn) dom.confirmOkBtn.classList.toggle('is-danger', danger);
    confirmState = {
      onConfirm: typeof opts.onConfirm === 'function' ? opts.onConfirm : null,
      onCancel: typeof opts.onCancel === 'function' ? opts.onCancel : null
    };
    screenStack.pushModal('confirm', {
      opener,
      focusTarget: () => (danger ? dom.confirmCancelBtn : dom.confirmOkBtn)
    });
  }

  function closeConfirmDialog(confirmed = false) {
    if (!isConfirmOpen()) return false;
    const state = confirmState;
    confirmState = null;
    screenStack.popModal('confirm');
    if (confirmed && state && state.onConfirm) state.onConfirm();
    else if (!confirmed && state && state.onCancel) state.onCancel();
    return true;
  }

  function performResetSave() {
    backupExistingSave('before-reset');
    try { localStorage.removeItem(SAVE_KEY); } catch (err) { /* ignore */ }
    meta = defaultMeta();
    metaLoadIssue = null;
    reseedCodexFromMeta();
    clearCheckpoint();
    saveMeta({ force: true });
    if (!meta.unlocks.starter) pathPref.starter = null;
    if (pathPref.mode === 'directed') {
      const prefCls = CLASS_DATA[pathPref.cls] ? pathPref.cls : 'sword';
      if (!classBranches(prefCls).includes(pathPref.primary)) {
        pathPref.mode = 'random';
        pathPref.primary = null;
      }
    }
    savePathPref();
    resetTrialState();
    resetLockState();
    renderMetaUI();
    setMetaMsg('存档已清除');
  }

  function resetSave() {
    openConfirmDialog({
      eyebrow: '山门清档',
      title: '清除道行',
      message: '确定清除所有道行与传家宝、劫数解锁进度？此举不可挽回。',
      confirmText: '确定清档',
      cancelText: '再想想',
      danger: true,
      onConfirm: performResetSave
    });
  }

  let lastChoicePageChangeClick = null;

  function enterInterlude() {
    if (game.state !== 'playing') return;
    closeRelicPopover();
    hideTipBanner();
    game.lockedBoonId = null;
    const p = game.player;
    game.pendingChapter = 0;
    game.pendingWin = 0;
    game.state = 'interlude';
    resetTrialState();
    resetLockState();
    game.interludeStep = 'root';
    // null 表示本次劫余尚未抽取；空数组也是需要保留的抽取结果。
    game.interludeRelics = null;
    game.interludeUpgrades = null;
    game.chapterCleared = Math.max(game.chapterCleared, game.chapterIndex + 1);
    const healed = Math.min(p.maxHp - p.hp, p.maxHp * 0.25);
    p.hp = Math.min(p.maxHp, p.hp + healed);
    p.invuln = Math.max(p.invuln, 1.2);
    game.enemies = [];
    game.projectiles = [];
    game.enemyBullets = [];
    game.hazards = [];
    game.fields = [];
    game.rubble = [];
    game.swordRings = [];
    game.fireCorridor = null;
    game.furnaceZone = null;
    game.arenaZone = null;
    game.interlude = {
      fallbackXp: 0,
      kills: game.kills - game.chapterKillsStart,
      time: Math.round(game.chapterTime)
    };
    const chapter = CHAPTERS[game.chapterIndex];
    dom.interludeCopy.innerHTML = `${chapter.numeral} · ${chapter.name} 已清<br>本章斩妖 <b>${game.interlude.kills}</b> · 用时 <b>${formatTime(game.interlude.time)}</b> · 回复 <b>${Math.round(healed)}</b> 气血`;
    renderInterlude();
    screenStack.pushModal('interlude', { base: 'hud' });
    game.flash = Math.max(game.flash, 0.2);
    game.flashColor = '#9fe8d3';
    AudioFX.level();
  }

  /**
   * Switch a modal's active view tab ('cards' | 'daoji') and sync ARIA/active state.
   */
  function setModalTab(bodyEl, tabsEl, tab = 'cards') {
    const active = tab === 'daoji' ? 'daoji' : 'cards';
    if (bodyEl) {
      bodyEl.dataset.activeTab = active;
      collapseUpgradeDetails(bodyEl);
    }
    if (!tabsEl) return;
    tabsEl.querySelectorAll('.modal-tab').forEach((btn) => {
      const on = btn.dataset.tab === active;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-selected', on ? 'true' : 'false');
    });
  }

  /**
   * Bind click handlers on a modal tab bar to toggle between card choices and Daoji.
   */
  function bindModalTabs(tabsEl, bodyEl, onSwitch) {
    if (!tabsEl) return;
    tabsEl.querySelectorAll('.modal-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tab = btn.dataset.tab === 'daoji' ? 'daoji' : 'cards';
        setModalTab(bodyEl, tabsEl, tab);
        if (typeof onSwitch === 'function') onSwitch(tab);
      });
    });
  }

  function setInterludeDaoji(visible) {
    if (!dom.daojiInterlude || !dom.interludeBody) return;
    dom.daojiInterlude.classList.toggle('is-hidden', !visible);
    dom.interludeBody.classList.toggle('has-daoji', visible);
    if (dom.interludeTabs) dom.interludeTabs.classList.toggle('is-hidden', !visible);
    setModalTab(dom.interludeBody, dom.interludeTabs, 'cards');
    if (visible) {
      renderDaojiPanel(dom.daojiInterlude, game.player, { syncHeight: true, grid: dom.interludeGrid });
    } else {
      dom.daojiInterlude.style.height = '';
      dom.daojiInterlude.innerHTML = '';
    }
  }

  // 同一控件上的 pointer/click 防双触发（双击、触控合成点击、长按重复）。
  // 只对带指针信息的点击生效，不拦截键盘或程序触发的 click。
  function makeClickDebounce() {
    let last = null;
    return (e) => {
      const pointer = e.detail > 0 || !!e.pointerType;
      if (!pointer) return false;
      if (last && last.type === e.pointerType &&
          Math.hypot(e.clientX - last.x, e.clientY - last.y) <= 12 &&
          (e.detail > 1 || e.timeStamp - last.time < 250)) {
        last.time = e.timeStamp;
        return true;
      }
      last = { type: e.pointerType, x: e.clientX, y: e.clientY, time: e.timeStamp };
      return false;
    };
  }

  // 新增与既有按钮共用的安全点击入口：失效节点与同一手势的重复点击不再生效。
  function bindGuardedClick(button, fn) {
    if (!button) return;
    const debounce = makeClickDebounce();
    button.addEventListener('click', (e) => {
      if (!button.isConnected || debounce(e)) return;
      fn(e);
    });
  }

  function bindChoiceClick(button, choose) {
    const debounce = makeClickDebounce();
    button.addEventListener('click', (e) => {
      if (!button.isConnected) return;
      // 触屏连点的 detail 可能始终为 1。同一控件重复点击先拦截；
      // 另只拦截劫余或悟道换页后原处的连点，不给移到另一张卡的操作设置冷却。
      if (debounce(e)) return;
      const prev = lastChoicePageChangeClick;
      const pointer = e.detail > 0 || e.pointerType;
      if (pointer && prev && prev.type === e.pointerType &&
          Math.hypot(e.clientX - prev.x, e.clientY - prev.y) <= 12 &&
          (e.detail > 1 || e.timeStamp - prev.time < 250)) {
        prev.time = e.timeStamp;
        return;
      }
      const level = game.level;
      choose();
      // 只保护同步打开的劫余页与新一重悟道（含连升），不影响同一重的重掷。
      if (pointer && (game.state === 'interlude' || (game.state === 'levelup' && game.level > level))) {
        lastChoicePageChangeClick = { type: e.pointerType, x: e.clientX, y: e.clientY, time: e.timeStamp };
      }
    });
  }

  function toggleUpgradeDetail(btn) {
    if (!btn) return;
    const slot = btn.closest ? btn.closest('.upgrade-slot') : null;
    const panel = slot ? slot.querySelector('.upgrade-detail') : null;
    const open = btn.getAttribute('aria-expanded') === 'true';
    const nextOpen = !open;
    btn.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
    btn.classList.toggle('is-open', nextOpen);
    btn.title = nextOpen ? '收起详情' : '展开详情';
    if (panel) {
      panel.hidden = !nextOpen;
      panel.classList.toggle('is-hidden', !nextOpen);
    }
  }

  function collapseUpgradeDetails(scope) {
    if (!scope || !scope.querySelectorAll) return;
    scope.querySelectorAll('.upgrade-detail-btn').forEach((btn) => {
      btn.setAttribute('aria-expanded', 'false');
      btn.classList.remove('is-open');
      btn.title = '展开详情';
      const slot = btn.closest ? btn.closest('.upgrade-slot') : null;
      const panel = slot ? slot.querySelector('.upgrade-detail') : null;
      if (panel) {
        panel.hidden = true;
        panel.classList.add('is-hidden');
      }
    });
  }

  function bindUpgradeDetailToggles(scope) {
    if (!scope || !scope.querySelectorAll) return;
    scope.querySelectorAll('.upgrade-detail-btn').forEach((btn) => {
      if (btn.dataset.detailBound === '1') return;
      btn.dataset.detailBound = '1';
      let last = null;
      btn.addEventListener('click', (e) => {
        if (!btn.isConnected) return;
        const pointer = e.detail > 0 || e.pointerType;
        if (pointer && last && last.type === e.pointerType &&
            Math.hypot(e.clientX - last.x, e.clientY - last.y) <= 12 &&
            (e.detail > 1 || e.timeStamp - last.time < 250)) {
          last.time = e.timeStamp;
          return;
        }
        if (pointer) last = { type: e.pointerType, x: e.clientX, y: e.clientY, time: e.timeStamp };
        toggleUpgradeDetail(btn);
      });
    });
  }

  /** Render the `#interlude-back` button inside `#interlude-hint` and bind its click handler. */
  function renderInterludeBackButton() {
    const xp = game.interlude.fallbackXp;
    const hint = xp ? `遗物已尽 · 确认淬炼后次章另得 ${xp} 修为 ` : '';
    dom.interludeHint.innerHTML = `${hint}<button id="interlude-back" class="ghost-button tiny" type="button">← 返回</button>`;
    const back = $('interlude-back');
    if (back) bindChoiceClick(back, backInterlude);
  }

  const REJUVENATION_RATE = 0.3;
  const FULL_HP_XP = 20;
  function fullHpForRejuvenation(p) {
    return p.hp >= p.maxHp - 0.01;
  }

  function renderInterlude() {
    lastChoicePageChangeClick = null;
    setInterludeDaoji(false);
    dom.interludeGrid.classList.remove('four');
    if (game.interludeStep === 'root') {
      const fullHp = fullHpForRejuvenation(game.player);
      const healPercent = daoPct(REJUVENATION_RATE);
      const fullRelics = relicBarFull(game.player);
      const emptyRelics = game.interludeRelics === null
        ? RELICS.every(r => game.player.relicIds.has(r.id))
        : !game.interludeRelics.length;
      const emptyUpgrades = game.interludeUpgrades === null
        ? !UPGRADES.some(u => canChooseUpgrade(u, game.player))
        : !game.interludeUpgrades.length;
      const upgradeDesc = emptyUpgrades
        ? '机缘已尽，改为回春。'
        : `从最多 ${upgradeChoiceLimit(game.player)} 张机缘中择一参悟，计入已悟层次。`;
      let relicDesc = '从尚未持有的遗物中择一收取。';
      if (emptyRelics) {
        relicDesc = emptyUpgrades
          ? `遗物与机缘已尽，次章得 <b>${FULL_RELIC_XP}</b> 修为，另获回春。`
          : `遗物已尽，次章得 <b>${FULL_RELIC_XP}</b> 修为，须先确认淬炼。`;
      } else if (fullRelics) {
        relicDesc = `遗物栏已满，确认后次章改得 <b>${FULL_RELIC_XP}</b> 修为，不更换遗物。`;
      }
      dom.interludeHint.innerHTML = '择一项际遇<span class="key-hint"> · 按 <kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd> 选择</span>';
      dom.interludeGrid.innerHTML = `
        <button class="upgrade-card reward-card" data-index="0" data-rarity="epic" type="button">
          <div class="upgrade-top"><span class="upgrade-icon">春</span><span class="upgrade-meta"><small>体魄 · 劫余</small><b>回春</b></span><span class="upgrade-rank">${fullHp ? '修为' : `+${healPercent}`}</span></div>
          <p class="upgrade-desc">${fullHp ? `气血已满，次章改得 <b>${FULL_HP_XP}</b> 修为。` : `回复 <b>${healPercent}</b> 最大气血，溢出不折算。`}</p>
          <div class="upgrade-foot"><em>点击择取</em><span class="upgrade-key">1</span></div>
        </button>
        <button class="upgrade-card reward-card" data-index="1" data-rarity="epic" type="button">
          <div class="upgrade-top"><span class="upgrade-icon">宝</span><span class="upgrade-meta"><small>奇物 · 遗物</small><b>取宝</b></span><span class="upgrade-rank">${fullRelics || emptyRelics ? '修为' : '遗'}</span></div>
          <p class="upgrade-desc">${relicDesc}</p>
          <div class="upgrade-foot"><em>点击开启</em><span class="upgrade-key">2</span></div>
        </button>
        <button class="upgrade-card reward-card" data-index="2" data-rarity="epic" type="button">
          <div class="upgrade-top"><span class="upgrade-icon">悟</span><span class="upgrade-meta"><small>劫余 · 机缘</small><b>淬炼</b></span><span class="upgrade-rank">${emptyUpgrades ? '回春' : '+1'}</span></div>
          <p class="upgrade-desc">${upgradeDesc}</p>
          <div class="upgrade-foot"><em>${emptyUpgrades ? '点击择取' : '点击参悟'}</em><span class="upgrade-key">3</span></div>
        </button>`;
      dom.interludeGrid.querySelectorAll('.reward-card').forEach((card) => {
        bindChoiceClick(card, () => chooseInterlude(Number(card.dataset.index)));
      });
    } else {
      if (game.interludeStep === 'relic') {
        const fullRelics = relicBarFull(game.player);
        dom.interludeGrid.innerHTML = game.interludeRelics.map((r, i) => relicCardHtml(r, i, fullRelics)).join('');
        dom.interludeGrid.querySelectorAll('.reward-card').forEach((card) => {
          bindChoiceClick(card, () => pickInterludeRelic(card.dataset.id));
        });
      } else {
        dom.interludeGrid.classList.toggle('four', game.interludeUpgrades.length === 4);
        dom.interludeGrid.innerHTML = game.interludeUpgrades.map((u, i) => upgradeCardHtml(u, i, { reward: true, kind: 'upgrade', detailPrefix: 'interlude' })).join('');
        setInterludeDaoji(true);
        dom.interludeGrid.querySelectorAll('.reward-card').forEach((card) => {
          bindChoiceClick(card, () => pickInterludeUpgrade(Number(card.dataset.index)));
        });
        bindUpgradeDetailToggles(dom.interludeGrid);
      }
      renderInterludeBackButton();
    }
    screenStack.ensureModalFocus('interlude');
  }

  function rejuvenateInterlude() {
    const p = game.player;
    if (fullHpForRejuvenation(p)) {
      game.pendingXp += FULL_HP_XP;
      showToast(`气血已满 · 化为 ${FULL_HP_XP} 修为`);
    } else {
      p.hp = Math.min(p.maxHp, p.hp + p.maxHp * REJUVENATION_RATE);
      spawnParticles(p.x, p.y - 8, '#8fe2c9', 18, 50, 2, 0.7, { drag: 2, glow: true });
      showToast('回春 · 气血充盈');
    }
    finishInterlude();
  }

  function chooseInterlude(i) {
    if (game.state !== 'interlude' || game.interludeStep !== 'root') return;
    if (i === 0) return rejuvenateInterlude();
    if (i !== 1 && i !== 2) return;
    if (i === 1) {
      if (game.interludeRelics === null) {
        const pool = RELICS.filter((r) => !game.player.relicIds.has(r.id));
        game.interludeRelics = [];
        while (game.interludeRelics.length < 3 && pool.length) {
          game.interludeRelics.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
        }
      }
      if (game.interludeRelics.length) {
        game.interludeStep = 'relic';
        renderInterlude();
        return;
      }
      game.interlude.fallbackXp = FULL_RELIC_XP;
      game.pendingXp += game.interlude.fallbackXp;
    }
    if (game.interludeUpgrades === null) game.interludeUpgrades = makeUpgradeChoices();
    if (!game.interludeUpgrades.length) return rejuvenateInterlude();
    game.interludeStep = 'upgrade';
    renderInterlude();
  }

  function pickInterludeRelic(id) {
    if (game.state !== 'interlude' || game.interludeStep !== 'relic') return;
    if (!game.interludeRelics.some(r => r.id === id) || game.player.relicIds.has(id)) return;
    if (relicBarFull(game.player)) {
      game.pendingXp += FULL_RELIC_XP;
    } else {
      acquireRelic(id);
    }
    finishInterlude();
  }

  function pickInterludeUpgrade(index) {
    if (game.state !== 'interlude' || game.interludeStep !== 'upgrade') return;
    const u = game.interludeUpgrades[index];
    if (!u) return;
    const stack = game.player.taken[u.id] || 0;
    if (stack >= u.max) return;
    const isCapstone = isBoonCapstone(u, stack);
    applyUpgradeEffect(u);
    showToast(`悟得 · ${u.name}${isCapstone ? '·圆满' : ''}`);
    finishInterlude();
  }

  function backInterlude() {
    if (game.state !== 'interlude') return;
    // 空池候选会缓存，返回时只撤销这次取宝暂存的修为。
    game.pendingXp -= game.interlude.fallbackXp;
    game.interlude.fallbackXp = 0;
    game.interludeStep = 'root';
    renderInterlude();
  }

  function finishInterlude() {
    game.interludeStep = 'root';
    screenStack.setBase('hud', { restoreFocus: false });
    startChapter(game.chapterIndex + 1);
    saveCheckpointAtChapterStart();
    addEffect('portal', { x: game.player.x, y: game.player.y + 8, color: CLASS_DATA[game.cls].color, r: 26, life: 0.8 });
    maybeShowTip('interlude');
  }

  function relicCardHtml(r, index, fullRelics = false) {
    if (!r) return '';
    return `<button class="upgrade-card reward-card" data-kind="relic" data-id="${r.id}" data-index="${index}" data-rarity="epic" type="button">
      <div class="upgrade-top"><span class="upgrade-icon">${r.glyph}</span><span class="upgrade-meta"><small>${r.kind} · 遗物</small><b>${r.name}</b></span><span class="upgrade-rank">${fullRelics ? '栏满' : '遗'}</span></div>
      <p class="upgrade-desc">${r.desc}</p>
      <div class="upgrade-foot"><em>${fullRelics ? `改领 ${FULL_RELIC_XP} 修为` : '点击收取'}</em><span class="upgrade-key">${index + 1}</span></div>
    </button>`;
  }

  function upgradeClassTag(u) {
    if (!u.classes || !u.classes.length) return '通用';
    const cls = CLASS_DATA[u.classes[0]];
    return cls ? cls.tag : '通用';
  }

  function isBoonCapstone(u, stack) {
    return !!(u && Array.isArray(u.tiers) && u.tiers.length > 0 && u.max > 1 && stack + 1 >= u.max);
  }

  function escapeHtmlAttr(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function boonTags(u) {
    if (!u) return [];
    const out = [];
    const add = (tag) => {
      if (!tag || tag === 'unknown' || out.includes(tag)) return;
      out.push(tag);
    };
    if (u.branch) add(u.branch);
    if (Array.isArray(u.synergy)) u.synergy.forEach(add);
    return out;
  }

  function boonPathRole(u, p) {
    if (!u || !u.branch || !p || !p.path || p.path.mode !== 'directed') return '';
    if (p.path.primary === u.branch) return '主修';
    if (p.path.secondary === u.branch) return '兼修';
    return '';
  }

  function boonRelations(u, p) {
    const tags = boonTags(u);
    if (!p || !p.taken || !tags.length) return [];
    const out = [];
    for (const id of Object.keys(p.taken)) {
      if (id === u.id || !(p.taken[id] > 0)) continue;
      const other = UPGRADE_BY_ID.get(id);
      if (!other) continue;
      if (boonTags(other).some((tag) => tags.includes(tag))) out.push(other);
    }
    out.sort((a, b) => (UPGRADE_ORDER.get(a.id) || 0) - (UPGRADE_ORDER.get(b.id) || 0));
    return out;
  }

  function upgradeProgressText(u, stack) {
    if (stack > 0) return `续悟 · 第 ${stack} 层 → 第 ${stack + 1} 层 / 共 ${u.max} 层`;
    return `新悟 · 未悟 → 第 1 层 / 共 ${u.max} 层`;
  }

  function upgradeCardTitleText(info) {
    const bits = [];
    bits.push(`${info.name}（${info.progress}）`);
    if (info.stack > 0) bits.push(`当前：${stripTags(info.prevDesc)}`);
    bits.push(`选后：${stripTags(info.desc)}`);
    if (info.rows.length) bits.push(info.rows.map((r) => `${r.label} ${r.before} → ${r.after}`).join('；'));
    else bits.push(`${info.isCapstone ? '圆满质变' : '机制变化'} · 无数值对照`);
    if (info.isCapstone) bits.push('本次选后圆满');
    else if (info.max > 1) bits.push(`距圆满还差 ${info.remainingAfter} 层 · 圆满质变：${stripTags(info.capstoneDesc)}`);
    if (info.next) bits.push(`下一层：${stripTags(info.next.desc)}`);
    if (info.tags.length || info.role) bits.push(`标签：${[...info.tags, info.role].filter(Boolean).join('、')}`);
    bits.push(`已悟关联：${info.relShort}`);
    return bits.join('｜');
  }

  function upgradeDetailHtml(info) {
    const lines = [];
    lines.push(`<p><b>当前累计：</b>${info.stack > 0 ? info.prevDesc : '尚未领悟'}</p>`);
    lines.push(`<p><b>选后累计：</b>${info.desc}</p>`);
    if (info.next) lines.push(`<p><b>下一层预览：</b>${info.next.desc}</p>`);
    else lines.push(`<p><b>下一层预览：</b>${info.max > 1 && info.isCapstone ? '本次选后圆满' : '无下一层'}</p>`);
    if (info.max > 1) {
      lines.push(`<p><b>圆满质变：</b>${info.isCapstone ? `本次选后圆满 · ${info.capstoneDesc}` : `距圆满还差 ${info.remainingAfter} 层 · ${info.capstoneDesc}`}</p>`);
    }
    lines.push(`<p><b>数值对照：</b>${info.rows.length ? info.rows.map((r) => `${r.label} ${r.before} → ${r.after}`).join('；') : `${info.isCapstone ? '圆满质变' : '机制变化'} · 无数值对照`}</p>`);
    lines.push(`<p><b>关联标签：</b>${info.tags.length ? info.tags.join('、') : '无'}</p>`);
    lines.push(`<p><b>道途角色：</b>${info.role || '无'}</p>`);
    lines.push(`<p><b>已悟关联：</b>${info.related.length ? info.related.map((x) => x.name).join('、') : '暂无已悟关联'}</p>`);
    lines.push(`<p><b>条件说明：</b>${info.rows.length ? '条件型效果仅在满足条件时生效；数值按当前角色属性与本层效果声明按实际结算口径演示。' : '本层只改变机制或触发标记，不额外编造数值；条件型效果仅在满足条件时生效。'}</p>`);
    return `<div class="upgrade-detail is-hidden" id="${info.detailId}" hidden>${lines.join('')}</div>`;
  }

  function upgradeCardHtml(u, index, opts = {}) {
    if (!u) return '';
    const p = game.player;
    const stack = p ? (p.taken[u.id] || 0) : 0;
    const level = Math.min(stack + 1, u.max);
    const tiered = Array.isArray(u.tiers) && u.tiers.length > 0;
    const current = tiered ? u.tiers[Math.min(stack, u.tiers.length - 1)] : null;
    const next = tiered ? u.tiers[stack + 1] || null : null;
    const prev = tiered && stack > 0 ? u.tiers[Math.min(stack - 1, u.tiers.length - 1)] : null;
    const isCapstone = isBoonCapstone(u, stack);
    const name = isCapstone ? `${u.name}·圆满` : u.name;
    const desc = tiered ? current.desc : u.desc;
    const prevDesc = prev ? prev.desc : '';
    const progress = upgradeProgressText(u, stack);
    const rows = tiered ? fxCompareRows(p, current) : [];
    const capstoneTier = tiered && u.max > 1 ? u.tiers[u.tiers.length - 1] : null;
    const capstoneDesc = capstoneTier ? capstoneTier.desc : '';
    const remainingAfter = u.max > 1 ? Math.max(0, u.max - (stack + 1)) : 0;
    const tags = boonTags(u);
    const role = boonPathRole(u, p);
    const related = boonRelations(u, p);
    const relShort = !related.length
      ? '暂无已悟关联'
      : (related.length > 2
        ? `${related.slice(0, 2).map((x) => x.name).join('、')} 等（共 ${related.length} 条）`
        : related.map((x) => x.name).join('、'));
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
    const progressHtml = `<p class="upgrade-progress">${progress}${isCapstone ? ' · 本次选后圆满' : ''}</p>`;
    const beforeHtml = `<p class="upgrade-before">当前：${stack > 0 ? prevDesc : '尚未领悟'}</p>`;
    const tagsHtml = tags.length || role
      ? `<div class="upgrade-tags">${tags.map((tag) => `<span class="upgrade-tag">${tag}</span>`).join('')}${role ? `<span class="upgrade-role">${role}</span>` : ''}</div>`
      : '';
    const compareHtml = rows.length
      ? `<div class="upgrade-compare">${rows.map((row) => `<div class="upgrade-compare-row" data-fx-key="${row.key}"><span class="upgrade-compare-label">${row.label}</span> <span class="upgrade-compare-before">${row.before}</span> <span class="upgrade-compare-arrow" aria-hidden="true">→</span> <span class="upgrade-compare-after">${row.after}</span></div>`).join('')}</div>`
      : `<p class="upgrade-mechanism">${isCapstone ? '圆满质变' : '机制变化'} · 无数值对照</p>`;
    let hintHtml = '';
    if (u.max > 1) {
      hintHtml = isCapstone
        ? `<p class="upgrade-capstone-hint is-now">本次选后圆满</p>`
        : `<p class="upgrade-capstone-hint">距圆满还差 ${remainingAfter} 层 · 圆满质变：${capstoneDesc}</p>`;
    }
    const linksHtml = `<p class="upgrade-links">已悟关联：${relShort}</p>`;
    const foot = '点击参悟';
    const lockable = !!opts.lockable;
    const lockedId = opts.lockedId !== undefined ? opts.lockedId : game.lockedBoonId;
    const isLocked = lockable && lockedId === u.id;
    const lockSt = lockable ? lockUiState() : null;
    const lockBtnHtml = lockable
      ? `<button class="upgrade-lock-btn${isLocked ? ' is-locked' : ''}" type="button" aria-pressed="${isLocked ? 'true' : 'false'}" aria-label="${isLocked ? '取消锁定' : '锁定'}：${escapeHtmlAttr(u.name)}" data-lock-for="${u.id}" data-index="${index}" data-boon-name="${escapeHtmlAttr(u.name)}"${lockSt.disabled ? ` disabled aria-disabled="true"` : ' aria-disabled="false"'} title="${escapeHtmlAttr(lockSt.disabled ? lockSt.reason : (isLocked ? '取消锁定，重掷时刷新全部候选' : '锁定此卡，重掷时保留其余位置重抽'))}">${isLocked ? '已锁定' : '锁定'}</button>`
      : '';
    const lockMarkHtml = lockable
      ? `<span class="upgrade-lock-mark${isLocked ? '' : ' is-hidden'}" aria-hidden="true">已锁定</span>`
      : '';
    const info = {
      u, stack, level, tiered, isCapstone, name, desc, prevDesc, progress, rows, next,
      capstoneDesc, remainingAfter, tags, role, related, relShort, max: u.max, detailId: ''
    };
    const prefix = opts.detailPrefix || (opts.reward ? 'interlude' : 'upgrade');
    info.detailId = `${prefix}-detail-${index}`;
    const titleText = escapeHtmlAttr(upgradeCardTitleText(info));
    const detailHtml = upgradeDetailHtml(info);
    return `<div class="upgrade-slot${isLocked ? ' is-locked' : ''}" data-slot-index="${index}" data-boon-id="${u.id}">
      <button class="upgrade-card${rewardClass}${capstoneClass}${isLocked ? ' is-locked' : ''}"${kindAttr} data-index="${index}" data-rarity="${u.rarity}" data-boon-id="${u.id}"${capstoneAttr}${isLocked ? ' data-locked="true"' : ''} type="button" title="${titleText}">
      <div class="upgrade-top"><span class="upgrade-icon">${u.glyph}</span><span class="upgrade-meta"><small>${meta}</small><b>${name}</b>${pips}</span><span class="upgrade-rank">${level}/${u.max}</span></div>
      ${tagsHtml}
      ${progressHtml}
      ${beforeHtml}
      <p class="upgrade-desc">${desc}</p>
      ${compareHtml}
      ${hintHtml}
      ${nextLine}
      ${linksHtml}
      ${lockMarkHtml}
      <div class="upgrade-foot"><em>${foot}</em><span class="upgrade-key">${index + 1}</span></div>
    </button>
    <div class="upgrade-controls">
      <button class="upgrade-detail-btn" type="button" aria-expanded="false" aria-controls="${info.detailId}" aria-label="详情：${escapeHtmlAttr(u.name)}" title="展开详情">详情</button>
      ${lockBtnHtml}
    </div>
    ${detailHtml}
    </div>`;
  }

  const FULL_RELIC_XP = 30;
  function relicBarFull(p) {
    return p.relics.length >= 6;
  }

  function acquireRelic(id, opts = {}) {
    const p = game.player;
    const def = relicById(id);
    if (!p || !def || p.relicIds.has(id)) return false;
    if (relicBarFull(p)) {
      if (!opts.silent) showToast(`遗物栏已满 · 化为 ${FULL_RELIC_XP} 修为`);
      gainXp(FULL_RELIC_XP);
      return false;
    }
    p.relics.push(id);
    p.relicIds.add(id);
    identifyForCodex('relics', id);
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
  const DAO_MECHANIC_EPICS = new Set(['dashMaster', 'fly08', 'form08', 'thundercrit', 'array09', 'beng10', 'gang10', 'quake10']);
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
      const isCapstone = stack >= u.max && u.max > 1;
      const nextTier = stack < u.max ? (tiers[stack] || null) : null;
      const isNextCapstone = nextTier ? (u.max > 1 && stack >= u.max - 1) : false;
      const tags = boonTags(u);
      const synergyTags = tags.filter((tag) => tag !== u.branch);
      const role = boonPathRole(u, p);
      const related = boonRelations(u, p);
      if (map.has(u.kind)) {
        map.get(u.kind).push({ u, stack, tier, isCapstone, nextTier, isNextCapstone, synergyTags, role, related });
      }
    }
    return DAO_KIND_ORDER.map((kind) => ({ kind, items: map.get(kind) })).filter((g) => g.items.length);
  }

  function daoBoonRelationText(related) {
    if (!related || !related.length) return '暂无';
    if (related.length > 3) return `${related.slice(0, 3).map((x) => x.name).join('、')} 等（共 ${related.length} 条）`;
    return related.map((x) => x.name).join('、');
  }

  function daoBoonHtml(item) {
    const { u, stack, tier, isCapstone, nextTier, isNextCapstone, synergyTags, role, related } = item;
    const name = isCapstone ? `${u.name}·圆满` : u.name;
    const tag = u.branch ? `<span class="daoji-tag">${u.branch}</span>` : '';
    const pips = Array.from({ length: u.max }, (_, i) => `<i class="${i < stack ? 'filled' : ''}"></i>`).join('');
    const extraTags = synergyTags && synergyTags.length
      ? `<span class="daoji-boon-tags">${synergyTags.map((t) => `<span class="daoji-boon-tag">${t}</span>`).join('')}</span>`
      : '';
    const roleHtml = role ? `<span class="daoji-boon-role">${role}</span>` : '';
    const metaHtml = roleHtml || extraTags ? `<div class="daoji-boon-meta">${roleHtml}${extraTags}</div>` : '';
    const nextHtml = nextTier
      ? `<p class="daoji-boon-next${isNextCapstone ? ' is-capstone' : ''}">${isNextCapstone ? '下一层即圆满' : '下一层'}：${nextTier.desc}</p>`
      : '';
    const linksHtml = `<p class="daoji-boon-links">同标关联：${daoBoonRelationText(related)}</p>`;
    return `<div class="daoji-boon${isCapstone ? ' is-capstone' : ''}" data-boon-id="${u.id}" title="${stripTags(tier.desc)}">`
      + `<div class="daoji-boon-head">`
      + `<span class="daoji-boon-glyph">${u.glyph}</span>`
      + `<span class="daoji-boon-name">${name}</span>`
      + tag
      + `<span class="daoji-pips" aria-hidden="true">${pips}</span>`
      + `</div>`
      + metaHtml
      + `<p class="daoji-boon-current">当前：${tier.desc}</p>`
      + nextHtml
      + linksHtml
      + '</div>';
  }

  function daoTagLinks(p) {
    const map = new Map();
    for (const { u } of daoOwnedBoons(p)) {
      for (const tag of boonTags(u)) {
        if (!map.has(tag)) map.set(tag, []);
        const list = map.get(tag);
        if (!list.some((x) => x.id === u.id)) list.push({ id: u.id, name: u.name });
      }
    }
    const links = [];
    for (const [tag, list] of map) {
      if (list.length >= 2) links.push({ tag, names: list.map((x) => x.name) });
    }
    return links;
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
    const links = daoTagLinks(p);
    const fusions = learnedFusions(p).map((f) => ({
      name: f.name,
      desc: `${f.desc} 当前强化功法：${f.skillName}。`
    }));
    return { conditions, capstones, epics, relics, links, fusions };
  }

  function daoAnomalyGroup(key, title, rows, note = '') {
    if (!rows.length) return '';
    const body = rows.map((row) => {
      if (typeof row === 'string') return `<div class="daoji-anomaly-row">${row}</div>`;
      return `<div class="daoji-anomaly-row"><b>${row.name}</b><span>${row.desc}</span></div>`;
    }).join('');
    const noteHtml = note ? `<p class="daoji-anomaly-note">${note}</p>` : '';
    return `<div class="daoji-anomaly-group" data-anomaly="${key}"><h4 class="daoji-group-title">${title}</h4>${body}${noteHtml}</div>`;
  }

  const DAO_SOURCE_FIELDS = {
    hp: ['hp', 'maxHp'],
    shield: ['shield', 'shieldMax'],
    damage: ['damageMult'],
    attackSpeed: ['attackInterval'],
    critChance: ['critChance'],
    critDamage: ['critMult'],
    moveSpeed: ['speed'],
    lifesteal: ['lifesteal'],
    area: ['areaMult'],
    damageReduction: ['damageReduction'],
    dashCooldown: ['dashCdMax'],
    skill: ['skillMax', 'skillPower']
  };

  function daoFxTargets(key) {
    const spec = FX_SPEC[key];
    if (!spec) return [];
    const out = [];
    if (spec.target) out.push(spec.target);
    if (Array.isArray(spec.also)) out.push(...spec.also);
    return out;
  }

  function daoStatSources(p, statId) {
    const fields = DAO_SOURCE_FIELDS[statId] || [];
    const names = [];
    for (const { u, stack } of daoOwnedBoons(p)) {
      const tiers = Array.isArray(u.tiers) ? u.tiers : [];
      let hit = false;
      for (let i = 0; i < Math.min(stack, tiers.length) && !hit; i++) {
        for (const [key] of (tiers[i].ops || [])) {
          if (key === 'flag') continue;
          const targets = daoFxTargets(key);
          if (targets.some((t) => fields.includes(t))) { hit = true; break; }
        }
      }
      if (hit) names.push(u.name);
    }
    return names;
  }

  function daoStats(player) {
    const p = player;
    const base = CLASS_DATA[p.cls] || CLASS_DATA.sword;
    const pct = daoPct;
    const mult = (v) => '×' + Number(v || 0).toFixed(2);
    const secs = (v) => Number(v || 0).toFixed(1) + 's';
    const perSecond = (v) => Number(v || 0).toFixed(2) + ' 次/秒';
    const signedFixed = (v, digits = 0) => {
      const rounded = Number(Number(v || 0).toFixed(digits));
      const n = Math.abs(rounded) < 1e-9 ? 0 : rounded;
      return `${n >= 0 ? '+' : '-'}${Math.abs(n).toFixed(digits)}`;
    };
    const signedPct = (v, digits = 0) => `${signedFixed((v || 0) * 100, digits)}%`;
    const attackSpeed = 1 / Math.max(0.0001, p.attackInterval);
    const baseAttackSpeed = 1 / Math.max(0.0001, base.interval);
    const baseShieldMax = p.cls === 'body' ? BALANCE.body.shieldMax : 0;
    const withMeta = (stat, extraText) => {
      const sources = daoStatSources(p, stat.id);
      const sourceText = sources.length
        ? `来源：${sources.slice(0, 3).join('、')}${sources.length > 3 ? ` 等（共 ${sources.length} 条）` : ''}`
        : '来源：仅基础';
      return { ...stat, extraText, sources, sourceText };
    };
    return [
      withMeta({
        id: 'hp', label: '气血',
        text: `${Math.ceil(p.hp)} / ${Math.ceil(p.maxHp)}`,
        baseText: `${Math.ceil(base.hp)}`,
        hint: '当前气血与上限；受击时先从护盾扣除。',
        raw: { current: p.hp, max: p.maxHp, baseMax: base.hp }
      }, `额外 ${signedFixed(p.maxHp - base.hp, 0)}`),
      withMeta({
        id: 'shield', label: '护盾',
        text: `${Math.ceil(p.shield || 0)} / ${Math.ceil(p.shieldMax || 0)}`,
        baseText: `${Math.ceil(baseShieldMax)}`,
        hint: '护盾会先于气血吸收伤害；脱战后自动回复。',
        raw: { current: p.shield || 0, max: p.shieldMax || 0 }
      }, `额外 ${signedFixed((p.shieldMax || 0) - baseShieldMax, 0)}`),
      withMeta({
        id: 'damage', label: '伤害',
        text: mult(p.damageMult),
        baseText: mult(1),
        hint: '所有伤害的总倍率。',
        raw: { mult: p.damageMult, base: 1 }
      }, `额外 ×${Number(p.damageMult || 0).toFixed(2)}`),
      withMeta({
        id: 'attackSpeed', label: '攻速',
        text: perSecond(attackSpeed),
        baseText: baseAttackSpeed.toFixed(2),
        hint: '每秒自动出手次数，由出招间隔换算。',
        raw: { perSecond: attackSpeed, base: baseAttackSpeed }
      }, `额外 ${signedFixed(attackSpeed - baseAttackSpeed, 2)} 次/秒`),
      withMeta({
        id: 'critChance', label: '暴击率',
        text: pct(p.critChance),
        baseText: pct(base.crit),
        hint: '每次命中触发暴击的概率，可超过 100%。',
        raw: { chance: p.critChance, base: base.crit }
      }, `额外 ${signedPct(p.critChance - base.crit, 0)}`),
      withMeta({
        id: 'critDamage', label: '暴击伤害',
        text: pct(p.critMult),
        baseText: pct(1.8),
        hint: '暴击时的伤害倍率。',
        raw: { mult: p.critMult, base: 1.8 }
      }, `额外 ${signedPct(p.critMult - 1.8, 0)}`),
      withMeta({
        id: 'moveSpeed', label: '移速',
        text: `${Math.round(p.speed)}`,
        baseText: `${Math.round(base.speed)}`,
        hint: '移动速度（像素 / 秒）。',
        raw: { speed: p.speed, base: base.speed }
      }, `额外 ${signedFixed(p.speed - base.speed, 0)}`),
      withMeta({
        id: 'lifesteal', label: '吸血',
        text: pct(p.lifesteal, 1),
        baseText: '0%',
        hint: '造成伤害时转化为气血的比例。',
        raw: { rate: p.lifesteal, base: 0 }
      }, `额外 ${signedPct(p.lifesteal, 1)}`),
      withMeta({
        id: 'area', label: '范围',
        text: mult(p.areaMult),
        baseText: mult(1),
        hint: '范围伤害与领域技能的半径倍率。',
        raw: { mult: p.areaMult, base: 1 }
      }, `额外 ×${Number(p.areaMult || 0).toFixed(2)}`),
      withMeta({
        id: 'damageReduction', label: '减伤',
        text: pct(p.damageReduction),
        baseText: '0%',
        hint: '受到伤害的减免比例，上限 60%。',
        raw: { rate: p.damageReduction, base: 0, cap: 0.6 }
      }, `额外 ${signedPct(p.damageReduction, 0)}`),
      withMeta({
        id: 'dashCooldown', label: '闪避冷却',
        text: secs(p.dashCdMax),
        baseText: '1.1s',
        hint: '踏风闪避的冷却时间。',
        raw: { seconds: p.dashCdMax, base: 1.1 }
      }, `额外 ${signedFixed(p.dashCdMax - 1.1, 1)}s`),
      withMeta({
        id: 'skill', label: '功法',
        text: `冷却 ${secs(p.skillMax)} · 伤害 ${mult(p.skillPower)}`,
        baseText: `${secs(base.skillMax)} · ×1.00`,
        hint: '主动功法的冷却与伤害倍率。',
        raw: { cooldown: p.skillMax, power: p.skillPower, baseCooldown: base.skillMax, basePower: 1 }
      }, `额外 冷却 ${signedFixed(p.skillMax - base.skillMax, 1)}s · 伤害 ×${Number(p.skillPower || 0).toFixed(2)}`)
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
    if (p.extraShots > 0) push(p.cls === 'body' ? '追加出拳' : '额外弹道', '+' + p.extraShots);
    if (p.shieldRegen > 0) push('护盾再生', '+' + p.shieldRegen.toFixed(1) + ' / 秒');
    if ((p.punchShieldBonus || 0) > 0) push('出拳罡气', '+' + p.punchShieldBonus);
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
      + `<span class="daoji-stat-notes"><small class="daoji-stat-extra">${s.extraText || ''}</small><small class="daoji-stat-source">${s.sourceText || ''}</small></span>`
      + '</div>';
  }

  function syncDaojiHeight(panel, grid) {
    if (!panel || !grid) return;
    const isNarrow = window.matchMedia
      ? window.matchMedia('(max-width: 900px)').matches
      : window.innerWidth <= 900;
    if (isNarrow) {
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
      + daoAnomalyGroup('fusion', '融合神通', anomalies.fusions)
      + daoAnomalyGroup('relic', '遗物被动', anomalies.relics)
      + daoAnomalyGroup('link', '同标关联',
        anomalies.links.map((l) => ({ name: l.tag, desc: l.names.join('、') })),
        '仅同标，无额外加成。');
    const fold = opts.fold !== undefined ? !!opts.fold : (panel === dom.daojiPause && window.innerWidth <= 760);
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
    const pathInfo = runPathLabel(p);
    const branchText = pathInfo
      ? ` · ${pathInfo}`
      : (p.openBranches && p.openBranches.length ? ` · 支脉 ${p.openBranches.join(' / ')}` : '');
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

  let activeRelicId = null;
  let relicPopoverPinned = false;

  function syncRelicSlotExpanded() {
    if (!dom.relicBar) return;
    dom.relicBar.querySelectorAll('.relic-slot.filled[data-relic-id]').forEach((slot) => {
      const open = !!activeRelicId && slot.dataset.relicId === activeRelicId;
      slot.classList.toggle('is-open', open);
      slot.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  function positionRelicPopover(slotEl) {
    if (!dom.relicPopover) return;
    const hudRect = getHudRect();
    const slotRect = slotEl && slotEl.getBoundingClientRect ? slotEl.getBoundingClientRect() : null;
    const popW = dom.relicPopover.offsetWidth || 240;
    const popH = dom.relicPopover.offsetHeight || 92;
    const pad = 10;
    if (!slotRect || (slotRect.width === 0 && slotRect.height === 0) || hudRect.width <= 0) {
      dom.relicPopover.style.left = `${pad}px`;
      dom.relicPopover.style.top = '16%';
      return;
    }
    const maxLeft = Math.max(pad, hudRect.width - popW - pad);
    const maxTop = Math.max(pad, hudRect.height - popH - pad);
    const left = clamp(slotRect.left - hudRect.left, pad, maxLeft);
    const belowTop = slotRect.bottom - hudRect.top + 8;
    const aboveTop = slotRect.top - hudRect.top - popH - 8;
    const top = (belowTop + popH <= hudRect.height - pad || aboveTop < pad)
      ? clamp(belowTop, pad, maxTop)
      : clamp(aboveTop, pad, maxTop);
    dom.relicPopover.style.left = `${Math.round(left)}px`;
    dom.relicPopover.style.top = `${Math.round(top)}px`;
  }

  /** Show the floating ink detail card for a held relic without spawning the joystick. */
  function openRelicPopover(id, slotEl = null, opts = {}) {
    const r = id ? relicById(id) : null;
    if (!r || !dom.relicPopover) return false;
    activeRelicId = id;
    if (opts.pinned !== undefined) relicPopoverPinned = !!opts.pinned;
    dom.relicPopover.innerHTML = `
      <div class="relic-popover-head">
        <span class="relic-popover-glyph">${r.glyph}</span>
        <div class="relic-popover-title"><b>${r.name}</b><small>${r.kind || '遗物'}</small></div>
      </div>
      <p class="relic-popover-desc">${r.desc}</p>
    `;
    dom.relicPopover.classList.remove('is-hidden');
    dom.relicPopover.setAttribute('aria-hidden', 'false');
    const anchor = slotEl || (dom.relicBar ? dom.relicBar.querySelector(`.relic-slot.filled[data-relic-id="${id}"]`) : null);
    positionRelicPopover(anchor);
    syncRelicSlotExpanded();
    return true;
  }

  /** Hide the relic detail popover and clear any pinned state. */
  function closeRelicPopover() {
    const wasOpen = !!(activeRelicId || relicPopoverPinned || (dom.relicPopover && !dom.relicPopover.classList.contains('is-hidden')));
    activeRelicId = null;
    relicPopoverPinned = false;
    if (dom.relicPopover) {
      dom.relicPopover.classList.add('is-hidden');
      dom.relicPopover.setAttribute('aria-hidden', 'true');
    }
    syncRelicSlotExpanded();
    return wasOpen;
  }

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
        slots.push(`<button type="button" class="relic-slot filled" data-relic-id="${r.id}" aria-label="${r.name}" aria-expanded="false">${r.glyph}</button>`);
      } else {
        slots.push('<span class="relic-slot" aria-hidden="true"></span>');
      }
    }
    dom.relicBar.innerHTML = slots.join('');
    if (activeRelicId) {
      if (!p || !p.relics || !p.relics.includes(activeRelicId)) {
        closeRelicPopover();
      } else {
        const anchor = dom.relicBar.querySelector(`.relic-slot.filled[data-relic-id="${activeRelicId}"]`);
        positionRelicPopover(anchor);
        syncRelicSlotExpanded();
      }
    }
  }

  function confirmLeaveFromPause(title, message, confirmText, onConfirm) {
    if (game.state !== 'paused') return;
    openConfirmDialog({
      eyebrow: '静心抉择',
      title,
      message,
      confirmText,
      cancelText: '留在静心',
      danger: true,
      onConfirm
    });
  }

  function confirmRestartFromPause() {
    confirmLeaveFromPause(
      '重开此局',
      '确定放弃当前进度并重开此局？本局尚未结算的修为与机缘将不予保留。',
      '确定重开',
      () => restartRun()
    );
  }

  function confirmGoHomeFromPause() {
    confirmLeaveFromPause(
      '重返山门',
      '确定放弃当前对局并返回山门？本局尚未结算的修为与机缘将不予保留。',
      '重返山门',
      () => goHome()
    );
  }

  function restartRun() {
    clearEndDaoji();
    startRun({ restart: true });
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
  const JOYSTICK_MAX_RADIUS = 50;
  const JOYSTICK_DEADZONE = 6;
  const joystick = {
    active: false,
    pointerId: null,
    originX: 0,
    originY: 0,
    dx: 0,
    dy: 0,
    x: 0,
    y: 0
  };

  function updateJoystickVisual() {
    if (!dom.joystick) return;
    dom.joystick.classList.toggle('is-active', joystick.active);
    if (joystick.active) {
      dom.joystick.style.left = `${joystick.originX}px`;
      dom.joystick.style.top = `${joystick.originY}px`;
    }
    if (dom.joystickStick) {
      dom.joystickStick.style.transform = `translate(${joystick.dx}px, ${joystick.dy}px)`;
    }
  }

  function resetJoystick() {
    if (!joystick.active && joystick.x === 0 && joystick.y === 0 && joystick.dx === 0 && joystick.dy === 0) {
      return;
    }
    joystick.active = false;
    joystick.pointerId = null;
    joystick.dx = 0;
    joystick.dy = 0;
    joystick.x = 0;
    joystick.y = 0;
    updateJoystickVisual();
  }

  function setJoystickVector(x, y) {
    const nx = Number(x) || 0;
    const ny = Number(y) || 0;
    const len = Math.hypot(nx, ny);
    if (len <= 0.001) {
      joystick.x = 0;
      joystick.y = 0;
    } else if (len > 1) {
      joystick.x = nx / len;
      joystick.y = ny / len;
    } else {
      joystick.x = nx;
      joystick.y = ny;
    }
  }

  function getHudRect() {
    if (dom.hud && dom.hud.getBoundingClientRect) {
      const r = dom.hud.getBoundingClientRect();
      if (r && r.width > 0 && r.height > 0) return r;
    }
    if (dom.frame && dom.frame.getBoundingClientRect) {
      const r = dom.frame.getBoundingClientRect();
      if (r && r.width > 0 && r.height > 0) return r;
    }
    return { left: 0, top: 0, width: window.innerWidth || 640, height: window.innerHeight || 360 };
  }

  function isInteractiveHudTarget(target) {
    if (!target || typeof target.closest !== 'function') return false;
    return !!target.closest('button, a, input, select, textarea, #pause-btn, #mute-btn, #dash-chip, #art-chip, #relic-bar, #relic-popover, .relic-slot, .relic-popover, .skill-chip, .icon-btn, .overlay');
  }

  function canSpawnJoystickAt(clientX, clientY) {
    const rect = getHudRect();
    const relX = (clientX - rect.left) / Math.max(1, rect.width);
    const relY = (clientY - rect.top) / Math.max(1, rect.height);
    if (relX < 0 || relX > 1 || relY < 0 || relY > 1) return false;
    if (document.body.classList.contains('is-portrait-battle')) {
      const canvasRect = dom.canvas && dom.canvas.getBoundingClientRect ? dom.canvas.getBoundingClientRect() : null;
      const inLowerZone = canvasRect && canvasRect.height > 0 ? clientY >= canvasRect.bottom - 4 : relY >= 0.35;
      return inLowerZone && relX <= 0.65;
    }
    return relX <= 0.6;
  }

  function updateJoystickFromClient(clientX, clientY) {
    const rect = getHudRect();
    const rawDx = (clientX - rect.left) - joystick.originX;
    const rawDy = (clientY - rect.top) - joystick.originY;
    const distLen = Math.hypot(rawDx, rawDy);
    if (distLen > JOYSTICK_MAX_RADIUS) {
      const scale = JOYSTICK_MAX_RADIUS / distLen;
      joystick.dx = rawDx * scale;
      joystick.dy = rawDy * scale;
    } else {
      joystick.dx = rawDx;
      joystick.dy = rawDy;
    }
    if (distLen <= JOYSTICK_DEADZONE) {
      joystick.x = 0;
      joystick.y = 0;
    } else {
      joystick.x = rawDx / distLen;
      joystick.y = rawDy / distLen;
    }
    updateJoystickVisual();
  }

  function movementVector() {
    let x = 0;
    let y = 0;
    if (keys.has('KeyA') || keys.has('ArrowLeft')) x -= 1;
    if (keys.has('KeyD') || keys.has('ArrowRight')) x += 1;
    if (keys.has('KeyW') || keys.has('ArrowUp')) y -= 1;
    if (keys.has('KeyS') || keys.has('ArrowDown')) y += 1;
    if (x !== 0 || y !== 0) {
      const len = Math.hypot(x, y) || 1;
      return { x: x / len, y: y / len, moving: true };
    }
    if (joystick.x !== 0 || joystick.y !== 0) {
      const len = Math.hypot(joystick.x, joystick.y);
      const nx = len > 1 ? joystick.x / len : joystick.x;
      const ny = len > 1 ? joystick.y / len : joystick.y;
      return { x: nx, y: ny, moving: true };
    }
    return { x: 0, y: 0, moving: false };
  }

  function tryDash() {
    const p = game.player;
    if (!p || game.state !== 'playing' || p.dashCd > 0 || p.dashTime > 0) return;
    const mv = movementVector();
    let dx = mv.x;
    let dy = mv.y;
    if (!mv.moving) { dx = p.facing; dy = 0; }
    else {
      const dlen = Math.hypot(dx, dy) || 1;
      dx /= dlen;
      dy /= dlen;
    }
    p.dashX = dx;
    p.dashY = dy;
    p.dashTime = 0.14;
    p.dashCd = p.dashCdMax;
    p.invuln = Math.max(p.invuln, 0.28 + (p.invulnBonus || 0));
    p.dashBlastPending = Math.max(p.dashBlast, p.capDashTrail ? 1 : 0);
    if (p.capDashCounter) p.counterT = 2;
    if (p.relicDashCounter) p.counterT = Math.max(p.counterT || 0, 3);
    if (p.relicDashSpeed) p.speedBoostT = 1.5;
    if (p.capSwordDash && p.cls === 'sword') p.swordDashT = 3;
    if (p.capTalismanDash && p.cls === 'talisman') p.talismanDashT = 3;
    if (p.capBodyDash && p.cls === 'body') p.bodyDashT = 3;
    if (p.capThunderDash || p.capThunderDashStrike) {
      const t = nearestEnemy(p.x, p.y, 130);
      if (t) {
        drawLightning(t.x, t.y, CLASS_DATA.thunder.light, true, 1.6, 0.16);
        damageEnemy(t, p.atk * p.damageMult * 0.6, { color: '#d9c7ff', dot: true, damageType: 'thunder' });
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

  function isTextEntryTarget(el) {
    if (!el || el.nodeType !== 1) return false;
    const tag = el.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
    return !!el.isContentEditable;
  }

  function isNativeActivatable(el) {
    if (!el || el.nodeType !== 1 || el.disabled) return false;
    return typeof el.matches === 'function' &&
      el.matches('button, a[href], input:not([type="hidden"]), select, textarea, summary, [role="button"]');
  }

  // 方向键只在当前界面的可见可聚焦控件之间移动焦点：按几何邻近取方向最近目标，
  // 到边界不循环、不触发选择、不消耗资源。
  function navigateFocusByArrow(code) {
    const container = screenStack.activeContainer();
    if (!container) return false;
    const items = getFocusableElements(container);
    if (!items.length) return false;
    const current = document.activeElement;
    const idx = items.indexOf(current);
    if (idx < 0) {
      const target = (code === 'ArrowLeft' || code === 'ArrowUp') ? items[items.length - 1] : items[0];
      if (target && typeof target.focus === 'function') target.focus();
      return true;
    }
    if (items.length === 1) return true;
    const centerOf = (el) => {
      const r = el.getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    };
    const cur = centerOf(current);
    const order = new Map(items.map((el, i) => [el, i]));
    let best = null;
    let bestScore = Infinity;
    for (const el of items) {
      if (el === current) continue;
      const pt = centerOf(el);
      const dx = pt.x - cur.x;
      const dy = pt.y - cur.y;
      let primary;
      let perp;
      if (code === 'ArrowRight') {
        if (dx <= 2) continue;
        primary = dx; perp = Math.abs(dy);
      } else if (code === 'ArrowLeft') {
        if (dx >= -2) continue;
        primary = -dx; perp = Math.abs(dy);
      } else if (code === 'ArrowDown') {
        if (dy <= 2) continue;
        primary = dy; perp = Math.abs(dx);
      } else {
        if (dy >= -2) continue;
        primary = -dy; perp = Math.abs(dx);
      }
      const score = primary + perp * 2.5;
      if (score < bestScore - 0.5 ||
          (Math.abs(score - bestScore) <= 0.5 && best && order.get(el) < order.get(best))) {
        best = el;
        bestScore = score;
      }
    }
    if (best && typeof best.focus === 'function') best.focus();
    return true;
  }

  window.addEventListener('keydown', (e) => {
    setTouchMode(false);
    if (screenStack.handleTabTrap(e)) return;
    const code = e.code;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    keys.add(code);
    const ARROW_CODES = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'];
    const isArrow = ARROW_CODES.includes(code);
    const activeEl = document.activeElement;
    const typing = isTextEntryTarget(e.target) || isTextEntryTarget(activeEl);
    const nativeActivatable = isNativeActivatable(e.target) || isNativeActivatable(activeEl);
    if (code === 'Space') {
      if (game.state === 'over' || game.state === 'victory') return; // 保留结算内的原生滚动、按钮和折叠操作。
      if (game.state === 'playing') e.preventDefault();
      else if (!nativeActivatable) e.preventDefault();
    } else if (isArrow) {
      if (game.state === 'over' || game.state === 'victory') return; // 保留结算内的原生滚动、按钮和折叠操作。
      if (!typing) e.preventDefault();
    }
    if (e.repeat) {
      // Enter/空格的默认动作会点击换页或长按后仍聚焦的按钮，仅跳过键盘分发不够。
      if ((code === 'Enter' || code === 'NumpadEnter' || code === 'Space') &&
          ['title', 'interlude', 'levelup', 'starter', 'paused'].includes(game.state)) e.preventDefault();
      return;
    }

    if (isConfirmOpen()) {
      if (code === 'Escape') {
        e.preventDefault();
        closeConfirmDialog(false);
      } else if (code === 'Enter' || code === 'NumpadEnter') {
        e.preventDefault();
        const cancelFocused = dom.confirmCancelBtn && document.activeElement === dom.confirmCancelBtn;
        closeConfirmDialog(!cancelFocused);
      }
      return;
    }

    if (isSettingsOpen()) {
      if (code === 'Escape') {
        e.preventDefault();
        closeSettingsModal();
      }
      return;
    }
    if (isGuideOpen()) {
      if (code === 'Escape') {
        e.preventDefault();
        closeGuideModal();
      }
      return;
    }
    if (isUnlockOpen()) {
      if (code === 'Escape') {
        e.preventDefault();
        closeUnlockModal();
      }
      return;
    }
    if (isRecordOpen()) {
      if (code === 'Escape') {
        e.preventDefault();
        closeRecordModal();
      }
      return;
    }

    if (isArrow && !typing) {
      if (['title', 'levelup', 'interlude', 'starter', 'paused'].includes(game.state)) {
        navigateFocusByArrow(code);
      }
      return;
    }

    if (game.state === 'title') {
      if (!typing) {
        if (code === 'Digit1' || code === 'Numpad1') selectClass('sword');
        if (code === 'Digit2' || code === 'Numpad2') selectClass('talisman');
        if (code === 'Digit3' || code === 'Numpad3') selectClass('thunder');
        if (code === 'Digit4' || code === 'Numpad4') selectClass('body');
      }
      if (code === 'Enter' || code === 'NumpadEnter') {
        const active = document.activeElement;
        // 焦点位于山门的任何原生控件（职业卡、主修选项、更换传承、难度/解锁/清档、开局按钮）时，
        // 只交给该控件自身响应 Enter，不在此处代为开局。
        if (isNativeActivatable(active) && dom.start.contains(active)) return;
        e.preventDefault();
        startRun();
      }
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
      if (code === 'KeyR') { e.preventDefault(); confirmRestartFromPause(); }
      return;
    }
    if (game.state === 'over' || game.state === 'victory') {
      if (code === 'KeyR') { e.preventDefault(); restartRun(); }
      else if (code === 'Enter') {
        const active = document.activeElement;
        if (active === dom.againBtn || !dom.end.contains(active)) {
          e.preventDefault();
          restartRun();
        }
      }
      if (code === 'Escape') goHome();
    }
  });
  window.addEventListener('keyup', (e) => keys.delete(e.code));
  window.addEventListener('blur', () => {
    keys.clear();
    resetJoystick();
    clearLockTapCandidates();
    if (game.state === 'playing') pauseGame();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) clearLockTapCandidates();
    if (document.hidden && game.state === 'playing') pauseGame();
    if (document.hidden && codexDirty) saveMeta();
    if (document.hidden && tipsDirty) saveTips();
  });
  window.addEventListener('pagehide', () => {
    if (codexDirty) saveMeta();
    if (tipsDirty) saveTips();
  });
  dom.canvas.addEventListener('contextmenu', (e) => e.preventDefault());

  /* ============================================================
     HUD
     ============================================================ */
  function updateSkillChipHud(chipEl, cdFillEl, cdTextEl, cd, cdMax, precise = false) {
    const key = chipEl || cdTextEl || cdFillEl;
    let cache = key ? skillChipCache.get(key) : null;
    if (!cache) {
      cache = { height: null, text: null, cooling: null };
      if (key) skillChipCache.set(key, cache);
    }
    const isCooling = cd > 0;
    const ratio = isCooling && cdMax > 0 ? clamp(cd / cdMax, 0, 1) : 0;
    const heightStr = +(ratio * 100).toFixed(2) + '%';
    if (cdFillEl && heightStr !== cache.height) {
      cdFillEl.style.height = heightStr;
      cache.height = heightStr;
    }
    const textStr = isCooling
      ? (precise ? cd.toFixed(1) : (cd < 1 ? cd.toFixed(1) : Math.ceil(cd))) + 's'
      : '';
    if (cdTextEl && textStr !== cache.text) {
      cdTextEl.textContent = textStr;
      cache.text = textStr;
    }
    if (chipEl && isCooling !== cache.cooling) {
      chipEl.classList.toggle('cooling', isCooling);
      chipEl.classList.toggle('ready', !isCooling);
      cache.cooling = isCooling;
    }
  }

  function updateHud() {
    syncRespiteHud();
    const p = game.player;
    if (!p) return;
    const chapter = CHAPTERS[game.chapterIndex] || CHAPTERS[0];
    const timerStr = formatTime(game.chapterTime);
    if (timerStr !== hudCache.timer) {
      dom.timer.textContent = timerStr;
      hudCache.timer = timerStr;
    }
    const killsStr = String(game.kills);
    if (killsStr !== hudCache.kills) {
      dom.kills.textContent = killsStr;
      hudCache.kills = killsStr;
    }
    const stageNameStr = `${chapter.numeral} · ${chapter.name}`;
    if (stageNameStr !== hudCache.stageName) {
      dom.stageName.textContent = stageNameStr;
      hudCache.stageName = stageNameStr;
    }
    const stageSubStr = (chapter.stages[game.stageIndex] || chapter.stages[0]).name;
    if (stageSubStr !== hudCache.stageSub) {
      dom.stageSub.textContent = stageSubStr;
      hudCache.stageSub = stageSubStr;
    }
    renderRelicBar();
    const hpCur = Math.max(0, Math.ceil(p.hp));
    const hpMax = Math.max(1, Math.ceil(p.maxHp));
    const shieldCur = p.shield > 0 ? Math.ceil(p.shield) : 0;
    const hasShield = shieldCur > 0;
    const totalCap = hasShield ? Math.max(1, p.maxHp, p.hp + p.shield) : Math.max(1, p.maxHp);
    const hpPct = clamp((p.hp / totalCap) * 100, 0, 100);
    const shieldPct = hasShield ? clamp((p.shield / totalCap) * 100, 0, 100 - hpPct) : 0;
    const hpWidth = +hpPct.toFixed(2) + '%';
    if (hpWidth !== hudCache.hpWidth) {
      dom.hpFill.style.width = hpWidth;
      hudCache.hpWidth = hpWidth;
    }
    const shieldWidth = +shieldPct.toFixed(2) + '%';
    if (dom.shieldFill && shieldWidth !== hudCache.shieldWidth) {
      dom.shieldFill.style.width = shieldWidth;
      hudCache.shieldWidth = shieldWidth;
    }
    if (dom.hpMeter && hasShield !== hudCache.hasShield) {
      dom.hpMeter.classList.toggle('has-shield', hasShield);
      hudCache.hasShield = hasShield;
    }
    const hpTextVal = hasShield
      ? `${hpCur} / ${hpMax}<span class="hp-shield-tag"> (+${shieldCur})</span>`
      : `${hpCur} / ${hpMax}`;
    if (hpTextVal !== hudCache.hpText || hasShield !== hudCache.hpTextIsHtml) {
      if (hasShield) dom.hpText.innerHTML = hpTextVal;
      else dom.hpText.textContent = hpTextVal;
      hudCache.hpText = hpTextVal;
      hudCache.hpTextIsHtml = hasShield;
    }
    const xpWidth = +clamp((game.xp / Math.max(1, game.xpNext)) * 100, 0, 100).toFixed(2) + '%';
    if (xpWidth !== hudCache.xpWidth) {
      dom.xpFill.style.width = xpWidth;
      hudCache.xpWidth = xpWidth;
    }
    const levelStr = cnNum(game.level) + '重';
    if (levelStr !== hudCache.levelText) {
      dom.levelText.textContent = levelStr;
      hudCache.levelText = levelStr;
    }
    const artNameStr = fusionSkillName(p) || CLASS_DATA[p.cls].skill;
    if (artNameStr !== hudCache.artName) {
      dom.artName.textContent = artNameStr;
      hudCache.artName = artNameStr;
    }
    const isLowHp = p.hp / p.maxHp <= 0.28;
    if (isLowHp !== hudCache.lowHp) {
      dom.hud.classList.toggle('low-hp', isLowHp);
      hudCache.lowHp = isLowHp;
    }

    updateSkillChipHud(dom.artChip, dom.artCdFill, dom.artCdText, p.skillCd, p.skillMax, false);
    updateSkillChipHud(dom.dashChip, dom.dashCdFill, dom.dashCdText, p.dashCd, p.dashCdMax, true);

    const wasBossHidden = dom.bossWrap.classList.contains('is-hidden');
    const wasBossActive = !!hudCache.bossActive;
    const bossActive = !!(game.boss && !game.boss.dead);
    syncBossHud({
      active: bossActive,
      name: bossActive ? (game.boss.name || '妖王') : undefined
    });
    if (bossActive) {
      const pct = clamp(game.boss.hp / game.boss.maxHp, 0, 1);
      const bossWidth = +(pct * 100).toFixed(2) + '%';
      if (bossWidth !== hudCache.bossWidth) {
        dom.bossFill.style.width = bossWidth;
        hudCache.bossWidth = bossWidth;
      }
      const bossPctStr = Math.ceil(pct * 100) + '%';
      if (bossPctStr !== hudCache.bossPct) {
        dom.bossPct.textContent = bossPctStr;
        hudCache.bossPct = bossPctStr;
      }
      if (dom.bossPoiseTrack && dom.bossPoiseFill && dom.bossRageBadge) {
        const boss = game.boss;
        const poiseMax = Math.max(1, boss.poiseMax || BOSS_COMBAT.poiseMax);
        const poisePct = clamp((boss.poise || 0) / poiseMax, 0, 1) * 100;
        const poiseWidth = +poisePct.toFixed(2) + '%';
        if (poiseWidth !== hudCache.bossPoiseWidth) {
          dom.bossPoiseFill.style.width = poiseWidth;
          hudCache.bossPoiseWidth = poiseWidth;
        }
        const poiseNow = Math.round(poisePct);
        const staggering = (boss.staggerT || 0) > 0;
        if (poiseNow !== hudCache.bossPoiseNow || staggering !== hudCache.bossPoiseStagger) {
          dom.bossPoiseTrack.setAttribute('aria-valuenow', String(poiseNow));
          dom.bossPoiseTrack.setAttribute('aria-valuetext', `破势 ${poiseNow}%${staggering ? '，踉跄中' : ''}`);
          dom.bossWrap.classList.toggle('is-staggered', staggering);
          hudCache.bossPoiseNow = poiseNow;
          hudCache.bossPoiseStagger = staggering;
        }
        const rageLevel = boss.softRage || 0;
        if (rageLevel !== hudCache.bossRageLevel) {
          dom.bossRageBadge.classList.toggle('is-hidden', rageLevel < 1);
          dom.bossRageBadge.textContent = rageLevel >= 2 ? '战意 Ⅱ' : '战意 Ⅰ';
          dom.bossRageBadge.setAttribute('aria-label', `首领战意 ${rageLevel} 层`);
          hudCache.bossRageLevel = rageLevel;
        }
      }
    } else if (wasBossActive || hudCache.bossPoiseWidth != null || hudCache.bossPoiseNow != null || hudCache.bossRageLevel != null) {
      dom.bossWrap.classList.remove('is-staggered');
      if (dom.bossPoiseFill) dom.bossPoiseFill.style.width = '0%';
      if (dom.bossPoiseTrack) {
        dom.bossPoiseTrack.setAttribute('aria-valuenow', '0');
        dom.bossPoiseTrack.setAttribute('aria-valuetext', '破势 0%');
      }
      if (dom.bossRageBadge) dom.bossRageBadge.classList.add('is-hidden');
      hudCache.bossPoiseWidth = null;
      hudCache.bossPoiseNow = null;
      hudCache.bossPoiseStagger = null;
      hudCache.bossRageLevel = null;
    }
    if (activeRelicId && wasBossHidden !== dom.bossWrap.classList.contains('is-hidden') && dom.relicBar) {
      const anchor = dom.relicBar.querySelector(`.relic-slot.filled[data-relic-id="${activeRelicId}"]`);
      positionRelicPopover(anchor);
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
      else if (u.rarity === 'epic') w *= 1 + p.rarityBoost;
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

  function upgradeChoiceLimit(p) {
    return p.capExtraChoice ? BALANCE.boons.extraChoice : BALANCE.boons.baseChoices;
  }

  function canChooseUpgrade(u, p) {
    if (p.boonPool && !p.boonPool.has(u.id)) return false;
    if (!boonAllowedForClass(u, p.cls)) return false;
    return (p.taken[u.id] || 0) < u.max;
  }

  function isClassBoonFor(u, p) {
    return !!(u && p && Array.isArray(u.classes) && u.classes.includes(p.cls));
  }

  function maxFeasibleBoonCount(available, kindMax) {
    const byKind = {};
    for (const u of available) byKind[u.kind] = (byKind[u.kind] || 0) + 1;
    let total = 0;
    for (const key of Object.keys(byKind)) total += Math.min(kindMax, byKind[key]);
    return total;
  }

  function checkBatchConstraints(batch, p, opts = {}) {
    if (!p || !Array.isArray(batch)) return false;
    const available = opts.available || UPGRADES.filter((u) => canChooseUpgrade(u, p));
    const kindMax = BALANCE.boons.kindMax;
    const target = Math.min(upgradeChoiceLimit(p), maxFeasibleBoonCount(available, kindMax));
    const seen = new Set();
    const kindCount = {};
    for (const u of batch) {
      if (!u || seen.has(u.id) || !canChooseUpgrade(u, p)) return false;
      seen.add(u.id);
      kindCount[u.kind] = (kindCount[u.kind] || 0) + 1;
      if (kindCount[u.kind] > kindMax) return false;
    }
    if (batch.length !== target) return false;
    if (available.some((u) => isClassBoonFor(u, p)) && !batch.some((u) => isClassBoonFor(u, p))) return false;
    if (opts.forceOwned && available.some((u) => isOwnedUnfinished(u, p)) &&
        !batch.some((u) => isOwnedUnfinished(u, p))) return false;
    if (opts.locked) {
      if (!opts.locked.u) return false;
      const at = batch[opts.locked.index];
      if (!at || at.id !== opts.locked.u.id) return false;
    }
    return true;
  }

  // 确定性兜底：按当前可用池与全部约束构造一批合法候选（不消耗随机数）。
  function findValidChoiceBatch(p, opts = {}) {
    if (!p) return null;
    const available = opts.available || UPGRADES.filter((u) => canChooseUpgrade(u, p));
    const kindMax = BALANCE.boons.kindMax;
    const target = Math.min(upgradeChoiceLimit(p), maxFeasibleBoonCount(available, kindMax));
    const locked = opts.locked || null;
    const fixed = locked ? locked.u : null;
    if (locked && (!fixed || locked.index < 0 || locked.index >= target)) return null;
    const pool = available.filter((u) => !fixed || u.id !== fixed.id);
    const kindCount = {};
    if (fixed) kindCount[fixed.kind] = 1;
    const needClass = available.some((u) => isClassBoonFor(u, p)) && !(fixed && isClassBoonFor(fixed, p));
    const needOwned = !!opts.forceOwned && available.some((u) => isOwnedUnfinished(u, p)) &&
      !(fixed && isOwnedUnfinished(fixed, p));
    const unlockedTarget = target - (fixed ? 1 : 0);
    const mustDifferFrom = opts.mustDifferFrom || null;
    const picked = [];
    const used = new Set(fixed ? [fixed.id] : []);
    let nodes = 0;
    const nodeLimit = opts.nodeLimit || 20000;
    const assemble = (list) => {
      if (!fixed) return list.slice();
      const out = list.slice();
      out.splice(locked.index, 0, fixed);
      return out;
    };
    const differsOk = (list) => {
      if (!mustDifferFrom) return true;
      const ids = new Set(list.filter((u) => u !== fixed).map((u) => u.id));
      if (ids.size !== mustDifferFrom.size) return true;
      for (const id of mustDifferFrom) if (!ids.has(id)) return true;
      return false;
    };
    const dfs = (start, hasClass, hasOwned) => {
      if (nodes++ > nodeLimit) return null;
      if (picked.length === unlockedTarget) {
        if (needClass && !hasClass) return null;
        if (needOwned && !hasOwned) return null;
        const batch = assemble(picked);
        if (!checkBatchConstraints(batch, p, { available, forceOwned: !!opts.forceOwned, locked })) return null;
        if (!differsOk(picked)) return null;
        return batch;
      }
      const remainingSlots = unlockedTarget - picked.length;
      for (let i = start; i <= pool.length - remainingSlots; i++) {
        const u = pool[i];
        if (used.has(u.id)) continue;
        if ((kindCount[u.kind] || 0) >= kindMax) continue;
        used.add(u.id);
        picked.push(u);
        kindCount[u.kind] = (kindCount[u.kind] || 0) + 1;
        const nextClass = hasClass || isClassBoonFor(u, p);
        const nextOwned = hasOwned || isOwnedUnfinished(u, p);
        const res = dfs(i + 1, nextClass, nextOwned);
        if (res) return res;
        kindCount[u.kind]--;
        if (!kindCount[u.kind]) delete kindCount[u.kind];
        picked.pop();
        used.delete(u.id);
        if (nodes > nodeLimit) return null;
      }
      return null;
    };
    return dfs(0, false, false);
  }

  function findAlternateChoiceBatch(p, opts = {}) {
    const prev = opts.prev || (game.choices || []);
    if (!p || !prev.length) return null;
    const available = opts.available || UPGRADES.filter((u) => canChooseUpgrade(u, p));
    const forceOwned = !!opts.forceOwned;
    const locked = opts.locked || null;
    const lockedIndex = locked ? locked.index : -1;
    if (locked && (!locked.u || !prev[lockedIndex] || prev[lockedIndex].id !== locked.u.id)) return null;
    const prevIds = new Set(prev.map((u) => u && u.id).filter(Boolean));
    const prevUnlocked = new Set();
    prev.forEach((u, i) => { if (i !== lockedIndex && u) prevUnlocked.add(u.id); });
    const mustDifferFrom = locked ? prevUnlocked : prevIds;
    if (!mustDifferFrom.size) return null;
    // 先找单换：用批次之外的候选替换任一未锁位置；找不到再做确定性搜索。
    const outsiders = available.filter((u) => !prevIds.has(u.id) && !(locked && u.id === locked.u.id));
    const replaceable = [];
    for (let i = 0; i < prev.length; i++) if (i !== lockedIndex) replaceable.push(i);
    for (const u of outsiders) {
      for (const i of replaceable) {
        const batch = prev.slice();
        batch[i] = u;
        if (checkBatchConstraints(batch, p, { available, forceOwned, locked })) return batch;
      }
    }
    return findValidChoiceBatch(p, { available, forceOwned, locked, mustDifferFrom, nodeLimit: 4000 });
  }

  function makeUpgradeChoices(opts = {}) {
    const p = game.player;
    if (!p) return [];
    const available = UPGRADES.filter(u => canChooseUpgrade(u, p));
    const choices = [];
    const kindCount = {};
    let pool = available.slice();
    const want = upgradeChoiceLimit(p);
    const kindMax = BALANCE.boons.kindMax;
    // 每 3 次悟道的保底：先放一张「已持有且未圆满」，其余照常加权。
    if (opts.forceOwned) {
      const owned = available.filter((u) => isOwnedUnfinished(u, p));
      const candidates = owned.filter((u) => (kindCount[u.kind] || 0) < kindMax);
      if (candidates.length) {
        const u = weightedPick(candidates, p);
        choices.push(u);
        kindCount[u.kind] = (kindCount[u.kind] || 0) + 1;
        pool = pool.filter((x) => x !== u);
      }
    }
    while (choices.length < want && pool.length) {
      const candidates = pool.filter((u) => (kindCount[u.kind] || 0) < kindMax);
      if (!candidates.length) break;
      const u = weightedPick(candidates, p);
      choices.push(u);
      kindCount[u.kind] = (kindCount[u.kind] || 0) + 1;
      pool = pool.filter((x) => x !== u);
    }
    // 保底：同脉专属至少一张；若随机三张全是通用，替换最后一张通用（类别已满时同类别换入）。
    const hasClass = choices.some((u) => isClassBoonFor(u, p));
    if (!hasClass) {
      const classPool = available.filter((u) => isClassBoonFor(u, p) && !choices.includes(u));
      let candidates;
      if (choices.length < want) {
        candidates = classPool.filter((u) => (kindCount[u.kind] || 0) < kindMax);
      } else {
        candidates = classPool.filter((u) => (kindCount[u.kind] || 0) < kindMax ||
          choices.some((x) => x.kind === u.kind && !isClassBoonFor(x, p)));
      }
      if (candidates.length) {
        const u = weightedPick(candidates, p);
        if (choices.length < want) {
          choices.push(u);
          kindCount[u.kind] = (kindCount[u.kind] || 0) + 1;
        } else {
          let replaceIdx = -1;
          if ((kindCount[u.kind] || 0) >= kindMax) {
            for (let i = choices.length - 1; i >= 0; i--) {
              if (choices[i].kind === u.kind && !isClassBoonFor(choices[i], p)) { replaceIdx = i; break; }
            }
          } else {
            for (let i = choices.length - 1; i >= 0; i--) {
              if (!isClassBoonFor(choices[i], p)) { replaceIdx = i; break; }
            }
          }
          if (replaceIdx >= 0) {
            const old = choices[replaceIdx];
            kindCount[old.kind]--;
            choices[replaceIdx] = u;
            kindCount[u.kind] = (kindCount[u.kind] || 0) + 1;
          }
        }
      }
    }
    if (!checkBatchConstraints(choices, p, { available, forceOwned: !!opts.forceOwned })) {
      const repaired = findValidChoiceBatch(p, { available, forceOwned: !!opts.forceOwned, nodeLimit: 5000 });
      if (repaired) return repaired;
    }
    return choices;
  }

  // 锁定一张候选时的重抽：锁定卡保持位置与身份，其余位置按统一规则加权生成。
  function makeLockedUpgradeChoices(p, opts = {}) {
    const locked = opts.locked;
    if (!p || !locked || !locked.u) return makeUpgradeChoices({ forceOwned: !!opts.forceOwned });
    const available = opts.available || UPGRADES.filter((u) => canChooseUpgrade(u, p));
    const kindMax = BALANCE.boons.kindMax;
    const target = Math.min(upgradeChoiceLimit(p), maxFeasibleBoonCount(available, kindMax));
    const fixed = locked.u;
    const picked = [];
    const kindCount = { [fixed.kind]: 1 };
    let pool = available.filter((u) => u.id !== fixed.id);
    const unlockedTarget = Math.max(0, target - 1);
    if (opts.forceOwned && !isOwnedUnfinished(fixed, p)) {
      const owned = available.filter((u) => u.id !== fixed.id && isOwnedUnfinished(u, p));
      const candidates = owned.filter((u) => (kindCount[u.kind] || 0) < kindMax);
      if (candidates.length && picked.length < unlockedTarget) {
        const u = weightedPick(candidates, p);
        picked.push(u);
        kindCount[u.kind] = (kindCount[u.kind] || 0) + 1;
        pool = pool.filter((x) => x !== u);
      }
    }
    while (picked.length < unlockedTarget && pool.length) {
      const candidates = pool.filter((u) => (kindCount[u.kind] || 0) < kindMax);
      if (!candidates.length) break;
      const u = weightedPick(candidates, p);
      picked.push(u);
      kindCount[u.kind] = (kindCount[u.kind] || 0) + 1;
      pool = pool.filter((x) => x !== u);
    }
    const hasClass = isClassBoonFor(fixed, p) || picked.some((u) => isClassBoonFor(u, p));
    if (!hasClass) {
      const classPool = available.filter((u) => u.id !== fixed.id && isClassBoonFor(u, p) && !picked.includes(u));
      const canAdd = picked.length < unlockedTarget;
      let candidates;
      if (canAdd) {
        candidates = classPool.filter((u) => (kindCount[u.kind] || 0) < kindMax);
      } else {
        candidates = classPool.filter((u) => {
          if ((kindCount[u.kind] || 0) < kindMax) return picked.length > 0;
          return picked.some((x) => x.kind === u.kind && !isClassBoonFor(x, p));
        });
      }
      if (candidates.length) {
        const u = weightedPick(candidates, p);
        if (canAdd) {
          picked.push(u);
          kindCount[u.kind] = (kindCount[u.kind] || 0) + 1;
        } else {
          let replaceIdx = -1;
          if ((kindCount[u.kind] || 0) >= kindMax) {
            for (let i = picked.length - 1; i >= 0; i--) {
              if (picked[i].kind === u.kind && !isClassBoonFor(picked[i], p)) { replaceIdx = i; break; }
            }
          } else {
            for (let i = picked.length - 1; i >= 0; i--) {
              if (!isClassBoonFor(picked[i], p)) { replaceIdx = i; break; }
            }
          }
          if (replaceIdx >= 0) {
            const old = picked[replaceIdx];
            kindCount[old.kind]--;
            picked[replaceIdx] = u;
            kindCount[u.kind] = (kindCount[u.kind] || 0) + 1;
          }
        }
      }
    }
    const out = picked.slice();
    out.splice(locked.index, 0, fixed);
    if (!checkBatchConstraints(out, p, { available, forceOwned: !!opts.forceOwned, locked })) {
      const repaired = findValidChoiceBatch(p, { available, forceOwned: !!opts.forceOwned, locked, nodeLimit: 5000 });
      if (repaired) return repaired;
    }
    return out;
  }

  function getActiveLock() {
    const id = game.lockedBoonId;
    if (!id || !Array.isArray(game.choices)) return null;
    const index = game.choices.findIndex((u) => u && u.id === id);
    if (index < 0) return null;
    return { index, u: game.choices[index], id };
  }

  function lockUiState() {
    const p = game.player;
    if (game.state !== 'levelup') return { disabled: true, reason: '当前不在悟道' };
    if (!p || (p.rerolls || 0) <= 0) return { disabled: true, reason: '重掷次数已用尽，锁定不可用' };
    return { disabled: false, reason: '' };
  }

  function getRerollStatus() {
    const p = game.player;
    const left = p && typeof p.rerolls === 'number' ? Math.max(0, p.rerolls) : 0;
    if (!p || game.state !== 'levelup' || !game.choices || !game.choices.length) {
      return { ok: false, reason: !p || game.state !== 'levelup' ? '当前不在悟道' : '暂无候选可重掷', left };
    }
    if (left <= 0) return { ok: false, reason: '重掷次数已用尽', left };
    const locked = getActiveLock();
    const forceOwned = (p.boonPity || 0) >= BALANCE.boons.pityEvery;
    const alt = findAlternateChoiceBatch(p, { prev: game.choices, forceOwned, locked });
    if (!alt) {
      return { ok: false, reason: locked ? '除锁定卡外暂无可替换的候选' : '暂无可替换的候选', left };
    }
    return { ok: true, reason: '', left };
  }

  function updateLockButtons() {
    if (!dom.upgradeGrid) return;
    const st = lockUiState();
    const lockedId = game.lockedBoonId;
    dom.upgradeGrid.querySelectorAll('.upgrade-slot').forEach((slot) => {
      const card = slot.querySelector('.upgrade-card');
      const lockBtn = slot.querySelector('.upgrade-lock-btn');
      if (!card || !lockBtn) return;
      const id = slot.dataset.boonId;
      const locked = !!(lockedId && id === lockedId);
      const label = lockBtn.dataset.boonName || id;
      slot.classList.toggle('is-locked', locked);
      card.classList.toggle('is-locked', locked);
      if (locked) card.setAttribute('data-locked', 'true'); else card.removeAttribute('data-locked');
      const mark = card.querySelector('.upgrade-lock-mark');
      if (mark) mark.classList.toggle('is-hidden', !locked);
      lockBtn.classList.toggle('is-locked', locked);
      lockBtn.setAttribute('aria-pressed', locked ? 'true' : 'false');
      lockBtn.textContent = locked ? '已锁定' : '锁定';
      lockBtn.setAttribute('aria-label', `${locked ? '取消锁定' : '锁定'}：${label}`);
      lockBtn.disabled = st.disabled;
      lockBtn.setAttribute('aria-disabled', st.disabled ? 'true' : 'false');
      lockBtn.title = st.disabled
        ? st.reason
        : (locked ? '取消锁定，重掷时刷新全部候选' : '锁定此卡，重掷时保留其余位置重抽');
    });
  }

  function bindUpgradeLockToggles(scope) {
    if (!scope || !scope.querySelectorAll) return;
    scope.querySelectorAll('.upgrade-lock-btn').forEach((btn) => {
      if (btn.dataset.lockBound === '1') return;
      btn.dataset.lockBound = '1';
      let last = null;
      btn.addEventListener('click', (e) => {
        if (!btn.isConnected || btn.disabled) return;
        e.stopPropagation();
        const pointer = e.detail > 0 || !!e.pointerType;
        if (pointer && last && last.type === e.pointerType &&
            Math.hypot(e.clientX - last.x, e.clientY - last.y) <= 12 &&
            (e.detail > 1 || e.timeStamp - last.time < 250)) {
          last.time = e.timeStamp;
          return;
        }
        if (pointer) last = { type: e.pointerType, x: e.clientX, y: e.clientY, time: e.timeStamp };
        toggleUpgradeLock(btn.dataset.lockFor || btn.dataset.index);
      });
    });
  }

  function toggleUpgradeLock(target) {
    if (!game.player || game.state !== 'levelup') return false;
    let index = -1;
    if (typeof target === 'number') {
      index = target;
    } else if (typeof target === 'string') {
      index = game.choices.findIndex((u) => u && u.id === target);
      if (index < 0 && /^\d+$/.test(target)) index = Number(target);
    } else if (target && typeof target === 'object') {
      index = typeof target.index === 'number'
        ? target.index
        : game.choices.findIndex((u) => u && u.id === target.id);
    }
    const u = game.choices[index];
    if (!u) return false;
    if (lockUiState().disabled) {
      updateLockButtons();
      return false;
    }
    game.lockedBoonId = game.lockedBoonId === u.id ? null : u.id;
    updateLockButtons();
    updateRerollButton();
    return true;
  }

  function getPoolStats() {
    const p = game.player;
    if (!p) return { total: 0, classSpecific: 0, universal: 0, classWeight: 0, universalWeight: 0, classShare: 0, universalShare: 0 };
    const available = UPGRADES.filter(u => canChooseUpgrade(u, p));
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
    const left = p && typeof p.rerolls === 'number' ? Math.max(0, p.rerolls) : 0;
    dom.rerollBtn.textContent = `重掷 · 余 ${left}`;
    const status = getRerollStatus();
    dom.rerollBtn.disabled = !status.ok;
    if (status.ok) {
      dom.rerollBtn.title = `消耗 1 次重掷，重新抽取候选${game.lockedBoonId ? '（保留锁定卡）' : ''}`;
      dom.rerollBtn.setAttribute('aria-disabled', 'false');
    } else {
      dom.rerollBtn.title = status.reason;
      dom.rerollBtn.setAttribute('aria-disabled', 'true');
    }
    if (dom.rerollNote) dom.rerollNote.textContent = status.ok ? '' : status.reason;
    updateLockButtons();
  }

  function renderFusionOffer() {
    const offer = dom.fusionOffer;
    if (!offer) return;
    const wasFocused = !!(document.activeElement && document.activeElement.dataset
      && document.activeElement.dataset.fusionAction === '1');
    const p = game.player;
    const f = availableFusionFor(p);
    if (!f) {
      offer.hidden = true;
      offer.setAttribute('aria-hidden', 'true');
      offer.classList.add('is-hidden');
      offer.dataset.fusionId = '';
      offer.innerHTML = '';
      return;
    }
    const stacks = branchStacks(p);
    const progress = f.requires.map((req) =>
      `${req.branch} <b>${stacks[req.branch] || 0} / ${req.minStacks} 层</b>`).join(' · ');
    offer.hidden = false;
    offer.removeAttribute('aria-hidden');
    offer.classList.remove('is-hidden');
    offer.dataset.fusionId = f.id;
    offer.innerHTML = `<div class="fusion-copy">
      <div class="fusion-head"><span class="fusion-kind">${f.category}</span><b class="fusion-name">${f.name}</b></div>
      <p class="fusion-desc">${f.desc}</p>
      <p class="fusion-req">支脉进度：${progress}</p>
    </div>
    <div class="fusion-side">
      <span class="fusion-cost">${f.costLabel}</span>
      <button class="fusion-learn-btn" type="button" data-fusion-action="1" aria-label="${f.actionLabel}：${f.name}" title="${f.actionLabel}（${f.costLabel}）">${f.actionLabel}</button>
    </div>`;
    const btn = offer.querySelector('.fusion-learn-btn');
    bindGuardedClick(btn, () => chooseFusion(f.id));
    if (wasFocused && btn) btn.focus();
  }

  function renderUpgradeChoices() {
    lastChoicePageChangeClick = null;
    dom.upgradeGrid.classList.toggle('four', game.choices.length === 4);
    dom.upgradeGrid.innerHTML = game.choices.map((u, i) => upgradeCardHtml(u, i, { kind: 'upgrade', detailPrefix: 'levelup', lockable: true })).join('');
    dom.upgradeGrid.querySelectorAll('.upgrade-card').forEach((card) => {
      bindChoiceClick(card, () => chooseByIndex(Number(card.dataset.index)));
    });
    bindUpgradeDetailToggles(dom.upgradeGrid);
    bindUpgradeLockToggles(dom.upgradeGrid);
    updateRerollButton();
    renderFusionOffer();
  }

  function chooseFusion(fusionId = null) {
    if (game.state !== 'levelup') return false;
    const p = game.player;
    if (!p || game.previewingBoon) return false;
    if (!Array.isArray(game.choices) || !game.choices.length) return false;
    const f = fusionId ? fusionById(fusionId) : availableFusionFor(p);
    if (!f || !fusionAvailable(p, f)) return false;
    if (!Array.isArray(p.fusions)) p.fusions = [];
    game.lockedBoonId = null;
    p.fusions.push(f.id);
    identifyForCodex('fusions', f.id);
    game.state = 'playing';
    screenStack.popModal('levelup');
    renderFusionOffer();
    showToast(`悟得${f.category} · ${f.name}`);
    if (game.pendingInterludeLevel) gainXp(0, { interlude: true });
    updateHud();
    return true;
  }

  function rerollChoices() {
    const p = game.player;
    if (!p || game.state !== 'levelup' || p.rerolls <= 0) return false;
    const locked = getActiveLock();
    const forceOwned = (p.boonPity || 0) >= BALANCE.boons.pityEvery;
    const prev = game.choices.slice();
    const alt = findAlternateChoiceBatch(p, { prev, forceOwned, locked });
    if (!alt) {
      updateRerollButton();
      return false;
    }
    const batchKey = (batch) => batch
      .filter((_, i) => !locked || i !== locked.index)
      .map((u) => u.id)
      .sort()
      .join('|');
    const prevKey = batchKey(prev);
    let next = null;
    for (let attempt = 0; attempt < 6; attempt++) {
      const cand = locked
        ? makeLockedUpgradeChoices(p, { forceOwned, locked })
        : makeUpgradeChoices({ forceOwned });
      if (cand && cand.length && batchKey(cand) !== prevKey &&
          checkBatchConstraints(cand, p, { forceOwned, locked })) {
        next = cand;
        break;
      }
    }
    if (!next) next = alt;
    p.rerolls--;
    game.choices = next;
    if (game.choices.some((u) => isOwnedUnfinished(u, p))) p.boonPity = 0;
    setModalTab(dom.levelupBody, dom.levelupTabs, 'cards');
    renderUpgradeChoices();
    renderDaojiPanel(dom.daojiLevelup, p, { syncHeight: true, grid: dom.upgradeGrid });
    screenStack.ensureModalFocus('levelup');
    AudioFX.tone(520, 0.08, 'sine', 0.02);
    return true;
  }

  function showLevelUp(choices = null, opts = {}) {
    const p = game.player;
    game.lockedBoonId = null;
    game.previewingBoon = false;
    if (!opts.preview) p.hp = Math.min(p.maxHp, p.hp + 8);
    game.choices = choices || makeUpgradeChoices({ forceOwned: !!opts.forceOwned });
    // 本次悟道已出现「已持有且未圆满」，下一次保底从零开始计。
    if (!choices && p && game.choices.some((u) => isOwnedUnfinished(u, p))) p.boonPity = 0;
    if (!game.choices.length) {
      // 所有词条皆已圆满：无道可悟，回复气血后直接继续，避免停在空界面。
      p.hp = Math.min(p.maxHp, p.hp + p.maxHp * 0.2);
      renderFusionOffer();
      updateHud();
      showToast('诸法已尽 · 气血回复');
      return;
    }
    closeRelicPopover();
    hideTipBanner();
    game.state = 'levelup';
    clearLockTapCandidates();
    syncRespiteHud();
    dom.luLevel.textContent = cnNum(game.level);
    setModalTab(dom.levelupBody, dom.levelupTabs, 'cards');
    renderUpgradeChoices();
    screenStack.pushModal('levelup', { base: 'hud' });
    renderDaojiPanel(dom.daojiLevelup, p, { syncHeight: true, grid: dom.upgradeGrid });
    if (!opts.silent) AudioFX.level();
  }

  function applyUpgradeEffect(u, opts = {}) {
    const p = game.player;
    const stack = p.taken[u.id] || 0;
    if (!opts.quiet) identifyForCodex('boons', u.id);
    if (Array.isArray(u.tiers) && u.tiers.length) {
      const tier = u.tiers[Math.min(stack, u.tiers.length - 1)];
      if (tier && typeof tier.apply === 'function') tier.apply(p);
    } else if (typeof u.apply === 'function') {
      u.apply(p);
    }
    p.taken[u.id] = stack + 1;
    p.upgradeCount++;
    // quiet 路径供探针使用：只结算声明效果，不推进随机数、不产生表现与临时状态。
    if (opts.quiet) return;
    p.invuln = Math.max(p.invuln, 1.1);
    spawnParticles(p.x, p.y - 8, CLASS_DATA[p.cls].color, 18, 55, 2, 0.7, { drag: 2 });
    addEffect('ring', { x: p.x, y: p.y, r0: 8, r1: 42, color: CLASS_DATA[p.cls].light, life: 0.5, width: 1.4 });
  }

  function applyUpgrade(u) {
    if (game.state !== 'levelup' || !u) return;
    const stack = game.player.taken[u.id] || 0;
    if (stack >= u.max) return;
    game.lockedBoonId = null;
    const isCapstone = isBoonCapstone(u, stack);
    applyUpgradeEffect(u);
    game.state = 'playing';
    screenStack.popModal('levelup');
    renderFusionOffer();
    showToast(`悟得 · ${u.name}${isCapstone ? '·圆满' : ''}`);
    maybeShowTip('levelup');
    if (game.pendingInterludeLevel) gainXp(0, { interlude: true });
    updateHud();
  }

  function gainXp(amount, { interlude = false } = {}) {
    if (game.state !== 'playing') return;
    game.xp += amount;
    while (game.xp >= game.xpNext) {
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
      // 仅章间奖励需要连升。等本重悟道完成再处理余量；无卡可选时直接继续。
      if (!interlude || game.state === 'levelup') break;
    }
    game.pendingInterludeLevel = interlude && game.xp >= game.xpNext;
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

  function enemyRoleOf(e) {
    if (!e) return 'other';
    const t = e.type;
    if (ENEMY_ROLES.support.includes(t)) return 'support';
    if (ENEMY_ROLES.ranged.includes(t)) return 'ranged';
    if (ENEMY_ROLES.charger.includes(t)) return 'charger';
    return 'other';
  }

  function lockTargetValid(e, p = game.player) {
    if (!e || e.dead || e.mirror || !p) return false;
    if (!game.enemies.includes(e)) return false;
    return dist2(p.x, p.y, e.x, e.y) <= TARGETING.lockRange * TARGETING.lockRange;
  }

  function validateTargetLock() {
    if (game.lockedTarget && !lockTargetValid(game.lockedTarget, game.player)) game.lockedTarget = null;
  }

  // 纯函数：按职业分脉选择自动普攻目标；不改状态、不消耗随机数。
  function selectSmartTarget(p = game.player) {
    if (!p) return null;
    const r2 = TARGETING.range * TARGETING.range;
    let best = null;
    let bestD = Infinity;
    let bestCount = -1;
    if (p.cls === 'sword') {
      let exec = null;
      let execD = Infinity;
      let near = null;
      let nearD = Infinity;
      for (const e of game.enemies) {
        if (e.dead) continue;
        const d = dist2(p.x, p.y, e.x, e.y);
        if (d > r2) continue;
        if (d < nearD) { nearD = d; near = e; }
        if (e.maxHp > 0 && e.hp / e.maxHp <= TARGETING.swordExecuteRatio && d < execD) {
          execD = d;
          exec = e;
        }
      }
      return exec || near;
    }
    if (p.cls === 'talisman') {
      let bestRank = Infinity;
      for (const e of game.enemies) {
        if (e.dead) continue;
        const d = dist2(p.x, p.y, e.x, e.y);
        if (d > r2) continue;
        const rank = ROLE_RANK[enemyRoleOf(e)];
        if (rank < bestRank || (rank === bestRank && d < bestD)) {
          bestRank = rank;
          bestD = d;
          best = e;
        }
      }
      return best;
    }
    if (p.cls === 'thunder') {
      const sr2 = TARGETING.thunderSplashRadius * TARGETING.thunderSplashRadius;
      for (const c of game.enemies) {
        if (c.dead) continue;
        const dc = dist2(p.x, p.y, c.x, c.y);
        if (dc > r2) continue;
        let count = 0;
        for (const o of game.enemies) {
          if (o.dead || o === c) continue;
          if (dist2(o.x, o.y, c.x, c.y) < sr2) count++;
        }
        if (count > bestCount || (count === bestCount && dc < bestD)) {
          bestCount = count;
          bestD = dc;
          best = c;
        }
      }
      return best;
    }
    const mr2 = BALANCE.body.meleeRange * BALANCE.body.meleeRange;
    const splashR = TARGETING.bodySplashRadius * (p.areaMult || 1);
    for (const c of game.enemies) {
      if (c.dead) continue;
      const dc = dist2(p.x, p.y, c.x, c.y);
      if (dc > mr2) continue;
      let count = 0;
      for (const o of game.enemies) {
        if (o.dead || o === c) continue;
        const lim = splashR + o.r;
        if (lim > 0 && dist2(o.x, o.y, c.x, c.y) <= lim * lim) count++;
      }
      if (count > bestCount || (count === bestCount && dc < bestD)) {
        bestCount = count;
        bestD = dc;
        best = c;
      }
    }
    return best;
  }

  function clientToWorldPoint(clientX, clientY) {
    if (!dom.canvas || typeof dom.canvas.getBoundingClientRect !== 'function') return null;
    const rect = dom.canvas.getBoundingClientRect();
    if (!rect || rect.width <= 0 || rect.height <= 0) return null;
    if (clientX < rect.left || clientX > rect.right || clientY < rect.top || clientY > rect.bottom) return null;
    return {
      x: ((clientX - rect.left) / rect.width) * W,
      y: ((clientY - rect.top) / rect.height) * H
    };
  }

  function enemyLockLabel(e) {
    if (!e) return '';
    return e.elite ? `精英 · ${e.name}` : e.name;
  }

  function applyLockTapAt(clientX, clientY) {
    if (game.state !== 'playing' || !game.player || isConfirmOpen()) return false;
    const pt = clientToWorldPoint(clientX, clientY);
    if (!pt) return false;
    let hit = null;
    let bestD = Infinity;
    for (const e of game.enemies) {
      if (e.dead || e.mirror) continue;
      const radius = Math.max(TARGETING.tapMinHitRadius, e.r + TARGETING.tapHitPad);
      const d = dist(pt.x, pt.y, e.x, e.y);
      if (d <= radius && d < bestD) {
        bestD = d;
        hit = e;
      }
    }
    const current = game.lockedTarget && lockTargetValid(game.lockedTarget, game.player) ? game.lockedTarget : null;
    if (hit) {
      if (hit === current) {
        game.lockedTarget = null;
        showToast('目标锁定 · 解除');
      } else {
        game.lockedTarget = hit;
        showToast(`目标锁定 · ${enemyLockLabel(hit)}`);
      }
      return true;
    }
    if (current || game.lockedTarget) {
      game.lockedTarget = null;
      showToast('目标锁定 · 解除');
      return true;
    }
    return false;
  }

  function lockTapBlockedTarget(target) {
    if (typeof Element !== 'undefined' && target instanceof Element) {
      if (isInteractiveHudTarget(target)) return true;
      if (target.closest('button, a, input, select, textarea, .overlay, .relic-popover')) return true;
    }
    return false;
  }

  function handleLockTapDown(e) {
    if (game.state !== 'playing' || !game.player || isConfirmOpen()) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    const id = e.pointerId == null ? 0 : e.pointerId;
    // 摇杆优先：HUD 的 pointerdown 先于 window 触发；同一指针已接管摇杆时不进入锁定候选。
    if (joystick.active && joystick.pointerId === id) return;
    if (lockTapBlockedTarget(e.target)) return;
    lockTapCandidates.set(id, { x: e.clientX, y: e.clientY, t: performance.now() });
  }

  function handleLockTapMove(e) {
    const id = e.pointerId == null ? 0 : e.pointerId;
    const c = lockTapCandidates.get(id);
    if (!c) return;
    if (Math.hypot(e.clientX - c.x, e.clientY - c.y) > TARGETING.tapMoveSlop) lockTapCandidates.delete(id);
  }

  function handleLockTapUp(e) {
    const id = e.pointerId == null ? 0 : e.pointerId;
    const c = lockTapCandidates.get(id);
    if (!c) return;
    lockTapCandidates.delete(id);
    if (performance.now() - c.t > TARGETING.tapMaxMs) return;
    if (Math.hypot(e.clientX - c.x, e.clientY - c.y) > TARGETING.tapMoveSlop) return;
    if (game.state !== 'playing' || !game.player || isConfirmOpen()) return;
    if (lockTapBlockedTarget(e.target)) return;
    applyLockTapAt(e.clientX, e.clientY);
  }

  function handleLockTapCancel(e) {
    const id = e.pointerId == null ? 0 : e.pointerId;
    lockTapCandidates.delete(id);
  }

  function rollDamage(mult = 1) {
    const p = game.player;
    const critChance = p.critChance + (p.capSwordLowCrit && p.hp / p.maxHp < 0.35 ? 0.2 : 0)
      + (p.capBodyLowCrit && p.cls === 'body' && p.hp / p.maxHp < 0.35 ? 0.2 : 0);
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
      damageEnemy(target, dmg, { color: '#d9c7ff', silentParticles: i > 0, knock: 8, noRelic: true, crit, damageType: 'thunder' });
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

  // 镜像：受击即碎，反噬玩家，不减少首领气血、不提供修为。
  function shatterMirror(e) {
    if (!e || e.dead) return;
    e.dead = true;
    addEffect('ring', { x: e.x, y: e.y, r0: 4, r1: 26, color: '#f1d59b', life: 0.35, width: 2 });
    spawnParticles(e.x, e.y, '#f1d59b', 16, 70, 2, 0.6, { glow: true });
    addText(e.x, e.y - 14, '反噬', '#f1d59b', 8, 0.5, -18);
    const p = game.player;
    if (p && p.hp > 0 && p.invuln <= 0) hurtPlayer(e.backlash || 5, e.x, e.y, enemyDamageSource(e, '反噬'));
  }

  function damageEnemy(e, amount, opts = {}) {
    if (!e || e.dead) return 0;
    if (e.mirror) { shatterMirror(e); return 0; }
    if (e.boss && e.invulnT > 0) return 0;
    const p = game.player;
    const damageType = opts.damageType || 'unknown';
    if (attributionOn && attributionStrict && !opts.damageType) {
      throw new Error(`damageEnemy: 缺少 damageType（目标 ${e.type || '?'}，伤害 ${amount}）`);
    }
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
    if (p.capSwordShieldDamage && p.shield > 0) {
      dmg *= 1.15;
      attribute('trigger', { source: 'swordGen07', key: 'capSwordShieldDamage', detail: '剑罡 · 有护盾伤害 +15%', damageType });
    }
    if (p.capTalismanShieldDamage && p.shield > 0 && damageType === 'explosion') {
      dmg *= 1.15;
      attribute('trigger', { source: 'taliGen07', key: 'capTalismanShieldDamage', detail: '符罡 · 有护盾爆炸伤害 +15%', damageType });
    }
    if (p.capThunderShieldDamage && p.shield > 0 && damageType === 'thunder') {
      dmg *= 1.15;
      attribute('trigger', { source: 'thunGen07', key: 'capThunderShieldDamage', detail: '雷罡 · 有护盾雷伤 +15%', damageType });
    }
    if (p.capGangqiShieldDamage && p.shield > 0) {
      dmg *= 1.15;
      attribute('trigger', { source: 'gang06', key: 'capGangqiShieldDamage', detail: '回锋 · 有护盾伤害 +15%', damageType });
    }
    if (p.capMoveSword && p.cls === 'sword' && Math.abs(p.moveX) + Math.abs(p.moveY) > 0.1) dmg *= 1.2;
    if (p.capQuakeRend && p.cls === 'body' && damageType === 'body'
      && (e.stunT > 0 || e.slowT > 0)) dmg *= 1.3;
    if (p.capFrostDamage && (e.slowT > 0 || e.freezeT > 0)) dmg *= 1.2;
    if (p.capSwordMastery && p.cls === 'sword') dmg *= 1.1;
    if (p.capTalismanMastery && p.cls === 'talisman') dmg *= 1.1;
    if (p.capThunderMastery && p.cls === 'thunder') dmg *= 1.1;
    if (p.capBodyMastery && p.cls === 'body') dmg *= 1.1;
    if (p.capBodyShieldDamage && p.cls === 'body' && p.shield > 0 && damageType === 'body') {
      dmg *= 1.15;
      attribute('trigger', { source: 'bodyGen07', key: 'capBodyShieldDamage', detail: '体罡 · 有护盾体修伤害 +15%', damageType });
    }
    if (p.capLevelDamage) dmg *= 1 + game.level * 0.01;
    if (p.capCritRamp && p.critRamp > 0) dmg *= 1 + p.critRamp * 0.02;
    if (p.capSwordDash && p.cls === 'sword' && p.swordDashT > 0) dmg *= 1.3;
    if (p.capTalismanDash && p.cls === 'talisman' && p.talismanDashT > 0) dmg *= 1.3;
    if (p.capBodyDash && p.cls === 'body' && p.bodyDashT > 0) dmg *= 1.3;
    if (p.capSwordSkill && p.cls === 'sword' && p.swordSkillT > 0) dmg *= 1.3;
    if (p.capTalismanSkill && p.cls === 'talisman' && p.talismanSkillT > 0) dmg *= 1.3;
    if (p.capThunderSkill && p.cls === 'thunder' && p.thunderSkillT > 0) dmg *= 1.3;
    if (p.capBodySkill && p.cls === 'body' && p.bodySkillT > 0) dmg *= 1.3;
    if (p.capSwordKillStack && p.cls === 'sword') dmg *= 1 + Math.min(10, p.swordKillStack || 0) * 0.02;
    if (p.capTalismanKillStack && p.cls === 'talisman') dmg *= 1 + Math.min(10, p.talismanKillStack || 0) * 0.02;
    if (p.capThunderKillStack && p.cls === 'thunder') dmg *= 1 + Math.min(10, p.thunderKillStack || 0) * 0.02;
    if (p.capBodyKillStack && p.cls === 'body') dmg *= 1 + Math.min(10, p.bodyKillStack || 0) * 0.02;
    // 机缘的“命中”计数与普攻轮次分离：派生伤害（持续伤害、连锁、爆炸等）不计入。
    const directHit = !opts.noCapstone && !opts.dot && !opts.noRelic;
    let fifthHit = false;
    if (directHit) {
      p.boonHitCount = (p.boonHitCount || 0) + 1;
      fifthHit = p.boonHitCount % 5 === 0;
      if (p.capFourthDouble && p.boonHitCount % 4 === 0) {
        dmg *= 2;
        attribute('trigger', {
          source: 'heavyBlow', key: 'capFourthDouble', detail: '第 4 次命中双倍',
          count: p.boonHitCount, amount: dmg
        });
      }
    }
    if (!opts.noCrit && p.capFirstCrit && e.hp >= e.maxHp - 0.01 && !opts.crit) { opts.crit = true; dmg *= p.critMult; }
    // 崩拳 · 破防：体修拳掌（显式标记 bodyPunch）无视妖物护盾与减伤；功法与震波不穿透。
    const bodyPierce = !!p.capBodyPierce && p.cls === 'body' && damageType === 'body' && !!opts.bodyPunch;
    if (e.dmgReduction && !bodyPierce) dmg *= 1 - e.dmgReduction;
    if (e.boss && (e.staggerT || 0) > 0) dmg *= BOSS_COMBAT.staggerDamageMult;
    if (e.shield > 0 && !bodyPierce) {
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
    const hpBefore = e.hp;
    const shown = dmg;
    e.hp -= dmg;
    e.hitFlash = 0.06;
    e.lastHit = game.time;
    if (attributionOn) {
      attribute('damage', {
        source: opts.source || 'unknown',
        damageType,
        amount: shown,
        before: hpBefore,
        after: e.hp,
        target: e.type || (e.boss ? 'boss' : 'enemy'),
        crit: !!opts.crit,
        trigger: opts.trigger || null
      });
    }
    if (p.lifesteal > 0) {
      const healBefore = p.hp;
      p.hp = Math.min(p.maxHp, p.hp + dmg * p.lifesteal);
      attribute('heal', {
        source: 'lifesteal', key: 'lifesteal', amount: p.hp - healBefore,
        before: healBefore, after: p.hp, field: 'hp', trigger: '伤害'
      });
    }
    if (p.capLowHpLeech && p.hp / p.maxHp < 0.35) p.hp = Math.min(p.maxHp, p.hp + dmg * 0.05);
    if (p.capThunderLeech && p.cls === 'thunder') p.hp = Math.min(p.maxHp, p.hp + dmg * 0.03);
    if (!opts.dot) {
      const color = opts.color || CLASS_DATA[p.cls].light;
      if (shown > 0 && (opts.crit || e.boss || Math.random() < 0.4)) {
        const tx = e.x + rand(-3, 3);
        const ty = e.y - e.r - 3 - rand(0, 5);
        if (damageNumbersOn()) addText(tx, ty, String(Math.round(Math.max(shown, dmg))), opts.crit ? '#ffd48b' : color, opts.crit ? 9 : 7, 0.55, -24);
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
          for (const o of around.slice(0, 3)) damageEnemy(o, p.atk * p.damageMult * 0.55, { color: '#d9c7ff', dot: true, damageType: 'thunder' });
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
            damageEnemy(o, p.atk * p.damageMult * 0.35, { color: '#d9c7ff', dot: true, noRelic: true, knock: 2, damageType: 'thunder' });
          }
        }
        if (p.capCritHeal) {
          const healBefore = p.hp;
          p.hp = Math.min(p.maxHp, p.hp + p.maxHp * 0.02);
          attribute('heal', {
            source: 'blood', key: 'capCritHeal', amount: p.hp - healBefore,
            before: healBefore, after: p.hp, field: 'hp', trigger: '暴击'
          });
        }
        // 灵台清明 · 圆满：critHeal 按最大气血比例回复（旧版为固定点数且未被读取）。
        if (p.critHeal > 0) p.hp = Math.min(p.maxHp, p.hp + p.maxHp * p.critHeal);
        if (p.capCritShield) {
          p.shield += 1;
          p.shieldMax = Math.max(p.shieldMax, p.shield);
        }
        if (p.capCritChain && !opts.noRelic) chainLightning(e.x, e.y, e, 2, p.atk * p.damageMult * 0.6);
        if (p.cls === 'body' && p.capQuakeCritWave && damageType === 'body' && !opts.noCapstone) {
          bodyQuakeBurst(e.x, e.y, 44 * (p.areaMult || 1), p.atk * p.damageMult * BALANCE.body.punchDamageMult * 0.35, { knock: 5 });
        }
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
        if (p.capSwordQi && fifthHit) {
          attribute('trigger', { source: 'edge', key: 'capSwordQi', detail: '每第 5 次命中追加剑气', count: p.boonHitCount });
          const t = nearestEnemy(e.x, e.y, 190, e);
          if (t) fireSword(t, { damage: { amount: p.atk * p.damageMult * 0.5, crit: false }, speedMult: 1.3, life: 0.8, pierce: 1 });
        }
        if (p.capRiftQi && directHit && Math.random() < 0.25) {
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
                  color: '#d9c7ff', dot: true, noCapstone: true, damageType: 'thunder',
                  knock: p.capStormKnock ? 12 : 2
                });
              }
            }
          } else {
            damageEnemy(e, stormDmg, {
              color: '#d9c7ff', dot: true, noCapstone: true, damageType: 'thunder',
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
        if (p.cls === 'body' && p.capQuakeShatter && damageType === 'body'
          && (e.stunT > 0 || e.slowT > 0)) {
          bodyQuakeBurst(e.x, e.y, 42 * (p.areaMult || 1), p.atk * p.damageMult * BALANCE.body.punchDamageMult * 0.35, { knock: 5 });
        }
      }
      if (p.frostOnHit) {
        e.slowT = Math.max(e.slowT || 0, 1.0);
        e.slowFactor = Math.min(e.slowFactor || 1, Math.max(0.25, 1 - (p.frostPower || 0)));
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
      if (!opts.noSecondary && p.capQuakeKnockStun && p.cls === 'body' && damageType === 'body' && kn >= 4) {
        e.stunT = Math.max(e.stunT || 0, 0.3);
      }
    }
    if (e.hp <= 0) killEnemy(e);
    else checkBossPhase(e);
    // 崩拳 · 崩岳拳：每第 5 次命中引发近身震波。
    if (p.capBodyQuake && p.cls === 'body' && damageType === 'body' && directHit && p.boonHitCount % 5 === 0) {
      bodyQuake(e);
    }
    return shown;
  }

  function tickEnemy(e, amount) {
    if (!e || e.dead) return;
    if (e.mirror) { shatterMirror(e); return; }
    if (e.boss && e.invulnT > 0) return;
    const dmg = e.boss && (e.staggerT || 0) > 0 ? amount * BOSS_COMBAT.staggerDamageMult : amount;
    e.hp -= dmg;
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
          fromX: x, fromY: y, crit, noCapstone: true, damageType: 'explosion'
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
          damageEnemy(e, damage * 0.45, { color: '#d9c7ff', dot: true, noCapstone: true, damageType: 'thunder' });
        }
      }
    }
    if (p && p.capExplodeField) {
      game.fields.push({ source: playerDamageSource('爆炎火场', opts.trigger), type: 'fire', x, y, r: radius * 0.8, life: 3, maxLife: 3, damage: 6, tick: 0.5, color: '#e38b58', friendly: true });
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
    if (e.mirror) { shatterMirror(e); return; }
    e.dead = true;
    if (e.blastCharging) {
      e.blastCharging = false;
      e.blastChargeT = 0;
    }
    if (e === game.lockedTarget) game.lockedTarget = null;
    const p = game.player;
    game.kills++;
    game.hitstop = Math.max(game.hitstop, e.boss ? 0.09 : 0.022);
    if (e.boss) {
      onBossDefeated(e);
      return;
    }
    if (e.bossMinion && game.boss && !game.boss.dead) {
      const mech = mechanicsFor(currentDifficulty());
      const gain = BOSS_COMBAT.minionKillPoise * (mech.poiseRateMult || 1);
      addBossPoise(game.boss, gain);
      addText(e.x, e.y - e.r - 10, `破势 +${Math.round(gain)}`, '#f1d59b', 8, 0.65, -18);
      addEffect('ring', { x: game.boss.x, y: game.boss.y, r0: 8, r1: 34, color: '#f1d59b', life: 0.35, width: 1.6 });
    }
    if (e === game.tideLead) {
      game.tideLead = null;
      game.tideActive = false;
      if (game.state === 'playing' && !game.bossSpawned && !game.bossDefeatedThisChapter && game.pendingChapter <= 0) startRespite();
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
        source: enemyDamageSource(e, '死亡爆裂'),
        x: e.x, y: e.y, r: base.deathBomb.r, delay: 0.7, maxDelay: 0.7,
        damage: bombDmg, life: 1.2, color: '#c98a4a', field: base.deathBomb.field
      });
      addEffect('target', { x: e.x, y: e.y, r: base.deathBomb.r, color: '#c98a4a', life: 0.7 });
      spawnParticles(e.x, e.y, '#e38b58', 12, 55, 2, 0.6, { drag: 2, glow: true });
    }
    if (base.split) {
      for (let i = 0; i < base.split; i++) {
        // 分裂派生同样受场上的妖物上限约束，避免死亡瞬间突破 cap。
        const alive = game.enemies.filter((o) => !o.dead).length;
        if (alive >= BALANCE.spawn.enemyCap) break;
        const a = (i / base.split) * TAU + rand(0, 0.6);
        const spawnedBy = [e.name && `${e.elite ? '精英' : ''}${e.name}分裂`, e.spawnedBy].filter(Boolean).join('，');
        spawnEnemy('wisp', e.x + Math.cos(a) * 14, e.y + Math.sin(a) * 12, { spawnedBy });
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
      if (p.capBodyKillStack && p.cls === 'body') p.bodyKillStack = Math.min(10, (p.bodyKillStack || 0) + 1);
      if (p.capSkillXp && game.time - (p.lastSkillAt || -99) < 2) gainXp(3);
      if (p.capKillHealChance && Math.random() < 0.25) p.hp = Math.min(p.maxHp, p.hp + p.maxHp * 0.02);
      if (p.capSwordKillHeal && p.cls === 'sword') p.hp = Math.min(p.maxHp, p.hp + 1);
      if (p.capTalismanKillHeal && p.cls === 'talisman') p.hp = Math.min(p.maxHp, p.hp + 1);
      if (p.capThunderKillHeal && p.cls === 'thunder') p.hp = Math.min(p.maxHp, p.hp + 1);
      if (p.capBodyKillHeal && p.cls === 'body') p.hp = Math.min(p.maxHp, p.hp + 1);
      if (p.capFrostHeal && (e.freezeT > 0 || e.slowT > 0)) p.hp = Math.min(p.maxHp, p.hp + 2);
      if (p.capFrostShatter && e.freezeT > 0) {
        explodeAt(e.x, e.y, 34, p.atk * p.damageMult * 0.5, '#bfe6f2', { slow: 1, knock: 5 });
      }
      if (p.capBurnField && e.burnT > 0) {
        game.fields.push({ source: playerDamageSource('火种火场'), type: 'fire', x: e.x, y: e.y, r: 30, life: 3, maxLife: 3, damage: 6, tick: 0.5, color: '#e38b58', friendly: true });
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
    if (e) {
      e.poise = 0;
      e.staggerT = 0;
      e.softRage = 0;
      e.softRageWarned = false;
      e.softRageNextAt = null;
    }
    game.boss = null;
    resetTrialState();
    resetLockState();
    game.enemyBullets = [];
    game.hazards = [];
    game.fields = [];
    game.rubble = [];
    game.swordRings = [];
    game.fireCorridor = null;
    game.furnaceZone = null;
    game.arenaZone = null;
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
    syncBossHud({ active: false });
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
    syncBossHud({ active: false });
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
    clearBossStage();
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
    clearBossStage();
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
    clearBossStage();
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
    clearBossStage();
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
      r: opts.big ? 3 : (opts.capstone ? 2.4 : 2),
      life: opts.life || 1.25,
      maxLife: opts.life || 1.25,
      damage: swordDamage, crit: damage.crit,
      hitsLeft: opts.pierce ?? (1 + p.pierce + (p.capPhaseSword ? 2 : 0)),
      hitIds: new Set(),
      // 三连发的后续飞剑用更亮的描边，和常规弹道区分开。
      color: opts.capstone ? d.light : d.color, trail: [], angle,
      capstone: !!opts.capstone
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
    damageEnemy(target, dmg.amount, { crit: dmg.crit, color: d.light, knock: 4, damageType: 'thunder' });
    addEffect('flash', { x: target.x, y: target.y, r: 16, color: d.light, life: 0.14 });
    const nearby = game.enemies.filter((e) => !e.dead && e !== target && dist(e.x, e.y, target.x, target.y) < TARGETING.thunderSplashRadius);
    for (const e of nearby) damageEnemy(e, dmg.amount * 0.55, { color: d.light, dot: true, knock: 3, damageType: 'thunder' });
    spawnParticles(target.x, target.y, d.light, 8, 65, 2, 0.35, { drag: 3, glow: true });
    screenShake(1.2);
    game.flash = Math.max(game.flash, 0.05);
    game.flashColor = d.light;
  }

  function attackTarget() {
    const p = game.player;
    if (!p) return null;
    const locked = game.lockedTarget;
    if (locked && lockTargetValid(locked, p)) {
      const range = p.cls === 'body' ? BALANCE.body.meleeRange : TARGETING.range;
      if (dist(p.x, p.y, locked.x, locked.y) > range) return null;
      return locked;
    }
    if (p.cls !== 'body') {
      const boss = game.boss;
      if (boss && !boss.dead && dist(p.x, p.y, boss.x, boss.y) <= TARGETING.bossFocusRange) return boss;
    }
    return selectSmartTarget(p);
  }

  function learnedGangzhen(p) {
    if (!p || p.cls !== 'body') return null;
    const f = fusionById('gangzhen');
    return f && hasLearnedFusion(p, f.id) ? f : null;
  }

  // 融合神通「罡震回响」：固定小范围体修波，不暴击、不触发追加/回罡/二次冲击。
  function releaseGangzhen(p, f = learnedGangzhen(p)) {
    if (!p || !f) return 0;
    const d = CLASS_DATA.body;
    const x = p.x;
    const y = p.y;
    const radius = f.radius * (p.areaMult || 1);
    const damage = p.atk * p.damageMult * BALANCE.body.punchDamageMult * f.damageMult;
    addEffect('ring', { x, y, r0: 6, r1: radius, color: d.light, life: 0.3, width: 1.8 });
    spawnParticles(x, y, d.light, 8, 80, 2, 0.32, { drag: 2.6, glow: true });
    const hit = new Set();
    for (const e of game.enemies) {
      if (e.dead || dist(e.x, e.y, x, y) > radius + e.r) continue;
      const shown = damageEnemy(e, damage, {
        color: d.light, knock: f.knock, fromX: x, fromY: y,
        damageType: 'body', crit: false, dot: true, noCrit: true,
        noCapstone: true, noRelic: true, noSecondary: true, silentParticles: true
      });
      if (shown > 0) hit.add(e);
    }
    return hit.size;
  }

  function triggerGangzhenOnAbsorb(p) {
    if (!p || game.state !== 'playing' || p.hp <= 0) return false;
    const f = learnedGangzhen(p);
    if (!f || (p.fusionCd || 0) > 0) return false;
    releaseGangzhen(p, f);
    p.fusionCd = f.cooldown;
    return true;
  }

  // 自然联动「震地回罡」：体修已悟罡气支脉至少一层时，每道震地冲击按实际命中的
  // 不同妖物各回复 1 点护盾，单道至多 3 点；只补到现有 shieldMax 以内，不提高上限。
  function applyQuakeShieldReturn(p, hitCount) {
    if (!p || p.cls !== 'body' || !(hitCount > 0)) return 0;
    const syn = BALANCE.body.synergy;
    if (branchStackCount(p, '罡气') < syn.minGangqiStacks) return 0;
    const before = p.shield || 0;
    const cap = Math.max(0, p.shieldMax || 0);
    if (before >= cap) return 0;
    const gain = Math.min(syn.maxShieldReturn, hitCount);
    p.shield = Math.min(cap, before + gain);
    return p.shield - before;
  }

  // 体修震地冲击波：近身 AOE，不产生弹道。用于震地支脉的追加震波 / 余震 / 震裂。
  // noNaturalSynergy 用于排除震步闪避波与后续融合罡震，避免计入自然联动。
  function bodyQuakeBurst(x, y, radius, damage, opts = {}) {
    const d = CLASS_DATA.body;
    addEffect('ring', { x, y, r0: 6, r1: radius, color: d.light, life: 0.3, width: 1.8 });
    spawnParticles(x, y, d.light, 8, 80, 2, 0.32, { drag: 2.6, glow: true });
    const hit = new Set();
    for (const e of game.enemies) {
      if (e.dead || dist(e.x, e.y, x, y) > radius + e.r) continue;
      const shown = damageEnemy(e, damage, {
        color: d.light, knock: opts.knock ?? 6, fromX: x, fromY: y,
        damageType: 'body', noCapstone: true, noRelic: true, silentParticles: true
      });
      if (shown > 0) hit.add(e);
    }
    if (!opts.noNaturalSynergy) applyQuakeShieldReturn(game.player, hit.size);
  }

  // 崩拳圆满：每第 5 次命中在目标周围释放一次短距震波（不进入命中计数）。
  function bodyQuake(target) {
    const p = game.player;
    if (!p || !target) return;
    const d = CLASS_DATA.body;
    const radius = BALANCE.body.splashRadius * (p.areaMult || 1);
    const base = p.atk * p.damageMult * BALANCE.body.punchDamageMult * 0.8;
    attribute('trigger', {
      source: 'beng10', key: 'capBodyQuake', count: p.boonHitCount,
      target: target.type || (target.boss ? 'boss' : 'enemy'), damageType: 'body'
    });
    addEffect('ring', { x: target.x, y: target.y, r0: 4, r1: radius, color: d.light, life: 0.26, width: 2 });
    spawnParticles(target.x, target.y, d.light, 12, 95, 2.2, 0.4, { drag: 2.6, glow: true });
    screenShake(1.8);
    for (const o of game.enemies) {
      if (o.dead || o === target) continue;
      if (dist(o.x, o.y, target.x, target.y) <= radius + o.r) {
        const crit = Math.random() < p.critChance;
        damageEnemy(o, base * (crit ? p.critMult : 1), {
          crit, color: d.light, knock: 5, noCapstone: true, noRelic: true, damageType: 'body'
        });
      }
    }
  }

  // 体修普攻：贴身拳掌。命中主目标，并对目标周围造成小范围溅射；
  // 每拳无论命中几个目标只积攒一次罡气（复用现有护盾字段）。
  function bodyPunch(target) {
    if (!target || target.dead) return;
    const p = game.player;
    const d = CLASS_DATA.body;
    const roll = rollDamage(BALANCE.body.punchDamageMult);
    const angle = Math.atan2(target.y - p.y, target.x - p.x);
    const splashR = BALANCE.body.splashRadius * (p.areaMult || 1);
    // 出拳残影与拳风
    addEffect('ghost', {
      x: p.x + Math.cos(angle) * 10, y: p.y - 2 + Math.sin(angle) * 6,
      cls: 'body', facing: p.facing, alpha: 0.3, life: 0.2
    });
    addEffect('muzzle', {
      x: p.x + Math.cos(angle) * 12, y: p.y - 1 + Math.sin(angle) * 8,
      color: d.light, life: 0.16, angle
    });
    let hitAny = false;
    const primaryHit = damageEnemy(target, roll.amount, {
      crit: roll.crit, color: d.light, knock: 0, damageType: 'body', bodyPunch: true
    });
    if (primaryHit > 0) {
      hitAny = true;
      if (p.capQuakePunchStun && !target.boss) target.stunT = Math.max(target.stunT || 0, 0.35);
    }
    // 溅射：同次攻击的伤害，不触发额外机缘计数，同一目标不重复命中。
    for (const e of game.enemies) {
      if (e.dead || e === target) continue;
      if (dist(e.x, e.y, target.x, target.y) <= splashR + e.r) {
        const splashHit = damageEnemy(e, roll.amount, {
          crit: roll.crit, color: d.light, knock: 0, damageType: 'body', bodyPunch: true,
          noCapstone: true, noRelic: true, silentParticles: true
        });
        if (splashHit > 0) {
          hitAny = true;
          if (p.capQuakePunchStun && !e.boss) e.stunT = Math.max(e.stunT || 0, 0.35);
        }
      }
    }
    if (p.capQuakeEruption && (p.quakeEruptionT || 0) > 0) {
      bodyQuakeBurst(target.x, target.y, 48 * (p.areaMult || 1), p.atk * p.damageMult * BALANCE.body.punchDamageMult * 0.5, { knock: 6 });
    }
    addEffect('ring', {
      x: target.x, y: target.y, r0: 4, r1: splashR, color: d.light, life: 0.22, width: 1.5
    });
    spawnParticles(target.x, target.y, d.light, roll.crit ? 10 : 6, 80, 2, 0.3, { drag: 2.8, glow: true });
    screenShake(roll.crit ? 2 : 0.8);
    if (hitAny) {
      p.shield = Math.min(p.shieldMax, p.shield + BALANCE.body.punchShield + (p.punchShieldBonus || 0));
      p.shieldMax = Math.max(p.shieldMax, p.shield);
      p.shieldTimer = 6;
      AudioFX.noise(0.05, 0.022, 480);
    }
  }

  function doBasicAttack() {
    const p = game.player;
    const target = attackTarget();
    if (!target) return;
    p.atkTimer = p.attackInterval;
    p.attackCount++;
    p.facing = target.x < p.x ? -1 : 1;
    const baseAngle = Math.atan2(target.y - p.y, target.x - p.x);
    const fire = (t, angle, opts) => {
      if (p.cls === 'sword') fireSword(t, { ...(angle == null ? {} : { angle }), ...opts });
      else if (p.cls === 'talisman') fireTalisman(t);
      else if (p.cls === 'body') bodyPunch(t);
      else thunderStrike(t);
    };
    fire(target);
    for (let i = 0; i < (p.extraShots || 0); i++) {
      fire(target, baseAngle + (i % 2 ? 1 : -1) * (0.1 + i * 0.04));
    }
    if (p.cls === 'body' && p.capQuakeWave && p.attackCount % 4 === 0) {
      bodyQuakeBurst(target.x, target.y, 56 * (p.areaMult || 1), p.atk * p.damageMult * BALANCE.body.punchDamageMult * 0.5, { knock: 8 });
    }
    if (p.capTripleShot && p.attackCount % 3 === 0) {
      // 三连发：同一目标连射两柄后续飞剑。
      // 双锋前两层已经让每次出手呈窄扇形，若三连发仍同时射出、角度只差 ±0.12，
      // 两道剑会夹在既有弹道之间（间距约 0.02 弧度）而几乎看不见。
      // 改为按 0.08 秒间隔依次射出，并把剑身调亮，触发才真正可辨认。
      addEffect('ring', { x: p.x, y: p.y, r0: 5, r1: 24, color: CLASS_DATA.sword.light, life: 0.26, width: 1.2 });
      for (let i = 1; i <= 2; i++) {
        game.tasks.push({
          t: i * 0.08,
          fn: () => {
            if (game.player !== p) return;
            const next = target && !target.dead ? target : attackTarget();
            if (!next) return;
            fire(next, Math.atan2(next.y - p.y, next.x - p.x) + (i === 1 ? -0.12 : 0.12), { capstone: true });
          }
        });
      }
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
    if (p.capBodyRamp && p.cls === 'body') p.hasteT = Math.max(p.hasteT || 0, 0.6);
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
      const lockedFocus = lockTargetValid(game.lockedTarget, p) ? game.lockedTarget : null;
      const focus = lockedFocus || (game.boss && !game.boss.dead ? game.boss : nearestEnemy(p.x, p.y, 360));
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
                damageEnemy(e, p.atk * p.damageMult * p.skillPower * 0.82, { color: d.light, knock: 10, damageType: 'sword', crit: Math.random() < p.critChance + (p.capSkillCrit ? 0.15 : 0) });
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
          damageEnemy(e, p.atk * p.damageMult * p.skillPower * 2.1, { color: d.light, knock: 18, damageType: 'talisman', crit: Math.random() < p.critChance + (p.capSkillCrit ? 0.15 : 0) });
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
    } else if (p.cls === 'body') {
      // 磐石镇岳：自身周围震地冲击，击退非首领并回满罡气。
      const radius = BALANCE.body.skillRadius * (p.areaMult || 1);
      const baseDamage = p.atk * p.damageMult * p.skillPower * BALANCE.body.skillDamageMult;
      const qx = p.x;
      const qy = p.y;
      for (const e of game.enemies) {
        if (e.dead || dist(e.x, e.y, p.x, p.y) > radius + e.r) continue;
        const crit = Math.random() < p.critChance + (p.capSkillCrit ? 0.15 : 0);
        damageEnemy(e, baseDamage * (crit ? p.critMult : 1), {
          crit, color: d.light, knock: BALANCE.body.skillKnock, damageType: 'body'
        });
        if (!e.dead && p.capQuakeSkillControl) {
          if (e.boss) {
            e.slowT = Math.max(e.slowT || 0, 2);
            e.slowFactor = Math.min(e.slowFactor || 1, 0.6);
          } else {
            e.stunT = Math.max(e.stunT || 0, 0.8);
            e.slowT = Math.max(e.slowT || 0, 2);
            e.slowFactor = Math.min(e.slowFactor || 1, 0.6);
          }
        }
      }
      p.shield = p.shieldMax;
      if (p.capQuakeEruption) p.quakeEruptionT = 6;
      if (p.capQuakeAftershock) {
        game.tasks.push({
          t: 0.45,
          fn: () => {
            if (game.player !== p) return;
            bodyQuakeBurst(qx, qy, radius * 0.8, baseDamage * 0.35, { knock: 8 });
          }
        });
      }
      addEffect('nova', { x: p.x, y: p.y, r: radius, color: d.light, life: 0.6 });
      addEffect('ring', { x: p.x, y: p.y, r0: 12, r1: radius, color: d.light, life: 0.5, width: 3 });
      // 地面裂纹与尘土
      const crackCount = Math.min(24, 10 + Math.floor(radius / 20));
      for (let i = 0; i < crackCount; i++) {
        const a = (i / crackCount) * TAU + rand(-0.2, 0.2);
        const rr = rand(radius * 0.18, radius * 0.9);
        game.decals.push({
          x: p.x + Math.cos(a) * rr,
          y: p.y + Math.sin(a) * rr,
          r: rand(5, 11),
          color: i % 2 ? '#3a2a16' : '#241a0d',
          alpha: rand(0.35, 0.55),
          life: 2.6,
          maxLife: 2.6
        });
      }
      while (game.decals.length > 70) game.decals.shift();
      spawnParticles(p.x, p.y, '#c9b184', 34, 150, 2.8, 0.7, { drag: 2.2, gravity: 140 });
      spawnParticles(p.x, p.y, d.light, 18, 110, 2.2, 0.55, { drag: 2, glow: true });
      screenShake(6.5);
      showToast('磐石镇岳 · 山岳镇压');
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
            if (e && !e.dead) damageEnemy(e, p.atk * p.damageMult * p.skillPower * 1.05, { color: d.light, damageType: 'thunder' });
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
    if (p.capBodySkill && p.cls === 'body') p.bodySkillT = 4;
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
    // 融合强化：原生功法与既有圆满全部结算后，额外释放一次罡震并重置 2 秒冷却。
    if (p.cls === 'body') {
      const gf = learnedGangzhen(p);
      if (gf) {
        releaseGangzhen(p, gf);
        p.fusionCd = gf.cooldown;
      }
    }
  }

  function enrageBoss(boss) {
    boss.enraged = true;
    screenShake(6);
    game.flash = 0.45;
    game.flashColor = '#c95d48';
    showBanner('山君震怒', '妖力尽释');
    showToast('墨山君 · 妖力暴涨');
    spawnParticles(boss.x, boss.y, '#d45c43', 36, 110, 3, 0.9, { drag: 1.5 });
    AudioFX.boss();
    const signature = bossSignature(BOSS_DEFS[boss.type]);
    if (signature && signature.onEnrage) signature.onEnrage(boss);
  }

  // 跨章保留最近三次实扣，独立于开发诊断。来源只传可展示的快照，不持有施放者。
  let recentHits = [];
  const UNKNOWN_DAMAGE_SOURCE = { kind: 'unknown', label: '来源未知' };

  function enemyDamageSource(e, attack) {
    if (!e.name) return UNKNOWN_DAMAGE_SOURCE;
    return {
      // 镜像是首领专属机制；普通召唤物仍按直接攻击者分类。
      kind: e.boss || e.mirror ? 'boss' : e.elite ? 'elite' : 'enemy',
      label: `${e.elite ? '精英' : ''}${e.name} · ${attack}${e.spawnedBy ? `（${e.spawnedBy}）` : ''}`
    };
  }

  // 招式表的 toast 已含「首领 · 招名」；没有专名时只描述实际发动的原语。
  function bossDamageSource(e, action, params, effect) {
    if (action.comboSource) return derivedDamageSource(action.comboSource, effect);
    return params.toast ? { kind: 'boss', label: params.toast } : enemyDamageSource(e, effect);
  }

  function derivedDamageSource(source, effect) {
    if (!source?.label || source.kind === 'unknown') return UNKNOWN_DAMAGE_SOURCE;
    return { kind: source.kind, label: `${source.label} · ${effect}` };
  }

  // friendly 仅用于转阶段清场；这些机缘的预警和火场也会实际扣血。
  function playerDamageSource(effect, trigger) {
    const origin = trigger?.label && trigger.kind !== 'unknown' ? `（${trigger.label}引发）` : '';
    return { kind: 'player', label: `自身机缘 · ${effect}${origin}` };
  }

  function snapshotDamageSource(source) {
    if (typeof source?.label !== 'string' || !source.label.trim()) return UNKNOWN_DAMAGE_SOURCE;
    return { kind: typeof source.kind === 'string' ? source.kind : 'unknown', label: source.label };
  }

  function hurtPlayerFrom({ damage, x, y, source }) {
    hurtPlayer(damage, x, y, source);
  }

  function hurtPlayer(amount, sourceX = null, sourceY = null, source = null) {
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
    let absorbed = 0;
    if (p.shield > 0) {
      const shieldBefore = p.shield;
      absorbed = Math.min(p.shield, dmg);
      p.shield -= absorbed;
      const shieldBroken = p.shield === 0; // 金钟反震反杀可能立刻回盾。
      dmg -= absorbed;
      attribute('shield', {
        source: 'hurt', key: 'absorb', amount: shieldBefore - p.shield,
        before: shieldBefore, after: p.shield, field: 'shield', trigger: '受击'
      });
      addEffect('ring', { x: p.x, y: p.y, r0: 10, r1: 20, color: '#c6e6ff', life: 0.25, width: 1.5 });
      if (p.capGangqiReflect && absorbed > 0) {
        attribute('trigger', { source: 'gang10', key: 'capGangqiReflect', detail: '金钟反震 · 护盾吸收反震', amount: absorbed });
        explodeAt(p.x, p.y, 52, absorbed * 0.8 + p.atk * p.damageMult * 0.4, CLASS_DATA.body.light, { knock: 10, shake: 2 });
      }
      if (shieldBroken) {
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
    let hit;
    if (dmg > 0) {
      const hpBefore = p.hp;
      p.hp -= dmg;
      // 扣血后立即取差值，反伤、升重回复和续命都不能改写本击实扣。
      const hpLoss = hpBefore - Math.max(0, p.hp);
      if (hpLoss > 0) {
        hit = {
          chapterIndex: game.chapterIndex, time: game.time, hpBefore, maxHp: p.maxHp,
          damage: dmg, hpLoss, source: snapshotDamageSource(source), revived: false, fatal: false
        };
        recentHits.push(hit);
        if (recentHits.length > 3) recentHits.shift();
      }
      p.lastHurt = game.time;
      p.invuln = Math.max(p.invuln, 0.82);
      game.shake = Math.max(game.shake, 5);
      game.flash = Math.max(game.flash, 0.18);
      game.flashColor = '#c95d48';
      if (damageNumbersOn()) addText(p.x, p.y - 16, '-' + Math.round(dmg), '#ff8a72', 9, 0.9, -22);
      spawnParticles(p.x, p.y, '#c95d48', 10, 65, 2, 0.45, { drag: 2.5 });
      AudioFX.hurt();
      if (sourceX !== null) {
        const a = Math.atan2(p.y - sourceY, p.x - sourceX);
        p.x += Math.cos(a) * 5;
        p.y += Math.sin(a) * 5;
      }
      if (p.capThorns || p.thorns > 0) {
        attribute('trigger', { source: 'thorns', key: 'capThorns', detail: '受击反伤' });
        explodeAt(p.x, p.y, 40, 4 + (p.thorns || 0), '#d9c7ff', { knock: 8, shake: 2 });
      }
      if (p.capThunderThorns && sourceX !== null) {
        const e = randomEnemyIn(sourceX, sourceY, 90);
        if (e) {
          drawLightning(e.x, e.y, CLASS_DATA.thunder.light, true, 1.6, 0.18);
          damageEnemy(e, p.atk * p.damageMult * 0.9, { color: CLASS_DATA.thunder.light, knock: 6, dot: true, damageType: 'thunder' });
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
        if (hit) hit.revived = true;
        p.hp = 1;
        p.invuln = Math.max(p.invuln, 2);
        showBanner('续命灯', '一息尚存');
        showToast('续命灯 · 每章一次');
        addEffect('ring', { x: p.x, y: p.y, r0: 6, r1: 52, color: '#f1d59b', life: 0.7, width: 2.4 });
        spawnParticles(p.x, p.y, '#f1d59b', 26, 90, 2.4, 0.9, { drag: 1.8, glow: true });
      } else {
        p.hp = 0;
        if (hit) hit.fatal = true;
        endRun(false);
      }
    }
    // 罡震回响在原生护盾吸收、破盾/反震与续命结算之后才判定；道陨或已中止则不触发。
    if (absorbed > 0) triggerGangzhenOnAbsorb(p);
  }

  /* ============================================================
     SPAWNING
     ============================================================ */
  function eliteAffixIdsFor(chapter, isTideLead) {
    const trial = chapter.trial;
    const mech = mechanicsFor(currentDifficulty());
    const base = isTideLead ? trial.eliteAffix.tideLead : trial.eliteAffix.regular;
    const count = clamp(base + (mech.affixBonus || 0), 0, Math.min(2, trial.affixOrder.length));
    return trial.affixOrder.slice(0, count);
  }

  function eliteAffixNames(e) {
    if (!e || !e.affixes || !e.affixes.length) return '';
    return e.affixes.map((id) => (AFFIX_BY_ID[id] ? AFFIX_BY_ID[id].name : id)).join('、');
  }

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
    identifyForCodex('enemies', type);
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
      volleyRot: rand(0, TAU),
      windT: 0, dashT: 0, restT: rand(0.8, 2.0), chargeAngle: 0,
      supportTimer: rand(0.5, 1.2),
      bossPhase: 1, invulnT: 0, dmgReduction: 0,
      enraged: false, angle: 0
    };
    if (opts.spawnedBy) e.spawnedBy = opts.spawnedBy;
    if (opts.bossMinion) e.bossMinion = true;
    if (opts.tideLead) e.tideLead = true;
    if (elite && !base.boss) {
      const ids = eliteAffixIdsFor(chapter, !!opts.tideLead);
      if (ids.length) {
        e.affixes = ids;
        if (ids.includes('blast')) {
          const A = AFFIX_BY_ID.blast;
          e.blastCd = A.firstMin + ((e.phase % TAU) / TAU) * (A.firstMax - A.firstMin);
          e.blastCharging = false;
          e.blastChargeT = 0;
          e.blastChargeX = px;
          e.blastChargeY = py;
        }
      }
    }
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
      // 首领会继承妖物模板的随机收招计时；首领只在冲锋后进入收招僵直。
      e.restT = 0;
      e.poise = 0;
      e.poiseMax = BOSS_COMBAT.poiseMax;
      e.staggerT = 0;
      e.bossFightT = 0;
      e.softRage = 0;
      e.softRageWarned = false;
      e.softRageNextAt = BOSS_COMBAT.softRageBaseAt * (mechanicsFor(diff).softRageAtMult || 1);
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
    resetTrialState();
    resetLockState();
    game.stageIndex = chapter.stages.length - 1;
    BACKGROUND = getStageBackground(game.chapterIndex, game.stageIndex);
    buildWeather(chapter.theme, game.stageIndex);
    game.fields = [];
    game.rubble = [];
    game.swordRings = [];
    game.fireCorridor = null;
    game.furnaceZone = null;
    game.arenaZone = null;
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
    if (BOSS_DEFS[boss.type]) initBossActionTimers(boss, BOSS_DEFS[boss.type]);
    syncBossHud({ name: chapter.bossName });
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
      const elite = spawnEnemy(chooseEnemyType(), null, null, { elite: true });
      const names = eliteAffixNames(elite);
      showToast(names ? `精英妖物 · ${names}` : '精英妖物 · 现身');
    }
  }

  function spawnEliteTide() {
    const chapter = CHAPTERS[game.chapterIndex] || CHAPTERS[0];
    const trial = chapter.trial;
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
      spawnEnemy(trial.tidePool[i % trial.tidePool.length], x, y, {});
    }
    const eliteType = trial.eliteType;
    const elite = game.enemies.filter((e) => !e.dead).length < cap
      ? spawnEnemy(
        eliteType,
        clamp(game.player.x + rand(-60, 60), ARENA.l + 20, ARENA.r - 20),
        ARENA.t + 30,
        { elite: true, tideLead: true }
      )
      : null;
    if (elite) {
      elite.relicDrop = true;
      elite.hp *= BALANCE.spawn.eliteTideHpBonus;
      elite.maxHp = elite.hp;
      game.tideLead = elite;
      game.tideActive = true;
      game.tideLeadType = eliteType;
    }
    showBanner('精英潮', `${trial.tideName} · 妖气汹涌`);
    const names = eliteAffixNames(elite);
    showToast(`精英潮 · ${trial.tideName}${names ? ' · ' + names : ''} · 击破潮首获喘息与遗物`);
    game.flash = Math.max(game.flash, 0.2);
    game.flashColor = '#e7c078';
    screenShake(4);
  }

  /* ============================================================
     UPDATE
     ============================================================ */
  function update(dt) {
    if (game.state !== 'playing') clearLockTapCandidates();
    // 劫余冻结战场，避免浏览时天气和震动消耗后续抽取的随机数。
    if (game.state === 'interlude') return;
    game.visualTime += dt;
    if (game.shake > 0) {
      game.shake = Math.max(0, game.shake - dt * 18);
      // 无论是否显示震动，都保留相同的两次 rand() 抽取以维持随机流不变。
      const sx = rand(-game.shake, game.shake);
      const sy = rand(-game.shake, game.shake);
      if (shakeActive()) {
        game.shakeX = sx;
        game.shakeY = sy;
      } else {
        game.shakeX = 0;
        game.shakeY = 0;
      }
    } else {
      game.shakeX = 0;
      game.shakeY = 0;
    }
    if (game.flash > 0) game.flash = Math.max(0, game.flash - dt * 2.8);

    updateWeather(dt);
    if (game.state !== 'playing') return;
    if (game.hitstop > 0) {
      game.hitstop = Math.max(0, game.hitstop - dt);
      if (hitstopActive()) return;
    }

    game.time += dt;
    game.chapterTime += dt;
    if (game.respiteT > 0) {
      const step = Math.min(dt, game.respiteT);
      if (Number.isFinite(game.nextElite)) game.nextElite += step;
      game.respiteT = Math.max(0, game.respiteT - dt);
    }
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
    updateRubble(dt);
    updateSwordRings(dt);
    updateFireZones(dt);
    updateArenaZone(dt);
    updateParticles(dt);
    updateEffects(dt);
    updateTexts(dt);
    updateTasks(dt);
    updateDecals(dt);

    if (game.pendingChapter > 0) {
      // 同帧拾取修为可能已进入悟道；只有成功进入劫余才清零倒计时。
      if (game.pendingChapter <= dt) {
        enterInterlude();
        return;
      }
      game.pendingChapter -= dt;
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
    if (game.respiteT > 0) return;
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
    const name = ENV_NAMES[chapter.env];
    const source = name ? { kind: 'environment', label: `环境 · ${name}` } : UNKNOWN_DAMAGE_SOURCE;

    if (chapter.env === 'rocks') {
      const n = 2 + (stage >= 2 ? 1 : 0);
      for (let i = 0; i < n; i++) {
        const x = rand(ARENA.l + 44, ARENA.r - 44);
        const y = rand(ARENA.t + 34, ARENA.b - 24);
        game.hazards.push({ x, y, r: 30, delay: 1.1, maxDelay: 1.1, damage: dmg, life: 1.2, color: '#c9a06a', kind: 'rock', env: true, source });
        addEffect('target', { x, y, r: 30, color: '#c9a06a', life: 1.1 });
      }
    } else if (chapter.env === 'buddha') {
      const spots = [{ x: p.x, y: p.y }];
      const extra = stage >= 2 ? 2 : 1;
      for (let i = 0; i < extra; i++) {
        spots.push({ x: rand(ARENA.l + 44, ARENA.r - 44), y: rand(ARENA.t + 34, ARENA.b - 24) });
      }
      for (const s of spots) {
        game.hazards.push({ x: s.x, y: s.y, r: 44, delay: 1.2, maxDelay: 1.2, damage: dmg, life: 1.4, color: '#f1d59b', kind: 'buddha', env: true, source });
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
        game.hazards.push({ x, y, r: 21, delay: 0.85 + i * 0.05, maxDelay: 0.85 + i * 0.05, damage: dmg, life: 1.2, color: '#bfe6f2', kind: 'sword', env: true, source });
      }
      addEffect('line', { x1: x0 - Math.cos(angle) * 90, y1: y0 - Math.sin(angle) * 90, x2: x0 + Math.cos(angle) * 90, y2: y0 + Math.sin(angle) * 90, color: '#bfe6f2', life: 0.8 });
    } else if (chapter.env === 'fire') {
      const n = 2 + (stage >= 2 ? 1 : 0);
      for (let i = 0; i < n; i++) {
        const x = rand(ARENA.l + 50, ARENA.r - 50);
        const y = rand(ARENA.t + 40, ARENA.b - 30);
        game.hazards.push({ x, y, r: 34, delay: 1.0, maxDelay: 1.0, damage: dmg, life: 1.2, color: '#e38b58', field: 3, kind: 'fire', env: true, source });
        addEffect('target', { x, y, r: 34, color: '#e38b58', life: 1.0 });
      }
    } else if (chapter.env === 'miasma') {
      game.fields.push({
        type: 'miasma', x: p.x + rand(-40, 40), y: p.y + rand(-30, 30),
        r: 54 + stage * 4, life: 6, maxLife: 6, damage: dmg, tick: 0.6,
        color: '#9ad6c0', vx: rand(-13, 13), vy: rand(-9, 9), env: true, source
      });
    }
    if (name) showToast(source.label);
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
    p.quakeEruptionT = Math.max(0, (p.quakeEruptionT || 0) - dt);
    p.bodyDashT = Math.max(0, (p.bodyDashT || 0) - dt);
    p.bodySkillT = Math.max(0, (p.bodySkillT || 0) - dt);
    p.fusionCd = Math.max(0, (p.fusionCd || 0) - dt);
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
      if (before > 0 && p.dashTime <= 0 && p.cls === 'body' && p.capQuakeDash) {
        bodyQuakeBurst(p.x, p.y, 56 * (p.areaMult || 1), p.atk * p.damageMult * BALANCE.body.punchDamageMult * 0.5, { knock: 8, noNaturalSynergy: true });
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

    validateTargetLock();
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
            damageEnemy(e, orbitDmg, { color: CLASS_DATA[p.cls].light, knock: p.capOrbitKnock ? 14 : 6, crit: orbitCrit, damageType: 'sword' });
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
        game.hazards.push({ source: playerDamageSource('天降陨石'), x, y, r: 40, delay: 0.8, maxDelay: 0.8, damage: p.atk * p.damageMult * 1.5, life: 1.2, color: '#e38b58', friendly: true });
        addEffect('target', { x, y, r: 40, color: '#e38b58', life: 0.8 });
      });
    }
    if (p.capPeriodicThunder) {
      timer('thunderTimer', 30, () => {
        const e = randomEnemyIn(p.x, p.y, 320);
        if (e) {
          drawLightning(e.x, e.y, CLASS_DATA.thunder.light, true, 2.2, 0.2);
          damageEnemy(e, p.atk * p.damageMult * 2, { color: '#d9c7ff', noCapstone: true, damageType: 'explosion' });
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
          game.hazards.push({ source: playerDamageSource('星陨 · 星落'), x, y, r: 34, delay: 0.9, maxDelay: 0.9, damage: p.atk * p.damageMult * 1.1, life: 1.2, color: '#d9c7ff', friendly: true });
          addEffect('target', { x, y, r: 34, color: '#d9c7ff', life: 0.9 });
        }
      });
    }
    if (p.capFireRain) {
      timer('fireRainTimer', 15, () => {
        for (let i = 0; i < 4; i++) {
          const x = rand(ARENA.l + 30, ARENA.r - 30);
          const y = rand(ARENA.t + 20, ARENA.b - 20);
          game.fields.push({ source: playerDamageSource('火雨'), type: 'fire', x, y, r: 28, life: 3, maxLife: 3, damage: 7, tick: 0.5, color: '#e38b58', friendly: true });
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

  // 无相镜像：围绕本体游走，共享低伤害弹幕；不是首领、不进入章节妖物池。
  function spawnMirror(boss, index, spawnedBy) {
    const angle = (index / 2) * TAU + rand(0, 1.2);
    const x = clamp(boss.x + Math.cos(angle) * 72, ARENA.l + 24, ARENA.r - 24);
    const y = clamp(boss.y + Math.sin(angle) * 52, ARENA.t + 26, ARENA.b - 22);
    const mirror = {
      type: 'boss2', name: '无相镜像', boss: false, mirror: true, artType: 'boss2', spawnedBy,
      x, y, r: boss.r, hp: 1, maxHp: 1,
      speed: boss.speed * 0.8, damage: boss.damage * 0.35,
      contactDamage: boss.damage * 0.35, backlash: 5, xp: 0,
      color: boss.color, accent: boss.accent,
      dead: false, hitFlash: 0, contactCd: 0, slowT: 0, freezeT: 0, stunT: 0, buffT: 0,
      burnT: 0, burnDps: 0, burnTick: 0, orbitCd: 0, phase: rand(0, TAU),
      orbitAngle: angle, orbitRadius: 64 + index * 6, orbitDir: index % 2 ? -1 : 1,
      volleyTimer: rand(1.4, 2.6), volleyRot: rand(0, TAU),
      windT: 0, dashT: 0, restT: 0, supportTimer: 1
    };
    game.enemies.push(mirror);
    addEffect('ring', { x, y, r0: 4, r1: 28, color: '#f1d59b', life: 0.4, width: 1.6 });
    spawnParticles(x, y, '#f1d59b', 14, 60, 2, 0.5, { glow: true });
    return mirror;
  }

  function updateMirror(e, dt, d, nx, ny) {
    const p = game.player;
    const boss = game.boss && !game.boss.dead ? game.boss : null;
    const cx = boss ? boss.x : p.x;
    const cy = boss ? boss.y : p.y;
    e.orbitAngle += dt * 0.7 * (e.orbitDir || 1);
    const tx = cx + Math.cos(e.orbitAngle) * (e.orbitRadius || 64);
    const ty = cy + Math.sin(e.orbitAngle) * (e.orbitRadius || 48);
    const k = Math.min(1, dt * 4);
    e.x += (tx - e.x) * k;
    e.y += (ty - e.y) * k;
    e.x = clamp(e.x, ARENA.l + 20, ARENA.r - 20);
    e.y = clamp(e.y, ARENA.t + 20, ARENA.b - 16);

    if (p && d < e.r + p.r + 2 && e.contactCd <= 0) {
      hurtPlayer(e.contactDamage || e.damage, e.x, e.y, enemyDamageSource(e, '接触'));
      e.contactCd = 1.0;
    }

    e.volleyTimer -= dt;
    if (e.volleyTimer <= 0) {
      e.volleyTimer = 3.4;
      e.volleyRot = (e.volleyRot || 0) + 0.35;
      const count = 8;
      const source = enemyDamageSource(e, '弹幕');
      for (let i = 0; i < count; i++) {
        const a = e.volleyRot + (i / count) * TAU;
        game.enemyBullets.push({
          source,
          type: 'monk', x: e.x + Math.cos(a) * 18, y: e.y + Math.sin(a) * 16,
          vx: Math.cos(a) * 54, vy: Math.sin(a) * 54,
          r: 4, damage: e.damage * 0.5 * BALANCE.enemy.rangedDamageMult, life: 5, trail: [], angle: a
        });
      }
      addEffect('ring', { x: e.x, y: e.y, r0: 8, r1: 28, color: '#f1d59b', life: 0.3, width: 1.5 });
    }
  }

  // 精英词缀「爆裂印」：定身蓄力后原地留下延迟红圈；眩晕/冰冻暂停计时。
  function tickEliteAffixes(e, dt) {
    if (!e || e.boss || e.mirror || !e.elite || !e.affixes || !e.affixes.includes('blast')) return false;
    const A = AFFIX_BY_ID.blast;
    if ((e.stunT || 0) > 0 || (e.freezeT || 0) > 0) return !!e.blastCharging;
    if (e.blastCharging) {
      e.blastChargeT = Math.max(0, (e.blastChargeT || 0) - dt);
      e.blastCd = Math.max(0, (e.blastCd ?? A.cycle) - dt);
      if (e.blastChargeT <= 0) {
        e.blastCharging = false;
        if (!e.dead) {
          game.hazards.push({
            kind: 'affixBlast', x: e.blastChargeX, y: e.blastChargeY, r: A.radius,
            delay: A.delay, maxDelay: A.delay, damage: e.damage * A.damageMult, life: 1.2,
            color: A.damageColor,
            source: { kind: 'elite', label: `${e.elite ? '精英' : ''}${e.name} · 爆裂印` }
          });
          addEffect('ring', { x: e.blastChargeX, y: e.blastChargeY, r0: A.radius * 0.25, r1: A.radius, color: A.damageColor, life: 0.25, width: 2 });
          AudioFX.tone(180, 0.12, 'sawtooth', 0.016, 90);
        }
      }
      return true;
    }
    e.blastCd = Math.max(0, (e.blastCd ?? A.cycle) - dt);
    if (e.blastCd <= 0) {
      e.blastCharging = true;
      e.blastChargeT = A.charge;
      e.blastChargeX = e.x;
      e.blastChargeY = e.y;
      e.blastCd = A.cycle;
      return true;
    }
    return false;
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
      const swiftMul = !e.boss && !e.mirror && e.elite && e.affixes && e.affixes.includes('swift')
        ? AFFIX_BY_ID.swift.speedMult : 1;
      const speedMul = (e.freezeT > 0 ? 0 : (e.slowFactor || 1) * buffMul) * swiftMul;
      if (p.slowAura > 0 && !e.boss && d < 90) {
        e.slowT = Math.max(e.slowT, 0.2);
        e.slowFactor = Math.min(e.slowFactor || 1, 1 - p.slowAura);
      }

      if (e.mirror) {
        updateMirror(e, dt, d, nx, ny);
        continue;
      }
      const blastCharging = !e.boss ? tickEliteAffixes(e, dt) : false;
      if (e.boss) {
        updateBossByType(e, dt, d, nx, ny);
      } else if (blastCharging) {
        /* 爆裂印蓄力定身：不移动、不发动常规攻击 */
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
            const source = enemyDamageSource(e, '弹幕');
            for (let s = 0; s < shots; s++) {
              const a = baseA + (s - (shots - 1) / 2) * 0.26;
              const spd = red ? 112 : (e.type === 'scroll' ? 104 : 92);
              game.enemyBullets.push({
                source, type: red ? 'fire' : (e.type === 'scroll' ? 'scroll' : 'paper'), x: e.x, y: e.y,
                vx: Math.cos(a) * spd,
                vy: Math.sin(a) * spd,
                r: 3.5, damage: e.damage * (shots > 1 ? 0.75 : 1) * BALANCE.enemy.rangedDamageMult, life: 4, trail: [], angle: a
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
            source: enemyDamageSource(e, '砸地'),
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
            game.fields.push({ source: enemyDamageSource(e, '火焰轨迹'), type: 'fire', x: e.x, y: e.y, r: 18, life: 2.2, maxLife: 2.2, damage: 5, tick: 0.5, color: '#e38b58' });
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
        hurtPlayer(charging ? touch * 1.5 : touch, e.x, e.y, enemyDamageSource(e, charging ? '冲锋' : '接触'));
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

  /* ============================================================
     BOSS MOVESETS (data-driven)
     ============================================================ */

  // 每个首领一份数据：阶段（phases）声明该阶段可用招式，招式（actions）声明
  // 招式族、原语、预警、冷却、权重与参数；招牌机制（signature）是该首领唯一的
  // 代码钩子，其余行为全部由数据驱动。详见 docs/adr/0004。
  // 统一预警语法：红 = 伤害，金 = 蓄力，紫 = 场域。场内预警是唯一信息源。
  const TELEGRAPH = { damage: '#d45c43', charge: '#f1d59b', zone: '#b79be9' };

  // 转阶段清理：旧阶段的弹幕与地面危险不得与新阶段叠加。
  function clearBossStage() {
    game.enemyBullets = [];
    // 只清敌方的地面危险；玩家自己留下的天火 / 星落与持续场保留。
    game.hazards = game.hazards.filter((h) => h.friendly);
    game.fields = game.fields.filter((f) => f.friendly || f.type === 'frost' || f.type === 'storm' || f.type === 'miasma');
    game.swordRings = [];
    game.fireCorridor = null;
    game.furnaceZone = null;
    game.arenaZone = null;
    const boss = game.boss;
    if (boss) {
      boss.bossCombo = null;
      boss.tribulation = null;
      boss.thunderstorm = null;
      boss.restT = 0;
      boss.windT = 0;
      boss.dashT = 0;
      // 阶段切换清空冷却：不沿用上一阶段的剩余冷却，按数据表的 initial 重新排程。
      if (BOSS_DEFS[boss.type]) initBossActionTimers(boss, BOSS_DEFS[boss.type]);
    }
  }

  const BOSS_DEFS = deepFreeze({
    boss: {
      name: '墨山君',
      // 走位参数与迁移前的 updateBossShan 完全一致。
      move: { spin: 0.5, far: 76, near: 48, strafe: 0.35, retreat: 0.5, clamp: { l: 30, r: 30, t: 30, b: 20 } },
      pauseDuringInvuln: false, // 墨山君迁移前不因无敌暂停计时；山怒只有横幅与数值变化
      phases: [
        { at: 1.0, actions: ['shan-volley', 'shan-summon', 'shan-stomp', 'shan-rockfall'] }
      ],
      actions: [
        {
          id: 'shan-volley', family: 'barrage', primitive: 'ringVolley', telegraph: 0,
          initial: 2.3, cooldown: [3.35, 3.35], weight: 1,
          params: {
            count: 13, speed: 68, bulletType: 'boss', radius: 5, damage: 10,
            spawn: [20, 18], color: '#d45c43', offset: 'random', ring: true, shake: 2
          },
          enraged: { cooldown: [2.15, 2.15], params: { count: 20, speed: 82 } }
        },
        {
          id: 'shan-summon', family: 'summon', primitive: 'summon', telegraph: 0,
          initial: 4.5, cooldown: [9.4, 9.4], weight: 1,
          params: {
            // 「召来山魈」是泛称，实际也会召来风狸，归因只标召唤者。
            count: 1, spread: [34, 26], totalCap: 8, toast: '墨山君 · 召来山魈', summonerOnly: true,
            types: [{ type: 'inkling', w: 0.65 }, { type: 'swift', w: 0.35 }]
          },
          enraged: { cooldown: [6.8, 6.8], params: { count: 2 } }
        },
        {
          id: 'shan-stomp', family: 'slam', primitive: 'targetedHazard', telegraph: 1.0,
          initial: 3.5, cooldown: [5.3, 5.3], weight: 1,
          params: {
            radius: 32, damage: 15, delay: 1.0, color: '#c95d48',
            targetColor: '#d45c43', offsetY: 3
          },
          enraged: { cooldown: [3.5, 3.5], params: { radius: 38, damage: 18 } }
        },
        {
          id: 'shan-rockfall', family: 'rockfall', primitive: 'rockfall', telegraph: 0.9,
          initial: 6.5, cooldown: [8.5, 8.5], weight: 1,
          params: {
            count: [3, 5], spread: [62, 112], delay: 0.9, blastRadius: 26,
            rubbleRadius: 15, rubbleLife: 4, damageMult: 0.8,
            rollSpeed: 24, shake: 3, recover: 0.8, recoverDelay: 1.5
          },
          enraged: { cooldown: [7, 7], params: { count: [4, 5], rubbleLife: 4.5 } }
        }
      ],
      signature: { id: 'shan-rockfall', hook: 'rockfall' }
    },

    boss2: {
      name: '无相僧',
      // 走位、无敌暂停与计时初值均与迁移前的 updateBossMonk 一致。
      move: { spin: 0.4, far: 150, near: 90, strafe: 0.35, retreat: 0.5, clamp: { l: 30, r: 30, t: 30, b: 20 } },
      phases: [
        { at: 1.0, actions: ['monk-volley', 'monk-grid', 'monk-summon', 'monk-mirror'] },
        {
          at: 0.6,
          actions: [
            'monk-volley', 'monk-grid', 'monk-summon', 'monk-spiral',
            'monk-mirror', 'monk-swap', 'monk-beads'
          ]
        }
      ],
      actions: [
        {
          id: 'monk-volley', family: 'barrage', primitive: 'ringVolley', telegraph: 0,
          initial: 2.3, cooldown: [3.4, 3.4], weight: 1,
          params: {
            count: 14, speed: 66, bulletType: 'monk', radius: 4.5, damage: 10,
            spawn: [20, 18], color: '#f1d59b', offset: 'rotateBefore', advance: 0.35,
            ring: true, ringR0: 10, ringRadius: 34, particles: 12, glow: true, shake: 2
          },
          byPhase: { 2: { cooldown: [2.6, 2.6], params: { count: 18, speed: 76 } } }
        },
        {
          id: 'monk-grid', family: 'grid', primitive: 'groundSpots', telegraph: 1.0,
          initial: 3.4, cooldown: [8, 8], weight: 1,
          params: {
            player: true, offsetY: 3, random: 2, radius: 30, delay: 1.0, damage: 16,
            color: '#c95d48', recover: 0.7, recoverDelay: 1.4
          },
          byPhase: { 2: { cooldown: [6.5, 6.5] } }
        },
        {
          id: 'monk-summon', family: 'summon', primitive: 'summon', telegraph: 0,
          initial: 4.5, cooldown: [9.5, 9.5], weight: 1,
          params: {
            count: 1, types: [{ type: 'scroll', w: 1 }], spread: [48, 36],
            cap: 3, capType: 'scroll', totalCap: 8, toast: '无相僧 · 召来经卷灵'
          },
          byPhase: { 2: { cooldown: [8, 8], params: { cap: 4 } } }
        },
        {
          id: 'monk-spiral', family: 'spiral', primitive: 'spiralStream', telegraph: 0,
          initial: 5.0, cooldown: [9, 9], weight: 1,
          params: {
            count: 18, interval: 0.11, angleStep: 0.52, speed: 95, damage: 9,
            bulletType: 'monk', radius: 4, life: 5, spawn: [20, 18], toast: '无相僧 · 万字印'
          }
        },
        {
          id: 'monk-mirror', family: 'mirror', primitive: 'summonMirrors', telegraph: 0,
          initial: 1.2, cooldown: [11, 11], weight: 1,
          params: { count: 2, toast: '无相僧 · 镜花水月' }
        },
        {
          id: 'monk-swap', family: 'mirror', primitive: 'swapMirrors', telegraph: 0.7,
          initial: 9, cooldown: [13, 13], weight: 1,
          params: { wind: 0.7, color: '#f1d59b', toast: '无相僧 · 移形换位' }
        },
        {
          id: 'monk-beads', family: 'beads', primitive: 'homingBurst', telegraph: 0,
          initial: 6, cooldown: [7.5, 7.5], weight: 1,
          params: {
            count: 5, spread: 0.3, speed: 62, turnRate: 1.3, damage: 9,
            radius: 4, bulletType: 'monk', life: 5, color: '#f1d59b',
            toast: '无相僧 · 追魂佛珠'
          }
        }
      ],
      signature: { id: 'monk-mirror', hook: 'mirrors' }
    },

    boss3: {
      name: '天劫化身',
      move: { spin: 0.6, far: 110, near: 70, strafe: 0.3, retreat: 0.45, clamp: { l: 34, r: 34, t: 34, b: 24 } },
      phases: [
        {
          at: 1.0,
          actions: ['heaven-volley', 'heaven-stomp', 'heaven-summon', 'heaven-tribulation']
        },
        {
          at: 0.66,
          actions: [
            'heaven-volley', 'heaven-field', 'heaven-summon', 'heaven-tribulation',
            'heaven-orb', 'heaven-zone'
          ]
        },
        {
          at: 0.33,
          actions: [
            'heaven-volley', 'heaven-stomp', 'heaven-field', 'heaven-summon',
            'heaven-shock', 'heaven-tribulation', 'heaven-orb', 'heaven-zone',
            'heaven-storm'
          ]
        }
      ],
      actions: [
        {
          id: 'heaven-volley', family: 'barrage', primitive: 'ringVolley', telegraph: 0,
          initial: 2.3, cooldown: [4.0, 4.0], weight: 1,
          params: {
            count: 16, speed: 78, bulletType: 'heaven', radius: 4.5, damage: 11,
            spawn: [24, 20], color: '#b79be9', offset: 'rotateAfter', advance: 0.28,
            ring: true, ringR0: 12, ringRadius: 40, particles: 14, glow: true, shake: 2
          },
          byPhase: {
            2: {
              cooldown: [3.4, 3.4],
              params: {
                count: 18, bulletType: 'fire', color: '#e38b58',
                echo: { offset: 0.17, speedMult: 0.82, damage: 9, radius: 4, bulletType: 'fire' }
              }
            },
            3: { cooldown: [2.6, 2.6], params: { count: 24, speed: 92, color: '#d45c43' } }
          }
        },
        {
          id: 'heaven-stomp', family: 'slam', primitive: 'groundSpots', telegraph: 1.1,
          initial: 3.5, cooldown: [5.0, 5.0], weight: 1,
          params: {
            player: true, offsetY: 3, predicted: true, lead: 0.4, random: 0,
            radius: 30, delay: 1.1, damage: 20, color: '#b79be9'
          },
          byPhase: { 3: { cooldown: [3.6, 3.6] } }
        },
        {
          id: 'heaven-field', family: 'field', primitive: 'fieldsAt', telegraph: 0.8,
          initial: 4.5, cooldown: [5.6, 5.6], weight: 1,
          params: {
            random: 3, radius: 34, life: 4, damage: 10, tick: 0.5,
            color: '#e38b58', delay: 0.8, spawnRing: true
          },
          byPhase: { 3: { cooldown: [4.4, 4.4] } }
        },
        {
          id: 'heaven-summon', family: 'summon', primitive: 'summon', telegraph: 0,
          initial: 4.5, cooldown: [10, 10], weight: 1,
          params: {
            count: 1, types: [{ type: 'lantern', w: 1 }], spread: [48, 36],
            totalCap: 9, toast: '天劫化身 · 劫影降临'
          },
          byPhase: {
            2: { cooldown: [9, 9], params: { types: [{ type: 'drowned', w: 1 }] } },
            3: {
              cooldown: [8, 8],
              params: { count: 2, symmetric: true, types: [{ type: 'shadow', w: 1 }] }
            }
          }
        },
        {
          id: 'heaven-shock', family: 'shock', primitive: 'shockRing', telegraph: 0.7,
          initial: 6.0, cooldown: [7, 7], weight: 1,
          params: {
            count: 36, gap: 5, randomGap: true, speed: 96, damage: 12, radius: 4.5,
            bulletType: 'heaven', color: '#b79be9', spawn: [24, 24],
            ringR1: 60, shake: 3
          }
        },
        {
          id: 'heaven-tribulation', family: 'tribulation', primitive: 'tribulation', telegraph: 0.4,
          initial: 6.5, cooldown: [10, 10], weight: 1,
          params: {
            count: [3, 5], strikeDelay: 0.85, interval: 0.5, minInterval: 0.28,
            radius: 24, damage: 11, color: '#b79be9', toast: '天劫化身 · 雷劫审判',
            recover: 0.8, recoverDelay: 2.2
          },
          byPhase: {
            2: { cooldown: [8.5, 8.5], params: { count: [4, 5], interval: 0.42 } },
            3: { cooldown: [7, 7], params: { count: [5, 5], interval: 0.34 } }
          }
        },
        {
          id: 'heaven-orb', family: 'orb', primitive: 'homingBurst', telegraph: 0,
          initial: 6.0, cooldown: [7, 7], weight: 1,
          params: {
            count: 3, spread: 0.55, speed: 52, turnRate: 0.85, damage: 10, radius: 5,
            bulletType: 'heaven', life: 7, color: '#b79be9', toast: '天劫化身 · 追魂雷球'
          }
        },
        {
          id: 'heaven-zone', family: 'zone', primitive: 'arenaZone', telegraph: 0,
          initial: 0.8, cooldown: [1, 1], weight: 1, oncePerPhase: true,
          params: {
            delay: 0.8, shrink: 2.4, fromR: 176, toR: 150, damage: 6, tick: 0.7,
            color: '#b79be9', toast: '天劫化身 · 雷劫审判'
          },
          byPhase: {
            3: { params: { fromR: 150, toR: 96, damage: 8 } }
          }
        },
        {
          id: 'heaven-storm', family: 'storm', primitive: 'thunderstorm', telegraph: 0,
          initial: 7.0, cooldown: [12, 12], weight: 1,
          params: {
            count: 16, interval: 0.3, radius: 22, delay: 0.7, damage: 8,
            color: '#b79be9', toast: '天劫化身 · 雷暴倾泻'
          }
        }
      ],
      signature: null
    },

    boss4: {
      name: '残剑仙',
      move: {
        spin: 0.55, far: 90, near: 55, strafe: 0.35, retreat: 0.5,
        clamp: { l: 30, r: 30, t: 30, b: 20 },
        charge: { name: '断剑冲锋', dashSpeed: 300, dashTime: 0.4, rest: 1.2, shake: 2.5 }
      },
      phases: [
        { at: 1.0, actions: ['sword-volley', 'sword-summon', 'sword-array'] },
        {
          at: 0.6,
          actions: ['sword-volley', 'sword-summon', 'sword-array', 'sword-storm', 'sword-combo']
        }
      ],
      actions: [
        {
          id: 'sword-volley', family: 'barrage', primitive: 'groundSpots', telegraph: 0.9,
          initial: 2.3, cooldown: [3.2, 3.2], weight: 1,
          params: {
            player: true, offsetY: 3, random: 2, radius: 26, delay: 0.9,
            damageMult: 0.7, color: '#bfe6f2'
          },
          byPhase: {
            2: {
              primitive: 'ringVolley', cooldown: [2.4, 2.4],
              params: {
                count: 22, speed: 105, bulletType: 'sword', radius: 4, damage: 10,
                spawn: [24, 20], color: '#bfe6f2', offset: 'random',
                ring: true, ringR0: 10, ringRadius: 40, particles: 0, shake: 2
              }
            }
          }
        },
        {
          id: 'sword-summon', family: 'summon', primitive: 'summon', telegraph: 0,
          initial: 4.5, cooldown: [8, 8], weight: 1,
          params: {
            count: 1, types: [{ type: 'swordSpirit', w: 1 }], spread: [46, 34],
            totalCap: 9, toast: '残剑仙 · 剑灵听令'
          },
          byPhase: { 2: { cooldown: [6, 6] } }
        },
        {
          id: 'sword-storm', family: 'charge', primitive: 'charge', telegraph: 1.0,
          initial: 5.0, cooldown: [6, 6], weight: 1,
          params: {
            wind: 1.0, targetRadius: 22, color: '#bfe6f2',
            toast: '残剑仙 · 断剑冲锋'
          }
        },
        {
          id: 'sword-array', family: 'array', primitive: 'swordArray', telegraph: 1.0,
          initial: 6.5, cooldown: [9.5, 9.5], weight: 1,
          params: {
            radius: 104, endRadius: 10, delay: 1.0, life: 3.4, thickness: 12,
            damage: 11, swords: 18, gapHalf: 0.5, spin: 0.75, color: '#bfe6f2',
            toast: '残剑仙 · 万剑归宗', recover: 0.7, recoverDelay: 1.3
          },
          byPhase: {
            2: { cooldown: [8, 8], params: { spin: 0.95, damage: 13 } }
          }
        },
        {
          id: 'sword-combo', family: 'combo', primitive: 'combo', telegraph: 0.5,
          initial: 8.0, cooldown: [11, 11], weight: 1,
          params: {
            toast: '残剑仙 · 断剑三连',
            tail: 1.4,
            steps: [
              {
                at: 0, primitive: 'shockRing',
                params: {
                  count: 24, gap: 5, randomGap: true, speed: 105, damage: 9, radius: 4,
                  bulletType: 'sword', color: '#bfe6f2', spawn: [22, 18], ringR1: 56, shake: 2
                }
              },
              {
                at: 0.7, primitive: 'charge',
                params: {
                  wind: 1.0, rest: 0, targetRadius: 24, color: '#bfe6f2',
                  line: true, lineLength: 150, lineWidth: 20, lineDamage: 10,
                  toast: '残剑仙 · 断剑冲锋'
                }
              },
              {
                at: 2.4, primitive: 'aimedSpread',
                params: {
                  count: 4, spread: 0.2, speed: 120, damage: 9, radius: 4,
                  bulletType: 'sword', color: '#bfe6f2', spawn: [22, 18],
                  muzzle: true, shake: 2
                }
              },
              {
                at: 2.7, primitive: 'recover',
                params: { duration: 1.1, toast: '残剑仙 · 力竭' }
              }
            ]
          }
        }
      ],
      signature: null
    },

    boss5: {
      name: '丹霞老祖',
      move: { spin: 0.5, far: 115, near: 70, strafe: 0.3, retreat: 0.45, clamp: { l: 34, r: 34, t: 34, b: 24 } },
      phases: [
        {
          at: 1.0,
          actions: ['danxia-volley', 'danxia-field', 'danxia-summon', 'danxia-corridor']
        },
        {
          at: 0.66,
          actions: ['danxia-volley', 'danxia-field', 'danxia-summon', 'danxia-corridor']
        },
        {
          at: 0.33,
          actions: [
            'danxia-volley', 'danxia-field', 'danxia-summon', 'danxia-corridor',
            'danxia-shock', 'danxia-furnace'
          ]
        }
      ],
      actions: [
        {
          id: 'danxia-volley', family: 'barrage', primitive: 'aimedSpread', telegraph: 0,
          initial: 2.3, cooldown: [3.6, 3.6], weight: 1,
          params: {
            count: 5, spread: 0.16, speed: 94, damage: 10, radius: 4.5,
            bulletType: 'fire', color: '#ff9a5c', spawn: [22, 18], muzzle: true, shake: 1.6
          },
          byPhase: {
            2: { cooldown: [3.0, 3.0], params: { count: 7 } },
            3: { cooldown: [2.2, 2.2], params: { count: 9, speed: 110 } }
          }
        },
        {
          id: 'danxia-field', family: 'field', primitive: 'fieldsAt', telegraph: 0.8,
          initial: 4.5, cooldown: [6, 6], weight: 1,
          params: {
            player: true, offsetY: 3, random: 0, radius: 36, life: 4, damage: 10,
            tick: 0.5, color: '#e38b58', delay: 0.8
          },
          byPhase: {
            2: { cooldown: [5, 5], params: { random: 2 } },
            3: { cooldown: [4, 4], params: { random: 2 } }
          }
        },
        {
          id: 'danxia-summon', family: 'summon', primitive: 'summon', telegraph: 0,
          initial: 4.5, cooldown: [9, 9], weight: 1,
          params: {
            count: 1, types: [{ type: 'danPuppet', w: 1 }], spread: [48, 36],
            totalCap: 10, toast: '丹霞老祖 · 丹傀听令'
          },
          byPhase: {
            2: { cooldown: [8, 8], params: { types: [{ type: 'fireLizard', w: 1 }] } },
            3: {
              cooldown: [7, 7],
              params: {
                count: 2, symmetric: true,
                sequenceTypes: ['danPuppet', 'fireLizard']
              }
            }
          }
        },
        {
          id: 'danxia-shock', family: 'shock', primitive: 'shockRing', telegraph: 0.8,
          initial: 6.0, cooldown: [6, 6], weight: 1,
          params: {
            count: 32, gap: 4, randomGap: true, speed: 112, damage: 12, radius: 4.5,
            bulletType: 'fire', color: '#f1d59b', spawn: [24, 20],
            ringR1: 70, shake: 3
          }
        },
        {
          id: 'danxia-corridor', family: 'corridor', primitive: 'combo', telegraph: 0.6,
          initial: 7.5, cooldown: [13, 13], weight: 1,
          params: {
            toast: '丹霞老祖 · 地火走廊',
            tail: 1.6, recover: 0.7, recoverDelay: 1.8,
            steps: [
              {
                at: 0, primitive: 'fireCorridor',
                params: {
                  delay: 0.8, life: 4.2, width: 64, damage: 9, span: 86,
                  color: '#e38b58', toast: '丹霞老祖 · 地火走廊'
                }
              },
              {
                at: 0.9, primitive: 'aimedSpread',
                params: {
                  count: 4, spread: 0.14, speed: 96, damage: 9, radius: 4.5,
                  bulletType: 'fire', color: '#ff9a5c', spawn: [22, 18],
                  muzzle: true, shake: 1.5
                }
              },
              {
                at: 2.4, primitive: 'groundSpots',
                params: {
                  player: true, offsetY: 3, random: 0, radius: 26, delay: 0.9,
                  damage: 12, color: '#e38b58'
                }
              }
            ]
          },
          byPhase: {
            2: { cooldown: [11, 11] },
            3: { cooldown: [9.5, 9.5] }
          }
        },
        {
          id: 'danxia-furnace', family: 'furnace', primitive: 'furnaceZone', telegraph: 1.0,
          initial: 9.0, cooldown: [15, 15], weight: 1,
          params: {
            fromR: 132, toR: 58, delay: 1.0, life: 4.3, damage: 12,
            color: '#ff9a5c', toast: '丹霞老祖 · 丹炉爆发',
            recover: 0.8, recoverDelay: 1.6
          }
        }
      ],
      signature: null
    }
  });

  // 六种效果原语的执行器。B01 先实现墨山君用到的三种，后续任务单在同一处扩展。
  const BOSS_PRIMITIVES = {
    // 环形弹幕：以首领为圆心均匀发射。支持固定角、随机角、旋转角与第二圈回声弹。
    ringVolley(e, action, P) {
      const source = bossDamageSource(e, action, P, '环形弹幕');
      let offset;
      if (P.offset === 'rotateBefore') {
        e.volleyRot = (e.volleyRot || 0) + (P.advance || 0);
        offset = e.volleyRot;
      } else if (P.offset === 'rotateAfter') {
        offset = e.volleyRot || 0;
        e.volleyRot = offset + (P.advance || 0);
      } else if (P.offset === 'fixed') {
        offset = e.volleyRot || 0;
      } else {
        offset = rand(0, TAU);
      }
      const ox = P.spawn ? P.spawn[0] : 20;
      const oy = P.spawn ? P.spawn[1] : 18;
      const fire = (a, speed, damage, radius, type) => {
        game.enemyBullets.push({
          source, type: type || P.bulletType || 'boss',
          x: e.x + Math.cos(a) * ox, y: e.y + Math.sin(a) * oy,
          vx: Math.cos(a) * speed, vy: Math.sin(a) * speed,
          r: radius, damage, life: P.life || 6, trail: [], angle: a
        });
      };
      for (let i = 0; i < P.count; i++) {
        const a = offset + (i / P.count) * TAU;
        fire(a, P.speed, P.damage, P.radius || 5);
        if (P.echo) {
          const b = a + P.echo.offset;
          fire(b, P.speed * P.echo.speedMult, P.echo.damage, P.echo.radius || 4, P.echo.bulletType);
        }
      }
      if (P.ring) addEffect('ring', { x: e.x, y: e.y, r0: P.ringR0 ?? 12, r1: P.ringRadius || 36, color: P.color, life: 0.35, width: 2 });
      const particles = P.particles ?? 12;
      if (particles > 0) spawnParticles(e.x, e.y, P.color, particles, 55, 2, 0.5, P.glow ? { glow: true } : {});
      if (P.shake) screenShake(P.shake);
    },

    // 点名地面预警：在玩家当前位置落下圆形危险。
    targetedHazard(e, action, P) {
      const source = bossDamageSource(e, action, P, '砸地');
      const p = game.player;
      const x = p.x + (P.offsetX || 0);
      const y = p.y + (P.offsetY || 0);
      const delay = P.delay ?? action.telegraph;
      game.hazards.push({
        source, x, y, r: P.radius, delay, maxDelay: delay,
        damage: P.damage, life: P.life || 1.2, color: TELEGRAPH.damage
      });
      addEffect('target', { x, y, r: P.radius, color: TELEGRAPH.damage, life: delay });
    },

    // 召唤：从本章妖物池外生成首领专属小怪。capType 限制同类数量，totalCap 限制总妖物数。
    summon(e, action, P) {
      let minions = game.enemies.filter((o) => !o.dead && o.bossMinion).length;
      if (minions >= BOSS_COMBAT.minionCap) return;
      if (P.totalCap && game.enemies.filter((o) => !o.dead).length >= P.totalCap) return;
      if (P.capType) {
        const same = game.enemies.filter((o) => !o.dead && o.type === P.capType).length;
        if (same >= (P.cap ?? Infinity)) return;
      }
      const summon = P.summonerOnly ? e.name : P.toast || e.name;
      const spawnedBy = summon && `召唤：${summon}`;
      const count = P.count || 1;
      const base = P.symmetric ? rand(0, TAU) : 0;
      for (let i = 0; i < count; i++) {
        if (minions >= BOSS_COMBAT.minionCap) break;
        if (P.totalCap && game.enemies.filter((o) => !o.dead).length >= P.totalCap) break;
        if (P.capType) {
          const same = game.enemies.filter((o) => !o.dead && o.type === P.capType).length;
          if (same >= (P.cap ?? Infinity)) break;
        }
        const a = P.symmetric
          ? base + (i / count) * TAU
          : (count === 1 ? rand(0, TAU) : (i / count) * TAU + rand(0, 1));
        const type = P.sequenceTypes
          ? P.sequenceTypes[i % P.sequenceTypes.length]
          : weightedType(P.types);
        spawnEnemy(type, e.x + Math.cos(a) * P.spread[0], e.y + Math.sin(a) * P.spread[1], { spawnedBy, bossMinion: true });
        minions++;
      }
      if (P.toast) showToast(P.toast);
    },

    // 多点地面预警：玩家脚下 +（可选的）预判落点 + 若干随机落点。
    groundSpots(e, action, P) {
      const source = bossDamageSource(e, action, P, '地面爆发');
      const p = game.player;
      const spots = [];
      if (P.player) spots.push({ x: p.x, y: p.y + (P.offsetY || 0) });
      if (P.predicted) {
        spots.push({
          x: clamp(p.x + p.moveX * p.speed * P.lead, ARENA.l + 30, ARENA.r - 30),
          y: clamp(p.y + p.moveY * p.speed * P.lead, ARENA.t + 20, ARENA.b - 20)
        });
      }
      for (let i = 0; i < (P.random || 0); i++) {
        spots.push({ x: rand(ARENA.l + 40, ARENA.r - 40), y: rand(ARENA.t + 30, ARENA.b - 30) });
      }
      const damage = P.damageMult != null ? e.damage * P.damageMult : P.damage;
      for (const s of spots) {
        game.hazards.push({
          source, x: s.x, y: s.y, r: P.radius, delay: P.delay, maxDelay: P.delay,
          damage, life: P.life || 1.2, color: TELEGRAPH.damage
        });
        if (P.effect !== false) {
          addEffect('target', { x: s.x, y: s.y, r: P.radius, color: TELEGRAPH.damage, life: P.delay });
        }
      }
    },

    // 持续地火 / 场域：先给地面预警，再点燃持续伤害区域。
    fieldsAt(e, action, P) {
      const source = bossDamageSource(e, action, P, '持续火场');
      const p = game.player;
      const spots = [];
      if (P.player) spots.push({ x: p.x, y: p.y + (P.offsetY || 0) });
      for (let i = 0; i < (P.random || 0); i++) {
        spots.push({ x: rand(ARENA.l + 40, ARENA.r - 40), y: rand(ARENA.t + 30, ARENA.b - 30) });
      }
      const delay = P.delay || 0;
      for (const s of spots) {
        game.fields.push({
          source, type: 'fire', x: s.x, y: s.y, r: P.radius, life: P.life, maxLife: P.life,
          damage: P.damage, tick: P.tick || 0.5, color: P.color,
          delay, maxDelay: delay
        });
        if (delay > 0) {
          // 落点伤害预警统一为红；紫色只用于持续场与安全区。
          addEffect('target', { x: s.x, y: s.y, r: P.radius, color: TELEGRAPH.damage, life: delay });
        } else if (P.targetEffect) {
          addEffect('target', { x: s.x, y: s.y, r: P.radius, color: TELEGRAPH.damage, life: P.effectLife || 0.6 });
        }
        if (P.spawnRing) addEffect('ring', { x: s.x, y: s.y, r0: 2, r1: P.radius, color: P.color, life: 0.4, width: 1.4 });
      }
    },

    // 扇形瞄准弹：朝玩家当前位置呈扇形发射。
    aimedSpread(e, action, P) {
      const source = bossDamageSource(e, action, P, '扇形弹幕');
      const p = game.player;
      const baseA = Math.atan2(p.y - e.y, p.x - e.x);
      const ox = P.spawn ? P.spawn[0] : 22;
      const oy = P.spawn ? P.spawn[1] : 18;
      for (let i = 0; i < P.count; i++) {
        const a = baseA + (i - (P.count - 1) / 2) * P.spread;
        game.enemyBullets.push({
          source, type: P.bulletType || 'fire',
          x: e.x + Math.cos(a) * ox, y: e.y + Math.sin(a) * oy,
          vx: Math.cos(a) * P.speed, vy: Math.sin(a) * P.speed,
          r: P.radius || 4.5, damage: P.damage, life: P.life || 5, trail: [], angle: a
        });
      }
      if (P.muzzle) addEffect('muzzle', { x: e.x, y: e.y, color: P.color, life: 0.22, angle: baseA });
      if (P.shake) screenShake(P.shake);
    },

    // 带缺口的冲击环：整圈弹幕留出一段安全缝。
    shockRing(e, action, P) {
      const source = bossDamageSource(e, action, P, '冲击环');
      const gapStart = P.randomGap ? Math.floor(rand(0, P.count)) : 0;
      const ox = P.spawn ? P.spawn[0] : 24;
      const oy = P.spawn ? P.spawn[1] : 24;
      for (let i = 0; i < P.count; i++) {
        if (((i - gapStart + P.count) % P.count) < P.gap) continue;
        const a = (i / P.count) * TAU;
        game.enemyBullets.push({
          source, type: P.bulletType || 'heaven',
          x: e.x + Math.cos(a) * ox, y: e.y + Math.sin(a) * oy,
          vx: Math.cos(a) * P.speed, vy: Math.sin(a) * P.speed,
          r: P.radius || 4.5, damage: P.damage, life: P.life || 5, trail: [], angle: a
        });
      }
      addEffect('ring', { x: e.x, y: e.y, r0: 10, r1: P.ringR1 || 60, color: P.color, life: 0.5, width: 2.5 });
      screenShake(P.shake || 3);
    },

    // 蓄力冲锋：先读条锁定方向，随后由通用走位状态机执行冲刺。
    // 可选线形预警标出冲锋走廊；rest 覆盖冲刺后的收招僵直。
    charge(e, action, P) {
      const p = game.player;
      e.chargeSource = bossDamageSource(e, action, P, BOSS_DEFS[e.type].move.charge?.name || '冲锋');
      e.windT = P.wind ?? 0.6;
      e.chargeAngle = Math.atan2(p.y - e.y, p.x - e.x);
      e.chargeRest = P.rest != null ? P.rest : null;
      addEffect('target', { x: p.x, y: p.y, r: P.targetRadius || 22, color: TELEGRAPH.charge, life: e.windT });
      if (P.line) {
        const len = P.lineLength || 150;
        game.hazards.push({
          source: derivedDamageSource(e.chargeSource, '冲锋路径'),
          shape: 'line', x1: e.x, y1: e.y,
          x2: e.x + Math.cos(e.chargeAngle) * len,
          y2: e.y + Math.sin(e.chargeAngle) * len,
          w: P.lineWidth || 18, delay: e.windT, maxDelay: e.windT,
          damage: P.lineDamage ?? 8, life: 0.35, color: TELEGRAPH.charge
        });
      }
      if (P.toast) showToast(P.toast);
    },

    // 螺旋连发：设置持续发射状态，由通用状态机逐帧喷出。
    spiralStream(e, action, P) {
      e.bossSpiral = {
        source: bossDamageSource(e, action, P, '螺旋弹幕'),
        remaining: P.count, tick: 0, interval: P.interval,
        angle: rand(0, TAU), angleStep: P.angleStep,
        speed: P.speed, damage: P.damage, bulletType: P.bulletType,
        radius: P.radius, life: P.life, spawn: P.spawn
      };
      if (P.toast) showToast(P.toast);
    },

    // 落石封路：在玩家周围落下 3–5 块预警落石，落地后留下碎石区。
    rockfall(e, action, P) {
      const source = bossDamageSource(e, action, P, '落石封路');
      const p = game.player;
      const minCount = P.count[0];
      const maxCount = P.count[1];
      const count = minCount + Math.floor(rand(0, maxCount - minCount + 1));
      const base = Math.atan2(p.y - e.y, p.x - e.x);
      for (let i = 0; i < count; i++) {
        const a = base + (i / count) * TAU + rand(-0.4, 0.4);
        const d = rand(P.spread[0], P.spread[1]);
        const x = clamp(p.x + Math.cos(a) * d, ARENA.l + 20, ARENA.r - 20);
        const y = clamp(p.y + Math.sin(a) * d * 0.8, ARENA.t + 16, ARENA.b - 14);
        game.hazards.push({
          source, x, y, r: P.blastRadius, delay: P.delay, maxDelay: P.delay,
          damage: e.damage * P.damageMult, life: 1.2, color: TELEGRAPH.damage, kind: 'rock',
          rubble: {
            r: P.rubbleRadius, life: P.rubbleLife,
            rolling: !!e.enraged, speed: P.rollSpeed
          }
        });
        addEffect('target', { x, y, r: P.blastRadius, color: TELEGRAPH.damage, life: P.delay });
      }
      screenShake(P.shake || 3);
    },

    // 线形预警伤害：沿一条线延迟爆发，用于激光、冲锋路径与剑气走廊。
    lineHazard(e, action, P) {
      const source = bossDamageSource(e, action, P, '线形伤害');
      const p = game.player;
      const angle = P.angle != null
        ? P.angle
        : Math.atan2(p.y - e.y, p.x - e.x) + (P.angleOffset || 0);
      let x1, y1, x2, y2;
      if (P.origin === 'boss') {
        x1 = e.x;
        y1 = e.y;
        x2 = e.x + Math.cos(angle) * P.length;
        y2 = e.y + Math.sin(angle) * P.length;
      } else {
        const half = P.length / 2;
        x1 = p.x - Math.cos(angle) * half;
        y1 = p.y - Math.sin(angle) * half;
        x2 = p.x + Math.cos(angle) * half;
        y2 = p.y + Math.sin(angle) * half;
      }
      const delay = P.delay ?? action.telegraph;
      game.hazards.push({
        source, shape: 'line', x1, y1, x2, y2, w: P.width,
        delay, maxDelay: delay, damage: P.damage, life: 1.2,
        color: P.color || TELEGRAPH.damage
      });
      addEffect('target', { x: p.x, y: p.y, r: 16, color: P.color || TELEGRAPH.damage, life: delay });
    },

    // 无相镜像：补足场上镜像数量，镜像由首领定义、不进入章节妖物池。
    summonMirrors(e, action, P) {
      const alive = game.enemies.filter((o) => !o.dead && o.mirror).length;
      if (alive >= P.count) return;
      for (let i = alive; i < P.count; i++) spawnMirror(e, i, P.toast || e.name);
      if (P.toast) showToast(P.toast);
    },

    // 移形换位：先给本体与镜像各一个可读预警，短暂延迟后交换位置。
    swapMirrors(e, action, P) {
      const mirrors = game.enemies.filter((o) => !o.dead && o.mirror);
      if (!mirrors.length) return;
      const target = mirrors[Math.floor(rand(0, mirrors.length))];
      e.monkSwap = { t: P.wind, target };
      addEffect('target', { x: e.x, y: e.y, r: 26, color: P.color, life: P.wind });
      addEffect('target', { x: target.x, y: target.y, r: 26, color: P.color, life: P.wind });
      if (P.toast) showToast(P.toast);
    },

    // 追踪佛珠：带转向速率的敌方弹幕，可被走位甩开。
    homingBurst(e, action, P) {
      const source = bossDamageSource(e, action, P, '追踪弹幕');
      const p = game.player;
      const baseA = Math.atan2(p.y - e.y, p.x - e.x);
      for (let i = 0; i < P.count; i++) {
        const a = baseA + (i - (P.count - 1) / 2) * P.spread + rand(-0.05, 0.05);
        game.enemyBullets.push({
          source, type: P.bulletType || 'monk',
          x: e.x + Math.cos(a) * 20, y: e.y + Math.sin(a) * 18,
          vx: Math.cos(a) * P.speed, vy: Math.sin(a) * P.speed,
          r: P.radius || 4, damage: P.damage, life: P.life || 5,
          trail: [], angle: a, homing: true, turnRate: P.turnRate || 1.2
        });
      }
      addEffect('ring', { x: e.x, y: e.y, r0: 8, r1: 34, color: P.color, life: 0.35, width: 1.8 });
      spawnParticles(e.x, e.y, P.color, 12, 55, 2, 0.5, { glow: true });
      if (P.toast) showToast(P.toast);
    },

    // 剑阵收拢：预警后落剑围住玩家，剑环持续向内收拢，只留两道移动缝隙。
    swordArray(e, action, P) {
      const p = game.player;
      const delay = P.delay ?? action.telegraph;
      const radius = P.radius ?? 104;
      const life = P.life ?? 3.4;
      game.swordRings.push({
        source: derivedDamageSource(bossDamageSource(e, action, P, '场地伤害'), '剑阵'),
        x: p.x, y: p.y, r: radius, fromR: radius, toR: P.endRadius ?? 10,
        delay, maxDelay: delay, life, maxLife: life,
        damage: P.damage ?? 11, w: P.thickness ?? 12,
        swords: P.swords ?? 18, gapHalf: P.gapHalf ?? 0.5,
        rot: rand(0, TAU), spin: P.spin ?? 0.75, tick: 0, slam: 0,
        color: P.color || '#bfe6f2'
      });
      addEffect('target', { x: p.x, y: p.y, r: radius + 10, color: TELEGRAPH.damage, life: delay });
      addEffect('ring', { x: p.x, y: p.y, r0: radius * 0.7, r1: radius, color: TELEGRAPH.damage, life: delay, width: 1.4 });
      if (P.toast) showToast(P.toast);
    },

    // 脚本化连招：按时间表依次触发原语；连招期间暂停抽取新招式。
    combo(e, action, P) {
      const steps = (P.steps || []).map((s) => ({ ...s, at: s.at ?? 0 }));
      const endAt = steps.reduce((m, s) => Math.max(m, s.at), 0) + (P.tail ?? 1.2);
      e.bossCombo = { steps, t: 0, endAt, actionId: action.id, source: bossDamageSource(e, action, P, '连招') };
      if (P.toast) showToast(P.toast);
    },

    // 收招：主动留出不动、不出招的反打窗口。
    recover(e, action, P) {
      e.restT = Math.max(e.restT || 0, P.duration ?? 1.0);
      if (P.toast) showToast(P.toast);
    },

    // 地火走廊：预警后点燃全场，只留一条会横移的安全走廊。
    fireCorridor(e, action, P) {
      const cx = (ARENA.l + ARENA.r) / 2;
      const cy = (ARENA.t + ARENA.b) / 2;
      const dir = chance(0.5) ? 1 : -1;
      const span = P.span ?? 86;
      const delay = P.delay ?? 0.8;
      const life = P.life ?? 4.2;
      game.fireCorridor = {
        source: action.comboSource || bossDamageSource(e, action, P, '地火走廊'),
        x: cx, y: cy, angle: rand(0, TAU), width: P.width ?? 64,
        offset: -span * dir, from: -span * dir, to: span * dir,
        delay, maxDelay: delay, t: 0, life, maxLife: life,
        sweep: P.sweep ?? life * 0.9, damage: P.damage ?? 9,
        tickT: 0, color: P.color || '#e38b58'
      };
      addEffect('target', { x: cx, y: cy, r: 40, color: TELEGRAPH.zone, life: delay });
      if (P.toast) showToast(P.toast);
    },

    // 丹炉爆发：全场火海持续收缩，只留中心安全圈。
    furnaceZone(e, action, P) {
      const cx = (ARENA.l + ARENA.r) / 2;
      const cy = (ARENA.t + ARENA.b) / 2;
      const delay = P.delay ?? 1.0;
      const life = P.life ?? 4.3;
      game.furnaceZone = {
        source: bossDamageSource(e, action, P, '丹炉爆发'),
        x: cx, y: cy, r: P.fromR ?? 132, fromR: P.fromR ?? 132, toR: P.toR ?? 58,
        delay, maxDelay: delay, t: 0, life, maxLife: life,
        shrink: P.shrink ?? life * 0.85, damage: P.damage ?? 12,
        tickT: 0, color: P.color || '#ff9a5c'
      };
      screenShake(4);
      if (P.toast) showToast(P.toast);
    },

    // 雷劫审判：连续点名玩家当前位置，落雷间隔逐道缩短。
    tribulation(e, action, P) {
      const min = P.count[0];
      const max = P.count[1];
      const count = min + Math.floor(rand(0, max - min + 1));
      e.tribulation = {
        source: bossDamageSource(e, action, P, '落雷'),
        remaining: count, t: P.first ?? 0.25,
        interval: P.interval ?? 0.5, minInterval: P.minInterval ?? 0.28,
        radius: P.radius ?? 24, strikeDelay: P.strikeDelay ?? 0.85,
        damage: P.damage ?? 11, color: P.color || '#b79be9'
      };
      if (P.toast) showToast(P.toast);
    },

    // 安全区收缩：以场地中心为圆心，把可站区域逐阶段收紧。
    arenaZone(e, action, P) {
      const cx = (ARENA.l + ARENA.r) / 2;
      const cy = (ARENA.t + ARENA.b) / 2;
      const delay = P.delay ?? 0.6;
      const fromR = P.fromR ?? 176;
      const toR = P.toR ?? 150;
      game.arenaZone = {
        source: derivedDamageSource(bossDamageSource(e, action, P, '场地伤害'), '缩圈'),
        x: cx, y: cy, r: fromR, fromR, toR: toR,
        delay, maxDelay: delay, t: 0, shrink: P.shrink ?? 2.4,
        damage: P.damage ?? 6, tick: P.tick ?? 0.7, tickT: 0,
        color: P.color || '#b79be9'
      };
      addEffect('ring', {
        x: cx, y: cy, r0: fromR + 24, r1: toR,
        color: P.color || '#b79be9', life: 0.9, width: 2.4
      });
      if (P.toast) showToast(P.toast);
    },

    // 全场雷暴：在场地内随机落雷，与中心安全圈叠加形成终局压力。
    thunderstorm(e, action, P) {
      e.thunderstorm = {
        source: bossDamageSource(e, action, P, '雷暴'),
        remaining: P.count ?? 14, t: P.first ?? 0.2,
        interval: P.interval ?? 0.3, radius: P.radius ?? 22,
        strikeDelay: P.delay ?? 0.7, damage: P.damage ?? 8,
        color: P.color || '#b79be9'
      };
      if (P.toast) showToast(P.toast);
    }
  };

  // 每个首领唯一的招牌代码钩子：只负责数据表难以表达的状态与表现。
  const BOSS_SIGNATURES = {
    rockfall: {
      onEnrage(e) {
        for (const r of game.rubble) {
          r.rolling = true;
          const a = rand(0, TAU);
          r.vx = Math.cos(a) * 26;
          r.vy = Math.sin(a) * 26;
        }
        if (game.rubble.length) showToast('墨山君 · 碎石滚落');
      }
    },
    mirrors: {
      onUpdate(e, dt) {
        const swap = e.monkSwap;
        if (!swap) return;
        swap.t -= dt;
        if (swap.t > 0) return;
        e.monkSwap = null;
        const target = swap.target && !swap.target.dead ? swap.target : null;
        if (!target) return;
        const bx = e.x;
        const by = e.y;
        e.x = target.x;
        e.y = target.y;
        target.x = bx;
        target.y = by;
        target.orbitAngle = Math.atan2(target.y - e.y, target.x - e.x);
        addEffect('ring', { x: e.x, y: e.y, r0: 6, r1: 40, color: '#f1d59b', life: 0.4, width: 2 });
        addEffect('ring', { x: target.x, y: target.y, r0: 6, r1: 40, color: '#f1d59b', life: 0.4, width: 2 });
        spawnParticles(e.x, e.y, '#f1d59b', 20, 80, 2, 0.6, { glow: true });
        screenShake(3);
      }
    }
  };

  function bossSignature(def) {
    return def && def.signature ? BOSS_SIGNATURES[def.signature.hook] || null : null;
  }

  const bossActionHistory = [];
  let bossActionSeq = 0;

  function deepFreeze(value) {
    if (value && (typeof value === 'object' || typeof value === 'function') && !Object.isFrozen(value)) {
      Object.freeze(value);
      for (const key of Object.keys(value)) deepFreeze(value[key]);
    }
    return value;
  }

  function weightedType(types) {
    if (!types || !types.length) return 'inkling';
    if (types.length === 1) return types[0].type; // 不消耗随机数，保持与迁移前同一 RNG 流
    let total = 0;
    for (const t of types) total += t.w ?? 1;
    let roll = Math.random() * total;
    for (const t of types) { roll -= (t.w ?? 1); if (roll <= 0) return t.type; }
    return types[types.length - 1].type;
  }

  function bossActionById(def, id) {
    return def.actions.find((a) => a.id === id) || null;
  }

  // 阶段索引：phases 的 at 为气血比例阈值，第一项固定 1.0，后续按降序排列。
  // 与 checkBossPhase 的严格小于保持一致，避免在阈值上提前一帧切换招式表。
  function bossPhaseIndex(e, def) {
    const frac = e.maxHp > 0 ? e.hp / e.maxHp : 0;
    let index = 0;
    for (let i = 1; i < def.phases.length; i++) {
      if (frac < def.phases[i].at) index = i;
    }
    return index;
  }

  function initBossActionTimers(e, def) {
    e.bossActionTimers = {};
    e.bossActionUsed = {};
    e.bossActionPhase = -1;
    e.bossFamilyRun = null;
    for (const action of def.actions) {
      e.bossActionTimers[action.id] = action.initial ?? (action.cooldown ? action.cooldown[0] : 0);
    }
  }

  // 合并参数：阶段覆盖（byPhase）先于狂暴覆盖（enraged），仅覆盖声明过的字段。
  function bossPhaseOverride(action, phase) {
    return (action.byPhase && action.byPhase[String(phase)]) || null;
  }

  function bossActionParams(action, enraged, phase) {
    let params = action.params;
    const override = bossPhaseOverride(action, phase);
    if (override && override.params) params = { ...params, ...override.params };
    if (enraged && action.enraged && action.enraged.params) params = { ...params, ...action.enraged.params };
    return params;
  }

  function bossActionCooldown(action, enraged, phase, softRage = 0) {
    const override = bossPhaseOverride(action, phase);
    const cd = (override && override.cooldown) ||
      (enraged && action.enraged && action.enraged.cooldown) ||
      action.cooldown || [1, 1];
    // 固定冷却不消耗随机数，避免扰动与迁移前一致的 RNG 流。
    let value = cd[0] === cd[1] ? cd[0] : rand(cd[0], cd[1]);
    if (softRage > 0) {
      const factor = Math.max(BOSS_COMBAT.softRageCooldownFloor, 1 - BOSS_COMBAT.softRageCooldownPerStack * softRage);
      value *= factor;
    }
    return value;
  }

  function eligibleBossActions(e, def, phaseIndex) {
    const pool = [];
    for (const id of def.phases[phaseIndex].actions) {
      const action = bossActionById(def, id);
      if (!action) continue;
      if ((e.bossActionTimers[id] ?? 0) > 0) continue;
      if (action.oncePerPhase && e.bossActionUsed[id]) continue;
      pool.push(action);
    }
    // 同一招式族不连续出现超过 2 次；若只剩该族可用，本帧等待而不是破例。
    if (e.bossFamilyRun && e.bossFamilyRun.count >= 2) {
      const filtered = pool.filter((a) => a.family !== e.bossFamilyRun.family);
      if (!filtered.length) return [];
      return filtered;
    }
    return pool;
  }

  function fireBossAction(e, def, action, phaseIndex) {
    const phase = e.bossPhase || (phaseIndex + 1);
    const override = bossPhaseOverride(action, phase);
    const primitiveId = (override && override.primitive) || action.primitive;
    const primitive = BOSS_PRIMITIVES[primitiveId];
    if (!primitive) {
      console.warn('[ink-rogue] 未知首领招式原语：' + primitiveId);
      return;
    }
    const params = bossActionParams(action, e.enraged, phase);
    primitive(e, action, params, { phase, phaseIndex });
    // 大招收招：预警与伤害结算之后留出可反打的僵直窗口。
    if (params.recover) {
      const rest = params.recover;
      const leaveRest = () => {
        if (!e.dead && e.boss) e.restT = Math.max(e.restT || 0, rest);
      };
      if (params.recoverDelay) game.tasks.push({ t: params.recoverDelay, fn: leaveRest });
      else leaveRest();
    }
    e.bossActionTimers[action.id] = bossActionCooldown(action, e.enraged, phase, e.softRage || 0);
    if (action.oncePerPhase) e.bossActionUsed[action.id] = true;
    if (e.bossFamilyRun && e.bossFamilyRun.family === action.family) e.bossFamilyRun.count++;
    else e.bossFamilyRun = { family: action.family, count: 1 };
    bossActionHistory.push({
      id: action.id,
      family: action.family,
      phase,
      at: +game.time.toFixed(2),
      seq: ++bossActionSeq
    });
    if (bossActionHistory.length > 80) bossActionHistory.shift();
  }

  // 螺旋连发等持续招式：逐帧推进，独立于权重抽取。
  function tickBossStreams(e, dt) {
    const s = e.bossSpiral;
    if (!s) return;
    s.tick -= dt;
    const ox = s.spawn ? s.spawn[0] : 20;
    const oy = s.spawn ? s.spawn[1] : 18;
    while (s.remaining > 0 && s.tick <= 0) {
      s.tick += s.interval;
      game.enemyBullets.push({
        source: s.source, type: s.bulletType,
        x: e.x + Math.cos(s.angle) * ox, y: e.y + Math.sin(s.angle) * oy,
        vx: Math.cos(s.angle) * s.speed, vy: Math.sin(s.angle) * s.speed,
        r: s.radius, damage: s.damage, life: s.life, trail: [], angle: s.angle
      });
      s.angle += s.angleStep;
      s.remaining--;
    }
    if (s.remaining <= 0) e.bossSpiral = null;
  }

  // 脚本化连招：按时间表推进，各步复用共享原语；连招结束前不再抽取新招式。
  function tickBossCombo(e, dt) {
    const combo = e.bossCombo;
    if (!combo) return;
    combo.t += dt;
    while (combo.steps.length && combo.t >= combo.steps[0].at) {
      const step = combo.steps.shift();
      const primitive = BOSS_PRIMITIVES[step.primitive];
      if (primitive) {
        primitive(e, { id: combo.actionId, comboSource: combo.source, telegraph: step.telegraph ?? 0.5 }, step.params || {});
      }
    }
    if (!combo.steps.length && combo.t >= combo.endAt) e.bossCombo = null;
  }

  // 雷劫柱：按逐渐缩短的间隔点名玩家当前位置，延迟落雷。
  function tickBossTribulation(e, dt) {
    const tr = e.tribulation;
    if (!tr) return;
    tr.t -= dt;
    let guard = 0;
    while (tr.t <= 0 && tr.remaining > 0 && guard++ < 12) {
      const p = game.player;
      if (!p) break;
      const x = clamp(p.x + rand(-6, 6), ARENA.l + 12, ARENA.r - 12);
      const y = clamp(p.y + rand(-6, 6), ARENA.t + 10, ARENA.b - 8);
      game.hazards.push({
        source: tr.source, x, y, r: tr.radius, delay: tr.strikeDelay, maxDelay: tr.strikeDelay,
        damage: tr.damage, life: 1.1, color: TELEGRAPH.damage, kind: 'lightning'
      });
      addEffect('target', { x, y, r: tr.radius, color: TELEGRAPH.damage, life: tr.strikeDelay });
      tr.remaining--;
      tr.t += tr.interval;
      tr.interval = Math.max(tr.minInterval, tr.interval * 0.85);
    }
    if (tr.remaining <= 0) e.tribulation = null;
  }

  // 全场雷暴：随机落雷，不受玩家位置引导。
  function tickBossStorm(e, dt) {
    const st = e.thunderstorm;
    if (!st) return;
    st.t -= dt;
    let guard = 0;
    while (st.t <= 0 && st.remaining > 0 && guard++ < 8) {
      const x = rand(ARENA.l + 20, ARENA.r - 20);
      const y = rand(ARENA.t + 16, ARENA.b - 14);
      game.hazards.push({
        source: st.source, x, y, r: st.radius, delay: st.strikeDelay, maxDelay: st.strikeDelay,
        damage: st.damage, life: 1.1, color: TELEGRAPH.damage, kind: 'lightning'
      });
      addEffect('target', { x, y, r: st.radius, color: TELEGRAPH.damage, life: st.strikeDelay });
      st.remaining--;
      st.t += st.interval;
    }
    if (st.remaining <= 0) e.thunderstorm = null;
  }

  function updateBossSoftRage(e, dt) {
    const mech = mechanicsFor(currentDifficulty());
    const baseAt = BOSS_COMBAT.softRageBaseAt * (Number.isFinite(mech.softRageAtMult) ? mech.softRageAtMult : 1);
    e.bossFightT = (e.bossFightT || 0) + dt;
    const warnAt = baseAt - BOSS_COMBAT.softRageWarnLead;
    if (!e.softRageWarned && e.bossFightT >= warnAt) {
      e.softRageWarned = true;
      showToast('首领 · 战意将起');
      addEffect('ring', { x: e.x, y: e.y, r0: 12, r1: 72, color: TELEGRAPH.charge, life: 0.65, width: 2 });
      addEffect('ring', { x: e.x, y: e.y, r0: 8, r1: 54, color: '#c95d48', life: 0.55, width: 1.2 });
    }
    let level = e.softRage || 0;
    if (level < 1 && e.bossFightT >= baseAt) {
      level = 1;
      e.softRage = 1;
      e.softRageNextAt = baseAt + BOSS_COMBAT.softRageStep;
      showToast(`${e.name} · 战意 Ⅰ`);
      addEffect('ring', { x: e.x, y: e.y, r0: 10, r1: 64, color: TELEGRAPH.charge, life: 0.6, width: 2.2 });
    }
    if (level >= 1 && level < BOSS_COMBAT.softRageMax) {
      const nextAt = baseAt + BOSS_COMBAT.softRageStep * level;
      if (e.bossFightT >= nextAt) {
        level = Math.min(BOSS_COMBAT.softRageMax, level + 1);
        e.softRage = level;
        e.softRageNextAt = level >= BOSS_COMBAT.softRageMax ? null : baseAt + BOSS_COMBAT.softRageStep * level;
        showToast(`${e.name} · 战意 ${level >= 2 ? 'Ⅱ' : 'Ⅰ'}`);
        addEffect('ring', { x: e.x, y: e.y, r0: 10, r1: 78, color: TELEGRAPH.charge, life: 0.7, width: 2.4 });
        addEffect('ring', { x: e.x, y: e.y, r0: 6, r1: 56, color: '#c95d48', life: 0.6, width: 1.4 });
      }
    }
  }

  function triggerStaggerIfReady(e) {
    if (!e || e.dead || !e.boss) return false;
    if ((e.staggerT || 0) > 0) return false;
    if ((e.invulnT || 0) > 0) return false;
    const poiseMax = e.poiseMax || BOSS_COMBAT.poiseMax;
    if ((e.poise || 0) < poiseMax) return false;
    e.poise = 0;
    e.staggerT = BOSS_COMBAT.staggerDuration;
    e.windT = 0;
    e.dashT = 0;
    e.restT = 0;
    showToast(`破势 · ${e.name}`);
    addEffect('ring', { x: e.x, y: e.y, r0: 8, r1: 70, color: '#fff3d2', life: 0.55, width: 2.6 });
    addEffect('ring', { x: e.x, y: e.y, r0: 4, r1: 48, color: TELEGRAPH.charge, life: 0.45, width: 1.6 });
    spawnParticles(e.x, e.y, '#f1d59b', 18, 95, 2.4, 0.55, { drag: 2, glow: true });
    screenShake(3);
    return true;
  }

  function addBossPoise(e, amount) {
    if (!e || e.dead || !e.boss || !(amount > 0)) return;
    const poiseMax = e.poiseMax || BOSS_COMBAT.poiseMax;
    e.poise = clamp((e.poise || 0) + amount, 0, poiseMax);
    if ((e.staggerT || 0) <= 0 && (e.invulnT || 0) <= 0) triggerStaggerIfReady(e);
  }

  function updateBossFromDef(e, def, dt, d, nx, ny) {
    const p = game.player;
    const M = def.move;
    e.angle += dt * (M.spin || 0);
    if (def.pauseDuringInvuln !== false && e.invulnT > 0) {
      e.invulnT = Math.max(0, e.invulnT - dt);
      return;
    }
    const stalled = (e.invulnT || 0) > 0;
    if (!stalled) updateBossSoftRage(e, dt);
    if ((e.staggerT || 0) > 0) {
      if (!stalled) {
        e.staggerT = Math.max(0, e.staggerT - dt);
        e.contactCd = Math.max(0, e.contactCd - dt);
        if (e.staggerT <= 0) triggerStaggerIfReady(e);
      }
      return;
    }
    if (!stalled) {
      const mech = mechanicsFor(currentDifficulty());
      let rate = 0;
      if ((e.stunT || 0) > 0 || (e.freezeT || 0) > 0) rate = BOSS_COMBAT.controlStunRate;
      else if ((e.slowT || 0) > 0) rate = BOSS_COMBAT.controlSlowRate;
      if (rate > 0) {
        e.poise = Math.min(e.poiseMax || BOSS_COMBAT.poiseMax, (e.poise || 0) + rate * (mech.poiseRateMult || 1) * dt);
      }
      if (triggerStaggerIfReady(e)) return;
    }
    tickBossCombo(e, dt);
    tickBossTribulation(e, dt);
    tickBossStorm(e, dt);
    if (e.restT > 0) {
      // 收招僵直：不移动、不出招，给玩家明确的输出窗口。
      e.restT = Math.max(0, e.restT - dt);
      e.contactCd = Math.max(0, e.contactCd - dt);
      return;
    }
    const speedFactor = e.freezeT > 0 ? 0 : (e.slowT > 0 ? 0.65 : 1);
    const moveNormal = () => {
      if (d > M.far) {
        e.x += nx * e.speed * speedFactor * dt;
        e.y += ny * e.speed * speedFactor * dt;
      } else if (d < M.near) {
        e.x -= nx * e.speed * (M.retreat ?? 0.5) * speedFactor * dt;
        e.y -= ny * e.speed * (M.retreat ?? 0.5) * speedFactor * dt;
      } else {
        e.x += -ny * e.strafe * e.speed * (M.strafe ?? 0.35) * dt;
        e.y += nx * e.strafe * e.speed * (M.strafe ?? 0.35) * dt;
      }
    };
    const charging = M.charge && e.dashT > 0;
    if (charging) {
      e.dashT -= dt;
      e.x += Math.cos(e.chargeAngle) * M.charge.dashSpeed * dt;
      e.y += Math.sin(e.chargeAngle) * M.charge.dashSpeed * dt;
      if (Math.random() < 0.6) addEffect('ghost', { x: e.x, y: e.y, cls: 'sword', facing: 1, alpha: 0.25, life: 0.2 });
      if (e.dashT <= 0) e.restT = e.chargeRest != null ? e.chargeRest : M.charge.rest;
    } else if (M.charge && e.windT > 0) {
      e.windT -= dt;
      if (e.windT <= 0) {
        e.dashT = M.charge.dashTime;
        AudioFX.tone(220, 0.2, 'sawtooth', 0.025, 620);
        screenShake(M.charge.shake);
      }
    } else {
      moveNormal();
    }
    e.x = clamp(e.x, ARENA.l + M.clamp.l, ARENA.r - M.clamp.r);
    e.y = clamp(e.y, ARENA.t + M.clamp.t, ARENA.b - M.clamp.b);

    if (d < e.r + p.r + 2 && e.contactCd <= 0) {
      const source = charging ? e.chargeSource || enemyDamageSource(e, M.charge.name || '冲锋') : enemyDamageSource(e, '接触');
      hurtPlayer(e.damage, e.x, e.y, source);
      e.contactCd = 1.0;
    }

    if (!e.bossActionTimers) initBossActionTimers(e, def);

    const phaseIndex = bossPhaseIndex(e, def);
    if (e.bossActionPhase !== phaseIndex) {
      e.bossActionPhase = phaseIndex;
      e.bossActionUsed = {};
    }
    for (const id of def.phases[phaseIndex].actions) {
      if (e.bossActionTimers[id] != null) e.bossActionTimers[id] -= dt;
    }
    if (!e.bossCombo) {
      const pool = eligibleBossActions(e, def, phaseIndex);
      if (pool.length) {
        let chosen = pool[0];
        if (pool.length > 1) {
          let total = 0;
          for (const action of pool) total += action.weight ?? 1;
          let roll = Math.random() * total;
          chosen = pool[pool.length - 1];
          for (const action of pool) {
            roll -= (action.weight ?? 1);
            if (roll <= 0) { chosen = action; break; }
          }
        }
        fireBossAction(e, def, chosen, phaseIndex);
      }
    }
    const signature = bossSignature(def);
    if (signature && signature.onUpdate) signature.onUpdate(e, dt);
    tickBossStreams(e, dt);
  }

  function updateBossByType(e, dt, d, nx, ny) {
    const def = BOSS_DEFS[e.type];
    if (def) updateBossFromDef(e, def, dt, d, nx, ny);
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
              crit: pr.crit, color: pr.color, damageType: 'sword',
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
      if (b.homing && p) {
        const cur = Math.atan2(b.vy, b.vx);
        const desired = Math.atan2(p.y - b.y, p.x - b.x);
        let diff = desired - cur;
        while (diff > Math.PI) diff -= TAU;
        while (diff < -Math.PI) diff += TAU;
        const na = cur + clamp(diff, -(b.turnRate || 1.2) * dt, (b.turnRate || 1.2) * dt);
        const speed = Math.hypot(b.vx, b.vy) || 1;
        b.vx = Math.cos(na) * speed;
        b.vy = Math.sin(na) * speed;
        b.angle = na;
      }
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
        hurtPlayerFrom(b);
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
      if (f.delay > 0) {
        f.delay -= dt;
        continue;
      }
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
              // 场地持续伤害不触发「命中时」圆满（雷暴 / 爆炸 / 霜爆等）：
              // 否则雷池 / 雷暴场的每次跳伤都会再掷雷暴，形成指数级自激循环。
              damageEnemy(e, f.damage, { color: f.color, dot: true, noCapstone: true, knock: 0, damageType: f.type === 'storm' ? 'thunder' : 'field' });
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
            damageEnemy(target, f.damage, { color: CLASS_DATA.thunder.light, dot: true, noCapstone: true, knock: 3, damageType: 'thunder' });
          } else {
            const x = f.x + rand(-f.r * 0.7, f.r * 0.7);
            const y = f.y + rand(-f.r * 0.4, f.r * 0.4);
            drawLightning(x, y, CLASS_DATA.thunder.light, true, 1.2, 0.14);
          }
        } else if (f.type === 'fire') {
          f.tick = 0.55;
          if (p && dist(f.x, f.y, p.x, p.y) < f.r + p.r) {
            hurtPlayerFrom(f);
            if (f.env) p.lastEnvHitAt = game.time;
          }
          if (Math.random() < 0.5) spawnParticles(f.x + rand(-f.r, f.r) * 0.7, f.y + rand(-f.r, f.r) * 0.5, '#e38b58', 1, 12, 1.4, 0.5, { drag: 2, gravity: -14, glow: true });
        } else if (f.type === 'miasma') {
          f.tick = 0.6;
          if (p && dist(f.x, f.y, p.x, p.y) < f.r + p.r) {
            hurtPlayerFrom(f);
            if (f.env) p.lastEnvHitAt = game.time;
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
          if (h.kind === 'affixBlast') {
            addEffect('ring', { x: h.x, y: h.y, r0: 6, r1: h.r, color: h.color, life: 0.34, width: 2.4 });
            addEffect('flash', { x: h.x, y: h.y, r: h.r * 0.55, color: h.color, life: 0.18 });
            spawnParticles(h.x, h.y, h.color, 18, 105, 3.2, 0.55, { drag: 2.4, glow: true });
            if (p && p.hp > 0 && dist(h.x, h.y, p.x, p.y) < h.r + p.r) {
              hurtPlayer(h.damage, h.x, h.y, h.source);
            }
            screenShake(2.5);
          } else if (h.shape === 'line') {
            const hit = p && distToSegment(p.x, p.y, h.x1, h.y1, h.x2, h.y2) < h.w / 2 + p.r;
            const mx = (h.x1 + h.x2) / 2;
            const my = (h.y1 + h.y2) / 2;
            const len = Math.hypot(h.x2 - h.x1, h.y2 - h.y1);
            addEffect('ring', { x: mx, y: my, r0: 4, r1: len * 0.5, color: h.color, life: 0.35, width: 2 });
            spawnParticles(mx, my, h.color, 20, 95, 3, 0.6, { drag: 2.2 });
            if (hit) {
              hurtPlayer(h.damage, mx, my, h.source);
              if (h.env && p) p.lastEnvHitAt = game.time;
            }
            screenShake(4);
          } else {
            explodeAt(h.x, h.y, h.r, h.damage, h.color, { shake: 5, trigger: h.source });
            spawnParticles(h.x, h.y, h.kind === 'rock' ? '#6a5440' : '#2a0f0b', 26, 110, 4, 0.7, { drag: 2.6 });
            if (dist(h.x, h.y, p.x, p.y) < h.r + p.r) {
              hurtPlayerFrom(h);
              if (h.env && p) p.lastEnvHitAt = game.time;
            }
            if (h.field) {
              game.fields.push({ type: 'fire', x: h.x, y: h.y, r: h.r * 0.9, life: h.field, maxLife: h.field, damage: 6, tick: 0.5, color: '#e38b58', env: !!h.env, source: derivedDamageSource(h.source, '持续火焰') });
            }
            if (h.rubble) spawnRubble(h.x, h.y, h.rubble, h.source);
          }
          game.hitstop = Math.max(game.hitstop, 0.03);
        }
      } else {
        h.life -= dt;
      }
    }
    game.hazards = game.hazards.filter((h) => h.life > 0);
  }

  function distToSegment(px, py, x1, y1, x2, y2) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len2 = dx * dx + dy * dy;
    if (len2 <= 0.0001) return Math.hypot(px - x1, py - y1);
    const t = clamp(((px - x1) * dx + (py - y1) * dy) / len2, 0, 1);
    return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
  }

  // 碎石：静置时阻断走位，山怒后变成滚动场地危险。
  function spawnRubble(x, y, spec, source) {
    const r = spec.r || 16;
    const life = spec.life || 4;
    const rubble = {
      x, y, r, life, maxLife: life,
      source: derivedDamageSource(source, '滚动碎石'),
      rolling: !!spec.rolling,
      vx: 0, vy: 0, hitCd: 0,
      seed: rand(0, TAU),
      spin: rand(-1, 1)
    };
    if (rubble.rolling) {
      const a = rand(0, TAU);
      const speed = spec.speed || 24;
      rubble.vx = Math.cos(a) * speed;
      rubble.vy = Math.sin(a) * speed;
    }
    game.rubble.push(rubble);
    addEffect('ring', { x, y, r0: 2, r1: r + 8, color: '#c9a06a', life: 0.35, width: 1.4 });
  }

  function updateRubble(dt) {
    const p = game.player;
    for (const r of game.rubble) {
      r.life -= dt;
      r.hitCd = Math.max(0, (r.hitCd || 0) - dt);
      if (r.rolling) {
        r.x += r.vx * dt;
        r.y += r.vy * dt;
        r.spin += dt * 2;
        if (r.x < ARENA.l + r.r) { r.x = ARENA.l + r.r; r.vx = Math.abs(r.vx); }
        if (r.x > ARENA.r - r.r) { r.x = ARENA.r - r.r; r.vx = -Math.abs(r.vx); }
        if (r.y < ARENA.t + r.r) { r.y = ARENA.t + r.r; r.vy = Math.abs(r.vy); }
        if (r.y > ARENA.b - r.r) { r.y = ARENA.b - r.r; r.vy = -Math.abs(r.vy); }
      }
      if (!p || p.hp <= 0) continue;
      let dx = p.x - r.x;
      let dy = p.y - r.y;
      let d = Math.hypot(dx, dy);
      if (d < 0.001) { dx = 1; dy = 0; d = 1; }
      const min = r.r + p.r * 0.7;
      if (d < min) {
        const push = (min - d) / d;
        p.x = clamp(p.x + dx * push, ARENA.l + 8, ARENA.r - 8);
        p.y = clamp(p.y + dy * push, ARENA.t + 8, ARENA.b - 6);
        if (r.rolling && r.hitCd <= 0) {
          r.hitCd = 0.8;
          if (p.invuln <= 0 && p.dashTime <= 0) hurtPlayer(5, r.x, r.y, r.source);
        }
      }
    }
    game.rubble = game.rubble.filter((r) => r.life > 0);
  }

  // 两角之间的最短夹角，用于剑阵缝隙判定。
  function angleGap(a, b) {
    let d = (a - b) % TAU;
    if (d > Math.PI) d -= TAU;
    if (d < -Math.PI) d += TAU;
    return Math.abs(d);
  }

  // 剑阵：落剑后剑环向内收拢；剑环上有两道随旋转移动的缝隙。
  function updateSwordRings(dt) {
    const p = game.player;
    for (const ring of game.swordRings) {
      if (ring.delay > 0) {
        ring.delay -= dt;
        if (ring.delay <= 0) {
          ring.slam = 0.24;
          ring.tick = 0;
          screenShake(4);
          for (let i = 0; i < ring.swords; i++) {
            const a = ring.rot + (i / ring.swords) * TAU;
            spawnParticles(ring.x + Math.cos(a) * ring.r, ring.y + Math.sin(a) * ring.r,
              ring.color, 2, 40, 1.6, 0.35, { glow: true, drag: 2 });
          }
        }
        continue;
      }
      ring.life -= dt;
      ring.slam = Math.max(0, (ring.slam || 0) - dt);
      ring.tick = Math.max(0, (ring.tick || 0) - dt);
      ring.rot += ring.spin * dt;
      const k = clamp(1 - ring.life / ring.maxLife, 0, 1);
      ring.r = ring.fromR + (ring.toR - ring.fromR) * k;
      if (!p || p.hp <= 0) continue;
      const dx = p.x - ring.x;
      const dy = p.y - ring.y;
      const d = Math.hypot(dx, dy);
      const a = Math.atan2(dy, dx);
      const inGap = angleGap(a, ring.rot) < ring.gapHalf ||
        angleGap(a, ring.rot + Math.PI) < ring.gapHalf;
      if (!inGap && Math.abs(d - ring.r) < ring.w / 2 + p.r * 0.8 && ring.tick <= 0) {
        ring.tick = 0.7;
        hurtPlayer(ring.damage, ring.x + Math.cos(a) * d, ring.y + Math.sin(a) * d, ring.source);
      }
    }
    game.swordRings = game.swordRings.filter((r) => r.delay > 0 || r.life > 0);
  }

  // 地火走廊与丹炉爆发：预警结束后持续灼烧非安全区域。
  function updateFireZones(dt) {
    const p = game.player;
    const corridor = game.fireCorridor;
    if (corridor) {
      if (corridor.delay > 0) {
        corridor.delay -= dt;
        if (corridor.delay <= 0) screenShake(3);
      } else {
        corridor.life -= dt;
        corridor.t += dt;
        const k = clamp(corridor.t / corridor.sweep, 0, 1);
        corridor.offset = corridor.from + (corridor.to - corridor.from) * k;
        corridor.tickT = Math.max(0, corridor.tickT - dt);
        if (corridor.tickT <= 0 && p && p.hp > 0) {
          const nx = -Math.sin(corridor.angle);
          const ny = Math.cos(corridor.angle);
          const lateral = (p.x - corridor.x) * nx + (p.y - corridor.y) * ny;
          if (Math.abs(lateral - corridor.offset) > corridor.width / 2 + p.r * 0.3) {
            corridor.tickT = 0.55;
            hurtPlayer(corridor.damage, p.x, p.y, corridor.source);
          }
        }
        if (corridor.life <= 0) game.fireCorridor = null;
      }
    }
    const furnace = game.furnaceZone;
    if (furnace) {
      if (furnace.delay > 0) {
        furnace.delay -= dt;
      } else {
        furnace.life -= dt;
        furnace.t += dt;
        const k = clamp(furnace.t / furnace.shrink, 0, 1);
        furnace.r = lerp(furnace.fromR, furnace.toR, 1 - Math.pow(1 - k, 2));
        furnace.tickT = Math.max(0, furnace.tickT - dt);
        if (furnace.tickT <= 0 && p && p.hp > 0) {
          if (dist(p.x, p.y, furnace.x, furnace.y) > furnace.r + p.r * 0.3) {
            furnace.tickT = 0.5;
            hurtPlayer(furnace.damage, p.x, p.y, furnace.source);
          }
        }
        if (furnace.life <= 0) game.furnaceZone = null;
      }
    }
  }

  // 安全区收缩：预警结束后安全圈按曲线收紧，圈外持续施压。
  function updateArenaZone(dt) {
    const z = game.arenaZone;
    if (!z) return;
    if (z.delay > 0) {
      z.delay -= dt;
      return;
    }
    z.t += dt;
    const k = clamp(z.t / z.shrink, 0, 1);
    z.r = lerp(z.fromR, z.toR, 1 - Math.pow(1 - k, 2));
    const p = game.player;
    if (!p || p.hp <= 0) return;
    z.tickT = Math.max(0, z.tickT - dt);
    if (z.tickT <= 0 && z.damage > 0) {
      if (dist(p.x, p.y, z.x, z.y) > z.r + p.r * 0.35) {
        z.tickT = z.tick;
        hurtPlayerFrom(z);
      }
    }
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
    } else if (clsKey === 'body') {
      // 磐岳宗：土金拳套 / 山岳印
      ctx.fillStyle = alphaColor(d.color, 0.22);
      ctx.fillRect(-9, -9, 18, 18);
      ctx.fillStyle = d.deep;
      ctx.fillRect(-6, -3, 12, 7);
      ctx.fillStyle = d.robe;
      ctx.fillRect(-5, -5, 4, 4);
      ctx.fillRect(1, -5, 4, 4);
      ctx.fillStyle = d.light;
      ctx.fillRect(-4.5, -4.5, 2, 1);
      ctx.fillRect(1.5, -4.5, 2, 1);
      ctx.fillRect(-1, -8, 2, 4);
      ctx.fillStyle = alphaColor(d.light, 0.5);
      ctx.fillRect(-2, 5, 4, 1);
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
    } else if (clsKey === 'body') {
      // 磐岳宗：土金护腕拳套
      ctx.fillStyle = d.deep;
      ctx.fillRect(-7.8, -2.4, 3, 4.8);
      ctx.fillRect(4.8, -2.4, 3, 4.8);
      ctx.fillStyle = d.light;
      ctx.fillRect(-7.2, -1.8, 2, 1);
      ctx.fillRect(5.2, -1.8, 2, 1);
      ctx.fillStyle = '#e4c37a';
      ctx.fillRect(-4.4, 3.4, 8.8, 1.2);
      ctx.globalCompositeOperation = 'lighter';
      ctx.fillStyle = alphaColor(d.light, 0.14 + Math.sin(t * 3.6) * 0.05);
      ctx.fillRect(-6, -3, 12, 7);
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

  function drawInklingMob(e, t, flash, c, accent) {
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
  }

  function drawSwiftMob(e, t, flash, c, accent) {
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
  }

  function drawPaperMob(e, t, flash, c, accent) {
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
  }

  function drawStoneMob(e, t, flash, c, accent) {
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
  }

  function drawMonkMob(e, t, flash, c, accent) {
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
  }

  function drawScrollMob(e, t, flash, c, accent) {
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
  }

  function drawCenserMob(e, t, flash, c, accent) {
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
  }

  function drawLanternMob(e, t, flash, c, accent) {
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
  }

  function drawDrownedMob(e, t, flash, c, accent) {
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
      return;
    }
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

  function drawCourierMob(e, t, flash, c, accent) {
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
  }

  function drawShadowMob(e, t, flash, c, accent) {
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

  function drawSwordSpiritMob(e, t, flash, c, accent) {
    // 灵火尾
    ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = alphaColor(accent, 0.2);
    ctx.beginPath();
    ctx.moveTo(-3, 6);
    ctx.quadraticCurveTo(-8 + Math.sin(t * 6 + e.phase) * 2, 14, -2, 20);
    ctx.quadraticCurveTo(2, 14, 3, 6);
    ctx.closePath();
    ctx.fill();
    ctx.globalCompositeOperation = 'source-over';
    // 断剑
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.moveTo(0, -15);
    ctx.lineTo(3.2, -6);
    ctx.lineTo(2.2, 4);
    ctx.lineTo(-2.2, 4);
    ctx.lineTo(-3.2, -6);
    ctx.closePath();
    ctx.fill();
    // 剑脊
    ctx.fillStyle = flash ? '#fff' : '#5b8ea3';
    ctx.fillRect(-0.8, -13, 1.6, 15);
    // 断口
    ctx.fillStyle = flash ? '#fff' : '#0d1a20';
    ctx.beginPath();
    ctx.moveTo(3.2, -6);
    ctx.lineTo(1.1, -4);
    ctx.lineTo(3.2, -2);
    ctx.closePath();
    ctx.fill();
    // 护手
    ctx.fillStyle = accent;
    ctx.fillRect(-6, 3, 12, 1.8);
    // 灵眼
    ctx.fillStyle = accent;
    ctx.fillRect(-2.2, -8, 1.4, 1.4);
    ctx.fillRect(0.8, -8, 1.4, 1.4);
    // 飘带
    ctx.strokeStyle = alphaColor(accent, 0.55);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-5, 4);
    ctx.lineTo(-9, 9 + Math.sin(t * 4 + e.phase) * 2);
    ctx.moveTo(5, 4);
    ctx.lineTo(9, 9 - Math.sin(t * 4 + e.phase) * 2);
    ctx.stroke();
  }

  function drawSwordPuppetMob(e, t, flash, c, accent) {
    // 腿
    ctx.fillStyle = flash ? '#fff' : '#2b3640';
    ctx.fillRect(-6, 6, 4, 6);
    ctx.fillRect(3, 6, 4, 6);
    // 躯干重甲
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.moveTo(-8, -8);
    ctx.lineTo(8, -8);
    ctx.lineTo(10, 7);
    ctx.lineTo(-10, 7);
    ctx.closePath();
    ctx.fill();
    // 肩甲
    ctx.fillStyle = flash ? '#fff' : '#4e5f6c';
    ctx.fillRect(-12, -8, 5, 5);
    ctx.fillRect(7, -8, 5, 5);
    // 头盔
    ctx.fillStyle = flash ? '#fff' : '#2f3d48';
    ctx.fillRect(-5, -16, 10, 8);
    ctx.fillStyle = accent;
    ctx.fillRect(-3, -13, 2, 1.5);
    ctx.fillRect(1, -13, 2, 1.5);
    // 残剑
    ctx.strokeStyle = accent;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(9, 2);
    ctx.lineTo(14, -9);
    ctx.stroke();
    // 残缺剑盾
    ctx.fillStyle = flash ? '#fff' : '#24313a';
    ctx.beginPath();
    ctx.moveTo(-16, -6);
    ctx.lineTo(-9, -9);
    ctx.lineTo(-7, 4);
    ctx.lineTo(-13, 8);
    ctx.lineTo(-16, 2);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = accent;
    ctx.lineWidth = 1;
    ctx.stroke();
    // 盾上缺口
    ctx.fillStyle = flash ? '#fff' : '#0b1115';
    ctx.beginPath();
    ctx.moveTo(-14, 0);
    ctx.lineTo(-10, 1);
    ctx.lineTo(-13, 4);
    ctx.closePath();
    ctx.fill();
    // 符文
    ctx.fillStyle = accent;
    ctx.fillRect(-2, -2, 4, 1);
  }

  function drawForgeSlaveMob(e, t, flash, c, accent) {
    // 腿
    ctx.fillStyle = flash ? '#fff' : '#332c26';
    ctx.fillRect(-8, 8, 5, 5);
    ctx.fillRect(3, 8, 5, 5);
    // 宽躯干
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.moveTo(-10, -8);
    ctx.lineTo(10, -8);
    ctx.lineTo(12, 8);
    ctx.lineTo(-12, 8);
    ctx.closePath();
    ctx.fill();
    // 宽肩
    ctx.fillStyle = flash ? '#fff' : '#5a4a3c';
    ctx.fillRect(-16, -8, 7, 6);
    ctx.fillRect(9, -8, 7, 6);
    // 头
    ctx.fillStyle = flash ? '#fff' : '#4a3a2c';
    ctx.fillRect(-5, -17, 10, 8);
    ctx.fillStyle = accent;
    ctx.fillRect(-3, -14, 1.6, 1.6);
    ctx.fillRect(1.4, -14, 1.6, 1.6);
    // 铁锤
    ctx.fillStyle = flash ? '#fff' : '#2a211a';
    ctx.fillRect(11, -18, 3, 24);
    ctx.fillStyle = flash ? '#fff' : '#6b5a4a';
    ctx.fillRect(7, -24, 11, 8);
    ctx.fillStyle = accent;
    ctx.fillRect(10, -22, 5, 1.5);
    // 炉火裂纹
    ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = alphaColor(accent, 0.5);
    ctx.fillRect(-6, 0, 1, 4);
    ctx.fillRect(3, -3, 1, 5);
    ctx.fillRect(-1, 4, 4, 1);
    ctx.globalCompositeOperation = 'source-over';
  }

  function drawTombGuardMob(e, t, flash, c, accent) {
    // 长戟
    ctx.strokeStyle = flash ? '#fff' : '#6d7f8c';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(11, 12);
    ctx.lineTo(11, -20);
    ctx.stroke();
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.moveTo(11, -24);
    ctx.lineTo(15, -18);
    ctx.lineTo(11, -16);
    ctx.lineTo(7, -18);
    ctx.closePath();
    ctx.fill();
    ctx.save();
    // 冲锋前倾
    ctx.rotate(e.windT > 0 ? -0.12 : 0);
    // 腿
    ctx.fillStyle = flash ? '#fff' : '#2a333b';
    ctx.fillRect(-7, 7, 4, 6);
    ctx.fillRect(2, 7, 4, 6);
    // 重甲
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.moveTo(-8, -9);
    ctx.lineTo(8, -9);
    ctx.lineTo(9, 8);
    ctx.lineTo(-9, 8);
    ctx.closePath();
    ctx.fill();
    // 肩甲
    ctx.fillStyle = flash ? '#fff' : '#46545f';
    ctx.fillRect(-12, -9, 5, 5);
    ctx.fillRect(7, -9, 5, 5);
    // 头盔
    ctx.fillStyle = flash ? '#fff' : '#2f3b45';
    ctx.fillRect(-5, -17, 10, 8);
    // 盔缨
    ctx.fillStyle = accent;
    ctx.fillRect(-1, -21, 2, 5);
    ctx.fillRect(-3, -13, 1.5, 1.5);
    ctx.fillRect(1.5, -13, 1.5, 1.5);
    // 护心镜
    ctx.fillStyle = accent;
    ctx.fillRect(-2, -3, 4, 4);
    ctx.restore();
  }

  function drawDanPuppetMob(e, t, flash, c, accent) {
    // 小腿
    ctx.fillStyle = flash ? '#fff' : '#3b231d';
    ctx.fillRect(-7, 7, 4, 5);
    ctx.fillRect(3, 7, 4, 5);
    // 丹炉外壳
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.ellipse(0, -1, 11, 9, 0, 0, TAU);
    ctx.fill();
    // 炉盖
    ctx.fillStyle = flash ? '#fff' : '#4e2c24';
    ctx.fillRect(-9, -11, 18, 3);
    ctx.fillStyle = accent;
    ctx.fillRect(-3, -15, 6, 4);
    // 裂纹
    ctx.strokeStyle = flash ? '#fff' : '#2a1612';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-6, -6);
    ctx.lineTo(-2, 0);
    ctx.lineTo(-4, 6);
    ctx.moveTo(5, -7);
    ctx.lineTo(2, -2);
    ctx.lineTo(4, 3);
    ctx.stroke();
    // 内部火光
    ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = alphaColor(accent, 0.65);
    ctx.fillRect(-2, -6, 2, 10);
    ctx.fillRect(2, -2, 2, 6);
    ctx.globalCompositeOperation = 'source-over';
    // 炉耳
    ctx.strokeStyle = accent;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(-11, 0, 3, -1.2, 1.2);
    ctx.arc(11, 0, 3, 1.9, 4.3);
    ctx.stroke();
    // 眼
    ctx.fillStyle = accent;
    ctx.fillRect(-4, -4, 1.6, 1.6);
    ctx.fillRect(2.4, -4, 1.6, 1.6);
  }

  function drawFireLizardMob(e, t, flash, c, accent) {
    // 尾焰
    ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = alphaColor(accent, 0.35);
    ctx.beginPath();
    ctx.moveTo(-10, -2);
    ctx.quadraticCurveTo(-18, -6 + Math.sin(t * 5 + e.phase) * 2, -16, 3);
    ctx.quadraticCurveTo(-13, 0, -10, 2);
    ctx.closePath();
    ctx.fill();
    ctx.globalCompositeOperation = 'source-over';
    // 低伏身体
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.ellipse(0, 0, 11, 5, 0.06, 0, TAU);
    ctx.fill();
    // 头
    ctx.beginPath();
    ctx.moveTo(8, -4);
    ctx.lineTo(15, -2);
    ctx.lineTo(15, 2);
    ctx.lineTo(8, 3);
    ctx.closePath();
    ctx.fill();
    // 四足
    ctx.fillRect(-7, 4, 2, 5);
    ctx.fillRect(-2, 5, 2, 4);
    ctx.fillRect(4, 4, 2, 5);
    ctx.fillRect(8, 5, 2, 4);
    // 背脊火
    ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = alphaColor(accent, 0.8);
    ctx.fillRect(-6, -7, 2, 3);
    ctx.fillRect(-1, -8, 2, 4);
    ctx.fillRect(4, -7, 2, 3);
    ctx.globalCompositeOperation = 'source-over';
    // 眼
    ctx.fillStyle = accent;
    ctx.fillRect(11, -3, 1.6, 1.4);
  }

  function drawRedMistMob(e, t, flash, c, accent) {
    // 火羽扇
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI * 0.9 + i * (Math.PI * 0.8 / 4) + Math.sin(t * 1.5 + e.phase) * 0.03;
      ctx.save();
      ctx.rotate(a + Math.PI / 2);
      ctx.fillStyle = alphaColor(accent, 0.16 + i * 0.03);
      ctx.beginPath();
      ctx.moveTo(0, -10);
      ctx.lineTo(3, 2);
      ctx.lineTo(-3, 2);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
    ctx.globalCompositeOperation = 'source-over';
    // 飘带
    ctx.fillStyle = alphaColor(c, 0.7);
    ctx.beginPath();
    ctx.moveTo(-9, 0);
    ctx.quadraticCurveTo(-16, 6 + Math.sin(t * 3 + e.phase) * 2, -10, 12);
    ctx.quadraticCurveTo(-5, 7, -3, 3);
    ctx.closePath();
    ctx.fill();
    // 身体
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.moveTo(-6, -8);
    ctx.lineTo(6, -8);
    ctx.lineTo(8, 8);
    ctx.lineTo(-8, 8);
    ctx.closePath();
    ctx.fill();
    // 面具
    ctx.fillStyle = flash ? '#fff' : '#f2ded0';
    ctx.beginPath();
    ctx.ellipse(0, -11, 5, 4.5, 0, 0, TAU);
    ctx.fill();
    ctx.fillStyle = accent;
    ctx.fillRect(-2.6, -12, 1.4, 1.4);
    ctx.fillRect(1.2, -12, 1.4, 1.4);
    // 腰带
    ctx.fillStyle = accent;
    ctx.fillRect(-8, -1, 16, 1.5);
  }

  function drawAlchemyBoyMob(e, t, flash, c, accent) {
    // 腿
    ctx.fillStyle = flash ? '#fff' : '#3a2c1c';
    ctx.fillRect(-5, 7, 3, 5);
    ctx.fillRect(2, 7, 3, 5);
    // 小体型道袍
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.moveTo(-6, -7);
    ctx.lineTo(6, -7);
    ctx.lineTo(8, 8);
    ctx.lineTo(-8, 8);
    ctx.closePath();
    ctx.fill();
    // 腰带
    ctx.fillStyle = accent;
    ctx.fillRect(-6, -1, 12, 1.5);
    // 头
    ctx.fillStyle = flash ? '#fff' : '#e0cfa8';
    ctx.beginPath();
    ctx.arc(0, -13, 5, 0, TAU);
    ctx.fill();
    // 发髻
    ctx.fillStyle = flash ? '#fff' : '#2a2017';
    ctx.fillRect(-5, -19, 10, 3);
    ctx.fillRect(-1, -22, 2, 3);
    // 眼
    ctx.fillStyle = '#2a2017';
    ctx.fillRect(-2.2, -14, 1.2, 1.2);
    ctx.fillRect(1, -14, 1.2, 1.2);
    // 葫芦
    ctx.fillStyle = flash ? '#fff' : '#8a5a32';
    ctx.beginPath();
    ctx.arc(-11, 2, 3, 0, TAU);
    ctx.arc(-11, -2, 2, 0, TAU);
    ctx.fill();
    // 丹火
    ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = alphaColor(accent, 0.7);
    ctx.beginPath();
    ctx.arc(-11, -6, 2, 0, TAU);
    ctx.fill();
    ctx.fillStyle = alphaColor(accent, 0.18);
    ctx.beginPath();
    ctx.arc(-11, -6, 7, 0, TAU);
    ctx.fill();
    ctx.globalCompositeOperation = 'source-over';
    // 药丸
    ctx.fillStyle = accent;
    ctx.fillRect(6, -1, 2, 2);
  }

  function drawFallbackEnemy(e, t, flash, c, accent) {
    const r = Math.max(6, e.r || 10);
    ctx.fillStyle = flash ? '#fff' : (c || '#141d1a');
    ctx.beginPath();
    ctx.ellipse(0, -r * 0.36 + Math.sin(t * 3 + (e.phase || 0)) * 0.8, r * 0.82, r, 0, 0, TAU);
    ctx.fill();
    ctx.fillStyle = flash ? '#fff' : '#0a100e';
    ctx.fillRect(-r * 0.62, -r * 0.2, r * 1.24, 1.6);
    ctx.fillStyle = accent || '#d8c6a1';
    const eye = Math.max(1.4, r * 0.13);
    ctx.fillRect(-r * 0.4, -r * 0.62, eye, eye);
    ctx.fillRect(r * 0.18, -r * 0.62, eye, eye);
  }

  const ENEMY_RENDERERS = {
    inkling: drawInklingMob,
    swift: drawSwiftMob,
    paper: drawPaperMob,
    stone: drawStoneMob,
    monk: drawMonkMob,
    scroll: drawScrollMob,
    censer: drawCenserMob,
    lantern: drawLanternMob,
    drowned: drawDrownedMob,
    wisp: drawDrownedMob,
    courier: drawCourierMob,
    shadow: drawShadowMob,
    swordSpirit: drawSwordSpiritMob,
    swordPuppet: drawSwordPuppetMob,
    forgeSlave: drawForgeSlaveMob,
    tombGuard: drawTombGuardMob,
    danPuppet: drawDanPuppetMob,
    fireLizard: drawFireLizardMob,
    redMist: drawRedMistMob,
    alchemyBoy: drawAlchemyBoyMob
  };

  const BOSS_RENDERERS = {
    boss: drawBoss,
    boss2: drawBoss,
    boss3: drawBoss,
    boss4: drawBoss,
    boss5: drawBoss
  };

  function rendererFor(type) {
    return ENEMY_RENDERERS[type] || BOSS_RENDERERS[type] || null;
  }

  function rendererCoverage() {
    const registered = [];
    const missing = [];
    for (const type of Object.keys(ENEMY_TYPES)) {
      if (rendererFor(type)) registered.push(type);
      else missing.push(type);
    }
    return { registered, missing, fallback: true };
  }

  function drawEnemy(e, t) {
    const flash = e.hitFlash > 0;
    const c = flash ? '#f6efe3' : e.color;
    const accent = flash ? '#ffffff' : e.accent;
    if (e.mirror) {
      // 镜像：半透明、无落地阴影，与本体的金色佛光形成对照。
      ctx.save();
      ctx.globalAlpha = 0.38 + Math.sin(t * 3 + e.phase) * 0.06;
      BOSS_RENDERERS[e.artType || e.type](e, t, flash);
      ctx.restore();
      return;
    }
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
    if (e.type !== 'boss' && e.elite && e.affixes && e.affixes.includes('swift')) {
      // 疾行印：朝向身后的金色残影与拖尾。
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const p0 = game.player;
      const dir = p0 && p0.x < e.x ? 1 : -1;
      ctx.fillStyle = 'rgba(241, 213, 155, .1)';
      ctx.beginPath();
      ctx.ellipse(e.x + dir * 10, y, e.r * 0.9, e.r * 0.62, 0, 0, TAU);
      ctx.fill();
      ctx.fillStyle = 'rgba(241, 213, 155, .06)';
      ctx.beginPath();
      ctx.ellipse(e.x + dir * 19, y + 1, e.r * 0.72, e.r * 0.5, 0, 0, TAU);
      ctx.fill();
      ctx.strokeStyle = 'rgba(241, 213, 155, .32)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(e.x + dir * (e.r * 0.6), y - 2);
      ctx.lineTo(e.x + dir * (e.r * 2.1 + 4), y - 2);
      ctx.moveTo(e.x + dir * (e.r * 0.5), y + 3);
      ctx.lineTo(e.x + dir * (e.r * 1.7 + 2), y + 3);
      ctx.stroke();
      ctx.restore();
    }

    if (e.boss) {
      drawBoss(e, t, flash);
      return;
    }

    ctx.save();
    ctx.translate(Math.round(e.x), Math.round(y));
    if (e.freezeT > 0) {
      ctx.globalAlpha = 0.85;
    }

    const renderer = ENEMY_RENDERERS[e.type];
    if (renderer) {
      renderer(e, t, flash, c, accent);
    } else {
      drawFallbackEnemy(e, t, flash, c, accent);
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

    if (e.blastCharging) {
      const A = AFFIX_BY_ID.blast;
      const progress = clamp(1 - (e.blastChargeT || 0) / A.charge, 0, 1);
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.strokeStyle = 'rgba(241, 213, 155, .34)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(e.blastChargeX, e.blastChargeY, e.r + 7, 0, TAU);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(255, 238, 190, .95)';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(e.blastChargeX, e.blastChargeY, e.r + 7, -Math.PI / 2, -Math.PI / 2 + TAU * progress);
      ctx.stroke();
      ctx.strokeStyle = `rgba(241, 213, 155, ${0.5 + 0.25 * Math.sin(t * 16)})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(e.blastChargeX, e.blastChargeY, e.r + 3, 0, TAU);
      ctx.stroke();
      ctx.restore();
    }

    const w = Math.max(14, e.r * 2.2);
    const barX = e.x - w / 2;
    const barLift = (e.type === 'paper' || e.type === 'scroll') ? 19
      : e.type === 'courier' ? 30
        : e.type === 'censer' ? 18
          : e.type === 'lantern' ? 17
            : 14;
    const yb = e.y - e.r - barLift;
    if (e.hp < e.maxHp) {
      ctx.fillStyle = 'rgba(3, 7, 6, .7)';
      ctx.fillRect(barX, yb, w, 2);
      ctx.fillStyle = e.elite ? '#e7c078' : '#c45c49';
      ctx.fillRect(barX, yb, w * clamp(e.hp / e.maxHp, 0, 1), 2);
    }
    if (e.elite && e.affixes && e.affixes.length) {
      const n = Math.min(2, e.affixes.length);
      const size = 13;
      const gap = 2;
      const total = n * size + (n - 1) * gap;
      let bx = e.x - total / 2;
      const by = yb - size - 3;
      ctx.save();
      ctx.font = AFFIX_FONT;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (let i = 0; i < n; i++) {
        const A = AFFIX_BY_ID[e.affixes[i]];
        if (!A) { bx += size + gap; continue; }
        ctx.fillStyle = 'rgba(8, 10, 8, .82)';
        ctx.fillRect(bx, by, size, size);
        ctx.strokeStyle = 'rgba(241, 213, 155, .85)';
        ctx.lineWidth = 1;
        ctx.strokeRect(bx + 0.5, by + 0.5, size - 1, size - 1);
        ctx.fillStyle = A.color;
        ctx.fillText(A.glyph, bx + size / 2, by + size / 2 + 0.6);
        bx += size + gap;
      }
      ctx.restore();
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
    if (!e.mirror) drawShadow(0, 23, 30, 8, 0.45);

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
    // 阶段读条：雷环数量随阶段递增，让「打到第几阶段」一眼可读。
    const arcs = 3 + phase;
    for (let i = 0; i < arcs; i++) {
      const k = (t * 0.4 + i / arcs) % 1;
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
    // 阶段读条：丹炉周围漂浮的火种随阶段增多。
    const motes = 3 + phase;
    for (let i = 0; i < motes; i++) {
      const a = t * 0.5 + i * TAU / motes;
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
      if (f.delay > 0) continue;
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

  function drawRubble() {
    for (const r of game.rubble) {
      const k = clamp(r.life / r.maxLife, 0, 1);
      ctx.save();
      ctx.globalAlpha = 0.5 + 0.5 * k;
      ctx.fillStyle = 'rgba(8, 6, 4, 0.4)';
      ctx.beginPath();
      ctx.ellipse(r.x, r.y + r.r * 0.55, r.r * 0.95, r.r * 0.42, 0, 0, TAU);
      ctx.fill();
      ctx.fillStyle = '#3c2e23';
      ctx.beginPath();
      ctx.arc(r.x, r.y, r.r, 0, TAU);
      ctx.fill();
      ctx.fillStyle = '#5a4634';
      ctx.beginPath();
      ctx.arc(r.x - r.r * 0.2, r.y - r.r * 0.2, r.r * 0.7, 0, TAU);
      ctx.fill();
      ctx.strokeStyle = 'rgba(201, 160, 106, 0.45)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(r.x, r.y, r.r * 0.9, r.seed, r.seed + 1.8);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(r.x, r.y, r.r * 0.8, r.seed + 2.6, r.seed + 3.7);
      ctx.stroke();
      if (r.rolling) {
        const a = Math.atan2(r.vy, r.vx);
        ctx.strokeStyle = 'rgba(201, 160, 106, 0.35)';
        ctx.beginPath();
        ctx.moveTo(r.x - Math.cos(a) * (r.r + 2), r.y - Math.sin(a) * (r.r + 2));
        ctx.lineTo(r.x - Math.cos(a) * (r.r + 9), r.y - Math.sin(a) * (r.r + 9));
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  // 剑阵：预警画成虚线圆与落剑刻线；落剑后是一圈旋转、向内收拢的剑刃，留两道缝隙。
  function drawSwordRings(t, warningsOnly) {
    for (const ring of game.swordRings) {
      const isWarning = ring.delay > 0;
      if (warningsOnly && !isWarning) continue;
      if (!warningsOnly && isWarning) continue;
      const color = ring.color || '#bfe6f2';
      ctx.save();
      if (ring.delay > 0) {
        // 预警阶段统一使用伤害红；亮青只留给剑阵启动后的剑光。
        const warn = TELEGRAPH.damage;
        const k = 1 - ring.delay / ring.maxDelay;
        ctx.globalCompositeOperation = 'lighter';
        ctx.strokeStyle = alphaColor(warn, 0.18 + k * 0.3);
        ctx.lineWidth = 1.4;
        ctx.setLineDash([5, 6]);
        ctx.beginPath();
        ctx.arc(ring.x, ring.y, ring.r, 0, TAU);
        ctx.stroke();
        ctx.setLineDash([]);
        for (let i = 0; i < ring.swords; i++) {
          const a = ring.rot + (i / ring.swords) * TAU;
          if (angleGap(a, ring.rot) < ring.gapHalf ||
            angleGap(a, ring.rot + Math.PI) < ring.gapHalf) continue;
          const sx = ring.x + Math.cos(a) * ring.r;
          const sy = ring.y + Math.sin(a) * ring.r;
          ctx.strokeStyle = alphaColor(warn, 0.28 + k * 0.5);
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(sx, sy - 9);
          ctx.lineTo(sx, sy + 3);
          ctx.stroke();
        }
        ctx.restore();
        continue;
      }
      ctx.globalCompositeOperation = 'lighter';
      const flash = ring.slam > 0 ? ring.slam / 0.24 : 0;
      const pulse = 0.35 + 0.2 * Math.sin(t * 8 + ring.rot);
      ctx.strokeStyle = alphaColor(color, 0.06 + pulse * 0.12);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(ring.x, ring.y, ring.r, 0, TAU);
      ctx.stroke();
      for (let i = 0; i < ring.swords; i++) {
        const a = ring.rot + (i / ring.swords) * TAU;
        if (angleGap(a, ring.rot) < ring.gapHalf ||
          angleGap(a, ring.rot + Math.PI) < ring.gapHalf) continue;
        const sx = ring.x + Math.cos(a) * ring.r;
        const sy = ring.y + Math.sin(a) * ring.r;
        ctx.save();
        ctx.translate(sx, sy);
        ctx.rotate(a + Math.PI / 2);
        ctx.fillStyle = alphaColor(color, 0.1 + flash * 0.5);
        ctx.beginPath();
        ctx.arc(0, 0, 4, 0, TAU);
        ctx.fill();
        ctx.fillStyle = alphaColor(color, Math.min(1, pulse + flash * 0.6));
        ctx.beginPath();
        ctx.moveTo(0, -12);
        ctx.lineTo(2.4, 4);
        ctx.lineTo(0, 8);
        ctx.lineTo(-2.4, 4);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = alphaColor('#ffffff', 0.25 + flash * 0.4);
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, -10);
        ctx.lineTo(0, 4);
        ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
    }
  }

  // 地火火焰：在网格点上铺跳动的火苗，安全区内的点跳过。
  function drawFireFlames(t, insideSafe, color) {
    const step = 34;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (let x = ARENA.l + 14; x < ARENA.r - 10; x += step) {
      for (let y = ARENA.t + 12; y < ARENA.b - 8; y += step) {
        const jx = x + Math.sin(t * 3.1 + y * 0.06) * 4;
        const jy = y + Math.cos(t * 2.7 + x * 0.05) * 4;
        if (insideSafe(jx, jy)) continue;
        const flick = 0.6 + 0.4 * Math.sin(t * 9 + x * 0.6 + y * 0.4);
        ctx.fillStyle = alphaColor(color || '#e38b58', 0.28 + flick * 0.3);
        ctx.beginPath();
        ctx.ellipse(jx, jy, 7, 5, 0, 0, TAU);
        ctx.fill();
        ctx.fillStyle = alphaColor('#ffd27a', 0.2 + flick * 0.3);
        ctx.beginPath();
        ctx.ellipse(jx, jy - 4 - flick * 3, 3.2, 7 + flick * 3, 0, 0, TAU);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  // 地火走廊：亮出会横移的安全走廊，走廊外铺满火焰。
  function drawFireCorridor(t, warningsOnly) {
    const c = game.fireCorridor;
    if (!c) return;
    const nx = -Math.sin(c.angle);
    const ny = Math.cos(c.angle);
    const cx = c.x + nx * c.offset;
    const cy = c.y + ny * c.offset;
    const len = 360;
    const active = c.delay <= 0;
    if (warningsOnly === active) return;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(c.angle);
    ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = alphaColor(active ? '#ffe6b8' : TELEGRAPH.zone, 0.1);
    ctx.fillRect(-len / 2, -c.width / 2, len, c.width);
    ctx.strokeStyle = alphaColor(active ? '#ffcf8a' : TELEGRAPH.zone, active ? 0.5 : 0.75);
    ctx.lineWidth = 1.4;
    ctx.setLineDash(active ? [] : [6, 5]);
    ctx.beginPath();
    ctx.moveTo(-len / 2, -c.width / 2);
    ctx.lineTo(len / 2, -c.width / 2);
    ctx.moveTo(-len / 2, c.width / 2);
    ctx.lineTo(len / 2, c.width / 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
    if (active) {
      drawFireFlames(t, (x, y) => {
        const lat = (x - c.x) * nx + (y - c.y) * ny;
        return Math.abs(lat - c.offset) <= c.width / 2;
      }, c.color);
    }
  }

  // 丹炉爆发：中心安全圈之外全是火海，安全圈持续收缩。
  function drawFurnaceZone(t, warningsOnly) {
    const z = game.furnaceZone;
    if (!z) return;
    const active = z.delay <= 0;
    if (warningsOnly === active) return;
    if (active) {
      drawFireFlames(t, (x, y) => dist(x, y, z.x, z.y) <= z.r + 2, z.color);
    }
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.strokeStyle = alphaColor(active ? '#ffcf8a' : TELEGRAPH.zone, active ? 0.7 : 0.7);
    ctx.lineWidth = 2;
    ctx.setLineDash(active ? [] : [7, 6]);
    ctx.beginPath();
    ctx.arc(z.x, z.y, z.r, 0, TAU);
    ctx.stroke();
    ctx.setLineDash([]);
    if (active) {
      ctx.fillStyle = alphaColor('#ffcf8a', 0.08 + 0.04 * Math.sin(t * 6));
      ctx.beginPath();
      ctx.arc(z.x, z.y, z.r, 0, TAU);
      ctx.fill();
    }
    ctx.restore();
  }

  // 安全区边界：脉冲圆环 + 环绕电弧，圈内为可站立区域。
  function drawArenaZone(t, warningsOnly) {
    const z = game.arenaZone;
    if (!z) return;
    if (warningsOnly) return;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = alphaColor(z.color, 0.05);
    ctx.beginPath();
    ctx.arc(z.x, z.y, z.r, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = alphaColor(z.color, 0.5 + 0.22 * Math.sin(t * 7));
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(z.x, z.y, z.r, 0, TAU);
    ctx.stroke();
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * TAU + t * 0.4;
      const r0 = z.r + 3;
      const r1 = r0 + 7 + Math.sin(t * 13 + i) * 4;
      ctx.strokeStyle = alphaColor('#d9c7ff', 0.32);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(z.x + Math.cos(a) * r0, z.y + Math.sin(a) * r0);
      ctx.lineTo(z.x + Math.cos(a + 0.05) * r1, z.y + Math.sin(a + 0.05) * r1);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawFireZones(t, warningsOnly) {
    drawFireCorridor(t, warningsOnly);
    drawFurnaceZone(t, warningsOnly);
    drawArenaZone(t, warningsOnly);
  }

  function drawHazards(t) {
    for (const h of game.hazards) {
      if (h.shape === 'line' && h.delay > 0) {
        const k = 1 - h.delay / h.maxDelay;
        const dx = h.x2 - h.x1;
        const dy = h.y2 - h.y1;
        const len = Math.hypot(dx, dy);
        ctx.save();
        ctx.translate(h.x1, h.y1);
        ctx.rotate(Math.atan2(dy, dx));
        ctx.globalCompositeOperation = 'lighter';
        ctx.fillStyle = alphaColor(h.color, 0.06 + k * 0.12);
        ctx.fillRect(0, -h.w / 2, len, h.w);
        ctx.strokeStyle = alphaColor(h.color, 0.3 + k * 0.4);
        ctx.lineWidth = 1.5;
        ctx.setLineDash([4, 4]);
        ctx.strokeRect(0, -h.w / 2, len, h.w);
        ctx.setLineDash([]);
        ctx.restore();
        continue;
      }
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
        if (h.kind === 'rock') {
          // 落石本体：从高处砸向预警圈。
          ctx.globalCompositeOperation = 'source-over';
          const fall = 1 - k;
          const ry = h.y - fall * 110;
          const rr = 8 + fall * 4;
          ctx.fillStyle = '#2f241b';
          ctx.beginPath();
          ctx.arc(h.x, ry, rr, 0, TAU);
          ctx.fill();
          ctx.fillStyle = '#5a4634';
          ctx.beginPath();
          ctx.arc(h.x - 2, ry - 2, rr * 0.5, 0, TAU);
          ctx.fill();
        }
        if (h.kind === 'lightning') {
          // 雷劫柱：预警圈上方劈落的折线雷光。
          ctx.strokeStyle = alphaColor(h.color || '#b79be9', 0.45 + k * 0.45);
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          let lx = h.x;
          let ly = h.y - h.r - 38;
          ctx.moveTo(lx, ly);
          for (let i = 1; i <= 4; i++) {
            lx = h.x + (i % 2 ? 5 : -5);
            ly += 9;
            ctx.lineTo(lx, ly);
          }
          ctx.stroke();
        }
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
    const lite = qualityLite();
    for (let i = 0; i < game.particles.length; i++) {
      if (lite && (i & 1)) continue;
      const p = game.particles[i];
      const a = clamp(p.life / p.maxLife, 0, 1);
      ctx.globalCompositeOperation = (p.glow && !lite) ? 'lighter' : 'source-over';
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

  function drawEffects(telegraphOnly) {
    const lite = qualityLite();
    for (const e of game.effects) {
      // 落点预警单独在粒子之后绘制，避免被任何特效遮挡。
      if (!!telegraphOnly !== (e.type === 'target')) continue;
      if (lite && !telegraphOnly && (e.type === 'ring' || e.type === 'nova' || e.type === 'frostburst')) continue;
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
    if (motionReduced()) return;
    const lite = qualityLite();
    for (let i = 0; i < game.weather.length; i++) {
      if (lite && (i & 1)) continue;
      const w = game.weather[i];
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
    if (qualityLite()) return;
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
    const t = motionReduced() ? 0 : game.visualTime;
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
  // 目标锁定：金色四角框呼吸开合，绘制在粒子层之上、预警层之下。
  function drawLockReticle(t) {
    const p = game.player;
    const e = game.lockedTarget;
    if (!e || !p || !lockTargetValid(e, p)) return;
    const r = e.r + 7 + Math.sin(t * 4) * 1.2;
    const arm = Math.max(4, r * 0.36);
    const l = e.x - r;
    const rt = e.x + r;
    const top = e.y - r;
    const bot = e.y + r;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.strokeStyle = 'rgba(241, 213, 155, .9)';
    ctx.lineWidth = 1.7;
    ctx.beginPath();
    ctx.moveTo(l + arm, top); ctx.lineTo(l, top); ctx.lineTo(l, top + arm);
    ctx.moveTo(rt - arm, top); ctx.lineTo(rt, top); ctx.lineTo(rt, top + arm);
    ctx.moveTo(l, bot - arm); ctx.lineTo(l, bot); ctx.lineTo(l + arm, bot);
    ctx.moveTo(rt, bot - arm); ctx.lineTo(rt, bot); ctx.lineTo(rt - arm, bot);
    ctx.stroke();
    ctx.restore();
  }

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
      drawRubble();
      drawSwordRings(game.visualTime, false);
      drawFireZones(game.visualTime, false);
      drawOrbs(game.visualTime);
      for (const e of game.enemies) {
        if (!e.dead) drawEnemy(e, game.visualTime);
      }
      drawPlayer();
      drawProjectiles();
      drawEnemyBullets();
      drawEffects(false);
      drawParticles();
      drawLockReticle(game.visualTime);
      // 预警永远是最高信息层：粒子与装饰特效不得遮挡任何招式提示。
      drawSwordRings(game.visualTime, true);
      drawFireZones(game.visualTime, true);
      drawEffects(true);
      drawHazards(game.visualTime);
      drawTexts();
      drawWeather();
      ctx.restore();
    }

    if (game.flash > 0 && flashActive()) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = Math.min(0.32, game.flash * 0.6);
      ctx.fillStyle = game.flashColor;
      ctx.fillRect(0, 0, W, H);
      ctx.restore();
    }

    // subtle low-health rim
    if (game.player && game.player.hp > 0 && game.player.hp / game.player.maxHp < 0.28 && game.state === 'playing') {
      const a = motionReduced() ? 0.08 : 0.08 + Math.sin(game.visualTime * 4) * 0.035;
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
  bindGuardedClick(dom.startBtn, () => { if (game.state === 'title') startRun(); });
  bindGuardedClick(dom.starterChangeBtn, () => { if (game.state === 'title') openStarterChange(); });
  dom.classGrid.querySelectorAll('.class-card').forEach((card) => {
    bindGuardedClick(card, () => { if (game.state === 'title') selectClass(card.dataset.class); });
  });
  if (dom.muteBtn) dom.muteBtn.addEventListener('click', () => toggleMute());
  if (dom.pauseMuteBtn) dom.pauseMuteBtn.addEventListener('click', () => toggleMute());
  if (dom.pauseDamageBtn) dom.pauseDamageBtn.addEventListener('click', () => toggleDamageNumbers());
  if (dom.settingsDamageBtn) bindGuardedClick(dom.settingsDamageBtn, () => toggleDamageNumbers());
  if (dom.openSettingsBtn) bindGuardedClick(dom.openSettingsBtn, openSettingsModal);
  if (dom.pauseSettingsBtn) bindGuardedClick(dom.pauseSettingsBtn, openSettingsModal);
  if (dom.settingsCloseBtn) bindGuardedClick(dom.settingsCloseBtn, closeSettingsModal);
  if (dom.settingsScreen) {
    dom.settingsScreen.addEventListener('click', (e) => {
      if (e.target === dom.settingsScreen) closeSettingsModal();
    });
  }
  if (dom.settingsQualityStandard) bindGuardedClick(dom.settingsQualityStandard, () => setDisplayPref('quality', 'standard'));
  if (dom.settingsQualityLite) bindGuardedClick(dom.settingsQualityLite, () => setDisplayPref('quality', 'lite'));
  if (dom.settingsMotionBtn) bindGuardedClick(dom.settingsMotionBtn, () => toggleDisplayPref('reduceMotion'));
  if (dom.settingsShakeBtn) bindGuardedClick(dom.settingsShakeBtn, () => toggleDisplayPref('screenShake'));
  if (dom.settingsFlashBtn) bindGuardedClick(dom.settingsFlashBtn, () => toggleDisplayPref('screenFlash'));
  if (dom.settingsHitstopBtn) bindGuardedClick(dom.settingsHitstopBtn, () => toggleDisplayPref('hitstop'));
  if (dom.settingsResetBtn) bindGuardedClick(dom.settingsResetBtn, () => resetDisplayPrefs());
  if (dom.settingsMuteBtn) bindGuardedClick(dom.settingsMuteBtn, () => toggleMute());
  if (dom.settingsVolume) {
    const onSettingsVolume = (e) => {
      AudioFX.setVolume(e.target.value);
      syncAudioUI();
    };
    dom.settingsVolume.addEventListener('input', onSettingsVolume);
    dom.settingsVolume.addEventListener('change', onSettingsVolume);
  }
  if (dom.openGuideBtn) bindGuardedClick(dom.openGuideBtn, openGuideModal);
  if (dom.pauseGuideBtn) bindGuardedClick(dom.pauseGuideBtn, openGuideModal);
  if (dom.guideCloseBtn) bindGuardedClick(dom.guideCloseBtn, closeGuideModal);
  if (dom.guideScreen) {
    dom.guideScreen.addEventListener('click', (e) => {
      if (e.target === dom.guideScreen) closeGuideModal();
    });
  }
  if (dom.guideResetTipsBtn) bindGuardedClick(dom.guideResetTipsBtn, () => {
    resetTips();
    if (dom.guideNote) dom.guideNote.textContent = '已重置新手提示，将在下一次情境出现。';
  });
  if (dom.guideSkipTipsBtn) bindGuardedClick(dom.guideSkipTipsBtn, () => {
    tipsForce = false;
    skipAllTips();
    if (dom.guideNote) dom.guideNote.textContent = '已跳过全部新手提示，可随时在此重新开启。';
  });
  if (dom.tipOkBtn) bindGuardedClick(dom.tipOkBtn, dismissTip);
  if (dom.tipSkipBtn) bindGuardedClick(dom.tipSkipBtn, () => { tipsForce = false; skipAllTips(); });
  if (dom.volumeSlider) {
    const onVolumeChange = (e) => {
      AudioFX.setVolume(e.target.value);
      syncAudioUI();
    };
    dom.volumeSlider.addEventListener('input', onVolumeChange);
    dom.volumeSlider.addEventListener('change', onVolumeChange);
  }
  $('resume-btn').addEventListener('click', resumeGame);
  $('restart-pause-btn').addEventListener('click', confirmRestartFromPause);
  $('home-pause-btn').addEventListener('click', confirmGoHomeFromPause);
  $('again-btn').addEventListener('click', restartRun);
  $('home-btn').addEventListener('click', goHome);
  dom.endRecap.addEventListener('toggle', () => {
    const recap = dom.endRecap;
    if (!recap.open || recap.hidden) return;
    // 横屏展开时尽量让三击一起可见；放不下时从首条开始读。
    recap.scrollIntoView({ block: recap.offsetHeight > recap.parentElement.clientHeight ? 'start' : 'nearest' });
  });
  if (dom.endDaojiBtn) dom.endDaojiBtn.addEventListener('click', toggleEndDaoji);
  if (dom.rerollBtn) bindChoiceClick(dom.rerollBtn, rerollChoices);
  bindModalTabs(dom.levelupTabs, dom.levelupBody, () => syncDaojiHeight(dom.daojiLevelup, dom.upgradeGrid));
  bindModalTabs(dom.interludeTabs, dom.interludeBody, () => syncDaojiHeight(dom.daojiInterlude, dom.interludeGrid));
  if (dom.resetSave) dom.resetSave.addEventListener('click', resetSave);
  if (dom.openUnlockBtn) dom.openUnlockBtn.addEventListener('click', openUnlockModal);
  if (dom.unlockCloseBtn) dom.unlockCloseBtn.addEventListener('click', closeUnlockModal);
  if (dom.unlockScreen) {
    dom.unlockScreen.addEventListener('click', (e) => {
      if (e.target === dom.unlockScreen) closeUnlockModal();
    });
  }
  if (dom.openRecordBtn) bindGuardedClick(dom.openRecordBtn, () => openRecordModal('history'));
  if (dom.recordCloseBtn) bindGuardedClick(dom.recordCloseBtn, closeRecordModal);
  if (dom.recordScreen) {
    dom.recordScreen.addEventListener('click', (e) => {
      if (e.target === dom.recordScreen) closeRecordModal();
    });
  }
  if (dom.recordTabs) {
    dom.recordTabs.querySelectorAll('.modal-tab').forEach((btn) => {
      bindGuardedClick(btn, () => {
        renderRecordModal(btn.dataset.tab);
        if (dom.recordBody) dom.recordBody.scrollTop = 0;
      });
    });
  }
  if (dom.resumeCheckpointBtn) bindGuardedClick(dom.resumeCheckpointBtn, () => {
    if (game.state === 'title') resumeCheckpoint();
  });
  if (dom.seedInput) {
    dom.seedInput.addEventListener('input', () => {
      dom.seedInput.classList.remove('is-invalid');
      if (dom.seedMsg) dom.seedMsg.textContent = '';
    });
  }
  if (dom.endSeedCopy) bindGuardedClick(dom.endSeedCopy, () => {
    if (!game.runSeed && !game.seedFixed) return;
    copyTextToClipboard(fmtSeed(game.runSeed)).then((ok) => {
      if (dom.endSeedNote) dom.endSeedNote.textContent = ok ? '已复制' : '复制失败，请手动抄录';
    });
  });
  if (dom.starterBackBtn) dom.starterBackBtn.addEventListener('click', goHome);
  if (dom.confirmOkBtn) dom.confirmOkBtn.addEventListener('click', () => closeConfirmDialog(true));
  if (dom.confirmCancelBtn) dom.confirmCancelBtn.addEventListener('click', () => closeConfirmDialog(false));
  if (dom.confirmScreen) {
    dom.confirmScreen.addEventListener('click', (e) => {
      if (e.target === dom.confirmScreen) closeConfirmDialog(false);
    });
  }
  function bindSkillTrigger(el, handler) {
    if (!el) return;
    let suppressClick = false;
    let suppressTimer = 0;
    const scheduleClearSuppress = () => {
      clearTimeout(suppressTimer);
      suppressTimer = setTimeout(() => { suppressClick = false; }, 80);
    };
    el.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'touch') setTouchMode(true);
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      e.preventDefault();
      e.stopPropagation();
      clearTimeout(suppressTimer);
      suppressClick = true;
      el.classList.add('is-pressed');
      handler();
    });
    const endPress = () => {
      el.classList.remove('is-pressed');
      if (suppressClick) scheduleClearSuppress();
    };
    el.addEventListener('pointerup', endPress);
    el.addEventListener('pointercancel', endPress);
    el.addEventListener('pointerleave', () => el.classList.remove('is-pressed'));
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      if (suppressClick) {
        clearTimeout(suppressTimer);
        suppressClick = false;
        return;
      }
      handler();
    });
    el.addEventListener('keydown', (e) => {
      if (e.code === 'Enter' || e.code === 'Space') {
        e.preventDefault();
        e.stopPropagation();
        handler();
      }
    });
  }

  bindSkillTrigger(dom.dashChip, tryDash);
  bindSkillTrigger(dom.artChip, trySkill);

  if (dom.pauseBtn) {
    dom.pauseBtn.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'touch') setTouchMode(true);
      e.stopPropagation();
    });
    dom.pauseBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      pauseGame();
    });
  }

  if (dom.relicBar) {
    dom.relicBar.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'touch') setTouchMode(true);
      if (e.target && e.target.closest && e.target.closest('.relic-slot.filled')) {
        e.stopPropagation();
      }
    });
    dom.relicBar.addEventListener('pointerover', (e) => {
      if (e.pointerType === 'touch' || relicPopoverPinned) return;
      const slot = e.target && e.target.closest ? e.target.closest('.relic-slot.filled[data-relic-id]') : null;
      if (slot) openRelicPopover(slot.dataset.relicId, slot, { pinned: false });
    });
    dom.relicBar.addEventListener('pointerleave', () => {
      if (relicPopoverPinned) return;
      if (document.activeElement && dom.relicBar.contains(document.activeElement)) return;
      closeRelicPopover();
    });
    dom.relicBar.addEventListener('focusin', (e) => {
      if (relicPopoverPinned) return;
      const slot = e.target && e.target.closest ? e.target.closest('.relic-slot.filled[data-relic-id]') : null;
      if (slot) openRelicPopover(slot.dataset.relicId, slot, { pinned: false });
    });
    dom.relicBar.addEventListener('focusout', (e) => {
      if (relicPopoverPinned) return;
      if (!e.relatedTarget || !dom.relicBar.contains(e.relatedTarget)) closeRelicPopover();
    });
    dom.relicBar.addEventListener('click', (e) => {
      const slot = e.target && e.target.closest ? e.target.closest('.relic-slot.filled[data-relic-id]') : null;
      if (!slot) return;
      e.stopPropagation();
      const id = slot.dataset.relicId;
      if (relicPopoverPinned && activeRelicId === id) {
        closeRelicPopover();
        if (typeof slot.blur === 'function') slot.blur();
      } else {
        openRelicPopover(id, slot, { pinned: true });
      }
    });
  }

  if (dom.relicPopover) {
    dom.relicPopover.addEventListener('pointerdown', (e) => e.stopPropagation());
    dom.relicPopover.addEventListener('click', (e) => e.stopPropagation());
  }

  if (dom.hud) {
    dom.hud.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'touch') setTouchMode(true);
      if (game.state !== 'playing' || isConfirmOpen() || joystick.active) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      if (isInteractiveHudTarget(e.target)) return;
      if (!canSpawnJoystickAt(e.clientX, e.clientY)) return;
      e.preventDefault();
      const rect = getHudRect();
      joystick.active = true;
      joystick.pointerId = e.pointerId != null ? e.pointerId : 0;
      joystick.originX = e.clientX - rect.left;
      joystick.originY = e.clientY - rect.top;
      joystick.dx = 0;
      joystick.dy = 0;
      joystick.x = 0;
      joystick.y = 0;
      updateJoystickVisual();
      try {
        if (dom.hud.setPointerCapture && e.pointerId != null) dom.hud.setPointerCapture(e.pointerId);
      } catch (_) { /* ignore synthetic pointer errors */ }
    });
  }

  window.addEventListener('pointermove', (e) => {
    const pid = e.pointerId != null ? e.pointerId : 0;
    if (!joystick.active || pid !== joystick.pointerId) return;
    if (game.state !== 'playing') { resetJoystick(); return; }
    e.preventDefault();
    updateJoystickFromClient(e.clientX, e.clientY);
  }, { passive: false });

  function handleJoystickPointerEnd(e) {
    const pid = e.pointerId != null ? e.pointerId : 0;
    if (!joystick.active || pid !== joystick.pointerId) return;
    try {
      if (dom.hud && dom.hud.releasePointerCapture && e.pointerId != null) dom.hud.releasePointerCapture(e.pointerId);
    } catch (_) { /* ignore synthetic pointer errors */ }
    resetJoystick();
  }
  window.addEventListener('pointerup', handleJoystickPointerEnd);
  window.addEventListener('pointercancel', handleJoystickPointerEnd);
  window.addEventListener('pointerdown', handleLockTapDown);
  window.addEventListener('pointermove', handleLockTapMove);
  window.addEventListener('pointerup', handleLockTapUp);
  window.addEventListener('pointercancel', handleLockTapCancel);

  if (coarsePointerMq && coarsePointerMq.addEventListener) {
    coarsePointerMq.addEventListener('change', (e) => setTouchMode(e.matches));
  }

  window.addEventListener('resize', () => {
    syncViewportMode();
    if (activeRelicId && dom.relicBar) {
      const anchor = dom.relicBar.querySelector(`.relic-slot.filled[data-relic-id="${activeRelicId}"]`);
      positionRelicPopover(anchor);
    }
  });

  function handleOutsideRelicDismiss(e) {
    if (!activeRelicId) return;
    const t = e.target;
    if (t && typeof t.closest === 'function' && t.closest('.relic-slot.filled, #relic-popover')) return;
    closeRelicPopover();
  }

  window.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'touch') setTouchMode(true);
    handleOutsideRelicDismiss(e);
    AudioFX.init();
  }, true);

  window.addEventListener('click', handleOutsideRelicDismiss);

  BACKGROUND = makeBackground();
  buildWeather();
  selectClass(CLASS_DATA[pathPref.cls] ? pathPref.cls : 'sword');
  renderMetaUI();
  syncAudioUI();
  syncUiPrefsUI();
  applyDisplayPrefsDom();
  if (systemReducedMq) {
    const onSystemReducedChange = () => applyDisplayPrefsDom();
    if (systemReducedMq.addEventListener) systemReducedMq.addEventListener('change', onSystemReducedChange);
    else if (systemReducedMq.addListener) systemReducedMq.addListener(onSystemReducedChange);
  }
  game.state = 'title';
  syncViewportMode();
  screenStack.setBase('title', { restoreFocus: false });

  const missingRenderers = rendererCoverage().missing;
  if (missingRenderers.length) {
    console.warn('[ink-rogue] 以下妖物类型缺少专属绘制器，将使用兜底形貌：' + missingRenderers.join(', '));
  }

  // Probe seam: deterministic, side-effect-light entry points for effect verification.
  // Tests build a clean player, apply a source, and read back plain stat values.
  function applyBoonStacks(u, times = 1, opts = {}) {
    const p = game.player;
    if (!p || !u) return 0;
    let applied = 0;
    for (let i = 0; i < Math.max(0, times | 0); i++) {
      if ((p.taken[u.id] || 0) >= u.max) break;
      applyUpgradeEffect(u, opts);
      applied++;
    }
    return applied;
  }

  function collectUpgradeKeys() {
    const keys = new Set();
    for (const u of UPGRADES) {
      for (const tier of u.tiers) {
        for (const key of tier.keys || []) keys.add(key);
      }
    }
    return [...keys];
  }

  function collectUpgradeFlags() {
    const flags = new Set();
    for (const u of UPGRADES) {
      for (const tier of u.tiers) {
        for (const flag of tier.flags || []) flags.add(flag);
      }
    }
    return [...flags];
  }

  function buildFlagSchema() {
    const out = {};
    for (const flag of collectUpgradeFlags()) out[flag] = flagSpecOf(flag);
    return out;
  }

  function trialStateSnapshot() {
    const p = game.player;
    const chapter = CHAPTERS[game.chapterIndex] || CHAPTERS[0];
    const diff = currentDifficulty();
    const mech = mechanicsFor(diff);
    const trial = chapter.trial;
    const brief = (e) => {
      if (!e) return null;
      return {
        type: e.type || null,
        name: e.name || null,
        x: +e.x.toFixed(2),
        y: +e.y.toFixed(2),
        hp: +Math.max(0, e.hp).toFixed(2),
        maxHp: +Math.max(0, e.maxHp).toFixed(2),
        elite: !!e.elite,
        boss: !!e.boss,
        mirror: !!e.mirror
      };
    };
    const lockedValid = !!(p && game.lockedTarget && lockTargetValid(game.lockedTarget, p));
    const autoT = p && game.state === 'playing' ? attackTarget() : null;
    const smartT = p ? selectSmartTarget(p) : null;
    const elites = [];
    for (const e of game.enemies) {
      if (e.dead || !e.elite || e.boss) continue;
      elites.push({
        type: e.type,
        name: e.name,
        x: +e.x.toFixed(2),
        y: +e.y.toFixed(2),
        hp: +Math.max(0, e.hp).toFixed(2),
        maxHp: +Math.max(0, e.maxHp).toFixed(2),
        tideLead: e === game.tideLead,
        role: enemyRoleOf(e),
        affixes: (e.affixes || []).slice(),
        affixNames: (e.affixes || []).map((id) => (AFFIX_BY_ID[id] ? AFFIX_BY_ID[id].name : id)),
        blast: {
          charging: !!e.blastCharging,
          chargeT: +Math.max(0, e.blastChargeT || 0).toFixed(3),
          cooldown: +(e.blastCd || 0).toFixed(3)
        }
      });
    }
    const boss = game.boss && !game.boss.dead ? game.boss : null;
    const baseAt = BOSS_COMBAT.softRageBaseAt * (Number.isFinite(mech.softRageAtMult) ? mech.softRageAtMult : 1);
    const respiteDur = respiteDuration();
    return {
      chapterIndex: game.chapterIndex,
      chapter: { key: chapter.key, name: chapter.name, numeral: chapter.numeral },
      difficulty: {
        id: diff.id,
        name: diff.name,
        mechanics: {
          affixBonus: mech.affixBonus,
          respiteMult: mech.respiteMult,
          poiseRateMult: mech.poiseRateMult,
          softRageAtMult: mech.softRageAtMult
        }
      },
      trial: {
        tideName: trial.tideName,
        eliteType: trial.eliteType,
        tidePool: trial.tidePool.slice(),
        respite: trial.respite,
        eliteAffix: { regular: trial.eliteAffix.regular, tideLead: trial.eliteAffix.tideLead },
        affixOrder: trial.affixOrder.slice(),
        respiteDuration: +respiteDur.toFixed(2)
      },
      respite: {
        active: game.state === 'playing' && game.respiteT > 0 && !game.bossSpawned && !game.boss,
        remaining: +Math.max(0, game.respiteT).toFixed(2),
        total: +Math.max(0, game.respiteTotal).toFixed(2),
        duration: +respiteDur.toFixed(2)
      },
      tide: {
        active: !!(game.tideLead && !game.tideLead.dead),
        leadType: game.tideLeadType,
        leadAlive: !!(game.tideLead && !game.tideLead.dead),
        leadName: game.tideLead ? game.tideLead.name : null,
        leadAffixes: game.tideLead ? (game.tideLead.affixes || []).slice() : []
      },
      elites,
      targeting: {
        lockedTarget: lockedValid ? brief(game.lockedTarget) : null,
        autoTarget: brief(autoT),
        smartTarget: brief(smartT),
        lockValid: lockedValid
      },
      boss: boss ? {
        type: boss.type,
        name: boss.name,
        hp: +Math.max(0, boss.hp).toFixed(2),
        maxHp: +Math.max(0, boss.maxHp).toFixed(2),
        phase: boss.bossPhase || 1,
        enraged: !!boss.enraged,
        poise: +Math.max(0, boss.poise || 0).toFixed(2),
        poiseMax: boss.poiseMax || BOSS_COMBAT.poiseMax,
        staggerT: +Math.max(0, boss.staggerT || 0).toFixed(3),
        staggering: (boss.staggerT || 0) > 0,
        fightTime: +Math.max(0, boss.bossFightT || 0).toFixed(3),
        softRage: boss.softRage || 0,
        softRageWarned: !!boss.softRageWarned,
        softRageAt: +baseAt.toFixed(3),
        softRageNextAt: boss.softRageNextAt != null ? +Number(boss.softRageNextAt).toFixed(3) : null,
        nextSoftRageAt: boss.softRageNextAt != null ? +Number(boss.softRageNextAt).toFixed(3) : null
      } : null,
      bossCombat: {
        poiseMax: BOSS_COMBAT.poiseMax,
        minionCap: BOSS_COMBAT.minionCap,
        minionKillPoise: BOSS_COMBAT.minionKillPoise,
        controlStunRate: BOSS_COMBAT.controlStunRate,
        controlSlowRate: BOSS_COMBAT.controlSlowRate,
        staggerDuration: BOSS_COMBAT.staggerDuration,
        staggerDamageMult: BOSS_COMBAT.staggerDamageMult,
        softRageBaseAt: BOSS_COMBAT.softRageBaseAt,
        softRageWarnLead: BOSS_COMBAT.softRageWarnLead,
        softRageStep: BOSS_COMBAT.softRageStep,
        softRageMax: BOSS_COMBAT.softRageMax,
        softRageCooldownPerStack: BOSS_COMBAT.softRageCooldownPerStack,
        softRageCooldownFloor: BOSS_COMBAT.softRageCooldownFloor
      },
      affixes: AFFIXES.map((a) => ({ ...a })),
      targetingConfig: { ...TARGETING },
      roles: { support: ENEMY_ROLES.support.slice(), ranged: ENEMY_ROLES.ranged.slice(), charger: ENEMY_ROLES.charger.slice() }
    };
  }

  const probe = {
    trialState() {
      return trialStateSnapshot();
    },
    newPlayer(classId = 'sword') {
      if (!CLASS_DATA[classId]) throw new Error(`probe.newPlayer: 未知职业 ${classId}`);
      clearWorldState();
      game.cls = classId;
      game.player = makePlayer(classId);
      game.level = 1;
      game.time = 0;
      game.xp = 0;
      game.xpNext = BALANCE.xp.firstNext;
      game.kills = 0;
      game.state = 'title';
      return probe.snapshot();
    },
    applySource(sourceId, times = 1) {
      const p = game.player;
      if (!p) throw new Error('probe.applySource: 先调用 probe.newPlayer');
      const u = UPGRADES.find((x) => x.id === sourceId);
      if (u) return applyBoonStacks(u, times, { quiet: true });
      const relic = RELICS.find((x) => x.id === sourceId);
      if (relic) {
        let applied = 0;
        for (let i = 0; i < Math.max(0, times | 0); i++) {
          if (p.relicIds.has(relic.id)) break;
          if (p.relics.length >= 6) throw new Error('probe.applySource: 遗物栏已满');
          p.relics.push(relic.id);
          p.relicIds.add(relic.id);
          relic.apply(p);
          applied++;
        }
        return applied;
      }
      throw new Error(`probe.applySource: 未知效果源 ${sourceId}`);
    },
    schema() {
      const fx = {};
      for (const [key, spec] of Object.entries(FX_SPEC)) {
        fx[key] = { ...spec };
        if (spec.synergy) fx[key].synergy = spec.synergy.slice();
        if (spec.also) fx[key].also = spec.also.slice();
      }
      return {
        fx,
        fxImpl: Object.keys(FX),
        flags: buildFlagSchema(),
        combineRules: ['add', 'mul', 'max', 'set', 'bool']
      };
    },
    listSources() {
      return {
        upgrades: UPGRADES.map((u) => ({
          id: u.id,
          name: u.name,
          glyph: u.glyph,
          kind: u.kind,
          rarity: u.rarity,
          max: u.max,
          classes: (u.classes || []).slice(),
          requires: (u.requires || []).slice(),
          synergy: (u.synergy || []).slice(),
          exclusive: (u.exclusive || []).slice(),
          branch: u.branch || '',
          tiers: u.tiers.map((t) => ({
            desc: t.desc,
            template: t.template,
            ops: (t.ops || []).map(([key, val]) => [key, val]),
            flags: (t.flags || []).slice(),
            capstone: !!t.capstone
          }))
        })),
        relics: RELICS.map((r) => ({
          id: r.id,
          name: r.name,
          kind: r.kind,
          desc: stripTags(r.desc)
        })),
        enemyPassives: Object.entries(ENEMY_TYPES)
          .map(([id, e]) => ({
            id,
            name: e.name,
            passives: ENEMY_PASSIVE_KEYS.filter((key) => e[key] !== undefined)
          }))
          .filter((entry) => entry.passives.length > 0),
        statuses: Object.entries(STATUS_SPEC).map(([id, spec]) => ({ id, ...spec })),
        fields: Object.entries(FIELD_SPEC).map(([id, spec]) => ({ id, ...spec })),
        environments: CHAPTERS.map((chapter) => ({
          chapter: chapter.name,
          env: chapter.env,
          mechanism: ENV_SPEC[chapter.env] ? { ...ENV_SPEC[chapter.env] } : null
        }))
      };
    },
    /* 文案模板的反向校验：卡面里的每个数字都必须来自效果值标记或显式固定常量，
       同时列出「声明了数值但文案里没有数字」的定性效果，供迁移评审逐条确认。 */
    textAudit() {
      const audit = { boons: 0, tiers: 0, markers: 0, literals: 0, untouched: [], silent: [], unknownMarkers: [], numberMismatches: [] };
      for (const u of UPGRADES) {
        audit.boons++;
        const cum = {};
        for (let i = 0; i < u.tiers.length; i++) {
          const tier = u.tiers[i];
          for (const [key, val] of tier.ops || []) accumulateFx(cum, key, val);
          audit.tiers++;
          const template = tier.template;
          if (typeof template !== 'string' || !template.includes('{')) {
            audit.untouched.push({ id: u.id, tier: i + 1 });
            for (const [key, val] of tier.ops || []) {
              if (typeof val === 'number') {
                audit.silent.push({ id: u.id, tier: i + 1, key, value: val, desc: tier.desc });
              }
            }
            continue;
          }
          const expected = [];
          const referenced = new Set();
          let unknown = false;
          template.replace(/\{([^}]+)\}/g, (match, body) => {
            if (body === 'cap') return match;
            if (body[0] === '=') {
              audit.literals++;
              expected.push(body.slice(1));
              return match;
            }
            const [key, second, third] = body.split(':');
            const fromOp = second === 'op';
            const fmt = fromOp ? third : second;
            const ops = (tier.ops || []).filter(([k]) => k === key);
            if ((fromOp && !ops.length) || (!fromOp && cum[key] === undefined)) {
              audit.unknownMarkers.push({ id: u.id, tier: i + 1, marker: body });
              unknown = true;
              return match;
            }
            referenced.add(key);
            const value = fromOp
              ? ops.reduce((sum, [, v]) => sum + (typeof v === 'number' ? v : 0), 0)
              : cum[key];
            expected.push(fxNumber(value, fmt || FX_FORMAT[key] || 'num'));
            audit.markers++;
            return match;
          });
          for (const [key, val] of tier.ops || []) {
            if (typeof val === 'number' && !referenced.has(key)) {
              audit.silent.push({ id: u.id, tier: i + 1, key, value: val, desc: tier.desc });
            }
          }
          const actual = (tier.desc.match(/\d+(?:\.\d+)?s?/g) || []).sort();
          const wanted = expected.sort();
          if (!unknown && JSON.stringify(actual) !== JSON.stringify(wanted)) {
            audit.numberMismatches.push({ id: u.id, tier: i + 1, expected: wanted, actual, desc: tier.desc, template });
          }
        }
      }
      return audit;
    },
    renderDesc(template, ops = [], cum = {}) {
      return renderTierDesc(template, ops, cum);
    },
    schoolAudit() {
      const sources = UPGRADES.map((u) => ({
        id: u.id,
        name: u.name,
        requires: (u.requires || []).slice(),
        classes: (u.classes || []).slice(),
        synergy: (u.synergy || []).slice(),
        exclusive: (u.exclusive || []).slice(),
        branch: u.branch || '',
        keys: u.tiers[0] ? u.tiers[0].keys.slice() : []
      }));
      const unknown = sources.filter((s) => s.synergy.includes('unknown'));
      const inconsistent = sources.filter((s) =>
        s.requires.length !== s.classes.length || s.requires.some((c) => !s.classes.includes(c))
      );
      return { unknown, inconsistent, sources };
    },
    poolAudit(classId, branches) {
      const classBranches = [...new Set(
        UPGRADES.filter((u) => (u.requires || []).includes(classId) && u.branch).map((u) => u.branch)
      )];
      const openBranches = Array.isArray(branches) ? branches : classBranches;
      const allowed = UPGRADES.filter((u) => boonAllowedForClass(u, classId) && boonAllowedForBranch(u, openBranches));
      const ids = new Set(allowed.map((u) => u.id));
      const offClass = allowed.filter((u) => (u.requires || []).length && !u.requires.includes(classId)).map((u) => u.id);
      const exclusive = [];
      for (const u of allowed) {
        for (const other of u.exclusive || []) {
          if (ids.has(other)) exclusive.push([u.id, other]);
        }
      }
      return {
        classId,
        openBranches,
        allowed: allowed.map((u) => u.id),
        offClass,
        exclusive
      };
    },
    lint() {
      const usedKeys = collectUpgradeKeys();
      const fxImpl = Object.keys(FX);
      const unknownKeys = usedKeys.filter((key) => !FX_SPEC[key]);
      const implMissingSpec = fxImpl.filter((key) => !FX_SPEC[key]);
      const specMissingImpl = Object.keys(FX_SPEC).filter((key) => !FX[key]);
      const flagSchema = buildFlagSchema();
      const missingFlags = Object.entries(flagSchema)
        .filter(([, spec]) => spec.mode === 'missing')
        .map(([flag]) => flag);
      const deadFlags = Object.entries(flagSchema)
        .filter(([, spec]) => spec.mode === 'read' && !spec.consumer)
        .map(([flag]) => flag);
      return {
        ok: !unknownKeys.length && !implMissingSpec.length && !specMissingImpl.length && !missingFlags.length && !deadFlags.length,
        unknownKeys,
        implMissingSpec,
        specMissingImpl,
        missingFlags,
        deadFlags
      };
    },
    combinePreview(key, values = []) {
      const spec = FX_SPEC[key];
      if (!spec) throw new Error(`probe.combinePreview: 未登记效果键 ${key}`);
      const list = Array.isArray(values) ? values : [values];
      let out;
      switch (spec.combine) {
        case 'add': out = list.reduce((sum, v) => sum + v, 0); break;
        case 'mul': out = list.reduce((acc, v) => acc * (1 + (spec.invert ? -v : v)), 1); break;
        case 'max': out = list.length ? Math.max(...list) : 0; break;
        case 'set': out = list.length ? list[list.length - 1] : 0; break;
        case 'bool': out = list.some(Boolean); break;
        default: throw new Error(`probe.combinePreview: ${key} 的合并规则 ${spec.combine} 未实现`);
      }
      if (typeof spec.cap === 'number' && typeof out === 'number') out = Math.min(out, spec.cap);
      return out;
    },
    traceFlags(fn) {
      const original = game.player;
      if (!original) throw new Error('probe.traceFlags: 先调用 probe.newPlayer');
      const counts = {};
      const proxy = new Proxy(original, {
        get(target, prop, receiver) {
          if (typeof prop === 'string' && (prop.startsWith('cap') || prop === 'sampleCapstone')) {
            counts[prop] = (counts[prop] || 0) + 1;
          }
          return Reflect.get(target, prop, receiver);
        }
      });
      game.player = proxy;
      try {
        fn(proxy);
      } finally {
        game.player = original;
      }
      return counts;
    },
    pairGroups() {
      const byTarget = {};
      for (const [key, spec] of Object.entries(FX_SPEC)) {
        if (!byTarget[spec.target]) byTarget[spec.target] = [];
        byTarget[spec.target].push(key);
      }
      const adj = {};
      const link = (a, b) => {
        if (a === b || !FX_SPEC[a] || !FX_SPEC[b]) return;
        if (!adj[a]) adj[a] = new Set();
        if (!adj[b]) adj[b] = new Set();
        adj[a].add(b);
        adj[b].add(a);
      };
      for (const keys of Object.values(byTarget)) {
        for (let i = 0; i < keys.length; i++) {
          for (let j = i + 1; j < keys.length; j++) link(keys[i], keys[j]);
        }
      }
      for (const [key, spec] of Object.entries(FX_SPEC)) {
        for (const other of spec.synergy || []) link(key, other);
      }
      const out = {};
      for (const [key, set] of Object.entries(adj)) out[key] = [...set];
      return out;
    },
    daoAnomalies(player = game.player) {
      if (!player) return null;
      return daoAnomalies(player);
    },
    branchStacks(player = game.player) {
      return player ? branchStacks(player) : { 罡气: 0, 震地: 0 };
    },
    fusionStatus(player = game.player) {
      const f = FUSIONS[0];
      const p = player;
      const stacks = p ? branchStacks(p) : { 罡气: 0, 震地: 0 };
      const learnedIds = p ? learnedFusions(p).map((x) => x.id) : [];
      const visible = !!(dom.fusionOffer && !dom.fusionOffer.hidden
        && !dom.fusionOffer.classList.contains('is-hidden'));
      return {
        id: f.id,
        name: f.name,
        category: f.category,
        learned: learnedIds.includes(f.id),
        learnedIds,
        stacks,
        requirementsMet: p ? fusionRequirementsMet(p, f) : false,
        eligible: p ? fusionAvailable(p, f) : false,
        visible,
        cooldown: p ? (Number(p.fusionCd) || 0) : 0,
        cooldownMax: f.cooldown,
        skillName: fusionSkillName(p) || (p && CLASS_DATA[p.cls] ? CLASS_DATA[p.cls].skill : '')
      };
    },
    setFusionCooldown(seconds) {
      const p = game.player;
      if (!p) return 0;
      const max = FUSIONS[0].cooldown;
      const v = Math.max(0, Math.min(max, Number(seconds) || 0));
      p.fusionCd = v;
      return v;
    },
    attributionEnable(opts = {}) {
      attributionOn = true;
      attributionStrict = !!opts.strict;
      return { enabled: attributionOn, strict: attributionStrict };
    },
    attributionDisable() {
      attributionOn = false;
      attributionStrict = false;
      attributionBuffer.length = 0;
      return true;
    },
    attributionClear() {
      attributionBuffer.length = 0;
      return true;
    },
    attributionRead() {
      return attributionRead();
    },
    attributionSize() {
      return attributionBuffer.length;
    },
    attributionLimit() {
      return ATTRIBUTION_LIMIT;
    },
    damageSiteAudit(sourceText) {
      if (typeof sourceText !== 'string') throw new Error('probe.damageSiteAudit: 需要 game.js 源文本');
      const sites = [];
      const re = /damageEnemy\s*\(/g;
      let match;
      while ((match = re.exec(sourceText))) {
        const start = match.index;
        const open = sourceText.indexOf('(', start);
        let depth = 0;
        let end = open;
        for (; end < sourceText.length; end++) {
          const ch = sourceText[end];
          if (ch === '(') depth++;
          else if (ch === ')') {
            depth--;
            if (depth === 0) break;
          }
        }
        const text = sourceText.slice(start, end + 1);
        const prefix = sourceText.slice(Math.max(0, start - 24), start);
        sites.push({
          line: sourceText.slice(0, start).split('\n').length,
          isDefinition: /function\s*$/.test(prefix),
          hasType: /damageType\s*:/.test(text),
          text: text.replace(/\s+/g, ' ').slice(0, 180)
        });
      }
      const calls = sites.filter((site) => !site.isDefinition);
      return {
        total: calls.length,
        missing: calls.filter((site) => !site.hasType).map((site) => ({ line: site.line, text: site.text })),
        sites: calls
      };
    },
    recentHits() {
      return recentHits.map(hit => ({ ...hit, source: { ...hit.source } }));
    },
    displayState() {
      return {
        prefs: { ...displayPrefs },
        effective: effectiveMotion(),
        systemReducedMotion: !!(systemReducedMq && systemReducedMq.matches)
      };
    },
    tipsState() {
      return {
        seen: { ...tipsState.seen },
        skipped: !!tipsState.skipped,
        active: activeTipKey,
        force: !!tipsForce,
        veteran: isVeteranPlayer()
      };
    },
    saveState() {
      const cp = loadCheckpoint();
      return {
        version: meta.saveVersion || SAVE_VERSION,
        issue: metaLoadIssue,
        backup: readBackupInfo(),
        corruptExists: readRawStorage(SAVE_CORRUPT_KEY) != null,
        checkpoint: cp ? {
          chapterIndex: cp.chapterIndex,
          chapterName: CHAPTERS[cp.chapterIndex].name,
          cls: cp.setup.cls,
          kills: cp.kills,
          time: cp.time,
          level: cp.level,
          runSeed: cp.runSeed,
          seedFixed: cp.seedFixed,
          relics: cp.relicIds.length,
          boons: Object.keys(cp.taken).length
        } : null,
        metaSummary: {
          dao: meta.dao,
          difficulty: meta.difficulty,
          unlocks: { ...meta.unlocks },
          best: { ...meta.best },
          clears: meta.clears,
          victories: meta.victories,
          tier2Victories: meta.tier2Victories,
          historyCount: meta.history.length,
          runs: meta.stats.runs,
          achievements: earnedAchievementCount()
        }
      };
    },
    historyState() {
      return {
        history: meta.history.map((h) => ({ ...h })),
        stats: JSON.parse(JSON.stringify(meta.stats)),
        limit: HISTORY_LIMIT
      };
    },
    codexState() {
      const out = {};
      for (const { kind, ids } of CODEX_DEFS) {
        out[kind] = { seen: [...codexSeen[kind]], total: ids.size };
      }
      return out;
    },
    achievementState() {
      return {
        earned: earnedAchievementCount(),
        total: ACHIEVEMENTS.length,
        list: ACHIEVEMENTS.map((a) => ({
          id: a.id,
          name: a.name,
          desc: a.desc,
          earned: !!meta.achievements[a.id],
          at: meta.achievements[a.id] || 0
        }))
      };
    },
    runSeedState() {
      return { seed: game.runSeed || 0, fixed: !!game.seedFixed, manual: rngManualSeed };
    },
    snapshot() {
      const p = game.player;
      if (!p) return null;
      const out = {};
      for (const key of Object.keys(p)) {
        const value = p[key];
        if (typeof value === 'number' || typeof value === 'string' || typeof value === 'boolean') {
          out[key] = value;
        }
      }
      out.taken = { ...p.taken };
      out.openBranches = Array.isArray(p.openBranches) ? p.openBranches.slice() : [];
      out.relics = Array.isArray(p.relics) ? p.relics.slice() : [];
      out.relicIds = p.relicIds instanceof Set ? [...p.relicIds] : [];
      return out;
    },
    pathPref() {
      return { ...pathPref };
    },
    runPath() {
      const p = game.player;
      if (!p || !p.path) return null;
      return {
        mode: p.path.mode,
        primary: p.path.primary,
        secondary: p.path.secondary,
        open: Array.isArray(p.path.open) ? p.path.open.slice() : []
      };
    },
    classBranches(clsKey) {
      return classBranches(clsKey);
    },
    runSetup() {
      return game.runSetup ? { ...game.runSetup } : null;
    },
    rerollStatus() {
      const s = getRerollStatus();
      return { ...s, lockedId: game.lockedBoonId || null };
    },
    lockStatus() {
      const st = lockUiState();
      return {
        lockedId: game.lockedBoonId || null,
        disabled: st.disabled,
        reason: st.reason,
        left: game.player ? game.player.rerolls : 0
      };
    },
    checkBatch(batch, opts = {}) {
      return checkBatchConstraints(batch, game.player, opts);
    }
  };

  // Expose a tiny debug surface for automated screenshots / balancing.
  window.__INK__ = {
    game,
    probe,
    get meta() { return meta; },
    chapters: CHAPTERS,
    difficulties: DIFFICULTIES,
    unlocks: UNLOCKS,
    balance: BALANCE,
    arena: ARENA,
    affixes: AFFIXES,
    affixById: AFFIX_BY_ID,
    targeting: TARGETING,
    mechanicsFor,
    enemyRoles: ENEMY_ROLES,
    bossCombat: BOSS_COMBAT,
    telegraph: TELEGRAPH,
    uiPrefs: () => ({ ...uiPrefs }),
    toggleDamageNumbers,
    displayPrefs: () => ({ ...displayPrefs }),
    effectiveMotion,
    setDisplayPref,
    toggleDisplayPref,
    resetDisplayPrefs,
    openSettingsModal,
    closeSettingsModal,
    isSettingsOpen,
    openGuideModal,
    closeGuideModal,
    isGuideOpen,
    resetTips,
    skipTips: skipAllTips,
    skipAllTips,
    tipsState: () => probe.tipsState(),
    trialState: () => probe.trialState(),
    selectSmartTarget,
    keys,
    AudioFX,
    toggleMute,
    syncAudioUI,
    pauseGame,
    resumeGame,
    endRun,
    restartRun,
    goHome,
    performResetSave,
    toggleEndDaoji,
    setFramePaused: (value) => { framePaused = !!value; },
    openConfirmDialog,
    closeConfirmDialog,
    isConfirmOpen,
    openUnlockModal,
    closeUnlockModal,
    isUnlockOpen,
    openRecordModal,
    closeRecordModal,
    isRecordOpen,
    renderRecordModal,
    exportSaveText,
    importSaveText,
    restoreBackup,
    reloadSaveState,
    resumeCheckpoint,
    hasCheckpoint: () => !!loadCheckpoint(),
    runSeedState: () => ({ seed: game.runSeed || 0, fixed: !!game.seedFixed }),
    buyUnlock,
    selectDifficulty,
    renderMetaUI,
    nextUnlockHint,
    syncViewportMode,
    setTouchMode,
    isTouchMode: () => isTouchMode,
    tryDash,
    trySkill,
    updateHud,
    renderRelicBar,
    openRelicPopover,
    closeRelicPopover,
    movementVector,
    joystick: () => ({ ...joystick }),
    setJoystick: setJoystickVector,
    resetJoystick,
    relics: RELICS,
    upgrades: UPGRADES,
    fusions: FUSIONS,
    daoStats,
    daoOtherStats,
    renderDaojiPanel,
    startRun,
    selectClass,
    chooseUpgrade: chooseByIndex,
    makeUpgradeChoices,
    rerollChoices,
    toggleUpgradeLock,
    boonWeight,
    selectRunBoons,
    grantUpgrade: (id) => {
      const u = UPGRADES.find((x) => x.id === id);
      if (!u || !game.player) return false;
      const applied = applyBoonStacks(u, 1);
      if (applied) updateHud();
      return applied > 0;
    },
    previewUpgrade: (id) => {
      const u = UPGRADES.find((x) => x.id === id);
      if (!u || !game.player) return false;
      game.lockedBoonId = null;
      game.previewingBoon = true;
      dom.upgradeGrid.innerHTML = upgradeCardHtml(u, 0, { kind: 'upgrade', detailPrefix: 'preview' });
      bindUpgradeDetailToggles(dom.upgradeGrid);
      game.choices = [u];
      renderFusionOffer();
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
      screenStack.setBase('hud', { restoreFocus: false });
      startChapter(clamp(index, 0, CHAPTERS.length - 1));
    },
    grantRelic: (id) => acquireRelic(id),
    spawnEnemy,
    spawnWave,
    updateSpawner,
    enemyTypes: ENEMY_TYPES,
    rendererCoverage,
    bossDefs: BOSS_DEFS,
    bossActionLog: (limit = 20) => bossActionHistory.slice(-Math.max(1, limit)).map((entry) => ({ ...entry })),
    spawnEliteTide,
    enterInterlude,
    chooseInterlude,
    levelUp: showLevelUp,
    chooseFusion,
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
