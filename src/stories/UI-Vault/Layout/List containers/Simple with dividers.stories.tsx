import type { Meta, StoryObj } from '@storybook/react-vite';

const items = [{ id: 1 }, { id: 2 }, { id: 3 }]

const SimplewithdividersComponent = () => (
<ul role="list" className="divide-y divide-white/10">
      {items.map((item) => (
        <li key={item.id} className="py-4">
          {/* Your content */}
        </li>
      ))}
    </ul>
);

const meta = {
  title: 'Layout/List containers',
  component: SimplewithdividersComponent,
  tags: ['autodocs'],
  args: {},
} satisfies Meta<typeof SimplewithdividersComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Simplewithdividers: Story = {
  name: 'Simple with dividers',
};
