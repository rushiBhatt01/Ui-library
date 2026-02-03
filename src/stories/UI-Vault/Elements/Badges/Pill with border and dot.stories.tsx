import type { Meta, StoryObj } from '@storybook/react-vite';

const PillwithborderanddotComponent = () => (
<>
      <span className="inline-flex items-center gap-x-1.5 rounded-full px-2 py-1 text-xs font-medium text-gray-200 inset-ring inset-ring-white/10">
        <svg viewBox="0 0 6 6" aria-hidden="true" className="size-1.5 fill-red-400">
          <circle r={3} cx={3} cy={3} />
        </svg>
        Badge
      </span>
      <span className="inline-flex items-center gap-x-1.5 rounded-full px-2 py-1 text-xs font-medium text-gray-200 inset-ring inset-ring-white/10">
        <svg viewBox="0 0 6 6" aria-hidden="true" className="size-1.5 fill-yellow-400">
          <circle r={3} cx={3} cy={3} />
        </svg>
        Badge
      </span>
      <span className="inline-flex items-center gap-x-1.5 rounded-full px-2 py-1 text-xs font-medium text-gray-200 inset-ring inset-ring-white/10">
        <svg viewBox="0 0 6 6" aria-hidden="true" className="size-1.5 fill-green-400">
          <circle r={3} cx={3} cy={3} />
        </svg>
        Badge
      </span>
      <span className="inline-flex items-center gap-x-1.5 rounded-full px-2 py-1 text-xs font-medium text-gray-200 inset-ring inset-ring-white/10">
        <svg viewBox="0 0 6 6" aria-hidden="true" className="size-1.5 fill-blue-400">
          <circle r={3} cx={3} cy={3} />
        </svg>
        Badge
      </span>
      <span className="inline-flex items-center gap-x-1.5 rounded-full px-2 py-1 text-xs font-medium text-gray-200 inset-ring inset-ring-white/10">
        <svg viewBox="0 0 6 6" aria-hidden="true" className="size-1.5 fill-indigo-400">
          <circle r={3} cx={3} cy={3} />
        </svg>
        Badge
      </span>
      <span className="inline-flex items-center gap-x-1.5 rounded-full px-2 py-1 text-xs font-medium text-gray-200 inset-ring inset-ring-white/10">
        <svg viewBox="0 0 6 6" aria-hidden="true" className="size-1.5 fill-purple-400">
          <circle r={3} cx={3} cy={3} />
        </svg>
        Badge
      </span>
      <span className="inline-flex items-center gap-x-1.5 rounded-full px-2 py-1 text-xs font-medium text-gray-200 inset-ring inset-ring-white/10">
        <svg viewBox="0 0 6 6" aria-hidden="true" className="size-1.5 fill-pink-400">
          <circle r={3} cx={3} cy={3} />
        </svg>
        Badge
      </span>
    </>
);

const meta = {
  title: 'Elements/Badges',
  component: PillwithborderanddotComponent,
  tags: ['autodocs'],
  args: {},
} satisfies Meta<typeof PillwithborderanddotComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Pillwithborderanddot: Story = {
  name: 'Pill with border and dot',
};
