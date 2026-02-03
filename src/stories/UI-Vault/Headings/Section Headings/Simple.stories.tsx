import type { Meta, StoryObj } from '@storybook/react-vite';

const SimpleComponent = () => (
<div className="border-b border-white/10 pb-5">
      <h3 className="text-base font-semibold text-white">Job Postings</h3>
    </div>
);

const meta = {
  title: 'Headings/Section Headings',
  component: SimpleComponent,
  tags: ['autodocs'],
  args: {},
} satisfies Meta<typeof SimpleComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Simple: Story = {
  name: 'Simple',
};
