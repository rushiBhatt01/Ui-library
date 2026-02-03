import type { Meta, StoryObj } from '@storybook/react-vite';

const FullwidthonmobileconstrainedwithpaddedcontentaboveComponent = () => (
<div className="mx-auto max-w-7xl sm:px-6 lg:px-8">{/* Content goes here */}</div>
);

const meta = {
  title: 'Layout/Containers',
  component: FullwidthonmobileconstrainedwithpaddedcontentaboveComponent,
  tags: ['autodocs'],
  args: {},
} satisfies Meta<typeof FullwidthonmobileconstrainedwithpaddedcontentaboveComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Fullwidthonmobileconstrainedwithpaddedcontentabove: Story = {
  name: 'Full-width on mobile constrained with padded content above',
};
