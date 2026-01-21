import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta = {
  title: 'Layout/List containers',
};

export default meta;
const items = [{ id: 1 }, { id: 2 }, { id: 3 }]
type Story = StoryObj;

export const Cardwithdividers: Story = {
  name: 'Card with dividers',
  render: () => (



    <div className="overflow-hidden rounded-md bg-gray-800/50 outline -outline-offset-0 outline-white/10">
      <ul role="list" className="divide-y divide-white/10">
        {items.map((item) => (
          <li key={item.id} className="px-6 py-4">
            {/* Your content */}
          </li>
        ))}
      </ul>
    </div>
  )
}
