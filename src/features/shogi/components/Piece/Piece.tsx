import React from 'react';
import type { Piece } from '../../types';
import { PIECES } from '../../../../Config';
import styles from './Piece.module.css';

interface PieceProps {
  piece: Piece;
}

export const PieceComponent: React.FC<PieceProps> = ({ piece }) => {
  const pieceClasses = [
    styles.piece,
    styles[piece.owner]
  ].join(' ');

  return (
    <div className={pieceClasses}>
      {PIECES[piece.type].symbol}
    </div>
  );
};