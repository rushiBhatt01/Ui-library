import type { Meta, StoryObj } from '@storybook/react-vite';

const items = [{ id: 1 }, { id: 2 }, { id: 3 }]

const SimplewithdividersfullwidthonmobileComponent = () => (
<ul role="list" className="divide-y divide-white/10">
      {items.map((item) => (
        <li key={item.id} className="px-4 py-4 sm:px-0">
          {/* Your content */}
        </li>
      ))}
    </ul>
);

const meta = {
  title: 'Layout/List containers',
  component: SimplewithdividersfullwidthonmobileComponent,
  tags: ['autodocs'],
  args: {},
} satisfies Meta<typeof SimplewithdividersfullwidthonmobileComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Simplewithdividersfullwidthonmobile: Story = {
  name: 'Simple with dividers full-width on mobile',
};
