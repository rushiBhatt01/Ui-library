import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';

export interface SimpleCardFooterProps {
  totalResults?: number;
  currentPage?: number;
  onPageChange?: (page: number) => void;
}

const SimpleCardFooterComponent = ({
  totalResults = 20,
  currentPage = 1,
  onPageChange,
}: SimpleCardFooterProps) => (
<nav
      aria-label="Pagination"
      className="flex items-center justify-between border-t border-white/10 px-4 py-3 sm:px-6"
    >
      <div className="hidden sm:block">
        <p className="text-sm text-gray-300">
          Showing <span className="font-medium">1</span> to <span className="font-medium">10</span> of{' '}
          <span className="font-medium">{totalResults}</span> results
        </p>
      </div>
      <div className="flex flex-1 justify-between sm:justify-end">
        <a
          href="#"
          className="relative inline-flex items-center rounded-md bg-white/10 px-3 py-2 text-sm font-semibold text-gray-200 inset-ring inset-ring-white/5 hover:bg-white/20"
          onClick={(e) => {
            e.preventDefault();
            onPageChange?.(currentPage - 1);
          }}
        >
          Previous
        </a>
        <a
          href="#"
          className="relative ml-3 inline-flex items-center rounded-md bg-white/10 px-3 py-2 text-sm font-semibold text-gray-200 inset-ring inset-ring-white/5 hover:bg-white/20"
          onClick={(e) => {
            e.preventDefault();
            onPageChange?.(currentPage + 1);
          }}
        >
          Next
        </a>
      </div>
    </nav>
);

const meta = {
  title: 'Navigation/Pagination',
  component: SimpleCardFooterComponent,
  tags: ['autodocs'],
  args: {
    totalResults: 20,
    currentPage: 1,
    onPageChange: fn(),
  },
} satisfies Meta<typeof SimpleCardFooterComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const SimpleCardFooter: Story = {
  name: 'Simple card footer',
};
