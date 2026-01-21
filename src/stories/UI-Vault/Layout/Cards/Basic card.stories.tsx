import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta = {
  title: 'Layout/Cards',
};

export default meta;

type Story = StoryObj;

export const Basiccard: Story = {
  name: 'Basic card',
  render: () => (
   
    <div className="overflow-hidden rounded-lg bg-gray-800/50 outline -outline-offset-1 outline-white/10">
      <div className="px-4 py-5 sm:p-6">{/* Content goes here */}</div>
    </div>
  )
}

