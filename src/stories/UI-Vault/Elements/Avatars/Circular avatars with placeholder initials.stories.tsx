import type { Meta, StoryObj } from '@storybook/react-vite';

const CircularavatarswithplaceholderinitialsComponent = () => (
<>
      <span className="inline-flex size-6 items-center justify-center rounded-full bg-gray-800 outline -outline-offset-1 outline-white/10">
        <span className="text-xs font-medium text-white">TW</span>
      </span>

      <span className="inline-flex size-8 items-center justify-center rounded-full bg-gray-800 outline -outline-offset-1 outline-white/10">
        <span className="text-sm font-medium text-white">TW</span>
      </span>

      <span className="inline-flex size-10 items-center justify-center rounded-full bg-gray-800 outline -outline-offset-1 outline-white/10">
        <span className="font-medium text-white">TW</span>
      </span>

      <span className="inline-flex size-12 items-center justify-center rounded-full bg-gray-800 outline -outline-offset-1 outline-white/10">
        <span className="text-lg font-medium text-white">TW</span>
      </span>

      <span className="inline-flex size-14 items-center justify-center rounded-full bg-gray-800 outline -outline-offset-1 outline-white/10">
        <span className="text-xl font-medium text-white">TW</span>
      </span>
    </>
);

const meta = {
  title: 'Elements/Avatars',
  component: CircularavatarswithplaceholderinitialsComponent,
  tags: ['autodocs'],
  args: {},
} satisfies Meta<typeof CircularavatarswithplaceholderinitialsComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Circularavatarswithplaceholderinitials: Story = {
  name: 'Circular avatars with placeholder initials',
};
