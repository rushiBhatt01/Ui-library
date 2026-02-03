import '../src/index.css';
import type { Preview } from '@storybook/react-vite';

const preview: Preview = {
  parameters: {
    layout: 'fullscreen',
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
      expanded: true,
    },
    a11y: {
      test: 'todo',
    },
  },

  argTypes: {
    containerBackground: {
      name: 'Container Background',
      type: 'string' as const,
      control: { type: 'select' },
      options: ['dark', 'light', 'gray'],
      description: 'Story container background theme',
      table: {
        category: 'Story Container',
        type: { summary: 'string' },
        defaultValue: { summary: 'dark' },
      },
    },
    containerPadding: {
      name: 'Container Padding',
      type: 'string' as const,
      control: { type: 'select' },
      options: ['none', 'small', 'medium', 'large'],
      description: 'Story container padding',
      table: {
        category: 'Story Container',
        type: { summary: 'string' },
        defaultValue: { summary: 'medium' },
      },
    },
    containerMaxWidth: {
      name: 'Container Max Width',
      type: 'string' as const,
      control: { type: 'select' },
      options: ['full', 'screen-sm', 'screen-md', 'screen-lg', 'screen-xl', 'screen-2xl'],
      description: 'Story container max-width constraint',
      table: {
        category: 'Story Container',
        type: { summary: 'string' },
        defaultValue: { summary: 'full' },
      },
    },
  },

  args: {
    containerBackground: 'dark',
    containerPadding: 'medium',
    containerMaxWidth: 'full',
  },

  decorators: [
    (Story, context) => {
      const {
        containerBackground = 'dark',
        containerPadding = 'medium',
        containerMaxWidth = 'full',
      } = context.args;

      const bgClass: Record<string, string> = {
        dark: 'bg-gray-900 text-white',
        light: 'bg-white text-gray-900',
        gray: 'bg-gray-100 text-gray-900',
      };

      const padClass: Record<string, string> = {
        none: 'p-0',
        small: 'p-4',
        medium: 'p-10',
        large: 'p-16',
      };

      const maxWClass: Record<string, string> = {
        full: '',
        'screen-sm': 'max-w-screen-sm mx-auto',
        'screen-md': 'max-w-screen-md mx-auto',
        'screen-lg': 'max-w-screen-lg mx-auto',
        'screen-xl': 'max-w-screen-xl mx-auto',
        'screen-2xl': 'max-w-screen-2xl mx-auto',
      };

      const bg = bgClass[containerBackground as string] ?? bgClass.dark;
      const pad = padClass[containerPadding as string] ?? padClass.medium;
      const maxW = maxWClass[containerMaxWidth as string] ?? '';

      return (
        <div className={`min-h-screen ${bg} ${pad} ${maxW}`.trim()}>
          <Story />
        </div>
      );
    },
  ],
};

export default preview;
