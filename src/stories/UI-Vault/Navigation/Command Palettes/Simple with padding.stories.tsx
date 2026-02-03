import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import {
  Combobox,
  ComboboxInput,
  ComboboxOption,
  ComboboxOptions,
  Dialog,
  DialogPanel,
  DialogBackdrop,
} from '@headlessui/react'
import { UsersIcon } from '@heroicons/react/24/outline'
import { useState } from 'react'

const people = [
  { id: 1, name: 'Leslie Alexander', url: '#' },
  // More people...
]

export interface SimpleWithPaddingCommandPaletteProps {
  placeholder?: string;
  emptyMessage?: string;
  onSelect?: (item: unknown) => void;
}

const SimplewithpaddingComponent = ({
  placeholder = 'Search...',
  emptyMessage = 'No people found using that search term.',
  onSelect,
}: SimpleWithPaddingCommandPaletteProps) => {
    const [query, setQuery] = useState('')
    const [open, setOpen] = useState(true)

    const filteredPeople =
      query === ''
        ? []
        : people.filter((person) => {
          return person.name.toLowerCase().includes(query.toLowerCase())
        })

    return (
      <Dialog
        className="relative z-10"
        open={open}
        onClose={() => {
          setOpen(false)
          setQuery('')
        }}
      >
        <DialogBackdrop
          transition
          className="fixed inset-0 bg-gray-900/50 transition-opacity data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in"
        />

        <div className="fixed inset-0 z-10 w-screen overflow-y-auto p-4 sm:p-6 md:p-20">
          <DialogPanel
            transition
            className="mx-auto max-w-xl transform rounded-xl bg-gray-900 p-2 shadow-2xl outline-1 -outline-offset-1 outline-white/10 transition-all data-closed:scale-95 data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in"
          >
            <Combobox
              onChange={(person: { url: string } | null) => {
                if (person) {
                  onSelect?.(person)
                  window.location.href = person.url
                }
              }}
            >
              <ComboboxInput
                autoFocus
                className="w-full rounded-md bg-white/5 px-4 py-2.5 text-white outline-hidden placeholder:text-gray-400 sm:text-sm"
                placeholder={placeholder}
                onChange={(event) => setQuery(event.target.value)}
                onBlur={() => setQuery('')}
              />

              {filteredPeople.length > 0 && (
                <ComboboxOptions static className="-mb-2 max-h-72 scroll-py-2 overflow-y-auto py-2 text-sm text-gray-200">
                  {filteredPeople.map((person) => (
                    <ComboboxOption
                      key={person.id}
                      value={person}
                      className="cursor-default rounded-md px-4 py-2 select-none data-focus:bg-indigo-500 data-focus:text-white data-focus:outline-hidden"
                    >
                      {person.name}
                    </ComboboxOption>
                  ))}
                </ComboboxOptions>
              )}

              {query !== '' && filteredPeople.length === 0 && (
                <div className="px-4 py-14 text-center sm:px-14">
                  <UsersIcon className="mx-auto size-6 text-gray-500" aria-hidden="true" />
                  <p className="mt-4 text-sm text-gray-200">{emptyMessage}</p>
                </div>
              )}
            </Combobox>
          </DialogPanel>
        </div>
      </Dialog>
    )
  }

const meta = {
  title: 'Navigation/Command Palettes',
  component: SimplewithpaddingComponent,
  tags: ['autodocs'],
  args: {
    placeholder: 'Search...',
    emptyMessage: 'No people found using that search term.',
    onSelect: fn(),
  },
} satisfies Meta<typeof SimplewithpaddingComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Simplewithpadding: Story = {
  name: 'Simple with padding',
};
