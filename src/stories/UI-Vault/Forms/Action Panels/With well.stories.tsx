import type { Meta, StoryObj } from '@storybook/react-vite';

const WithWellComponent = () => (
<div>{/* Add your component code here */}</div>
);

const meta = {
  title: 'Forms/Action Panels',
  component: WithWellComponent,
  tags: ['autodocs'],
  args: {},
} satisfies Meta<typeof WithWellComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithWell: Story = {
  name: 'With well',
};
