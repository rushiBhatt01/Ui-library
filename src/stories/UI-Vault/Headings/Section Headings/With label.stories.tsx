import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta = {
  title: 'Headings/Section Headings',
};

export default meta;

type Story = StoryObj;

export const Withlabel: Story = {
  name: 'With label',
  render: () => (
 
    <div className="border-b border-white/10 pb-5">
      <div className="-mt-2 -ml-2 flex flex-wrap items-baseline">
        <h3 className="mt-2 ml-2 text-base font-semibold text-white">Job Postings</h3>
        <p className="mt-1 ml-2 truncate text-sm text-gray-400">in Engineering</p>
      </div>
    </div>
  )
}
