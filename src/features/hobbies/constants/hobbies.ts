export type Category = 'physical' | 'intellectual' | 'artistic';

export type Hobby = {
  id: number;
  name: string;
  category: Category;
  description: string;
  thumbnail: string;
};

export type CategoryMeta = {
  label: string;
  description: string;
};

export const CATEGORY_META: Record<Category, CategoryMeta> = {
  physical: {
    label: '운동형 취미',
    description: '몸을 움직이며 활력을 되찾을 수 있는 활동들입니다.',
  },
  intellectual: {
    label: '지능형 취미',
    description: '당신의 지적 호기심을 채워줄 활동들입니다.',
  },
  artistic: {
    label: '예술형 취미',
    description: '창의력과 감성을 자유롭게 표현할 수 있는 활동들입니다.',
  },
};

export const HOBBIES: Hobby[] = [
  // 운동형 (Physical)
  { id: 1, name: '조깅/러닝', category: 'physical', description: '언제 어디서나 시작할 수 있는 유산소 운동', thumbnail: '/thumbnails/running.jpg' },
  { id: 2, name: '요가', category: 'physical', description: '몸과 마음의 균형을 잡아주는 정적 운동', thumbnail: '/thumbnails/yoga.jpg' },
  { id: 3, name: '수영', category: 'physical', description: '전신 근육을 고루 사용하는 저충격 운동', thumbnail: '/thumbnails/swimming.jpg' },
  { id: 4, name: '자전거', category: 'physical', description: '자연 속을 달리며 즐기는 라이딩', thumbnail: '/thumbnails/cycling.jpg' },
  { id: 5, name: '클라이밍', category: 'physical', description: '전신의 힘과 집중력을 키우는 스포츠', thumbnail: '/thumbnails/climbing.jpg' },
  { id: 6, name: '댄스', category: 'physical', description: '음악에 맞춰 몸으로 감정을 표현하는 예술', thumbnail: '/thumbnails/dance.jpg' },

  // 지능형 (Intellectual)
  { id: 7, name: '독서', category: 'intellectual', description: '다양한 세계와 지식을 탐험하는 시간', thumbnail: '/thumbnails/reading.jpg' },
  { id: 8, name: '퍼즐', category: 'intellectual', description: '집중력과 공간 지각 능력을 키우는 활동', thumbnail: '/thumbnails/puzzle.jpg' },
  { id: 9, name: '체스', category: 'intellectual', description: '전략적 사고와 판단력을 키우는 게임', thumbnail: '/thumbnails/chess.jpg' },
  { id: 10, name: '프로그래밍', category: 'intellectual', description: '아이디어를 코드로 실현하는 창조적 활동', thumbnail: '/thumbnails/programming.jpg' },
  { id: 11, name: '외국어 학습', category: 'intellectual', description: '새로운 언어로 세계를 넓히는 경험', thumbnail: '/thumbnails/foreign_language_learning.jpg' },
  { id: 12, name: '사진 촬영', category: 'intellectual', description: '일상의 순간을 예술로 기록하는 취미', thumbnail: '/thumbnails/photography.jpg' },

  // 예술형 (Artistic)
  { id: 13, name: '그림 그리기', category: 'artistic', description: '색과 선으로 자신을 표현하는 예술', thumbnail: '/thumbnails/drawing.jpg' },
  { id: 14, name: '악기 연주', category: 'artistic', description: '음악으로 감정을 표현하고 소통하는 시간', thumbnail: '/thumbnails/instrument_playing.jpg' },
  { id: 15, name: '요리', category: 'artistic', description: '재료를 다듬어 맛있는 작품을 만드는 창작', thumbnail: '/thumbnails/cooking.jpg' },
  { id: 16, name: '서예', category: 'artistic', description: '붓과 먹으로 마음을 다스리는 전통 예술', thumbnail: '/thumbnails/calligraphy.jpg' },
  { id: 17, name: '도자기 만들기', category: 'artistic', description: '흙으로 빚는 나만의 작품', thumbnail: '/thumbnails/pottery.jpg' },
  { id: 18, name: '정원 가꾸기', category: 'artistic', description: '식물과 교감하며 자연을 느끼는 취미', thumbnail: '/thumbnails/gardening.jpg' },
];

export const CATEGORY_LABEL: Record<Category, string> = {
  physical: '운동형',
  intellectual: '지능형',
  artistic: '예술형',
};
