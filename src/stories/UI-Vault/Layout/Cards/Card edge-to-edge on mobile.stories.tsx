import type { Meta, StoryObj } from '@storybook/react-vite';

const CardedgetoedgeonmobileComponent = () => (
<>
      {/* Be sure to use this with a layout container that is full-width on mobile */}
      <div className="overflow-hidden bg-gray-800/50 outline -outline-offset-1 outline-white/10 sm:rounded-lg">
        <div className="px-4 py-5 sm:p-6">{/* Content goes here */}</div>
      </div>
    </>
);

const meta = {
  title: 'Layout/Cards',
  component: CardedgetoedgeonmobileComponent,
  tags: ['autodocs'],
  args: {},
} satisfies Meta<typeof CardedgetoedgeonmobileComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Cardedgetoedgeonmobile: Story = {
  name: 'Card edge-to-edge on mobile',
};
