import {defineType, defineField, defineArrayMember} from 'sanity'

export const elzaBirthday = defineType({
  name: 'elzaBirthday',
  title: 'Elza Birthday',
  type: 'document',

  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      initialValue: "Elza's Birthday",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'memories',
      title: 'Our Memories',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'memory',
          title: 'Memory',
          type: 'object',
          fields: [
            defineField({
              name: 'image',
              title: 'Photo',
              type: 'image',
              options: {
                hotspot: true,
              },
              validation: (Rule) => Rule.required(),
            }),

            defineField({
              name: 'alt',
              title: 'Alternative Text',
              type: 'string',
              description: 'Describe the photo for accessibility.',
            }),

            defineField({
              name: 'caption',
              title: 'Caption',
              type: 'string',
            }),

            defineField({
              name: 'date',
              title: 'Memory Date',
              type: 'date',
            }),
          ],

          preview: {
            select: {
              title: 'caption',
              media: 'image',
              subtitle: 'date',
            },
          },
        }),
      ],
    }),
  ],
})
