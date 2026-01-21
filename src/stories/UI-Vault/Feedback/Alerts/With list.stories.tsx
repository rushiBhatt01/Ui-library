import type { Meta, StoryObj } from '@storybook/react';
import { XCircleIcon } from '@heroicons/react/20/solid'

const meta: Meta = {
    title: 'Feedback/Alerts',
};

export default meta;

type Story = StoryObj;

export const WithList: Story = {
    name: 'With list',
    render: () => (
        
    <div className="rounded-md bg-red-500/15 p-4 outline outline-red-500/25">
      <div className="flex">
        <div className="shrink-0">
          <XCircleIcon aria-hidden="true" className="size-5 text-red-400" />
        </div>
        <div className="ml-3">
          <h3 className="text-sm font-medium text-red-200">There were 2 errors with your submission</h3>
          <div className="mt-2 text-sm text-red-200/80">
            <ul role="list" className="list-disc space-y-1 pl-5">
              <li>Your password must be at least 8 characters</li>
              <li>Your password must include at least one pro wrestling finishing move</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

