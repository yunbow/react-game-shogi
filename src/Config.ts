import type { PieceDefinition, PieceType } from './features/shogi/types';

export const BOARD_SIZE = 9;

export const PIECES: Record<PieceType, PieceDefinition> = {
  OU: { name: '王', symbol: '玉', movementPattern: 'king' },
  HI: { name: '飛', symbol: '飛', movementPattern: 'rook', promotion: 'RY' },
  KA: { name: '角', symbol: '角', movementPattern: 'bishop', promotion: 'UM' },
  KI: { name: '金', symbol: '金', movementPattern: 'gold' },
  GI: { name: '銀', symbol: '銀', movementPattern: 'silver', promotion: 'NG' },
  KE: { name: '桂', symbol: '桂', movementPattern: 'knight', promotion: 'NK' },
  KY: { name: '香', symbol: '香', movementPattern: 'lance', promotion: 'NY' },
  FU: { name: '歩', symbol: '歩', movementPattern: 'pawn', promotion: 'TO' },
  RY: { name: '龍', symbol: '龍', movementPattern: 'dragon', isPromoted: true },
  UM: { name: '馬', symbol: '馬', movementPattern: 'horse', isPromoted: true },
  NG: { name: '全', symbol: '全', movementPattern: 'gold', isPromoted: true },
  NK: { name: '圭', symbol: '圭', movementPattern: 'gold', isPromoted: true },
  NY: { name: '杏', symbol: '杏', movementPattern: 'gold', isPromoted: true },
  TO: { name: 'と', symbol: 'と', movementPattern: 'gold', isPromoted: true }
} as const;

export const COORDINATE_NAMES = {
  cols: ['９', '８', '７', '６', '５', '４', '３', '２', '１'],
  rows: ['一', '二', '三', '四', '五', '六', '七', '八', '九']
} as const;