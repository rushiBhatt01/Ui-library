// Script to create all story files from the crtfile structure
// Run with: node create-stories.cjs

const fs = require('fs');
const path = require('path');

const basePath = 'src/stories/UI-Vault';

// Parse the structure and create files
const structure = {
  'Feedback': {
    'Alerts': [
      'With description', 'With list', 'With actions', 'With link on right',
      'With accent border', 'With dismiss button'
    ],
    'Empty states': [
      'Simple', 'With dashed border', 'With starting points', 'With recommendations',
      'With templates', 'With recommendations grid'
    ]
  },
  'Navigation': {
    'Navbars': [
      'Simple dark with menu button on left', 'Dark with quick action', 'Simple dark',
      'Simple with menu button on left', 'Simple', 'With quick action', 'Dark with search',
      'With search', 'Dark with centered search and secondary links',
      'With centered search and secondary links', 'With search in column layout'
    ],
    'Pagination': [
      'Card footer with page buttons', 'Centered page numbers', 'Simple card footer'
    ],
    'Tabs': [
      'Tabs with underline', 'Tabs with underline and icons', 'Tabs in pills',
      'Tabs in pills on gray', 'Tabs in pills with brand color', 'Full-width tabs with underline',
      'Bar with underline', 'Tabs with underline and badges', 'Simple'
    ],
    'Vertical Navigation': [
      'Simple', 'With badges', 'With icons and badges', 'With icons',
      'With secondary navigation', 'On gray'
    ],
    'Sidebar Navigation': [
      'Light', 'Dark', 'With expandable sections', 'With secondary navigation', 'Brand'
    ],
    'Breadcrumbs': [
      'Contained', 'Full-width bar', 'Simple with chevrons', 'Simple with slashes'
    ],
    'Progress Bars': [
      'Simple', 'Panels', 'Bullets', 'Panels with border', 'Circles',
      'Bullets and text', 'Circles with text', 'Progress bar'
    ],
    'Command Palettes': [
      'Simple', 'Simple with padding', 'With preview', 'With images and descriptions',
      'With icons', 'Semi-transparent with icons', 'With groups', 'With footer'
    ]
  },
  'Overlays': {
    'Modal Dialogs': [
      'Centered with single action', 'Centered with wide buttons', 'Simple alert',
      'Simple with dismiss button', 'Simple with gray footer', 'Simple alert with left-aligned buttons'
    ],
    'Drawers': [
      'Empty', 'Wide empty', 'With background overlay', 'With close button on outside',
      'With branded header', 'With sticky footer', 'Create project form example',
      'Wide create project form example', 'User profile example',
      'Wide horizontal user profile example', 'Contact list example', 'File details example'
    ],
    'Notifications': [
      'Simple', 'Condensed', 'With actions below', 'With avatar',
      'With split buttons', 'With buttons below'
    ]
  },
  'Elements': {
    'Avatars': [
      'Circular avatars', 'Rounded avatars', 'Circular avatars with top notification',
      'Rounded avatars with top notification', 'Circular avatars with bottom notification',
      'Rounded avatars with bottom notification', 'Circular avatars with placeholder icon',
      'Circular avatars with placeholder initials', 'Avatar group stacked bottom to top',
      'Avatar group stacked top to bottom', 'With text'
    ],
    'Badges': [
      'With border', 'With border and dot', 'Pill with border', 'Pill with border and dot',
      'With border and remove button', 'Flat', 'Flat pill', 'Flat with dot',
      'Flat pill with dot', 'Flat with remove button', 'Small with border', 'Small flat',
      'Small pill with border', 'Small flat pill', 'Small flat with dot', 'Small flat pill with dot'
    ],
    'Dropdowns': [
      'Simple', 'With dividers', 'With icons', 'With minimal menu icon'
    ],
    'Buttons': [
      'Primary buttons', 'Secondary buttons', 'Soft buttons', 'Buttons with leading icon',
      'Buttons with trailing icon', 'Rounded primary buttons', 'Rounded secondary buttons',
      'Circular buttons'
    ],
    'Button Groups': [
      'Basic', 'Icon only', 'With stat', 'With dropdown', 'With checkbox and dropdown'
    ]
  },
  'Layout': {
    'Containers': [
      'Full-width on mobile constrained with padded content above',
      'Constrained with padded content',
      'Full-width on mobile constrained to breakpoint with padded content above mobile',
      'Constrained to breakpoint with padded content',
      'Narrow constrained with padded content'
    ],
    'Cards': [
      'Basic card', 'Card edge-to-edge on mobile', 'Card with header', 'Card with footer',
      'Card with header and footer', 'Card with gray footer', 'Card with gray body',
      'Well', 'Well on gray', 'Well edge-to-edge on mobile'
    ],
    'List containers': [
      'Simple with dividers', 'Card with dividers', 'Card with dividers full-width on mobile',
      'Separate cards', 'Separate cards full-width on mobile', 'Flat card with dividers',
      'Simple with dividers full-width on mobile'
    ],
    'Media Objects': [
      'Basic', 'Aligned to center', 'Aligned to bottom', 'Stretched to fit',
      'Media on right', 'Basic responsive', 'Wide responsive', 'Nested'
    ],
    'Dividers': [
      'With label', 'With icon', 'With label on left', 'With title', 'With title on left',
      'With button', 'With title and button', 'With toolbar'
    ]
  },
  'Page Examples': {
    'Home Screens': ['Sidebar', 'Stacked'],
    'Detail Screens': ['Sidebar', 'Stacked'],
    'Settings Screens': ['Sidebar', 'Stacked']
  },
  'Application Shells': {
    'Stacked Layouts': [
      'With bottom border', 'On subtle background', 'With lighter page header',
      'Branded nav with compact lighter page header', 'With overlap', 'Brand nav with overlap',
      'Branded nav with lighter page header', 'With compact lighter page header',
      'Two-row navigation with overlap'
    ],
    'Sidebar Layouts': [
      'Simple sidebar', 'Simple dark sidebar', 'Sidebar with header', 'Dark sidebar with header',
      'With constrained content area', 'With off-white background', 'Simple brand sidebar',
      'Brand sidebar with header'
    ],
    'Multi-Column Layouts': [
      'Full-width three-column', 'Full-width secondary column on right',
      'Constrained three column', 'Constrained with sticky columns',
      'Full-width with narrow sidebar', 'Full-width with narrow sidebar and header'
    ]
  },
  'Headings': {
    'Page Headings': [
      'With actions', 'With actions and breadcrumbs', 'With meta and actions',
      'With banner image', 'With avatar and actions', 'Card with avatar and stats',
      'With meta actions and breadcrumbs', 'With filters and action', 'With logo meta and actions'
    ],
    'Card Headings': [
      'Simple', 'With action', 'With avatar and actions', 'With description and action',
      'With description', 'With avatar meta and dropdown'
    ],
    'Section Headings': [
      'Simple', 'With description', 'With actions', 'With action', 'With input group',
      'With tabs', 'With actions and tabs', 'With inline tabs', 'With label', 'With badge and dropdown'
    ]
  },
  'Data Display': {
    'Description Lists': [
      'Left-aligned', 'Left-aligned in card', 'Left-aligned striped', 'Two-column',
      'Left-aligned with inline actions', 'Narrow with hidden labels'
    ],
    'Stats': [
      'With trending', 'Simple', 'Simple in cards', 'With brand icon', 'With shared borders'
    ],
    'Calendars': [
      'Small with meetings', 'Month view', 'Week view', 'Day view', 'Year view',
      'Double', 'Borderless stacked', 'Borderless side-by-side'
    ]
  },
  'Lists': {
    'Stacked Lists': [
      'Simple', 'With links', 'With inline links and avatar group',
      'With inline links and actions menu', 'With badges button and actions menu',
      'In card with links', 'Two columns with links', 'Full width with links',
      'Full-width with constrained content', 'Narrow', 'Narrow with sticky headings',
      'Narrow with actions', 'Narrow with truncated content', 'Narrow with small avatars',
      'Narrow with badges'
    ],
    'Tables': [
      'Simple', 'Simple in card', 'Full width', 'Full width with constrained content',
      'With striped rows', 'With uppercase headings', 'With stacked columns on mobile',
      'With hidden columns on mobile', 'With avatars and multi-line content',
      'With sticky header', 'With vertical lines', 'With condensed content',
      'With sortable headings', 'With grouped rows', 'With summary rows',
      'With border', 'With checkboxes', 'With hidden headings', 'Full width with avatars'
    ],
    'Grid Lists': [
      'Contact cards with small portraits', 'Contact cards', 'Simple cards',
      'Horizontal link cards', 'Actions with shared borders', 'Images with details',
      'Logos cards with description list'
    ],
    'Feeds': [
      'Simple with icons', 'With comments', 'With multiple item types'
    ]
  }
};

