import { ReactNode } from 'react';

export interface ColoringTemplate {
  id: string;
  name: string;
  fact: string;
  regions: { id: string; d: string; defaultFill?: string }[];
  outlines?: ReactNode; // decorative non-fillable strokes rendered on top
  viewBox?: string;
}

// Simple SVG templates. Each region is a fillable path (click to color).
// Outlines are stroked on top so the drawing keeps its identity.

export const coloringTemplates: ColoringTemplate[] = [
  {
    id: 'mosque',
    name: 'مسجد',
    fact: 'المسجد بيت الله، فيه نصلي ونتعلم ونذكر الله.',
    viewBox: '0 0 400 400',
    regions: [
      // sky
      { id: 'sky', d: 'M0 0 H400 V260 H0 Z' },
      // ground
      { id: 'ground', d: 'M0 320 H400 V400 H0 Z' },
      // main dome
      { id: 'dome', d: 'M140 180 Q200 80 260 180 Z' },
      // dome finial stick
      { id: 'finial', d: 'M197 90 h6 v-20 h-6 z' },
      // crescent circle
      { id: 'crescent', d: 'M200 55 a12 12 0 1 1 -0.1 0 z' },
      // main building
      { id: 'building', d: 'M120 180 H280 V320 H120 Z' },
      // door
      { id: 'door', d: 'M180 240 Q200 220 220 240 V320 H180 Z' },
      // left minaret
      { id: 'minaretL', d: 'M70 140 h30 v180 h-30 z' },
      { id: 'minaretLTop', d: 'M65 140 Q85 100 105 140 Z' },
      // right minaret
      { id: 'minaretR', d: 'M300 140 h30 v180 h-30 z' },
      { id: 'minaretRTop', d: 'M295 140 Q315 100 335 140 Z' },
      // windows
      { id: 'winL', d: 'M140 210 q10 -20 20 0 v25 h-20 z' },
      { id: 'winR', d: 'M240 210 q10 -20 20 0 v25 h-20 z' },
      // sun
      { id: 'sun', d: 'M60 70 a24 24 0 1 1 -0.1 0 z' },
    ],
  },
  {
    id: 'lantern',
    name: 'فانوس رمضان',
    fact: 'فانوس رمضان يذكرنا بفرحة الشهر الكريم.',
    viewBox: '0 0 300 400',
    regions: [
      { id: 'bg', d: 'M0 0 H300 V400 H0 Z' },
      { id: 'top', d: 'M120 40 h60 v20 h-60 z' },
      { id: 'ring', d: 'M140 20 h20 v20 h-20 z' },
      { id: 'cap', d: 'M100 60 L200 60 L180 100 L120 100 Z' },
      { id: 'body', d: 'M90 100 L210 100 L230 260 L70 260 Z' },
      { id: 'panelL', d: 'M110 120 L145 120 L150 240 L100 240 Z' },
      { id: 'panelR', d: 'M155 120 L190 120 L200 240 L150 240 Z' },
      { id: 'flame', d: 'M150 150 q-15 20 0 45 q15 -25 0 -45 z' },
      { id: 'base', d: 'M80 260 H220 L200 300 H100 Z' },
      { id: 'tassel', d: 'M145 300 h10 v40 h-10 z' },
    ],
  },
  {
    id: 'crescent',
    name: 'هلال ونجمة',
    fact: 'الهلال والنجمة رمزان يُذكِّراننا بجمال ليالي رمضان.',
    viewBox: '0 0 400 400',
    regions: [
      { id: 'sky', d: 'M0 0 H400 V400 H0 Z' },
      // crescent = big circle minus offset circle (using evenodd on two subpaths)
      {
        id: 'moon',
        d: 'M200 80 a120 120 0 1 0 0 240 a120 120 0 1 0 0 -240 z M230 80 a120 120 0 1 1 0 240 a120 120 0 1 1 0 -240 z',
      },
      { id: 'star', d: 'M310 180 l14 40 h42 l-34 26 l13 42 l-35 -26 l-35 26 l13 -42 l-34 -26 h42 z' },
      { id: 'cloudL', d: 'M40 320 q30 -40 70 -20 q20 -30 60 -10 q30 -10 50 20 z' },
      { id: 'cloudR', d: 'M230 350 q30 -30 60 -10 q20 -20 50 0 q30 -5 40 20 z' },
    ],
  },
  {
    id: 'quran',
    name: 'مصحف',
    fact: 'القرآن الكريم كلام الله، نقرؤه ونعمل به.',
    viewBox: '0 0 400 400',
    regions: [
      { id: 'bg', d: 'M0 0 H400 V400 H0 Z' },
      { id: 'stand', d: 'M60 320 L340 320 L300 360 L100 360 Z' },
      { id: 'cover', d: 'M70 130 L200 100 L330 130 L330 320 L200 300 L70 320 Z' },
      { id: 'pageL', d: 'M85 150 L200 125 L200 295 L85 315 Z' },
      { id: 'pageR', d: 'M200 125 L315 150 L315 315 L200 295 Z' },
      { id: 'spine', d: 'M196 100 h8 v200 h-8 z' },
      { id: 'ornament', d: 'M170 180 h60 v40 h-60 z' },
    ],
  },
  {
    id: 'kaaba',
    name: 'الكعبة',
    fact: 'الكعبة قبلة المسلمين نتوجه إليها في صلاتنا.',
    viewBox: '0 0 400 400',
    regions: [
      { id: 'sky', d: 'M0 0 H400 V300 H0 Z' },
      { id: 'floor', d: 'M0 300 H400 V400 H0 Z' },
      { id: 'kaaba', d: 'M140 140 H260 V320 H140 Z' },
      { id: 'belt', d: 'M140 200 H260 V230 H140 Z' },
      { id: 'door', d: 'M215 230 H245 V315 H215 Z' },
      { id: 'roof', d: 'M135 135 H265 V150 H135 Z' },
      { id: 'star1', d: 'M80 60 l4 10 l10 2 l-8 7 l3 10 l-9 -6 l-9 6 l3 -10 l-8 -7 l10 -2 z' },
      { id: 'star2', d: 'M320 90 l4 10 l10 2 l-8 7 l3 10 l-9 -6 l-9 6 l3 -10 l-8 -7 l10 -2 z' },
    ],
  },
  {
    id: 'pillars',
    name: 'أركان الإسلام',
    fact: 'أركان الإسلام خمسة: الشهادتان، الصلاة، الزكاة، الصوم، والحج.',
    viewBox: '0 0 500 320',
    regions: [
      { id: 'bg', d: 'M0 0 H500 V320 H0 Z' },
      { id: 'base', d: 'M30 260 H470 V285 H30 Z' },
      { id: 'roof', d: 'M20 130 L250 60 L480 130 Z' },
      // 5 pillars
      { id: 'p1', d: 'M60 140 H110 V260 H60 Z' },
      { id: 'p2', d: 'M140 140 H190 V260 H140 Z' },
      { id: 'p3', d: 'M225 140 H275 V260 H225 Z' },
      { id: 'p4', d: 'M310 140 H360 V260 H310 Z' },
      { id: 'p5', d: 'M390 140 H440 V260 H390 Z' },
    ],
  },
  {
    id: 'prayer-rug',
    name: 'سجادة الصلاة',
    fact: 'نصلي على سجادة نظيفة متوجهين إلى القبلة.',
    viewBox: '0 0 300 400',
    regions: [
      { id: 'bg', d: 'M0 0 H300 V400 H0 Z' },
      { id: 'border', d: 'M40 40 H260 V380 H40 Z' },
      { id: 'inner', d: 'M60 60 H240 V360 H60 Z' },
      { id: 'arch', d: 'M80 220 Q150 80 220 220 V340 H80 Z' },
      { id: 'lamp', d: 'M140 140 h20 v30 h-20 z' },
      { id: 'lampGlow', d: 'M130 170 q20 20 40 0 v20 h-40 z' },
      { id: 'tasselL', d: 'M60 380 h30 v14 h-30 z' },
      { id: 'tasselR', d: 'M210 380 h30 v14 h-30 z' },
    ],
  },
];
