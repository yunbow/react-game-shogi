import React from 'react';
import type { Piece, Position, Move } from '../../types';
import { Cell } from '../Cell';
import { COORDINATE_NAMES, BOARD_SIZE } from '../../../../Config';
import styles from './Board.module.css';

interface BoardProps {
  board: (Piece | null)[][];
  selectedCell: Position | null;
  validMoves: Move[];
  onCellClick: (row: number, col: number) => void;
}

export const Board: React.FC<BoardProps> = ({
  board,
  selectedCell,
  validMoves,
  onCellClick
}) => {
  const isSelected = (row: number, col: number): boolean => {
    return selectedCell?.row === row && selectedCell?.col === col;
  };

  const isValidMove = (row: number, col: number): boolean => {
    return validMoves.some(move => move.row === row && move.col === col);
  };

  return (
    <div className={styles.boardContainer}>
      <div className={`${styles.boardCoordinates} ${styles.xCoordinates}`}>
        {COORDINATE_NAMES.cols.map((col, index) => (
          <div key={index}>{col}</div>
        ))}
      </div>

      <div className={styles.boardWithYCoordinates}>
        <div className={`${styles.boardCoordinates} ${styles.yCoordinates}`}>
          {COORDINATE_NAMES.rows.map((row, index) => (
            <div key={index}>{row}</div>
          ))}
        </div>

        <div className={styles.board}>
          {Array.from({ length: BOARD_SIZE }, (_, row) =>
            Array.from({ length: BOARD_SIZE }, (_, col) => (
              <Cell
                key={`${row}-${col}`}
                piece={board[row][col]}
                row={row}
                col={col}
                isSelected={isSelected(row, col)}
                isValidMove={isValidMove(row, col)}
                onClick={onCellClick}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
};