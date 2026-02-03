import type { Meta, StoryObj } from '@storybook/react-vite';

const FullwidthonmobileconstrainedtobreakpointwithpaddedcontentabovemobileComponent = () => (
<div className="container mx-auto sm:px-6 lg:px-8">{/* Content goes here */}</div>
);

const meta = {
  title: 'Layout/Containers',
  component: FullwidthonmobileconstrainedtobreakpointwithpaddedcontentabovemobileComponent,
  tags: ['autodocs'],
  args: {},
} satisfies Meta<typeof FullwidthonmobileconstrainedtobreakpointwithpaddedcontentabovemobileComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Fullwidthonmobileconstrainedtobreakpointwithpaddedcontentabovemobile: Story = {
  name: 'Full-width on mobile constrained to breakpoint with padded content above mobile',
};
