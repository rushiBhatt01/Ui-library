import type { Meta, StoryObj } from '@storybook/react-vite';
 const tabs = [
  { name: 'Open', href: '#', current: true },
  { name: 'Closed', href: '#', current: false },
]

function classNames(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(' ')
}

const WithinlinetabsComponent = () => (
<div className="border-b border-white/10">
      <div className="sm:flex sm:items-baseline">
        <h3 className="text-base font-semibold text-white">Issues</h3>
        <div className="mt-4 sm:mt-0 sm:ml-10">
          <nav className="-mb-px flex space-x-8">
            {tabs.map((tab) => (
              <a
                key={tab.name}
                href={tab.href}
                aria-current={tab.current ? 'page' : undefined}
                className={classNames(
                  tab.current
                    ? 'border-indigo-400 text-indigo-400'
                    : 'border-transparent text-gray-400 hover:border-white/20 hover:text-white',
                  'border-b-2 px-1 pb-4 text-sm font-medium whitespace-nowrap',
                )}
              >
                {tab.name}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </div>
);

const meta = {
  title: 'Headings/Section Headings',
  component: WithinlinetabsComponent,
  tags: ['autodocs'],
  args: {},
} satisfies Meta<typeof WithinlinetabsComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Withinlinetabs: Story = {
  name: 'With inline tabs',
};
