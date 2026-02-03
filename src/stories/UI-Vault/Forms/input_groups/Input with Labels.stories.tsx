import type { Meta, StoryObj } from '@storybook/react-vite';

const InputWithLabelsComponent = () => (
<div>
      <label htmlFor="email" className="block text-sm/6 font-medium text-white">
        Email
      </label>
      <div className="mt-2">
        <input
          id="email"
          name="email"
          type="email"
          placeholder="you@example.com"
          className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
        />
      </div>
    </div>
);

const meta = {
  title: 'Forms/Input Groups',
  component: InputWithLabelsComponent,
  tags: ['autodocs'],
  args: {},
} satisfies Meta<typeof InputWithLabelsComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const InputWithLabels: Story = {
  name: 'Input with labels',
};
