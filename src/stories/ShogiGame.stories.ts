import type { Meta, StoryObj } from '@storybook/react';
import { ShogiGame } from '../features/shogi/ShogiGame';

const meta: Meta<typeof ShogiGame> = {
  title: 'Features/ShogiGame',
  component: ShogiGame,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};