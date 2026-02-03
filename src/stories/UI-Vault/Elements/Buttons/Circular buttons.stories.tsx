import type { Meta, StoryObj } from '@storybook/react-vite';
import { PlusIcon } from '@heroicons/react/20/solid'

const CircularbuttonsComponent = () => (
<>
      <button
        type="button"
        className="rounded-full bg-indigo-500 p-1 text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
      >
        <PlusIcon aria-hidden="true" className="size-5" />
      </button>
      <button
        type="button"
        className="rounded-full bg-indigo-500 p-1.5 text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
      >
        <PlusIcon aria-hidden="true" className="size-5" />
      </button>
      <button
        type="button"
        className="rounded-full bg-indigo-500 p-2 text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
      >
        <PlusIcon aria-hidden="true" className="size-5" />
      </button>
    </>
);

const meta = {
  title: 'Elements/Buttons',
  component: CircularbuttonsComponent,
  tags: ['autodocs'],
  args: {},
} satisfies Meta<typeof CircularbuttonsComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Circularbuttons: Story = {
  name: 'Circular buttons',
};
