import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta = {
  title: 'Layout/Containers',
};

export default meta;

type Story = StoryObj;

export const Constrainedwithpaddedcontent: Story = {
  name: 'Constrained with padded content',
  render: () => (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">{/* Content goes here */}</div>
  ),
};

