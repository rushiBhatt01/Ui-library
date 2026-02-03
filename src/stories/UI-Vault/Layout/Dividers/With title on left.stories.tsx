import type { Meta, StoryObj } from '@storybook/react-vite';

const WithtitleonleftComponent = () => (
<div className="flex items-center">
      <div className="relative flex justify-start">
        <span className="bg-gray-900 pr-3 text-base font-semibold text-white">Projects</span>
      </div>
      <div aria-hidden="true" className="w-full border-t border-white/15" />
    </div>
);

const meta = {
  title: 'Layout/Dividers',
  component: WithtitleonleftComponent,
  tags: ['autodocs'],
  args: {},
} satisfies Meta<typeof WithtitleonleftComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Withtitleonleft: Story = {
  name: 'With title on left',
};
