import type { Meta, StoryObj } from '@storybook/react-vite';

const WithlabelComponent = () => (
<div className="flex items-center">
      <div aria-hidden="true" className="w-full border-t border-white/15" />
      <div className="relative flex justify-center">
        <span className="bg-gray-900 px-2 text-sm text-gray-400">Continue</span>
      </div>
      <div aria-hidden="true" className="w-full border-t border-white/15" />
    </div>
);

const meta = {
  title: 'Layout/Dividers',
  component: WithlabelComponent,
  tags: ['autodocs'],
  args: {},
} satisfies Meta<typeof WithlabelComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Withlabel: Story = {
  name: 'With label',
};
