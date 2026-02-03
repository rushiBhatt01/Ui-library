import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { ChevronRightIcon, HomeIcon } from '@heroicons/react/20/solid'

interface Page {
  name: string;
  href: string;
  current: boolean;
}

const defaultPages: Page[] = [
  { name: 'Projects', href: '#', current: false },
  { name: 'Project Nero', href: '#', current: true },
]

export interface SimplewithchevronsProps {
  pages?: Page[];
  onNavigate?: (page: Page) => void;
}

const SimplewithchevronsComponent = ({ pages = defaultPages, onNavigate }: SimplewithchevronsProps) => (
<nav aria-label="Breadcrumb" className="flex">
      <ol role="list" className="flex items-center space-x-4">
        <li>
          <div>
            <a href="#" className="text-gray-500 hover:text-gray-300">
              <HomeIcon aria-hidden="true" className="size-5 shrink-0" />
              <span className="sr-only">Home</span>
            </a>
          </div>
        </li>
        {pages.map((page) => (
          <li key={page.name}>
            <div className="flex items-center">
              <ChevronRightIcon aria-hidden="true" className="size-5 shrink-0 text-gray-500" />
              <a
                href={page.href}
                aria-current={page.current ? 'page' : undefined}
                className="ml-4 text-sm font-medium text-gray-400 hover:text-gray-200"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate?.(page);
                }}
              >
                {page.name}
              </a>
            </div>
          </li>
        ))}
      </ol>
    </nav>
);

const meta = {
  title: 'Navigation/Breadcrumbs',
  component: SimplewithchevronsComponent,
  tags: ['autodocs'],
  args: {
    pages: defaultPages,
    onNavigate: fn(),
  },
} satisfies Meta<typeof SimplewithchevronsComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Simplewithchevrons: Story = {
  name: 'Simple with chevrons',
};
