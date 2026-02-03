import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';

interface NavItem {
  name: string;
  href: string;
  current: boolean;
}

const defaultNavigation: NavItem[] = [
  { name: 'Dashboard', href: '#', current: true },
  { name: 'Team', href: '#', current: false },
  { name: 'Projects', href: '#', current: false },
  { name: 'Calendar', href: '#', current: false },
  { name: 'Documents', href: '#', current: false },
  { name: 'Reports', href: '#', current: false },
]

function classNames(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(' ')
}

export interface SimpleProps {
  navigation?: NavItem[];
  onNavigate?: (item: NavItem) => void;
}

const SimpleComponent = ({ navigation = defaultNavigation, onNavigate }: SimpleProps) => (
<nav aria-label="Sidebar" className="flex flex-1 flex-col">
      <ul role="list" className="-mx-2 space-y-1">
        {navigation.map((item) => (
          <li key={item.name}>
            <a
              href={item.href}
              className={classNames(
                item.current ? 'bg-white/5 text-white' : 'text-gray-300 hover:bg-white/5 hover:text-white',
                'group flex gap-x-3 rounded-md p-2 pl-3 text-sm/6 font-semibold',
              )}
              onClick={(e) => {
                e.preventDefault();
                onNavigate?.(item);
              }}
            >
              {item.name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
);

const meta = {
  title: 'Navigation/Vertical Navigation',
  component: SimpleComponent,
  tags: ['autodocs'],
  args: {
    navigation: defaultNavigation,
    onNavigate: fn(),
  },
} satisfies Meta<typeof SimpleComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Simple: Story = {
  name: 'Simple',
};
