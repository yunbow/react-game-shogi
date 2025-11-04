import type { Meta, StoryObj } from '@storybook/react';
import { PromotionDialog } from '../features/shogi/components/PromotionDialog';

const meta: Meta<typeof PromotionDialog> = {
  title: 'Features/Shogi/PromotionDialog',
  component: PromotionDialog,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    onPromote: { action: 'promote' },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Open: Story = {
  args: {
    isOpen: true,
    onPromote: () => {},
  },
};

export const Closed: Story = {
  args: {
    isOpen: false,
    onPromote: () => {},
  },
};