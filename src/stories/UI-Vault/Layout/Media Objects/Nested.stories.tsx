import type { Meta, StoryObj } from '@storybook/react-vite';

const NestedComponent = () => (
<div className="flex">
      <div className="mr-4 shrink-0">
        <svg
          fill="none"
          stroke="currentColor"
          viewBox="0 0 200 200"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="size-16 border border-white/15 bg-gray-900 text-white/15"
        >
          <path d="M0 0l200 200M0 200L200 0" strokeWidth={1} vectorEffect="non-scaling-stroke" />
        </svg>
      </div>
      <div>
        <h4 className="text-lg font-bold text-white">Lorem ipsum</h4>
        <p className="mt-1 text-gray-400">
          Repudiandae sint consequuntur vel. Amet ut nobis explicabo numquam expedita quia omnis voluptatem. Minus
          quidem ipsam quia iusto.
        </p>

        <div className="mt-6 flex">
          <div className="mr-4 shrink-0">
            <svg
              fill="none"
              stroke="currentColor"
              viewBox="0 0 200 200"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="size-12 border border-white/15 bg-gray-900 text-white/15"
            >
              <path d="M0 0l200 200M0 200L200 0" strokeWidth={1} vectorEffect="non-scaling-stroke" />
            </svg>
          </div>
          <div>
            <h4 className="text-lg font-bold text-white">Lorem ipsum</h4>
            <p className="mt-1 text-gray-400">
              Repudiandae sint consequuntur vel. Amet ut nobis explicabo numquam expedita quia omnis voluptatem. Minus
              quidem ipsam quia iusto.
            </p>
          </div>
        </div>
        <div className="mt-6 flex">
          <div className="mr-4 shrink-0">
            <svg
              fill="none"
              stroke="currentColor"
              viewBox="0 0 200 200"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="size-12 border border-white/15 bg-gray-900 text-white/15"
            >
              <path d="M0 0l200 200M0 200L200 0" strokeWidth={1} vectorEffect="non-scaling-stroke" />
            </svg>
          </div>
          <div>
            <h4 className="text-lg font-bold text-white">Lorem ipsum</h4>
            <p className="mt-1 text-gray-400">
              Repudiandae sint consequuntur vel. Amet ut nobis explicabo numquam expedita quia omnis voluptatem. Minus
              quidem ipsam quia iusto.
            </p>
          </div>
        </div>
      </div>
    </div>
);

const meta = {
  title: 'Layout/Media Objects',
  component: NestedComponent,
  tags: ['autodocs'],
  args: {},
} satisfies Meta<typeof NestedComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Nested: Story = {
  name: 'Nested',
};
