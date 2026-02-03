import type { Meta, StoryObj } from '@storybook/react-vite';

const ConstrainedwithpaddedcontentComponent = () => (
<div className="container mx-auto px-4 sm:px-6 lg:px-8">{/* Content goes here */}</div>
);

const meta = {
  title: 'Layout/Containers',
  component: ConstrainedwithpaddedcontentComponent,
  tags: ['autodocs'],
  args: {},
} satisfies Meta<typeof ConstrainedwithpaddedcontentComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Constrainedwithpaddedcontent: Story = {
  name: 'Constrained with padded content',
};
