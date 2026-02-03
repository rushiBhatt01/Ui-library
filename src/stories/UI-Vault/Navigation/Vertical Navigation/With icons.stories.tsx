import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import {
  CalendarIcon,
  ChartPieIcon,
  DocumentDuplicateIcon,
  FolderIcon,
  HomeIcon,
  UsersIcon,
} from '@heroicons/react/24/outline'

interface NavItem {
  name: string;
  href: string;
  icon: React.ForwardRefExoticComponent<React.SVGProps<SVGSVGElement>>;
  current: boolean;
}

const defaultNavigation: NavItem[] = [
  { name: 'Dashboard', href: '#', icon: HomeIcon, current: true },
  { name: 'Team', href: '#', icon: UsersIcon, current: false },
  { name: 'Projects', href: '#', icon: FolderIcon, current: false },
  { name: 'Calendar', href: '#', icon: CalendarIcon, current: false },
  { name: 'Documents', href: '#', icon: DocumentDuplicateIcon, current: false },
  { name: 'Reports', href: '#', icon: ChartPieIcon, current: false },
]

function classNames(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(' ')
}

export interface WithiconsProps {
  navigation?: NavItem[];
  onNavigate?: (item: NavItem) => void;
}

const WithiconsComponent = ({ navigation = defaultNavigation, onNavigate }: WithiconsProps) => (
<nav aria-label="Sidebar" className="flex flex-1 flex-col">
      <ul role="list" className="-mx-2 space-y-1">
        {navigation.map((item) => (
          <li key={item.name}>
            <a
              href={item.href}
              className={classNames(
                item.current ? 'bg-white/5 text-white' : 'text-gray-300 hover:bg-white/5 hover:text-white',
                'group flex gap-x-3 rounded-md p-2 text-sm/6 font-semibold',
              )}
              onClick={(e) => {
                e.preventDefault();
                onNavigate?.(item);
              }}
            >
              <item.icon
                aria-hidden="true"
                className={classNames(
                  item.current ? 'text-white' : 'text-gray-500 group-hover:text-white',
                  'size-6 shrink-0',
                )}
              />
              {item.name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
);

const meta = {
  title: 'Navigation/Vertical Navigation',
  component: WithiconsComponent,
  tags: ['autodocs'],
  args: {
    navigation: defaultNavigation,
    onNavigate: fn(),
  },
} satisfies Meta<typeof WithiconsComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Withicons: Story = {
  name: 'With icons',
};
