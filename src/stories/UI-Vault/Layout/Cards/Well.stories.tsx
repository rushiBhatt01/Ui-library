import type { Meta, StoryObj } from '@storybook/react-vite';

const WellComponent = () => (
<div className="overflow-hidden rounded-lg bg-gray-800/50">
      <div className="px-4 py-5 sm:p-6">{/* Content goes here */}</div>
    </div>
);

const meta = {
  title: 'Layout/Cards',
  component: WellComponent,
  tags: ['autodocs'],
  args: {},
} satisfies Meta<typeof WellComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Well: Story = {
  name: 'Well',
};
