import type { Meta, StoryObj } from '@storybook/react-vite';

const WelledgetoedgeonmobileComponent = () => (
<>
      {/* Be sure to use this with a layout container that is full-width on mobile */}
      <div className="overflow-hidden bg-gray-800/50 sm:rounded-lg">
        <div className="px-4 py-5 sm:p-6">{/* Content goes here */}</div>
      </div>
    </>
);

const meta = {
  title: 'Layout/Cards',
  component: WelledgetoedgeonmobileComponent,
  tags: ['autodocs'],
  args: {},
} satisfies Meta<typeof WelledgetoedgeonmobileComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Welledgetoedgeonmobile: Story = {
  name: 'Well edge-to-edge on mobile',
};
