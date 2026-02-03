import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';

const defaultStages = [
  { label: 'Copying files', status: 'complete' },
  { label: 'Migrating database', status: 'current' },
  { label: 'Compiling assets', status: 'upcoming' },
  { label: 'Deployed', status: 'upcoming' },
]

interface ProgressbarProps {
  statusText: string;
  progressPercent: number;
  stages: { label: string; status: string }[];
  onProgressClick: () => void;
}

const ProgressbarComponent = ({
  statusText = 'Migrating MySQL database...',
  progressPercent = 37.5,
  stages = defaultStages,
  onProgressClick,
}: ProgressbarProps) => (
<div>
      <h4 className="sr-only">Status</h4>
      <p className="text-sm font-medium text-white">{statusText}</p>
      <div aria-hidden="true" className="mt-6" onClick={onProgressClick}>
        <div className="overflow-hidden rounded-full bg-white/10">
          <div style={{ width: `${progressPercent}%` }} className="h-2 rounded-full bg-indigo-500" />
        </div>
        <div className="mt-6 hidden grid-cols-4 text-sm font-medium text-gray-400 sm:grid">
          {stages.map((stage, idx) => (
            <div
              key={stage.label}
              className={
                stage.status === 'complete' || stage.status === 'current'
                  ? idx === 0
                    ? 'text-indigo-400'
                    : idx === stages.length - 1
                      ? 'text-right text-indigo-400'
                      : 'text-center text-indigo-400'
                  : idx === 0
                    ? ''
                    : idx === stages.length - 1
                      ? 'text-right'
                      : 'text-center'
              }
            >
              {stage.label}
            </div>
          ))}
        </div>
      </div>
    </div>
);

const meta = {
  title: 'Navigation/Progress Bars',
  component: ProgressbarComponent,
  tags: ['autodocs'],
  args: {
    statusText: 'Migrating MySQL database...',
    progressPercent: 37.5,
    stages: defaultStages,
    onProgressClick: fn(),
  },
} satisfies Meta<typeof ProgressbarComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Progressbar: Story = {
  name: 'Progress bar',
};
