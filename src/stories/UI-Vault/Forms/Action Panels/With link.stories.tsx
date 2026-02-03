import type { Meta, StoryObj } from '@storybook/react-vite';

const WithLinkComponent = () => (
<div className="bg-gray-800/50 outline -outline-offset-1 outline-white/10 sm:rounded-lg">
      <div className="px-4 py-5 sm:p-6">
        <h3 className="text-base font-semibold text-white">Continuous Integration</h3>
        <div className="mt-2 max-w-xl text-sm text-gray-400">
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi, totam at reprehenderit maxime aut beatae
            ad.
          </p>
        </div>
        <div className="mt-3 text-sm/6">
          <a href="#" className="font-semibold text-indigo-400 hover:text-indigo-300">
            Learn more about our CI features
            <span aria-hidden="true"> &rarr;</span>
          </a>
        </div>
      </div>
    </div>
);

const meta = {
  title: 'Forms/Action Panels',
  component: WithLinkComponent,
  tags: ['autodocs'],
  args: {},
} satisfies Meta<typeof WithLinkComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithLink: Story = {
  name: 'With link',
};
