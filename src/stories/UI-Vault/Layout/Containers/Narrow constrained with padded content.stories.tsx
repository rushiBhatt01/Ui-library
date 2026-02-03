import type { Meta, StoryObj } from '@storybook/react-vite';

const NarrowconstrainedwithpaddedcontentComponent = () => (
<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      {/* We've used 3xl here, but feel free to try other max-widths based on your needs */}
      <div className="mx-auto max-w-3xl">{/* Content goes here */}</div>
    </div>
);

const meta = {
  title: 'Layout/Containers',
  component: NarrowconstrainedwithpaddedcontentComponent,
  tags: ['autodocs'],
  args: {},
} satisfies Meta<typeof NarrowconstrainedwithpaddedcontentComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Narrowconstrainedwithpaddedcontent: Story = {
  name: 'Narrow constrained with padded content',
};
