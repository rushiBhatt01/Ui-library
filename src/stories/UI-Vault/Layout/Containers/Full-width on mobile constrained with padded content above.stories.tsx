import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta = {
  title: 'Layout/Containers',
};

export default meta;

type Story = StoryObj;

export const Fullwidthonmobileconstrainedwithpaddedcontentabove: Story = {
  name: 'Full-width on mobile constrained with padded content above',
  render: () => (
    <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">{/* Content goes here */}</div>
  ),
};
