import { defineArrayMember, defineField } from 'sanity';
import { isPageCopyLink } from '../../src/data/pageCopy';

export function titleLines(name: string, title: string, group?: string) {
  return defineField({
    name,
    title,
    type: 'object',
    group,
    fields: [
      defineField({ name: 'line1', title: 'First line', type: 'string', validation: (rule) => rule.required() }),
      defineField({ name: 'line2', title: 'Second line', type: 'string', description: 'Optional.' }),
    ],
  });
}

export function formattedDescription(name: string, title: string, group?: string) {
  return defineField({
    name,
    title,
    group,
    type: 'array',
    of: [
      defineArrayMember({
        type: 'block',
        styles: [{ title: 'Paragraph', value: 'normal' }],
        lists: [],
        marks: {
          decorators: [
            { title: 'Bold', value: 'strong' },
            { title: 'Italic', value: 'em' },
          ],
          annotations: [
            defineArrayMember({
              name: 'link',
              title: 'Link',
              type: 'object',
              fields: [
                defineField({
                  name: 'href',
                  title: 'URL',
                  type: 'url',
                  validation: (rule) => rule.required()
                    .uri({ scheme: ['http', 'https', 'mailto', 'tel'], allowRelative: true })
                    .custom((value) => (
                      !value
                      || isPageCopyLink(value)
                      || 'Enter a web URL, email or telephone link, site path, or anchor.'
                    )),
                }),
              ],
            }),
          ],
        },
      }),
    ],
  });
}
