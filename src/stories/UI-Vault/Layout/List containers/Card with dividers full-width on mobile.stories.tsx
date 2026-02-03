import type { Meta, StoryObj } from '@storybook/react-vite';

const items = [{ id: 1 }, { id: 2 }, { id: 3 }]

const CardwithdividersfullwidthonmobileComponent = () => (
<div className="overflow-hidden bg-gray-800/50 outline -outline-offset-1 outline-white/10 sm:rounded-md">
      <ul role="list" className="divide-y divide-white/10">
        {items.map((item) => (
          <li key={item.id} className="px-4 py-4 sm:px-6">
            {/* Your content */}
          </li>
        ))}
      </ul>
    </div>
);

const meta = {
  title: 'Layout/List containers',
  component: CardwithdividersfullwidthonmobileComponent,
  tags: ['autodocs'],
  args: {},
} satisfies Meta<typeof CardwithdividersfullwidthonmobileComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Cardwithdividersfullwidthonmobile: Story = {
  name: 'Card with dividers full-width on mobile',
};
