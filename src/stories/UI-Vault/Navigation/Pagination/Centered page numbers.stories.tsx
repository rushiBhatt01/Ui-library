import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { ArrowLongLeftIcon, ArrowLongRightIcon } from '@heroicons/react/20/solid'

export interface CenteredPageNumbersProps {
  totalResults?: number;
  currentPage?: number;
  onPageChange?: (page: number) => void;
}

const CenteredPageNumbersComponent = ({
  totalResults = 97,
  currentPage = 2,
  onPageChange,
}: CenteredPageNumbersProps) => (
<nav className="flex items-center justify-between border-t border-white/10 px-4 sm:px-0">
      <div className="-mt-px flex w-0 flex-1">
        <a
          href="#"
          className="inline-flex items-center border-t-2 border-transparent pt-4 pr-1 text-sm font-medium text-gray-400 hover:border-white/20 hover:text-gray-200"
          onClick={(e) => {
            e.preventDefault();
            onPageChange?.(currentPage - 1);
          }}
        >
          <ArrowLongLeftIcon aria-hidden="true" className="mr-3 size-5 text-gray-500" />
          Previous
        </a>
      </div>
      <div className="hidden md:-mt-px md:flex">
        <a
          href="#"
          className="inline-flex items-center border-t-2 border-transparent px-4 pt-4 text-sm font-medium text-gray-400 hover:border-white/20 hover:text-gray-200"
          onClick={(e) => {
            e.preventDefault();
            onPageChange?.(1);
          }}
        >
          1
        </a>
        {/* Current: "border-indigo-400 text-indigo-400", Default: "border-transparent hover:text-gray-700 text-gray-400 hover:border-white/20" */}
        <a
          href="#"
          aria-current="page"
          className="inline-flex items-center border-t-2 border-indigo-400 px-4 pt-4 text-sm font-medium text-indigo-400"
        >
          2
        </a>
        <a
          href="#"
          className="inline-flex items-center border-t-2 border-transparent px-4 pt-4 text-sm font-medium text-gray-400 hover:border-white/20 hover:text-gray-200"
          onClick={(e) => {
            e.preventDefault();
            onPageChange?.(3);
          }}
        >
          3
        </a>
        <span className="inline-flex items-center border-t-2 border-transparent px-4 pt-4 text-sm font-medium text-gray-500">
          ...
        </span>
        <a
          href="#"
          className="inline-flex items-center border-t-2 border-transparent px-4 pt-4 text-sm font-medium text-gray-400 hover:border-white/20 hover:text-gray-200"
          onClick={(e) => {
            e.preventDefault();
            onPageChange?.(8);
          }}
        >
          8
        </a>
        <a
          href="#"
          className="inline-flex items-center border-t-2 border-transparent px-4 pt-4 text-sm font-medium text-gray-400 hover:border-white/20 hover:text-gray-200"
          onClick={(e) => {
            e.preventDefault();
            onPageChange?.(9);
          }}
        >
          9
        </a>
        <a
          href="#"
          className="inline-flex items-center border-t-2 border-transparent px-4 pt-4 text-sm font-medium text-gray-400 hover:border-white/20 hover:text-gray-200"
          onClick={(e) => {
            e.preventDefault();
            onPageChange?.(10);
          }}
        >
          10
        </a>
      </div>
      <div className="-mt-px flex w-0 flex-1 justify-end">
        <a
          href="#"
          className="inline-flex items-center border-t-2 border-transparent pt-4 pl-1 text-sm font-medium text-gray-400 hover:border-white/20 hover:text-gray-200"
          onClick={(e) => {
            e.preventDefault();
            onPageChange?.(currentPage + 1);
          }}
        >
          Next
          <ArrowLongRightIcon aria-hidden="true" className="ml-3 size-5 text-gray-500" />
        </a>
      </div>
    </nav>
);

const meta = {
  title: 'Navigation/Pagination',
  component: CenteredPageNumbersComponent,
  tags: ['autodocs'],
  args: {
    totalResults: 97,
    currentPage: 2,
    onPageChange: fn(),
  },
} satisfies Meta<typeof CenteredPageNumbersComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const CenteredPageNumbers: Story = {
  name: 'Centered page numbers',
};
