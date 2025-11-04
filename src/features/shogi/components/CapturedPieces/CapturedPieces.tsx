import React from 'react';
import type { Player, PieceType } from '../../types';
import { CapturedPiece } from '../CapturedPiece';
import styles from './CapturedPieces.module.css';

interface CapturedPiecesProps {
  player: Player;
  capturedPieces: Record<PieceType, number>;
  onPieceClick: (player: Player, pieceType: PieceType) => void;
}

export const CapturedPieces: React.FC<CapturedPiecesProps> = ({
  player,
  capturedPieces,
  onPieceClick
}) => {
  const title = player === 'sente' ? '先手の持ち駒' : '後手の持ち駒';

  return (
    <div className={styles.capturedPieces}>
      <h3>{title}</h3>
      <div className={styles.piecesContainer}>
        {Object.entries(capturedPieces).map(([pieceType, count]) => {
          if (count > 0) {
            return (
              <CapturedPiece
                key={pieceType}
                pieceType={pieceType as PieceType}
                count={count}
                player={player}
                onClick={onPieceClick}
              />
            );
          }
          return null;
        })}
      </div>
    </div>
  );
};