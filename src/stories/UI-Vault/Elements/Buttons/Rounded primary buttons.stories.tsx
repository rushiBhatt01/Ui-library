import type { Meta, StoryObj } from '@storybook/react-vite';

const RoundedprimarybuttonsComponent = () => (
<>
      <button
        type="button"
        className="rounded-full bg-indigo-500 px-2.5 py-1 text-xs font-semibold text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
      >
        Button text
      </button>
      <button
        type="button"
        className="rounded-full bg-indigo-500 px-2.5 py-1 text-sm font-semibold text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
      >
        Button text
      </button>
      <button
        type="button"
        className="rounded-full bg-indigo-500 px-3 py-1.5 text-sm font-semibold text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
      >
        Button text
      </button>
      <button
        type="button"
        className="rounded-full bg-indigo-500 px-3.5 py-2 text-sm font-semibold text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
      >
        Button text
      </button>
      <button
        type="button"
        className="rounded-full bg-indigo-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
      >
        Button text
      </button>
    </>
);

const meta = {
  title: 'Elements/Buttons',
  component: RoundedprimarybuttonsComponent,
  tags: ['autodocs'],
  args: {},
} satisfies Meta<typeof RoundedprimarybuttonsComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Roundedprimarybuttons: Story = {
  name: 'Rounded primary buttons',
};
