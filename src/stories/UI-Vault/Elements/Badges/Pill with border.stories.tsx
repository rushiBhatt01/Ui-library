import type { Meta, StoryObj } from '@storybook/react-vite';

const PillwithborderComponent = () => (
<>
      <span className="inline-flex items-center rounded-full bg-gray-400/10 px-2 py-1 text-xs font-medium text-gray-400 inset-ring inset-ring-gray-400/20">
        Badge
      </span>
      <span className="inline-flex items-center rounded-full bg-red-400/10 px-2 py-1 text-xs font-medium text-red-400 inset-ring inset-ring-red-400/20">
        Badge
      </span>
      <span className="inline-flex items-center rounded-full bg-yellow-400/10 px-2 py-1 text-xs font-medium text-yellow-500 inset-ring inset-ring-yellow-400/20">
        Badge
      </span>
      <span className="inline-flex items-center rounded-full bg-green-400/10 px-2 py-1 text-xs font-medium text-green-400 inset-ring inset-ring-green-500/20">
        Badge
      </span>
      <span className="inline-flex items-center rounded-full bg-blue-400/10 px-2 py-1 text-xs font-medium text-blue-400 inset-ring inset-ring-blue-400/30">
        Badge
      </span>
      <span className="inline-flex items-center rounded-full bg-indigo-400/10 px-2 py-1 text-xs font-medium text-indigo-400 inset-ring inset-ring-indigo-400/30">
        Badge
      </span>
      <span className="inline-flex items-center rounded-full bg-purple-400/10 px-2 py-1 text-xs font-medium text-purple-400 inset-ring inset-ring-purple-400/30">
        Badge
      </span>
      <span className="inline-flex items-center rounded-full bg-pink-400/10 px-2 py-1 text-xs font-medium text-pink-400 inset-ring inset-ring-pink-400/20">
        Badge
      </span>
    </>
);

const meta = {
  title: 'Elements/Badges',
  component: PillwithborderComponent,
  tags: ['autodocs'],
  args: {},
} satisfies Meta<typeof PillwithborderComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Pillwithborder: Story = {
  name: 'Pill with border',
};
