import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta = {
  title: 'Layout/List containers',
};

export default meta;
const items = [{ id: 1 }, { id: 2 }, { id: 3 }]
type Story = StoryObj;

export const Cardwithdividersfullwidthonmobile: Story = {
  name: 'Card with dividers full-width on mobile',
  render: () => (
    <div className="overflow-hidden bg-gray-800/50 outline -outline-offset-1 outline-white/10 sm:rounded-md">
      <ul role="list" className="divide-y divide-white/10">
        {items.map((item) => (
          <li key={item.id} className="px-4 py-4 sm:px-6">
            {/* Your content */}
          </li>
        ))}
      </ul>
    </div>
  )
}
