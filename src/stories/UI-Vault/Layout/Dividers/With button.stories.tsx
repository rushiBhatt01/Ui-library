import type { Meta, StoryObj } from '@storybook/react-vite';
import { PlusIcon } from '@heroicons/react/20/solid'

const WithbuttonComponent = () => (
<div className="flex items-center">
      <div aria-hidden="true" className="w-full border-t border-white/15" />
      <div className="relative flex justify-center">
        <button
          type="button"
          className="inline-flex items-center gap-x-1.5 rounded-full bg-white/10 px-3 py-1.5 text-sm font-semibold whitespace-nowrap text-white inset-ring inset-ring-white/5 hover:bg-white/20"
        >
          <PlusIcon aria-hidden="true" className="-mr-0.5 -ml-1 size-5 text-gray-400" />
          Button text
        </button>
      </div>
      <div aria-hidden="true" className="w-full border-t border-white/10" />
    </div>
);

const meta = {
  title: 'Layout/Dividers',
  component: WithbuttonComponent,
  tags: ['autodocs'],
  args: {},
} satisfies Meta<typeof WithbuttonComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Withbutton: Story = {
  name: 'With button',
};
