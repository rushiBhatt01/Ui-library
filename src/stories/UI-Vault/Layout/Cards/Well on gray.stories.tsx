import type { Meta, StoryObj } from '@storybook/react-vite';

const WellongrayComponent = () => (
<div className="overflow-hidden rounded-lg bg-gray-800/50">
      <div className="px-4 py-5 sm:p-6">{/* Content goes here */}</div>
    </div>
);

const meta = {
  title: 'Layout/Cards',
  component: WellongrayComponent,
  tags: ['autodocs'],
  args: {},
} satisfies Meta<typeof WellongrayComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Wellongray: Story = {
  name: 'Well on gray',
};
