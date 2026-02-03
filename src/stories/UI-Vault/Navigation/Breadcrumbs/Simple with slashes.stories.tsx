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

export interface SimplewithslashesProps {
  pages?: Page[];
  onNavigate?: (page: Page) => void;
}

const SimplewithslashesComponent = ({ pages = defaultPages, onNavigate }: SimplewithslashesProps) => (
<nav aria-label="Breadcrumb" className="flex">
      <ol role="list" className="flex items-center space-x-4">
        <li>
          <div>
            <a href="#" className="text-gray-400 hover:text-gray-300">
              <HomeIcon aria-hidden="true" className="size-5 shrink-0" />
              <span className="sr-only">Home</span>
            </a>
          </div>
        </li>
        {pages.map((page) => (
          <li key={page.name}>
            <div className="flex items-center">
              <svg fill="currentColor" viewBox="0 0 20 20" aria-hidden="true" className="size-5 shrink-0 text-gray-600">
                <path d="M5.555 17.776l8-16 .894.448-8 16-.894-.448z" />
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
  component: SimplewithslashesComponent,
  tags: ['autodocs'],
  args: {
    pages: defaultPages,
    onNavigate: fn(),
  },
} satisfies Meta<typeof SimplewithslashesComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Simplewithslashes: Story = {
  name: 'Simple with slashes',
};
