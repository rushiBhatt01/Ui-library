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
import { ChevronRightIcon, MagnifyingGlassIcon } from '@heroicons/react/20/solid'
import { UsersIcon } from '@heroicons/react/24/outline'
import { useState } from 'react'

interface Person {
  id: number;
  name: string;
  phone: string;
  email: string;
  role: string;
  url: string;
  profileUrl: string;
  imageUrl: string;
}

const people: Person[] = [
  {
    id: 1,
    name: 'Leslie Alexander',
    phone: '1-493-747-9031',
    email: 'lesliealexander@example.com',
    role: 'Co-Founder / CEO',
    url: 'https://example.com',
    profileUrl: '#',
    imageUrl:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
  },
  // More people...
]

function classNames(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(' ')
}

export interface WithPreviewCommandPaletteProps {
  placeholder?: string;
  emptyMessage?: string;
  onSelect?: (item: unknown) => void;
}

const WithpreviewComponent = ({
  placeholder = 'Search...',
  emptyMessage = "We couldn't find anything with that term. Please try again.",
  onSelect,
}: WithPreviewCommandPaletteProps) => {
    const [query, setQuery] = useState('')
    const [open, setOpen] = useState(true)

    const filteredPeople =
      query === ''
        ? []
        : people.filter((person) => {
          return person.name.toLowerCase().includes(query.toLowerCase())
        })

    // Use first person as recent since we only have one
    const recent = people.length > 0 ? [people[0]] : []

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
            className="mx-auto max-w-3xl transform divide-y divide-white/10 overflow-hidden rounded-xl bg-gray-900 shadow-2xl outline-1 -outline-offset-1 outline-white/10 transition-all data-closed:scale-95 data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in"
          >
            <Combobox
              onChange={(person: Person | null) => {
                if (person) {
                  onSelect?.(person)
                  window.location.href = person.url
                }
              }}
            >
              {({ activeOption }) => (
                <>
                  <div className="grid grid-cols-1">
                    <ComboboxInput
                      autoFocus
                      className="col-start-1 row-start-1 h-12 w-full bg-gray-900 pr-4 pl-11 text-base text-white outline-hidden placeholder:text-gray-500 sm:text-sm"
                      placeholder={placeholder}
                      onChange={(event) => setQuery(event.target.value)}
                      onBlur={() => setQuery('')}
                    />
                    <MagnifyingGlassIcon
                      className="pointer-events-none col-start-1 row-start-1 ml-4 size-5 self-center text-gray-500"
                      aria-hidden="true"
                    />
                  </div>

                  {(query === '' || filteredPeople.length > 0) && (
                    <ComboboxOptions as="div" static hold className="flex transform-gpu divide-x divide-white/10">
                      <div
                        className={classNames(
                          'max-h-96 min-w-0 flex-auto scroll-py-4 overflow-y-auto px-6 py-4',
                          Boolean(activeOption) && 'sm:h-96',
                        )}
                      >
                        {query === '' && (
                          <h2 className="mt-2 mb-4 text-xs font-semibold text-gray-400">Recent searches</h2>
                        )}
                        <div className="-mx-2 text-sm text-gray-300">
                          {(query === '' ? recent : filteredPeople).map((person) => (
                            <ComboboxOption
                              as="div"
                              key={person.id}
                              value={person}
                              className="group flex cursor-default items-center rounded-md p-2 select-none data-focus:bg-white/5 data-focus:text-white data-focus:outline-hidden"
                            >
                              <img
                                src={person.imageUrl}
                                alt=""
                                className="size-6 flex-none rounded-full bg-gray-800 outline -outline-offset-1 outline-white/10"
                              />
                              <span className="ml-3 flex-auto truncate">{person.name}</span>
                              <ChevronRightIcon
                                className="ml-3 hidden size-5 flex-none text-gray-500 group-data-focus:block"
                                aria-hidden="true"
                              />
                            </ComboboxOption>
                          ))}
                        </div>
                      </div>

                      {activeOption && (
                        <div className="hidden h-96 w-1/2 flex-none flex-col divide-y divide-white/10 overflow-y-auto sm:flex">
                          <div className="flex-none p-6 text-center">
                            <img
                              src={(activeOption as Person).imageUrl}
                              alt=""
                              className="mx-auto size-16 rounded-full bg-gray-800 outline -outline-offset-1 outline-white/10"
                            />
                            <h2 className="mt-3 font-semibold text-white">{(activeOption as Person).name}</h2>
                            <p className="text-sm/6 text-gray-400">{(activeOption as Person).role}</p>
                          </div>
                          <div className="flex flex-auto flex-col justify-between p-6">
                            <dl className="grid grid-cols-1 gap-x-6 gap-y-3 text-sm text-gray-300">
                              <dt className="col-end-1 font-semibold text-white">Phone</dt>
                              <dd>{(activeOption as Person).phone}</dd>
                              <dt className="col-end-1 font-semibold text-white">URL</dt>
                              <dd className="truncate">
                                <a href={(activeOption as Person).url} className="text-indigo-400 underline">
                                  {(activeOption as Person).url}
                                </a>
                              </dd>
                              <dt className="col-end-1 font-semibold text-white">Email</dt>
                              <dd className="truncate">
                                <a href={`mailto:${(activeOption as Person).email}`} className="text-indigo-400 underline">
                                  {(activeOption as Person).email}
                                </a>
                              </dd>
                            </dl>
                            <button
                              type="button"
                              className="mt-6 w-full rounded-md bg-indigo-500 px-3 py-2 text-sm font-semibold text-white shadow-xs hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
                            >
                              Send message
                            </button>
                          </div>
                        </div>
                      )}
                    </ComboboxOptions>
                  )}

                  {query !== '' && filteredPeople.length === 0 && (
                    <div className="px-6 py-14 text-center text-sm sm:px-14">
                      <UsersIcon className="mx-auto size-6 text-gray-500" aria-hidden="true" />
                      <p className="mt-4 font-semibold text-white">No people found</p>
                      <p className="mt-2 text-gray-400">{emptyMessage}</p>
                    </div>
                  )}
                </>
              )}
            </Combobox>
          </DialogPanel>
        </div>
      </Dialog>
    )
  }

const meta = {
  title: 'Navigation/Command Palettes',
  component: WithpreviewComponent,
  tags: ['autodocs'],
  args: {
    placeholder: 'Search...',
    emptyMessage: "We couldn't find anything with that term. Please try again.",
    onSelect: fn(),
  },
} satisfies Meta<typeof WithpreviewComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Withpreview: Story = {
  name: 'With preview',
};
