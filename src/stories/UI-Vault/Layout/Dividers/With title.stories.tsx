import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta = {
  title: 'Layout/Dividers',
};

export default meta;

type Story = StoryObj;

export const Withtitle: Story = {
  name: 'With title',
  render: () => (
    <div className="flex items-center">
      <div aria-hidden="true" className="w-full border-t border-white/15" />
      <div className="relative flex justify-center">
        <span className="bg-gray-900 px-3 text-base font-semibold text-white">Projects</span>
      </div>
      <div aria-hidden="true" className="w-full border-t border-white/15" />
    </div>
  )
}

