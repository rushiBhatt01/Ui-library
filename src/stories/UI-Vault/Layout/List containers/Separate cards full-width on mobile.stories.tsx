import type { Meta, StoryObj } from '@storybook/react-vite';

const items = [{ id: 1 }, { id: 2 }, { id: 3 }]

const SeparatecardsfullwidthonmobileComponent = () => (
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
);

const meta = {
  title: 'Layout/List containers',
  component: SeparatecardsfullwidthonmobileComponent,
  tags: ['autodocs'],
  args: {},
} satisfies Meta<typeof SeparatecardsfullwidthonmobileComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Separatecardsfullwidthonmobile: Story = {
  name: 'Separate cards full-width on mobile',
};
