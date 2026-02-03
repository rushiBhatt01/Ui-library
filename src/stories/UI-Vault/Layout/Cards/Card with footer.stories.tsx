import type { Meta, StoryObj } from '@storybook/react-vite';

const CardwithfooterComponent = () => (
<div className="divide-y divide-white/10 overflow-hidden rounded-lg bg-gray-800/50 outline -outline-offset-1 outline-white/10">
      <div className="px-4 py-5 sm:p-6">{/* Content goes here */}</div>
      <div className="px-4 py-4 sm:px-6">
        {/* Content goes here */}
        {/* We use less vertical padding on card footers at all sizes than on headers or body sections */}
      </div>
    </div>
);

const meta = {
  title: 'Layout/Cards',
  component: CardwithfooterComponent,
  tags: ['autodocs'],
  args: {},
} satisfies Meta<typeof CardwithfooterComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Cardwithfooter: Story = {
  name: 'Card with footer',
};
