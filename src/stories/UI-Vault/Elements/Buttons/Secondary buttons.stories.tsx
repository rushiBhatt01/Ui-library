import type { Meta, StoryObj } from '@storybook/react-vite';

const SecondarybuttonsComponent = () => (
<>
      <button
        type="button"
        className="rounded-sm bg-white/10 px-2 py-1 text-xs font-semibold text-white inset-ring inset-ring-white/5 hover:bg-white/20"
      >
        Button text
      </button>
      <button
        type="button"
        className="rounded-sm bg-white/10 px-2 py-1 text-sm font-semibold text-white inset-ring inset-ring-white/5 hover:bg-white/20"
      >
        Button text
      </button>
      <button
        type="button"
        className="rounded-md bg-white/10 px-2.5 py-1.5 text-sm font-semibold text-white inset-ring inset-ring-white/5 hover:bg-white/20"
      >
        Button text
      </button>
      <button
        type="button"
        className="rounded-md bg-white/10 px-3 py-2 text-sm font-semibold text-white inset-ring inset-ring-white/5 hover:bg-white/20"
      >
        Button text
      </button>
      <button
        type="button"
        className="rounded-md bg-white/10 px-3.5 py-2.5 text-sm font-semibold text-white inset-ring inset-ring-white/5 hover:bg-white/20"
      >
        Button text
      </button>
    </>
);

const meta = {
  title: 'Elements/Buttons',
  component: SecondarybuttonsComponent,
  tags: ['autodocs'],
  args: {},
} satisfies Meta<typeof SecondarybuttonsComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Secondarybuttons: Story = {
  name: 'Secondary buttons',
};
