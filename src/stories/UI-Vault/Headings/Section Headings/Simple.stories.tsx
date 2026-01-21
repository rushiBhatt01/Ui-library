import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta = {
  title: 'Headings/Section Headings',
};

export default meta;

type Story = StoryObj;

export const Simple: Story = {
  name: 'Simple',
  render: () => (
    <div className="border-b border-white/10 pb-5">
      <h3 className="text-base font-semibold text-white">Job Postings</h3>
    </div>
  )
}

