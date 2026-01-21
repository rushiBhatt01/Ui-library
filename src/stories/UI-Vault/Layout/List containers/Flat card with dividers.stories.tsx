import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta = {
  title: 'Layout/List containers',
};

export default meta;

type Story = StoryObj;
 const items = [{ id: 1 }, { id: 2 }, { id: 3 }]
export const Flatcardwithdividers: Story = {
  name: 'Flat card with dividers',
  render: () => (
   


    <div className="overflow-hidden rounded-md border border-white/10 bg-gray-900">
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
