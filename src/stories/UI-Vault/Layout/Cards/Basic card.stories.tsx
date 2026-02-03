import type { Meta, StoryObj } from '@storybook/react-vite';

const BasiccardComponent = () => (
<div className="overflow-hidden rounded-lg bg-gray-800/50 outline -outline-offset-1 outline-white/10">
      <div className="px-4 py-5 sm:p-6">{/* Content goes here */}</div>
    </div>
);

const meta = {
  title: 'Layout/Cards',
  component: BasiccardComponent,
  tags: ['autodocs'],
  args: {},
} satisfies Meta<typeof BasiccardComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Basiccard: Story = {
  name: 'Basic card',
};
