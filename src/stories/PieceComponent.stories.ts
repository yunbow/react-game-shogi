import type { Meta, StoryObj } from '@storybook/react';
import { PieceComponent } from '../features/shogi/components/Piece';

const meta: Meta<typeof PieceComponent> = {
  title: 'Features/Shogi/PieceComponent',
  component: PieceComponent,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const SenteOu: Story = {
  args: {
    piece: {
      type: 'OU',
      owner: 'sente',
    },
  },
};

export const GoteOu: Story = {
  args: {
    piece: {
      type: 'OU',
      owner: 'gote',
    },
  },
};

export const SenteHi: Story = {
  args: {
    piece: {
      type: 'HI',
      owner: 'sente',
    },
  },
};

export const GoteHi: Story = {
  args: {
    piece: {
      type: 'HI',
      owner: 'gote',
    },
  },
};

export const SenteFu: Story = {
  args: {
    piece: {
      type: 'FU',
      owner: 'sente',
    },
  },
};

export const PromotedRyu: Story = {
  args: {
    piece: {
      type: 'RY',
      owner: 'sente',
    },
  },
};