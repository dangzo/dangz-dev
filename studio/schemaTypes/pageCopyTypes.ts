import { defineArrayMember, defineField, defineType } from 'sanity';
import { DEFAULT_PAGE_COPY, PAGE_COPY_DOCUMENTS } from '../../src/data/pageCopy';
import { ToolIconInput } from '../components/ToolIconInput';
import { formattedDescription, titleLines } from './pageCopyFields';

const workStep = defineArrayMember({
  name: 'workStep',
  title: 'Block',
  type: 'object',
  fields: [
    defineField({ name: 'title', type: 'string', validation: (rule) => rule.required() }),
    formattedDescription('description', 'Description'),
  ],
});

const experienceEntry = defineArrayMember({
  name: 'experienceEntry',
  title: 'Role',
  type: 'object',
  fields: [
    defineField({ name: 'title', type: 'string', validation: (rule) => rule.required() }),
    defineField({ name: 'company', type: 'string', validation: (rule) => rule.required() }),
    defineField({ name: 'specialty', type: 'string', description: 'Optional role subtitle.' }),
    defineField({
      name: 'start',
      title: 'Start date',
      type: 'string',
      description: 'Enter the label to display, for example Jan 2024 or 2024.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'end',
      title: 'End date',
      type: 'string',
      description: 'Enter the label to display, for example Present or 2025.',
      validation: (rule) => rule.required(),
    }),
    formattedDescription('description', 'Description'),
  ],
  preview: { select: { title: 'title', subtitle: 'company' } },
});

const selectedTool = defineArrayMember({
  name: 'selectedTool',
  title: 'Technology',
  type: 'object',
  fields: [
    defineField({ name: 'name', type: 'string', validation: (rule) => rule.required() }),
    defineField({
      name: 'icon',
      type: 'image',
      components: { input: ToolIconInput },
      options: { accept: 'image/svg+xml,image/png,image/webp' },
      description: 'Upload an SVG, PNG, or WebP, or use Find icon to import a logo by technology name.',
    }),
  ],
  preview: { select: { title: 'name', media: 'icon' } },
});

const toolGroup = defineArrayMember({
  name: 'toolGroup',
  title: 'Tool section',
  type: 'object',
  fields: [
    defineField({ name: 'title', type: 'string', validation: (rule) => rule.required() }),
    defineField({ name: 'tools', type: 'array', of: [selectedTool] }),
  ],
});

const expertiseDomain = defineArrayMember({
  name: 'expertiseDomain',
  title: 'Domain',
  type: 'object',
  fields: [
    defineField({ name: 'title', type: 'string', validation: (rule) => rule.required() }),
    defineField({ name: 'description', type: 'text', rows: 3, validation: (rule) => rule.required() }),
    defineField({ name: 'technologies', type: 'array', of: [selectedTool] }),
  ],
  preview: { select: { title: 'title', subtitle: 'description' } },
});

const globalPageCopy = defineType({
  name: PAGE_COPY_DOCUMENTS.global.type,
  title: 'General',
  type: 'document',
  initialValue: DEFAULT_PAGE_COPY.global,
  fields: [
    titleLines('professionalTitle', 'Professional title'),
  ],
  preview: {
    prepare: () => ({ title: 'General' }),
  },
});

const aboutPageCopy = defineType({
  name: PAGE_COPY_DOCUMENTS.about.type,
  title: 'About',
  type: 'document',
  initialValue: {
    ...DEFAULT_PAGE_COPY.about,
    engineeringExpertise: { _type: 'object', ...DEFAULT_PAGE_COPY.about.engineeringExpertise },
  },
  groups: [
    { name: 'intro', title: 'Introduction', default: true },
    { name: 'work', title: 'How I work' },
    { name: 'teamwork', title: 'Teamwork & Ownership' },
    { name: 'experience', title: 'Experience' },
    { name: 'expertise', title: 'Engineering expertise' },
    { name: 'beyond', title: 'Beyond the stack' },
  ],
  fields: [
    formattedDescription('introduction', 'Introduction', 'intro'),
    defineField({
      name: 'howIWork',
      title: 'How I work blocks',
      group: 'work',
      type: 'array',
      of: [workStep],
    }),
    formattedDescription('workingWithOthers', 'Teamwork & Ownership', 'teamwork'),
    defineField({
      name: 'experience',
      title: 'Experience',
      group: 'experience',
      type: 'object',
      fields: [
        defineField({ name: 'heading', title: 'Section heading', type: 'string' }),
        defineField({ name: 'entries', title: 'Roles', type: 'array', of: [experienceEntry] }),
      ],
    }),
    defineField({
      name: 'engineeringExpertise',
      title: 'Engineering expertise',
      group: 'expertise',
      type: 'object',
      fields: [
        defineField({ name: 'domains', type: 'array', of: [expertiseDomain] }),
      ],
    }),
    defineField({
      name: 'selectedTools',
      title: 'Selected tools',
      hidden: true,
      readOnly: true,
      type: 'object',
      fields: [
        defineField({ name: 'groups', title: 'Tool sections', type: 'array', of: [toolGroup] }),
      ],
    }),
    formattedDescription('beyondTheStack', 'Beyond the stack text', 'beyond'),
  ],
  preview: {
    prepare: () => ({ title: 'About' }),
  },
});

export const pageCopyTypes = [globalPageCopy, aboutPageCopy];
