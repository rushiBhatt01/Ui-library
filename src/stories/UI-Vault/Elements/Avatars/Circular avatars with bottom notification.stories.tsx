import type { Meta, StoryObj } from '@storybook/react-vite';

const CircularavatarswithbottomnotificationComponent = () => (
<>
      <span className="relative inline-block">
        <img
          alt=""
          src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
          className="size-6 rounded-full outline -outline-offset-1 outline-white/10"
        />
        <span className="absolute right-0 bottom-0 block size-1.5 rounded-full bg-gray-500 ring-2 ring-gray-900" />
      </span>

      <span className="relative inline-block">
        <img
          alt=""
          src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
          className="size-8 rounded-full outline -outline-offset-1 outline-white/10"
        />
        <span className="absolute right-0 bottom-0 block size-2 rounded-full bg-red-500 ring-2 ring-gray-900" />
      </span>

      <span className="relative inline-block">
        <img
          alt=""
          src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
          className="size-10 rounded-full outline -outline-offset-1 outline-white/10"
        />
        <span className="absolute right-0 bottom-0 block size-2.5 rounded-full bg-green-500 ring-2 ring-gray-900" />
      </span>

      <span className="relative inline-block">
        <img
          alt=""
          src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
          className="size-12 rounded-full outline -outline-offset-1 outline-white/10"
        />
        <span className="absolute right-0 bottom-0 block size-3 rounded-full bg-gray-500 ring-2 ring-gray-900" />
      </span>

      <span className="relative inline-block">
        <img
          alt=""
          src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
          className="size-14 rounded-full outline -outline-offset-1 outline-white/10"
        />
        <span className="absolute right-0 bottom-0 block size-3.5 rounded-full bg-red-500 ring-2 ring-gray-900" />
      </span>

      <span className="relative inline-block">
        <img
          alt=""
          src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
          className="size-16 rounded-full outline -outline-offset-1 outline-white/10"
        />
        <span className="absolute right-0 bottom-0 block size-4 rounded-full bg-green-500 ring-2 ring-gray-900" />
      </span>
    </>
);

const meta = {
  title: 'Elements/Avatars',
  component: CircularavatarswithbottomnotificationComponent,
  tags: ['autodocs'],
  args: {},
} satisfies Meta<typeof CircularavatarswithbottomnotificationComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Circularavatarswithbottomnotification: Story = {
  name: 'Circular avatars with bottom notification',
};
