import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';

interface NavItem {
  name: string;
  href: string;
  count?: string;
  current: boolean;
}

const defaultNavigation: NavItem[] = [
  { name: 'Dashboard', href: '#', count: '5', current: true },
  { name: 'Team', href: '#', current: false },
  { name: 'Projects', href: '#', count: '12', current: false },
  { name: 'Calendar', href: '#', count: '20+', current: false },
  { name: 'Documents', href: '#', current: false },
  { name: 'Reports', href: '#', current: false },
]

function classNames(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(' ')
}

export interface WithbadgesProps {
  navigation?: NavItem[];
  onNavigate?: (item: NavItem) => void;
}

const WithbadgesComponent = ({ navigation = defaultNavigation, onNavigate }: WithbadgesProps) => (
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
              {item.count ? (
                <span
                  aria-hidden="true"
                  className="ml-auto w-9 min-w-max rounded-full bg-gray-900 px-2.5 py-0.5 text-center text-xs/5 font-medium whitespace-nowrap text-gray-400 outline-1 -outline-offset-1 outline-white/10"
                >
                  {item.count}
                </span>
              ) : null}
            </a>
          </li>
        ))}
      </ul>
    </nav>
);

const meta = {
  title: 'Navigation/Vertical Navigation',
  component: WithbadgesComponent,
  tags: ['autodocs'],
  args: {
    navigation: defaultNavigation,
    onNavigate: fn(),
  },
} satisfies Meta<typeof WithbadgesComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Withbadges: Story = {
  name: 'With badges',
};
