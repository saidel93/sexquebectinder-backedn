import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'ville',
  title: '📍 Ville',
  type: 'document',
  fields: [
    defineField({ name: 'nom', title: 'Nom de la ville', type: 'string', validation: (r) => r.required() }),
    defineField({
      name: 'slug', title: 'Identifiant URL', type: 'slug', options: { source: 'nom', maxLength: 96 },
      description: 'Utilisé dans les liens : /annonces?ville=<identifiant>',
      validation: (r) => r.required(),
    }),
    defineField({ name: 'description', title: 'Description courte', type: 'text', rows: 2 }),
    defineField({ name: 'seoTitle', title: '🔍 Titre SEO', type: 'string', validation: (r) => r.max(70) }),
    defineField({ name: 'seoDescription', title: '📝 Description SEO', type: 'text', rows: 2, validation: (r) => r.max(160) }),
  ],
  preview: {
    select: { title: 'nom', slug: 'slug.current' },
    prepare: ({ title, slug }: any) => ({ title: title || 'Sans nom', subtitle: slug ? `/annonces?ville=${slug}` : '⚠️ pas d’identifiant URL' }),
  },
})
