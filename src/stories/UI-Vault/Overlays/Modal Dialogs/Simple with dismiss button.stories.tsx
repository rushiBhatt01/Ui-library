import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { useState } from 'react'
import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react'
import { ExclamationTriangleIcon, XMarkIcon } from '@heroicons/react/24/outline'

export interface SimplewithdismissbuttonProps {
  title?: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm?: () => void;
  onCancel?: () => void;
  onDismiss?: () => void;
}

const SimplewithdismissbuttonComponent = ({
  title = 'Deactivate account',
  description = 'Are you sure you want to deactivate your account? All of your data will be permanently removed from our servers forever. This action cannot be undone.',
  confirmLabel = 'Deactivate',
  cancelLabel = 'Cancel',
  onConfirm,
  onCancel,
  onDismiss,
}: SimplewithdismissbuttonProps) => {
    const [open, setOpen] = useState(true)

    return (
      <div>
        <button
          onClick={() => setOpen(true)}
          className="rounded-md bg-white/10 px-2.5 py-1.5 text-sm font-semibold text-white inset-ring inset-ring-white/5 hover:bg-white/20"
        >
          Open dialog
        </button>
        <Dialog open={open} onClose={setOpen} className="relative z-10">
          <DialogBackdrop
            transition
            className="fixed inset-0 bg-gray-900/50 transition-opacity data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in"
          />

          <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
            <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
              <DialogPanel
                transition
                className="relative transform overflow-hidden rounded-lg bg-gray-800 px-4 pt-5 pb-4 text-left shadow-xl outline -outline-offset-1 outline-white/10 transition-all data-closed:translate-y-4 data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in sm:my-8 sm:w-full sm:max-w-lg sm:p-6 data-closed:sm:translate-y-0 data-closed:sm:scale-95"
              >
                <div className="absolute top-0 right-0 hidden pt-4 pr-4 sm:block">
                  <button
                    type="button"
                    onClick={() => { setOpen(false); onDismiss?.(); }}
                    className="rounded-md bg-gray-800 text-gray-400 hover:text-gray-300 focus:outline-2 focus:outline-offset-2 focus:outline-white"
                  >
                    <span className="sr-only">Close</span>
                    <XMarkIcon aria-hidden="true" className="size-6" />
                  </button>
                </div>
                <div className="sm:flex sm:items-start">
                  <div className="mx-auto flex size-12 shrink-0 items-center justify-center rounded-full bg-red-500/10 sm:mx-0 sm:size-10">
                    <ExclamationTriangleIcon aria-hidden="true" className="size-6 text-red-400" />
                  </div>
                  <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left">
                    <DialogTitle as="h3" className="text-base font-semibold text-white">
                      {title}
                    </DialogTitle>
                    <div className="mt-2">
                      <p className="text-sm text-gray-400">
                        {description}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="mt-5 sm:mt-4 sm:flex sm:flex-row-reverse">
                  <button
                    type="button"
                    onClick={() => { setOpen(false); onConfirm?.(); }}
                    className="inline-flex w-full justify-center rounded-md bg-red-500 px-3 py-2 text-sm font-semibold text-white hover:bg-red-400 sm:ml-3 sm:w-auto"
                  >
                    {confirmLabel}
                  </button>
                  <button
                    type="button"
                    onClick={() => { setOpen(false); onCancel?.(); }}
                    className="mt-3 inline-flex w-full justify-center rounded-md bg-white/10 px-3 py-2 text-sm font-semibold text-white inset-ring-1 inset-ring-white/5 hover:bg-white/20 sm:mt-0 sm:w-auto"
                  >
                    {cancelLabel}
                  </button>
                </div>
              </DialogPanel>
            </div>
          </div>
        </Dialog>
      </div>
    )
  }

const meta = {
  title: 'Overlays/Modal Dialogs',
  component: SimplewithdismissbuttonComponent,
  tags: ['autodocs'],
  args: {
    title: 'Deactivate account',
    description: 'Are you sure you want to deactivate your account? All of your data will be permanently removed from our servers forever. This action cannot be undone.',
    confirmLabel: 'Deactivate',
    cancelLabel: 'Cancel',
    onConfirm: fn(),
    onCancel: fn(),
    onDismiss: fn(),
  },
} satisfies Meta<typeof SimplewithdismissbuttonComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Simplewithdismissbutton: Story = {
  name: 'Simple with dismiss button',
};
