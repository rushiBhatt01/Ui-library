import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { CheckCircleIcon } from '@heroicons/react/20/solid'

const defaultSteps = [
  { name: 'Create account', href: '#', status: 'complete' },
  { name: 'Profile information', href: '#', status: 'current' },
  { name: 'Theme', href: '#', status: 'upcoming' },
  { name: 'Preview', href: '#', status: 'upcoming' },
]

interface BulletsandtextProps {
  steps: { name: string; href: string; status: string }[];
  onStepClick: (step: { name: string; href: string; status: string }, index: number) => void;
}

const BulletsandtextComponent = ({ steps = defaultSteps, onStepClick }: BulletsandtextProps) => (
<div className="px-4 py-12 sm:px-6 lg:px-8">
      <nav aria-label="Progress" className="flex justify-center">
        <ol role="list" className="space-y-6">
          {steps.map((step, index) => (
            <li key={step.name}>
              {step.status === 'complete' ? (
                <a href={step.href} onClick={(e) => { e.preventDefault(); onStepClick(step, index); }} className="group">
                  <span className="flex items-start">
                    <span className="relative flex size-5 shrink-0 items-center justify-center">
                      <CheckCircleIcon
                        aria-hidden="true"
                        className="size-full text-indigo-400 group-hover:text-indigo-300"
                      />
                    </span>
                    <span className="ml-3 text-sm font-medium text-gray-400 group-hover:text-white">{step.name}</span>
                  </span>
                </a>
              ) : step.status === 'current' ? (
                <a href={step.href} onClick={(e) => { e.preventDefault(); onStepClick(step, index); }} aria-current="step" className="flex items-start">
                  <span aria-hidden="true" className="relative flex size-5 shrink-0 items-center justify-center">
                    <span className="absolute size-4 rounded-full bg-indigo-900" />
                    <span className="relative block size-2 rounded-full bg-indigo-400" />
                  </span>
                  <span className="ml-3 text-sm font-medium text-indigo-400">{step.name}</span>
                </a>
              ) : (
                <a href={step.href} onClick={(e) => { e.preventDefault(); onStepClick(step, index); }} className="group">
                  <div className="flex items-start">
                    <div aria-hidden="true" className="relative flex size-5 shrink-0 items-center justify-center">
                      <div className="size-2 rounded-full bg-white/15 group-hover:bg-white/25" />
                    </div>
                    <p className="ml-3 text-sm font-medium text-gray-400 group-hover:text-white">{step.name}</p>
                  </div>
                </a>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </div>
);

const meta = {
  title: 'Navigation/Progress Bars',
  component: BulletsandtextComponent,
  tags: ['autodocs'],
  args: {
    steps: defaultSteps,
    onStepClick: fn(),
  },
} satisfies Meta<typeof BulletsandtextComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Bulletsandtext: Story = {
  name: 'Bullets and text',
};
