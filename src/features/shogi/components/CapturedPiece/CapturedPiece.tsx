import React from 'react';
import type { Player, PieceType } from '../../types';
import { PIECES } from '../../../../Config';
import styles from './CapturedPiece.module.css';

interface CapturedPieceProps {
  pieceType: PieceType;
  count: number;
  player: Player;
  onClick: (player: Player, pieceType: PieceType) => void;
}

export const CapturedPiece: React.FC<CapturedPieceProps> = ({
  pieceType,
  count,
  player,
  onClick
}) => {
  const handleClick = () => {
    onClick(player, pieceType);
  };

  const pieceClasses = [
    styles.capturedPiece,
    styles[player]
  ].join(' ');

  return (
    <div className={pieceClasses} onClick={handleClick}>
      {PIECES[pieceType].symbol}
      {count > 1 && (
        <div className={styles.capturedCount}>
          {count}
        </div>
      )}
    </div>
  );
};