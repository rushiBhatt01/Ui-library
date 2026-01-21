import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta = {
  title: 'Layout/List containers',
};

export default meta;
const items = [{ id: 1 }, { id: 2 }, { id: 3 }]
type Story = StoryObj;

export const Simplewithdividersfullwidthonmobile: Story = {
  name: 'Simple with dividers full-width on mobile',
  render: () => (
   


    <ul role="list" className="divide-y divide-white/10">
      {items.map((item) => (
        <li key={item.id} className="px-4 py-4 sm:px-0">
          {/* Your content */}
        </li>
      ))}
    </ul>
  )
}
