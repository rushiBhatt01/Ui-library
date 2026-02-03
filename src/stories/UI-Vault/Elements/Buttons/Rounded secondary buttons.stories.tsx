import type { Meta, StoryObj } from '@storybook/react-vite';

const RoundedsecondarybuttonsComponent = () => (
<>
      <button
        type="button"
        className="rounded-full bg-white/10 px-2.5 py-1 text-xs font-semibold text-white inset-ring inset-ring-white/5 hover:bg-white/20"
      >
        Button text
      </button>
      <button
        type="button"
        className="rounded-full bg-white/10 px-2.5 py-1 text-sm font-semibold text-white inset-ring inset-ring-white/5 hover:bg-white/20"
      >
        Button text
      </button>
      <button
        type="button"
        className="rounded-full bg-white/10 px-3 py-1.5 text-sm font-semibold text-white inset-ring inset-ring-white/5 hover:bg-white/20"
      >
        Button text
      </button>
      <button
        type="button"
        className="rounded-full bg-white/10 px-3.5 py-2 text-sm font-semibold text-white inset-ring inset-ring-white/5 hover:bg-white/20"
      >
        Button text
      </button>
      <button
        type="button"
        className="rounded-full bg-white/10 px-4 py-2.5 text-sm font-semibold text-white inset-ring inset-ring-white/5 hover:bg-white/20"
      >
        Button text
      </button>
    </>
);

const meta = {
  title: 'Elements/Buttons',
  component: RoundedsecondarybuttonsComponent,
  tags: ['autodocs'],
  args: {},
} satisfies Meta<typeof RoundedsecondarybuttonsComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Roundedsecondarybuttons: Story = {
  name: 'Rounded secondary buttons',
};
