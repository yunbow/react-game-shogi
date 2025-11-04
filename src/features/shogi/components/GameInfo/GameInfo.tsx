import React from 'react';
import type { Player } from '../../types';
import { Button } from '../../../../components/Button';
import styles from './GameInfo.module.css';

interface GameInfoProps {
  currentTurn: Player;
  onReset: () => void;
}

export const GameInfo: React.FC<GameInfoProps> = ({
  currentTurn,
  onReset
}) => {
  const turnText = currentTurn === 'sente' ? '先手' : '後手';

  return (
    <div className={styles.gameInfo}>
      <div className={styles.turnInfo}>
        手番: {turnText}
      </div>
      <Button onClick={onReset}>
        対局開始
      </Button>
    </div>
  );
};