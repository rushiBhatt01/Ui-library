import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta = {
  title: 'Layout/Containers',
};

export default meta;

type Story = StoryObj;

export const Fullwidthonmobileconstrainedtobreakpointwithpaddedcontentabovemobile: Story = {
  name: 'Full-width on mobile constrained to breakpoint with padded content above mobile',
  render: () => (
  <div className="container mx-auto sm:px-6 lg:px-8">{/* Content goes here */}</div>
)
}
