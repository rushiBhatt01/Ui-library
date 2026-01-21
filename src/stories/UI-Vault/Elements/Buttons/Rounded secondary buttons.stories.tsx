import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta = {
  title: 'Elements/Buttons',
};

export default meta;

type Story = StoryObj;

export const Roundedsecondarybuttons: Story = {
  name: 'Rounded secondary buttons',
  render: () => (
  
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
  )
}
