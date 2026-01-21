import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta = {
  title: 'Layout/List containers',
};

export default meta;

type Story = StoryObj;
 const items = [{ id: 1 }, { id: 2 }, { id: 3 }]
export const Separatecards: Story = {
  name: 'Separate cards',
  render: () => (
  


    <ul role="list" className="space-y-3">
      {items.map((item) => (
        <li
          key={item.id}
          className="overflow-hidden rounded-md bg-gray-800/50 px-6 py-4 outline -outline-offset-1 outline-white/10"
        >
          {/* Your content */}
        </li>
      ))}
    </ul>
  )
}
