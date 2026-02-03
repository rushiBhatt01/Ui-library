import type { Meta, StoryObj } from '@storybook/react-vite';

const WithlabelonleftComponent = () => (
<div className="flex items-center">
      <div className="relative flex justify-start">
        <span className="bg-gray-900 pr-2 text-sm text-gray-400">Continue</span>
      </div>
      <div aria-hidden="true" className="w-full border-t border-white/15" />
    </div>
);

const meta = {
  title: 'Layout/Dividers',
  component: WithlabelonleftComponent,
  tags: ['autodocs'],
  args: {},
} satisfies Meta<typeof WithlabelonleftComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Withlabelonleft: Story = {
  name: 'With label on left',
};
