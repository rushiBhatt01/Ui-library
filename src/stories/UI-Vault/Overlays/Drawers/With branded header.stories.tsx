import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { useState } from 'react'
import { Dialog, DialogPanel, DialogTitle } from '@headlessui/react'
import { XMarkIcon } from '@heroicons/react/24/outline'

export interface WithBrandedHeaderDrawerProps {
  title?: string;
  description?: string;
  onClose?: () => void;
}

const WithbrandedheaderComponent = ({
  title = 'Panel title',
  description = 'Lorem, ipsum dolor sit amet consectetur adipisicing elit aliquam ad hic recusandae soluta.',
  onClose,
}: WithBrandedHeaderDrawerProps) => {
    const [open, setOpen] = useState(true)

    return (
      <div>
        <button
          onClick={() => setOpen(true)}
          className="rounded-md bg-white/10 px-2.5 py-1.5 text-sm font-semibold text-white inset-ring inset-ring-white/5 hover:bg-white/20"
        >
          Open drawer
        </button>
        <Dialog open={open} onClose={setOpen} className="relative z-10">
          <div className="fixed inset-0" />

          <div className="fixed inset-0 overflow-hidden">
            <div className="absolute inset-0 overflow-hidden">
              <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10 sm:pl-16">
                <DialogPanel
                  transition
                  className="pointer-events-auto w-screen max-w-md transform transition duration-500 ease-in-out data-closed:translate-x-full sm:duration-700"
                >
                  <div className="relative flex h-full flex-col overflow-y-auto bg-gray-800 shadow-xl after:absolute after:inset-y-0 after:left-0 after:w-px after:bg-white/10">
                    <div className="bg-indigo-800 px-4 py-6 sm:px-6">
                      <div className="flex items-center justify-between">
                        <DialogTitle className="text-base font-semibold text-white">{title}</DialogTitle>
                        <div className="ml-3 flex h-7 items-center">
                          <button
                            type="button"
                            onClick={() => { setOpen(false); onClose?.(); }}
                            className="relative rounded-md text-indigo-300 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                          >
                            <span className="absolute -inset-2.5" />
                            <span className="sr-only">Close panel</span>
                            <XMarkIcon aria-hidden="true" className="size-6" />
                          </button>
                        </div>
                      </div>
                      <div className="mt-1">
                        <p className="text-sm text-indigo-200">
                          {description}
                        </p>
                      </div>
                    </div>
                    <div className="relative flex-1 px-4 py-6 sm:px-6">{/* Your content */}</div>
                  </div>
                </DialogPanel>
              </div>
            </div>
          </div>
        </Dialog>
      </div>
    )
  }

const meta = {
  title: 'Overlays/Drawers',
  component: WithbrandedheaderComponent,
  tags: ['autodocs'],
  args: {
    title: 'Panel title',
    description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit aliquam ad hic recusandae soluta.',
    onClose: fn(),
  },
} satisfies Meta<typeof WithbrandedheaderComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Withbrandedheader: Story = {
  name: 'With branded header',
};
