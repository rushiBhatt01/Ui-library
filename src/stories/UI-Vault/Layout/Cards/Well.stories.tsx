import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta = {
  title: 'Layout/Cards',
};

export default meta;

type Story = StoryObj;

export const Well: Story = {
  name: 'Well',
  render: () => (
    <div className="overflow-hidden rounded-lg bg-gray-800/50">
      <div className="px-4 py-5 sm:p-6">{/* Content goes here */}</div>
    </div>
  )
}
