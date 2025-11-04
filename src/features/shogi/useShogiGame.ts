import { useState, useCallback } from 'react';
import type { GameState, Player, PieceType, Move, MoveRecord, Piece } from './types';
import { PIECES, BOARD_SIZE } from '../../Config';

const createInitialBoard = (): (Piece | null)[][] => {
  const board: (Piece | null)[][] = Array(9).fill(null).map(() => Array(9).fill(null));

  // 後手（上側）
  board[0][0] = { type: 'KY', owner: 'gote' };
  board[0][1] = { type: 'KE', owner: 'gote' };
  board[0][2] = { type: 'GI', owner: 'gote' };
  board[0][3] = { type: 'KI', owner: 'gote' };
  board[0][4] = { type: 'OU', owner: 'gote' };
  board[0][5] = { type: 'KI', owner: 'gote' };
  board[0][6] = { type: 'GI', owner: 'gote' };
  board[0][7] = { type: 'KE', owner: 'gote' };
  board[0][8] = { type: 'KY', owner: 'gote' };
  board[1][1] = { type: 'HI', owner: 'gote' };
  board[1][7] = { type: 'KA', owner: 'gote' };
  for (let i = 0; i < 9; i++) {
    board[2][i] = { type: 'FU', owner: 'gote' };
  }

  // 先手（下側）
  board[8][0] = { type: 'KY', owner: 'sente' };
  board[8][1] = { type: 'KE', owner: 'sente' };
  board[8][2] = { type: 'GI', owner: 'sente' };
  board[8][3] = { type: 'KI', owner: 'sente' };
  board[8][4] = { type: 'OU', owner: 'sente' };
  board[8][5] = { type: 'KI', owner: 'sente' };
  board[8][6] = { type: 'GI', owner: 'sente' };
  board[8][7] = { type: 'KE', owner: 'sente' };
  board[8][8] = { type: 'KY', owner: 'sente' };
  board[7][1] = { type: 'KA', owner: 'sente' };
  board[7][7] = { type: 'HI', owner: 'sente' };
  for (let i = 0; i < 9; i++) {
    board[6][i] = { type: 'FU', owner: 'sente' };
  }

  return board;
};

const createInitialGameState = (): GameState => ({
  turn: 'sente',
  selectedCell: null,
  selectedPiece: null,
  validMoves: [],
  board: createInitialBoard(),
  capturedPieces: {
    sente: {} as Record<PieceType, number>,
    gote: {} as Record<PieceType, number>
  },
  moveHistory: [],
  pendingPromotion: null
});

