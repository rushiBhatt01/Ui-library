import type { Meta, StoryObj } from '@storybook/react-vite';
import { BookmarkIcon } from '@heroicons/react/20/solid'

const WithstatComponent = () => (
<span className="isolate inline-flex rounded-md">
      <button
        type="button"
        className="relative inline-flex items-center gap-x-1.5 rounded-l-md bg-white/10 px-3 py-2 text-sm font-semibold text-white ring-1 ring-gray-700 ring-inset hover:bg-white/20 focus:z-10"
      >
        <BookmarkIcon aria-hidden="true" className="-ml-0.5 size-5 text-gray-500" />
        Bookmark
      </button>
      <button
        type="button"
        className="relative -ml-px inline-flex items-center rounded-r-md bg-white/10 px-3 py-2 text-sm font-semibold text-white ring-1 ring-gray-700 ring-inset hover:bg-white/20 focus:z-10"
      >
        12k
      </button>
    </span>
);

const meta = {
  title: 'Elements/Button Groups',
  component: WithstatComponent,
  tags: ['autodocs'],
  args: {},
} satisfies Meta<typeof WithstatComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Withstat: Story = {
  name: 'With stat',
};
