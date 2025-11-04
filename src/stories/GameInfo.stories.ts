import type { Meta, StoryObj } from '@storybook/react';
import { GameInfo } from '../features/shogi/components/GameInfo';

const meta: Meta<typeof GameInfo> = {
  title: 'Features/Shogi/GameInfo',
  component: GameInfo,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    onReset: { action: 'reset' },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const SenteTurn: Story = {
  args: {
    currentTurn: 'sente',
    onReset: () => {},
  },
};

export const GoteTurn: Story = {
  args: {
    currentTurn: 'gote',
    onReset: () => {},
  },
};