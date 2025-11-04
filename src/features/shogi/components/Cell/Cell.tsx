import React from 'react';
import type { Piece } from '../../types';
import { PieceComponent } from '../Piece';
import styles from './Cell.module.css';

interface CellProps {
  piece: Piece | null;
  row: number;
  col: number;
  isSelected?: boolean;
  isValidMove?: boolean;
  onClick: (row: number, col: number) => void;
}

export const Cell: React.FC<CellProps> = ({
  piece,
  row,
  col,
  isSelected = false,
  isValidMove = false,
  onClick
}) => {
  const handleClick = () => {
    onClick(row, col);
  };

  const cellClasses = [
    styles.cell,
    isSelected && styles.selected,
    isValidMove && styles.validMove
  ].filter(Boolean).join(' ');

  return (
    <div className={cellClasses} onClick={handleClick}>
      {piece && <PieceComponent piece={piece} />}
    </div>
  );
};