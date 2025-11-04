import type { Meta, StoryObj } from '@storybook/react';
import { CapturedPiece } from '../features/shogi/components/CapturedPiece';

const meta: Meta<typeof CapturedPiece> = {
  title: 'Features/Shogi/CapturedPiece',
  component: CapturedPiece,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    onClick: { action: 'clicked' },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Single: Story = {
  args: {
    pieceType: 'FU',
    count: 1,
    player: 'sente',
    onClick: () => {},
  },
};

export const Multiple: Story = {
  args: {
    pieceType: 'FU',
    count: 3,
    player: 'sente',
    onClick: () => {},
  },
};

export const GotePiece: Story = {
  args: {
    pieceType: 'HI',
    count: 1,
    player: 'gote',
    onClick: () => {},
  },
};