import type { CollectionConfig } from 'payload'

export const Elevators: CollectionConfig = {
  slug: 'elevators',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'Nomi (uz)',
      type: 'text',
      required: true,
    },
    {
      name: 'Nomi (ru)',
      type: 'text',
      required: true,
    },
  ],
  upload: true,

}
