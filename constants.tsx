
import { ArtStyle, CharacterConcept } from './types';

export const ART_STYLES: ArtStyle[] = [
  {
    id: 'ghibli',
    name: '지브리 감성 (Ghibli Studio)',
    description: '따뜻한 수채화 풍의 평화롭고 향수를 자극하는 스타일',
    promptSnippet: 'Studio Ghibli style, hand-drawn watercolor aesthetic, soft lighting, nostalgic atmosphere, whimsical and cozy vibes, Hayao Miyazaki inspired.',
    imageUrl: 'https://picsum.photos/seed/ghibli/400/300'
  },
  {
    id: 'cyberpunk',
    name: '사이버펑크 네온 (Cyberpunk)',
    description: '화려한 네온 사인과 미래적인 차가운 분위기의 스타일',
    promptSnippet: 'Cyberpunk aesthetic, neon lighting, futuristic city vibes, high contrast, vibrant colors, bioluminescent accents, digital art style.',
    imageUrl: 'https://picsum.photos/seed/cyberpunk/400/300'
  },
  {
    id: 'pixar',
    name: '3D 애니메이션 (Pixar Style)',
    description: '풍부한 표정과 생동감 넘치는 고퀄리티 3D 렌더링 스타일',
    promptSnippet: '3D Pixar style, high-quality render, Disney animation aesthetic, expressive eyes, soft textures, professional lighting, octane render, 4k resolution.',
    imageUrl: 'https://picsum.photos/seed/pixar/400/300'
  },
  {
    id: 'classic-manhwa',
    name: '웹툰/만화 스타일 (Manhwa)',
    description: '세련된 선과 강렬한 명암 대비가 돋보이는 K-웹툰 스타일',
    promptSnippet: 'Modern Manhwa webtoon style, crisp clean lines, dynamic shading, cel-shaded, vibrant and polished look, manhwa character design.',
    imageUrl: 'https://picsum.photos/seed/manhwa/400/300'
  },
  {
    id: 'pixel-art',
    name: '레트로 픽셀 (Pixel Art)',
    description: '16비트 고전 게임의 향수가 느껴지는 도트 스타일',
    promptSnippet: 'Retro 16-bit pixel art, video game sprite aesthetic, vibrant color palette, nostalgic gaming look, isometric perspective details.',
    imageUrl: 'https://picsum.photos/seed/pixel/400/300'
  },
  {
    id: 'oil-painting',
    name: '클래식 유화 (Oil Painting)',
    description: '웅장하고 묵직한 질감이 느껴지는 정통 판타지 화풍',
    promptSnippet: 'Classical oil painting, thick brushstrokes, dramatic chiaroscuro lighting, epic fantasy atmosphere, canvas texture, museum quality masterpiece.',
    imageUrl: 'https://picsum.photos/seed/oil/400/300'
  }
];

export const CHARACTER_CONCEPTS: CharacterConcept[] = [
  {
    id: 'magic-academy',
    name: '마법 학교 학생',
    description: '신비로운 지팡이와 교복을 입은 마법 꿈나무',
    promptSnippet: 'A student at a magical academy, wearing a sophisticated wizard uniform, holding a glowing wand, floating books, mystical atmosphere.',
    icon: 'fa-wand-magic-sparkles'
  },
  {
    id: 'space-explorer',
    name: '우주 개척자',
    description: '하이테크 장비와 우주복을 입은 탐험가',
    promptSnippet: 'A futuristic space explorer, wearing a sleek high-tech spacesuit, futuristic helmet, exploring a strange alien planet, cosmic backdrop.',
    icon: 'fa-user-astronaut'
  },
  {
    id: 'urban-vigilante',
    name: '도시의 수호자',
    description: '화려한 스트릿 패션과 마스크를 쓴 도시형 영웅',
    promptSnippet: 'An urban vigilante, wearing stylish techwear and a unique mask, standing on a rainy city rooftop at night, mysterious aura.',
    icon: 'fa-mask'
  },
  {
    id: 'forest-spirit',
    name: '숲의 정령',
    description: '자연과 하나가 된 신비로운 존재',
    promptSnippet: 'A mystical forest spirit, intertwined with flowers and vines, ethereal glowing skin, butterfly wings, enchanted forest background.',
    icon: 'fa-leaf'
  },
  {
    id: 'steampunk-inventor',
    name: '스팀펑크 발명가',
    description: '톱니바퀴와 고글로 무장한 기계 천재',
    promptSnippet: 'A steampunk inventor, wearing brass goggles and leather gear, surrounded by gears and steam-powered gadgets, Victorian industrial aesthetic.',
    icon: 'fa-gears'
  },
  {
    id: 'mythical-hero',
    name: '전설의 용사',
    description: '강력한 갑옷과 망토를 두른 영웅',
    promptSnippet: 'A legendary mythical hero, wearing ornate golden armor, flowing cape, holding a shining sword of light, epic battlefield setting.',
    icon: 'fa-shield-halved'
  }
];
