import React from 'react';
import { useShogiGame } from '../useShogiGame';
import { GameInfo } from '../components/GameInfo';
import { Board } from '../components/Board';
import { CapturedPieces } from '../components/CapturedPieces';
import { MoveHistory } from '../components/MoveHistory';
import { PromotionDialog } from '../components/PromotionDialog';
import styles from './ShogiGame.module.css';

export const ShogiGame: React.FC = () => {
  const {
    gameState,
    handleCellClick,
    handleCapturedPieceClick,
    handlePromotion,
    resetGame
  } = useShogiGame();

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>将棋ゲーム</h1>

      <GameInfo
        currentTurn={gameState.turn}
        onReset={resetGame}
      />

      <div className={styles.gameArea}>
        <CapturedPieces
          player="gote"
          capturedPieces={gameState.capturedPieces.gote}
          onPieceClick={handleCapturedPieceClick}
        />

        <Board
          board={gameState.board}
          selectedCell={gameState.selectedCell}
          validMoves={gameState.validMoves}
          onCellClick={handleCellClick}
        />

        <CapturedPieces
          player="sente"
          capturedPieces={gameState.capturedPieces.sente}
          onPieceClick={handleCapturedPieceClick}
        />
      </div>

      <div className={styles.gameControls}>
        <MoveHistory moveHistory={gameState.moveHistory} />
      </div>

      <PromotionDialog
        isOpen={gameState.pendingPromotion !== null}
        onPromote={handlePromotion}
      />
    </div>
  );
};