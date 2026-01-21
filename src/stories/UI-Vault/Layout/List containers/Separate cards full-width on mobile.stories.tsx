import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta = {
  title: 'Layout/List containers',
};

export default meta;

type Story = StoryObj;
const items = [{ id: 1 }, { id: 2 }, { id: 3 }]
export const Separatecardsfullwidthonmobile: Story = {
  name: 'Separate cards full-width on mobile',
  render: () => (
  
    <ul role="list" className="space-y-3">
      {items.map((item) => (
        <li
          key={item.id}
          className="overflow-hidden bg-gray-800/50 px-4 py-4 outline -outline-offset-1 outline-white/10 sm:rounded-md sm:px-6"
        >
          {/* Your content */}
        </li>
      ))}
    </ul>
  )
}
