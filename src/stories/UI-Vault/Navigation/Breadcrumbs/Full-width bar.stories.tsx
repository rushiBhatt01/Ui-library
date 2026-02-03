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

export interface FullwidthbarProps {
  pages?: Page[];
  onNavigate?: (page: Page) => void;
}

const FullwidthbarComponent = ({ pages = defaultPages, onNavigate }: FullwidthbarProps) => (
<nav aria-label="Breadcrumb" className="flex border-b border-white/10 bg-gray-800/50">
      <ol role="list" className="mx-auto flex w-full max-w-(--breakpoint-xl) space-x-4 px-4 sm:px-6 lg:px-8">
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
  component: FullwidthbarComponent,
  tags: ['autodocs'],
  args: {
    pages: defaultPages,
    onNavigate: fn(),
  },
} satisfies Meta<typeof FullwidthbarComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Fullwidthbar: Story = {
  name: 'Full-width bar',
};
