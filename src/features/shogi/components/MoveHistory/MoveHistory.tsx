import React, { useEffect, useRef } from 'react';
import type { MoveRecord } from '../../types';
import { PIECES, COORDINATE_NAMES } from '../../../../Config';
import styles from './MoveHistory.module.css';

interface MoveHistoryProps {
  moveHistory: MoveRecord[];
}

export const MoveHistory: React.FC<MoveHistoryProps> = ({ moveHistory }) => {
  const moveListRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (moveListRef.current) {
      moveListRef.current.scrollTop = moveListRef.current.scrollHeight;
    }
  }, [moveHistory]);

  const formatMove = (move: MoveRecord, index: number): string => {
    const moveNumber = Math.floor(index / 2) + 1;
    const playerPrefix = move.turn === 'sente' ? '☗' : '☖';
    const pieceName = PIECES[move.piece].name;
    const toCoord = COORDINATE_NAMES.cols[move.to.col] + COORDINATE_NAMES.rows[move.to.row];

    let moveText: string;
    if (move.isDrop) {
      moveText = `${toCoord}${pieceName}打`;
    } else {
      moveText = `${toCoord}${pieceName}`;
      if (move.promotion) {
        moveText += '成';
      }
    }

    return `${moveNumber}. ${playerPrefix}${moveText}`;
  };

  return (
    <div className={styles.moveHistory}>
      <h3>棋譜</h3>
      <div ref={moveListRef} className={styles.moveList}>
        {moveHistory.map((move, index) => (
          <div key={index} className={styles.moveItem}>
            {formatMove(move, index)}
          </div>
        ))}
      </div>
    </div>
  );
};