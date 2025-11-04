export type Player = 'sente' | 'gote';

export type PieceType =
  | 'OU' | 'HI' | 'KA' | 'KI' | 'GI' | 'KE' | 'KY' | 'FU'
  | 'RY' | 'UM' | 'NG' | 'NK' | 'NY' | 'TO';

export type MovementPattern =
  | 'king' | 'rook' | 'bishop' | 'gold' | 'silver'
  | 'knight' | 'lance' | 'pawn' | 'dragon' | 'horse';

export interface PieceDefinition {
  name: string;
  symbol: string;
  movementPattern: MovementPattern;
  promotion?: PieceType;
  isPromoted?: boolean;
}

export interface Piece {
  type: PieceType;
  owner: Player;
}

export interface Position {
  row: number;
  col: number;
}

export interface Move {
  row: number;
  col: number;
}

export interface MoveRecord {
  turn: Player;
  piece: PieceType;
  from: Position | null;
  to: Position;
  isDrop: boolean;
  promotion: boolean;
  capturedPiece: PieceType | null;
}

export interface GameState {
  turn: Player;
  selectedCell: Position | null;
  selectedPiece: { type: PieceType; owner: Player } | null;
  validMoves: Move[];
  board: (Piece | null)[][];
  capturedPieces: {
    sente: Record<PieceType, number>;
    gote: Record<PieceType, number>;
  };
  moveHistory: MoveRecord[];
  pendingPromotion: Position | null;
}

export interface PromotionDialogProps {
  isOpen: boolean;
  onPromote: (shouldPromote: boolean) => void;
}