function createStoryTemplate(mainCategory, subCategory, storyName) {
  const exportName = storyName.replace(/[^a-zA-Z0-9]/g, '');
  return `import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta = {
  title: '${mainCategory}/${subCategory}',
};

export default meta;

type Story = StoryObj;

export const ${exportName}: Story = {
  name: '${storyName}',
  render: () => (
    <div>{/* Add your component code here */}</div>
  ),
};
`;
}

function createFiles(struct, mainCat) {
  for (const [key, value] of Object.entries(struct)) {
    if (Array.isArray(value)) {
      // value is array of story names
      value.forEach(storyName => {
        const dir = path.join(basePath, mainCat, key);
        const filePath = path.join(dir, `${storyName}.stories.tsx`);
        const content = createStoryTemplate(mainCat, key, storyName);
        
        if (!fs.existsSync(dir)) {
          fs.mkdirSync(dir, { recursive: true });
        }
        
        if (!fs.existsSync(filePath)) {
          fs.writeFileSync(filePath, content);
          console.log(`Created: ${filePath}`);
        } else {
          console.log(`Skipped (exists): ${filePath}`);
        }
      });
    } else if (typeof value === 'object') {
      // value is nested object - recursive call with combined path
      createFiles(value, mainCat ? path.join(mainCat, key) : key);
    }
  }
}

createFiles(structure, '');
console.log('Done creating story files!');
