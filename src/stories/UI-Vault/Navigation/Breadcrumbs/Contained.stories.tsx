import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { HomeIcon } from '@heroicons/react/20/solid'

interface Page {
  name: string;
  href: string;
  current: boolean;
}

const defaultPages: Page[] = [
  { name: 'Projects', href: '#', current: false },
  { name: 'Project Nero', href: '#', current: true },
]

export interface ContainedProps {
  pages?: Page[];
  onNavigate?: (page: Page) => void;
}

const ContainedComponent = ({ pages = defaultPages, onNavigate }: ContainedProps) => (
<nav aria-label="Breadcrumb" className="flex">
      <ol
        role="list"
        className="flex space-x-4 rounded-md bg-gray-800/50 px-6 outline -outline-offset-1 outline-white/10"
      >
        <li className="flex">
          <div className="flex items-center">
            <a href="#" className="text-gray-400 hover:text-gray-300">
              <HomeIcon aria-hidden="true" className="size-5 shrink-0" />
              <span className="sr-only">Home</span>
            </a>
          </div>
        </li>
        {pages.map((page) => (
          <li key={page.name} className="flex">
            <div className="flex items-center">
              <svg
                fill="currentColor"
                viewBox="0 0 24 44"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="h-full w-6 shrink-0 text-white/10"
              >
                <path d="M.293 0l22 22-22 22h1.414l22-22-22-22H.293z" />
              </svg>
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
  component: ContainedComponent,
  tags: ['autodocs'],
  args: {
    pages: defaultPages,
    onNavigate: fn(),
  },
} satisfies Meta<typeof ContainedComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Contained: Story = {
  name: 'Contained',
};
