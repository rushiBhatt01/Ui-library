import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta = {
  title: 'Headings/Card Headings',
};

export default meta;

type Story = StoryObj;

export const Simple: Story = {
  name: 'Simple',
  render: () => (

    <div className="border-b border-white/10 px-4 py-5 sm:px-6">
      <h3 className="text-base font-semibold text-white">Job Postings</h3>
    </div>
  )
}
