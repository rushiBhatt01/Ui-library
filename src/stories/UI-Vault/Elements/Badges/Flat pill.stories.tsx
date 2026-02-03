import type { Meta, StoryObj } from '@storybook/react-vite';

const FlatpillComponent = () => (
<>
      <span className="inline-flex items-center rounded-full bg-gray-400/10 px-2 py-1 text-xs font-medium text-gray-400">
        Badge
      </span>
      <span className="inline-flex items-center rounded-full bg-red-400/10 px-2 py-1 text-xs font-medium text-red-400">
        Badge
      </span>
      <span className="inline-flex items-center rounded-full bg-yellow-400/10 px-2 py-1 text-xs font-medium text-yellow-300">
        Badge
      </span>
      <span className="inline-flex items-center rounded-full bg-green-400/10 px-2 py-1 text-xs font-medium text-green-400">
        Badge
      </span>
      <span className="inline-flex items-center rounded-full bg-blue-400/10 px-2 py-1 text-xs font-medium text-blue-400">
        Badge
      </span>
      <span className="inline-flex items-center rounded-full bg-indigo-400/10 px-2 py-1 text-xs font-medium text-indigo-400">
        Badge
      </span>
      <span className="inline-flex items-center rounded-full bg-purple-400/10 px-2 py-1 text-xs font-medium text-purple-400">
        Badge
      </span>
      <span className="inline-flex items-center rounded-full bg-pink-400/10 px-2 py-1 text-xs font-medium text-pink-400">
        Badge
      </span>
    </>
);

const meta = {
  title: 'Elements/Badges',
  component: FlatpillComponent,
  tags: ['autodocs'],
  args: {},
} satisfies Meta<typeof FlatpillComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Flatpill: Story = {
  name: 'Flat pill',
};
