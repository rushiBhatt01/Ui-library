import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta = {
  title: 'Layout/List containers',
};

export default meta;
 const items = [{ id: 1 }, { id: 2 }, { id: 3 }]
type Story = StoryObj;

export const Simplewithdividers: Story = {
  name: 'Simple with dividers',
  render: () => (
    <ul role="list" className="divide-y divide-white/10">
      {items.map((item) => (
        <li key={item.id} className="py-4">
          {/* Your content */}
        </li>
      ))}
    </ul>
  )
}
