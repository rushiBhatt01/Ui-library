import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';

const defaultSteps = [
  { name: 'Step 1', href: '#', status: 'complete' },
  { name: 'Step 2', href: '#', status: 'current' },
  { name: 'Step 3', href: '#', status: 'upcoming' },
  { name: 'Step 4', href: '#', status: 'upcoming' },
]

interface BulletsProps {
  steps: { name: string; href: string; status: string }[];
  onStepClick: (step: { name: string; href: string; status: string }, index: number) => void;
}

const BulletsComponent = ({ steps = defaultSteps, onStepClick }: BulletsProps) => (
<nav aria-label="Progress" className="flex items-center justify-center">
      <p className="text-sm font-medium text-white">
        Step {steps.findIndex((step) => step.status === 'current') + 1} of {steps.length}
      </p>
      <ol role="list" className="ml-8 flex items-center space-x-5">
        {steps.map((step, index) => (
          <li key={step.name}>
            {step.status === 'complete' ? (
              <a href={step.href} onClick={(e) => { e.preventDefault(); onStepClick(step, index); }} className="block size-2.5 rounded-full bg-indigo-500 hover:bg-indigo-400">
                <span className="sr-only">{step.name}</span>
              </a>
            ) : step.status === 'current' ? (
              <a href={step.href} onClick={(e) => { e.preventDefault(); onStepClick(step, index); }} aria-current="step" className="relative flex items-center justify-center">
                <span aria-hidden="true" className="absolute flex size-5 p-px">
                  <span className="size-full rounded-full bg-indigo-900" />
                </span>
                <span aria-hidden="true" className="relative block size-2.5 rounded-full bg-indigo-500" />
                <span className="sr-only">{step.name}</span>
              </a>
            ) : (
              <a href={step.href} onClick={(e) => { e.preventDefault(); onStepClick(step, index); }} className="block size-2.5 rounded-full bg-white/15 hover:bg-white/25">
                <span className="sr-only">{step.name}</span>
              </a>
            )}
          </li>
        ))}
      </ol>
    </nav>
);

const meta = {
  title: 'Navigation/Progress Bars',
  component: BulletsComponent,
  tags: ['autodocs'],
  args: {
    steps: defaultSteps,
    onStepClick: fn(),
  },
} satisfies Meta<typeof BulletsComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Bullets: Story = {
  name: 'Bullets',
};
