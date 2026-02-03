import type { Meta, StoryObj } from '@storybook/react-vite';

const SoftbuttonsComponent = () => (
<>
      <button
        type="button"
        className="rounded-sm bg-indigo-500/20 px-2 py-1 text-xs font-semibold text-indigo-400 hover:bg-indigo-500/30"
      >
        Button text
      </button>
      <button
        type="button"
        className="rounded-sm bg-indigo-500/20 px-2 py-1 text-sm font-semibold text-indigo-400 hover:bg-indigo-500/30"
      >
        Button text
      </button>
      <button
        type="button"
        className="rounded-md bg-indigo-500/20 px-2.5 py-1.5 text-sm font-semibold text-indigo-400 hover:bg-indigo-500/30"
      >
        Button text
      </button>
      <button
        type="button"
        className="rounded-md bg-indigo-500/20 px-3 py-2 text-sm font-semibold text-indigo-400 hover:bg-indigo-500/30"
      >
        Button text
      </button>
      <button
        type="button"
        className="rounded-md bg-indigo-500/20 px-3.5 py-2.5 text-sm font-semibold text-indigo-400 hover:bg-indigo-500/30"
      >
        Button text
      </button>
    </>
);

const meta = {
  title: 'Elements/Buttons',
  component: SoftbuttonsComponent,
  tags: ['autodocs'],
  args: {},
} satisfies Meta<typeof SoftbuttonsComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Softbuttons: Story = {
  name: 'Soft buttons',
};
