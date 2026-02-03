import type { Meta, StoryObj } from '@storybook/react-vite';

const CardwithgraybodyComponent = () => (
<div className="divide-white/10 overflow-hidden rounded-lg bg-gray-800/50 outline -outline-offset-1 outline-white/10">
      <div className="px-4 py-5 sm:px-6">
        {/* Content goes here */}
        {/* We use less vertical padding on card headers on desktop than on body sections */}
      </div>
      <div className="bg-gray-800/50 px-4 py-5 sm:p-6">{/* Content goes here */}</div>
    </div>
);

const meta = {
  title: 'Layout/Cards',
  component: CardwithgraybodyComponent,
  tags: ['autodocs'],
  args: {},
} satisfies Meta<typeof CardwithgraybodyComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Cardwithgraybody: Story = {
  name: 'Card with gray body',
};
