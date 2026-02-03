import type { Meta, StoryObj } from '@storybook/react-vite';

const items = [{ id: 1 }, { id: 2 }, { id: 3 }]

const CardwithdividersComponent = () => (
<div className="overflow-hidden rounded-md bg-gray-800/50 outline -outline-offset-0 outline-white/10">
      <ul role="list" className="divide-y divide-white/10">
        {items.map((item) => (
          <li key={item.id} className="px-6 py-4">
            {/* Your content */}
          </li>
        ))}
      </ul>
    </div>
);

const meta = {
  title: 'Layout/List containers',
  component: CardwithdividersComponent,
  tags: ['autodocs'],
  args: {},
} satisfies Meta<typeof CardwithdividersComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Cardwithdividers: Story = {
  name: 'Card with dividers',
};
