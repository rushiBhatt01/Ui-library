import type { Meta, StoryObj } from '@storybook/react-vite';

const items = [{ id: 1 }, { id: 2 }, { id: 3 }]

const FlatcardwithdividersComponent = () => (
<div className="overflow-hidden rounded-md border border-white/10 bg-gray-900">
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
  component: FlatcardwithdividersComponent,
  tags: ['autodocs'],
  args: {},
} satisfies Meta<typeof FlatcardwithdividersComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Flatcardwithdividers: Story = {
  name: 'Flat card with dividers',
};
