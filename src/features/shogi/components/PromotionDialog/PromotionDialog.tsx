import React from 'react';
import type { PromotionDialogProps } from '../../types';
import { Button } from '../../../../components/Button';
import styles from './PromotionDialog.module.css';

export const PromotionDialog: React.FC<PromotionDialogProps> = ({
  isOpen,
  onPromote
}) => {
  const handleYes = () => {
    onPromote(true);
  };

  const handleNo = () => {
    onPromote(false);
  };

  const dialogClasses = [
    styles.promotionDialog,
    isOpen && styles.open
  ].filter(Boolean).join(' ');

  return (
    <div className={dialogClasses}>
      <div className={styles.promotionContent}>
        <p>駒を成りますか？</p>
        <div className={styles.promotionButtons}>
          <Button onClick={handleYes}>はい</Button>
          <Button onClick={handleNo}>いいえ</Button>
        </div>
      </div>
    </div>
  );
};