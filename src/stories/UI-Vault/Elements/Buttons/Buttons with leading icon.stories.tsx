import type { Meta, StoryObj } from '@storybook/react-vite';
  import { CheckCircleIcon } from '@heroicons/react/20/solid'

const ButtonswithleadingiconComponent = () => (
<>

      <button
        type="button"
        className="inline-flex items-center gap-x-1.5 rounded-md bg-indigo-500 px-2.5 py-1.5 text-sm font-semibold text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
      >
        <CheckCircleIcon aria-hidden="true" className="-ml-0.5 size-5" />
        Button text
      </button>
      <button
        type="button"
        className="inline-flex items-center gap-x-1.5 rounded-md bg-indigo-500 px-3 py-2 text-sm font-semibold text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
      >
        <CheckCircleIcon aria-hidden="true" className="-ml-0.5 size-5" />
        Button text
      </button>
      <button
        type="button"
        className="inline-flex items-center gap-x-2 rounded-md bg-indigo-500 px-3.5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
      >
        <CheckCircleIcon aria-hidden="true" className="-ml-0.5 size-5" />
        Button text
      </button>
    </>
);

const meta = {
  title: 'Elements/Buttons',
  component: ButtonswithleadingiconComponent,
  tags: ['autodocs'],
  args: {},
} satisfies Meta<typeof ButtonswithleadingiconComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Buttonswithleadingicon: Story = {
  name: 'Buttons with leading icon',
};
