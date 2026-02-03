import type { Meta, StoryObj } from '@storybook/react-vite';

const ConstrainedtobreakpointwithpaddedcontentComponent = () => (
<div>{/* Add your component code here */}</div>
);

const meta = {
  title: 'Layout/Containers',
  component: ConstrainedtobreakpointwithpaddedcontentComponent,
  tags: ['autodocs'],
  args: {},
} satisfies Meta<typeof ConstrainedtobreakpointwithpaddedcontentComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Constrainedtobreakpointwithpaddedcontent: Story = {
  name: 'Constrained to breakpoint with padded content',
};