export const useShogiGame = () => {
  const [gameState, setGameState] = useState<GameState>(createInitialGameState);

  const isValidPosition = (row: number, col: number): boolean => {
    return row >= 0 && row < BOARD_SIZE && col >= 0 && col < BOARD_SIZE;
  };

  const calculateValidMoves = useCallback((row: number, col: number): Move[] => {
    const piece = gameState.board[row][col];
    if (!piece) return [];

    const moves: Move[] = [];
    const pattern = PIECES[piece.type].movementPattern;
    const owner = piece.owner;

    const addMoveIfValid = (toRow: number, toCol: number) => {
      if (!isValidPosition(toRow, toCol)) return;
      const targetPiece = gameState.board[toRow][toCol];
      if (!targetPiece || targetPiece.owner !== owner) {
        moves.push({ row: toRow, col: toCol });
      }
    };

    const addLinearMoves = (directions: number[][]) => {
      for (const [dr, dc] of directions) {
        let r = row + dr;
        let c = col + dc;

        while (isValidPosition(r, c)) {
          const targetPiece = gameState.board[r][c];

          if (!targetPiece) {
            moves.push({ row: r, col: c });
          } else if (targetPiece.owner !== owner) {
            moves.push({ row: r, col: c });
            break;
          } else {
            break;
          }

          r += dr;
          c += dc;
        }
      }
    };

    switch (pattern) {
      case 'king':
        for (let dr = -1; dr <= 1; dr++) {
          for (let dc = -1; dc <= 1; dc++) {
            if (dr === 0 && dc === 0) continue;
            addMoveIfValid(row + dr, col + dc);
          }
        }
        break;

      case 'rook':
        addLinearMoves([[-1, 0], [1, 0], [0, -1], [0, 1]]);
        break;

      case 'bishop':
        addLinearMoves([[-1, -1], [-1, 1], [1, -1], [1, 1]]);
        break;

      case 'gold':
        const goldDirs = owner === 'sente' ?
          [[-1, 0], [-1, -1], [-1, 1], [0, -1], [0, 1], [1, 0]] :
          [[1, 0], [1, -1], [1, 1], [0, -1], [0, 1], [-1, 0]];
        for (const [dr, dc] of goldDirs) {
          addMoveIfValid(row + dr, col + dc);
        }
        break;

      case 'silver':
        const silverDirs = owner === 'sente' ?
          [[-1, 0], [-1, -1], [-1, 1], [1, -1], [1, 1]] :
          [[1, 0], [1, -1], [1, 1], [-1, -1], [-1, 1]];
        for (const [dr, dc] of silverDirs) {
          addMoveIfValid(row + dr, col + dc);
        }
        break;

      case 'knight':
        const knightDirs = owner === 'sente' ?
          [[-2, -1], [-2, 1]] :
          [[2, -1], [2, 1]];
        for (const [dr, dc] of knightDirs) {
          addMoveIfValid(row + dr, col + dc);
        }
        break;

      case 'lance':
        const lanceDir = owner === 'sente' ? [[-1, 0]] : [[1, 0]];
        addLinearMoves(lanceDir);
        break;

      case 'pawn':
        const pawnDir = owner === 'sente' ? -1 : 1;
        addMoveIfValid(row + pawnDir, col);
        break;

      case 'dragon':
        addLinearMoves([[-1, 0], [1, 0], [0, -1], [0, 1]]);
        for (const [dr, dc] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) {
          addMoveIfValid(row + dr, col + dc);
        }
        break;

      case 'horse':
        addLinearMoves([[-1, -1], [-1, 1], [1, -1], [1, 1]]);
        for (const [dr, dc] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
          addMoveIfValid(row + dr, col + dc);
        }
        break;
    }

    return moves;
  }, [gameState.board]);

  const calculateDroppablePositions = useCallback((pieceType: PieceType): Move[] => {
    const positions: Move[] = [];
    const owner = gameState.turn;

    for (let row = 0; row < BOARD_SIZE; row++) {
      for (let col = 0; col < BOARD_SIZE; col++) {
        if (gameState.board[row][col] === null && isValidDrop(pieceType, row, col, owner)) {
          positions.push({ row, col });
        }
      }
    }

    return positions;
  }, [gameState.board, gameState.turn]);

  const isValidDrop = (pieceType: PieceType, row: number, col: number, owner: Player): boolean => {
    // 二歩のチェック
    if (pieceType === 'FU') {
      for (let r = 0; r < BOARD_SIZE; r++) {
        if (gameState.board[r][col] &&
            gameState.board[r][col]?.type === 'FU' &&
            gameState.board[r][col]?.owner === owner) {
          return false;
        }
      }
    }

    // 行き所のないところに打てないチェック
    if ((pieceType === 'FU' || pieceType === 'KY') &&
        ((owner === 'sente' && row === 0) || (owner === 'gote' && row === 8))) {
      return false;
    }

    if (pieceType === 'KE' &&
        ((owner === 'sente' && row <= 1) || (owner === 'gote' && row >= 7))) {
      return false;
    }

    return true;
  };

  const canPromote = (piece: Piece, fromRow: number, toRow: number): boolean => {
    if (PIECES[piece.type].promotion) {
      const owner = piece.owner;
      const promotionZone = owner === 'sente' ? [0, 1, 2] : [6, 7, 8];

      if (promotionZone.includes(fromRow) || promotionZone.includes(toRow)) {
        return true;
      }
    }
    return false;
  };

  const recordMove = (fromRow: number | null, fromCol: number | null, toRow: number, toCol: number, pieceType: PieceType, isDrop = false): void => {
    const moveRecord: MoveRecord = {
      turn: gameState.turn,
      piece: pieceType,
      from: isDrop ? null : { row: fromRow!, col: fromCol! },
      to: { row: toRow, col: toCol },
      isDrop: isDrop,
      promotion: false,
      capturedPiece: gameState.board[toRow][toCol] ? gameState.board[toRow][toCol]!.type : null
    };

    setGameState(prev => ({
      ...prev,
      moveHistory: [...prev.moveHistory, moveRecord]
    }));
  };

  const clearSelection = useCallback(() => {
    setGameState(prev => ({
      ...prev,
      selectedCell: null,
      selectedPiece: null,
      validMoves: []
    }));
  }, []);

  const selectCell = useCallback((row: number, col: number) => {
    const piece = gameState.board[row][col];
    if (!piece || piece.owner !== gameState.turn) {
      clearSelection();
      return;
    }

    const validMoves = calculateValidMoves(row, col);

    setGameState(prev => ({
      ...prev,
      selectedCell: { row, col },
      selectedPiece: null,
      validMoves
    }));
  }, [gameState.board, gameState.turn, calculateValidMoves, clearSelection]);

  const selectCapturedPiece = useCallback((player: Player, pieceType: PieceType) => {
    if (player !== gameState.turn) return;

    const validMoves = calculateDroppablePositions(pieceType);

    setGameState(prev => ({
      ...prev,
      selectedCell: null,
      selectedPiece: { type: pieceType, owner: player },
      validMoves
    }));
  }, [gameState.turn, calculateDroppablePositions]);

  const movePiece = useCallback((fromRow: number, fromCol: number, toRow: number, toCol: number) => {
    const movingPiece = gameState.board[fromRow][fromCol];
    const capturedPiece = gameState.board[toRow][toCol];

    if (!movingPiece) return;

    let newBoard = gameState.board.map(row => [...row]);
    let newCapturedPieces = { ...gameState.capturedPieces };

    // 相手の駒を取る場合
    if (capturedPiece) {
      const baseType = capturedPiece.type.replace(/^[RUN]/, '') as PieceType;

      if (!newCapturedPieces[gameState.turn][baseType]) {
        newCapturedPieces[gameState.turn][baseType] = 0;
      }
      newCapturedPieces[gameState.turn][baseType]++;
    }

    // 駒を動かす
    newBoard[toRow][toCol] = movingPiece;
    newBoard[fromRow][fromCol] = null;

    recordMove(fromRow, fromCol, toRow, toCol, movingPiece.type);

    // 成れるかチェック
    if (canPromote(movingPiece, fromRow, toRow)) {
      setGameState(prev => ({
        ...prev,
        board: newBoard,
        capturedPieces: newCapturedPieces,
        pendingPromotion: { row: toRow, col: toCol },
        selectedCell: null,
        selectedPiece: null,
        validMoves: []
      }));
      return;
    }

    // 次のターンへ
    setGameState(prev => ({
      ...prev,
      board: newBoard,
      capturedPieces: newCapturedPieces,
      turn: prev.turn === 'sente' ? 'gote' : 'sente',
      selectedCell: null,
      selectedPiece: null,
      validMoves: []
    }));
  }, [gameState.board, gameState.capturedPieces, gameState.turn]);

  const dropPiece = useCallback((pieceType: PieceType, row: number, col: number) => {
    const player = gameState.turn;

    let newBoard = gameState.board.map(row => [...row]);
    let newCapturedPieces = { ...gameState.capturedPieces };

    // 持ち駒から減らす
    newCapturedPieces[player][pieceType]--;
    if (newCapturedPieces[player][pieceType] <= 0) {
      delete newCapturedPieces[player][pieceType];
    }

    // 盤面に駒を配置
    newBoard[row][col] = { type: pieceType, owner: player };

    recordMove(null, null, row, col, pieceType, true);

    // 次のターンへ
    setGameState(prev => ({
      ...prev,
      board: newBoard,
      capturedPieces: newCapturedPieces,
      turn: prev.turn === 'sente' ? 'gote' : 'sente',
      selectedCell: null,
      selectedPiece: null,
      validMoves: []
    }));
  }, [gameState.board, gameState.capturedPieces, gameState.turn]);

  const handleCellClick = useCallback((row: number, col: number) => {
    if (gameState.pendingPromotion) return;

    // すでに駒が選択されている場合
    if (gameState.selectedCell !== null) {
      const [selectedRow, selectedCol] = [gameState.selectedCell.row, gameState.selectedCell.col];

      const isValidMove = gameState.validMoves.some(move =>
        move.row === row && move.col === col
      );

      if (isValidMove) {
        movePiece(selectedRow, selectedCol, row, col);
        return;
      }
    }

    // 持ち駒が選択されている場合
    if (gameState.selectedPiece !== null) {
      const isValidMove = gameState.validMoves.some(move =>
        move.row === row && move.col === col
      );

      if (isValidMove) {
        dropPiece(gameState.selectedPiece.type, row, col);
        return;
      }
    }

    // 新しいセルを選択
    selectCell(row, col);
  }, [gameState.selectedCell, gameState.selectedPiece, gameState.validMoves, gameState.pendingPromotion, movePiece, dropPiece, selectCell]);

  const handleCapturedPieceClick = useCallback((player: Player, pieceType: PieceType) => {
    if (gameState.pendingPromotion) return;
    clearSelection();
    selectCapturedPiece(player, pieceType);
  }, [gameState.pendingPromotion, clearSelection, selectCapturedPiece]);

  const handlePromotion = useCallback((shouldPromote: boolean) => {
    if (!gameState.pendingPromotion) return;

    const { row, col } = gameState.pendingPromotion;
    let newBoard = gameState.board.map(row => [...row]);
    let newMoveHistory = [...gameState.moveHistory];

    if (shouldPromote) {
      const piece = newBoard[row][col];
      if (piece && PIECES[piece.type].promotion) {
        piece.type = PIECES[piece.type].promotion!;
        newMoveHistory[newMoveHistory.length - 1].promotion = true;
      }
    }

    setGameState(prev => ({
      ...prev,
      board: newBoard,
      moveHistory: newMoveHistory,
      pendingPromotion: null,
      turn: prev.turn === 'sente' ? 'gote' : 'sente'
    }));
  }, [gameState.pendingPromotion, gameState.board, gameState.moveHistory]);

  const resetGame = useCallback(() => {
    setGameState(createInitialGameState());
  }, []);

  return {
    gameState,
    handleCellClick,
    handleCapturedPieceClick,
    handlePromotion,
    resetGame
  };
};