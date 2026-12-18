import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'profile',
  title: '👤 Profil',
  type: 'document',
  groups: [
    { name: 'base', title: '📋 Infos', default: true },
    { name: 'filtres', title: '🎛️ Filtres (accueil)' },
    { name: 'texte', title: '✍️ Texte' },
    { name: 'photos', title: '📸 Photos' },
    { name: 'badges', title: '🏷️ Badges' },
    { name: 'seo', title: '🔍 SEO' },
  ],
  fields: [
    defineField({ name: 'nom', title: 'Prénom / pseudo', type: 'string', group: 'base', validation: (r) => r.required() }),
    defineField({
      name: 'slug', title: 'Identifiant URL', type: 'slug', group: 'base',
      options: { source: 'nom', maxLength: 96 },
      description: 'Adresse de la page : /profil/<identifiant>',
      validation: (r) => r.required(),
    }),
    defineField({ name: 'age', title: 'Âge', type: 'number', group: 'base', validation: (r) => r.required().min(18).max(99) }),
    defineField({ name: 'affiliateUrl', title: 'Lien partenaire (swipe ↑ et « Discuter »)', type: 'url', group: 'base' }),
    defineField({ name: 'categorie', title: 'Catégorie', type: 'reference', to: [{ type: 'categorie' }], group: 'base' }),

    defineField({
      name: 'genre', title: 'Genre', type: 'string', group: 'filtres',
      options: {
        list: [
          { title: 'Femme', value: 'femme' },
          { title: 'Homme', value: 'homme' },
          { title: 'Autre', value: 'autre' },
        ],
        layout: 'radio',
      },
      initialValue: 'femme',
      description: 'Sert au filtre « Je veux voir » de la page d’accueil.',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'ville', title: 'Ville', type: 'reference', to: [{ type: 'ville' }], group: 'filtres',
      description: 'Sert au filtre « Ville » de la page d’accueil.',
      validation: (r) => r.required(),
    }),

    defineField({ name: 'tagline', title: 'Phrase d’accroche', type: 'string', group: 'texte', validation: (r) => r.max(120) }),
    defineField({ name: 'heroTitle', title: 'Titre de la page profil', type: 'string', group: 'texte' }),
    defineField({ name: 'bio', title: 'Description', type: 'text', rows: 6, group: 'texte' }),
    defineField({ name: 'tags', title: 'Tags / intérêts', type: 'array', of: [{ type: 'string' }], group: 'texte', options: { layout: 'tags' } }),

    defineField({
      name: 'photo', title: 'Photo principale', type: 'image', group: 'photos',
      options: { hotspot: true },
      description: 'Photo de la carte et du swipe. Format portrait (3:4) recommandé.',
    }),
    defineField({ name: 'photos', title: 'Galerie de photos', type: 'array', of: [{ type: 'image', options: { hotspot: true } }], group: 'photos' }),
    defineField({
      name: 'photoUrl', title: 'Photo par lien (optionnel)', type: 'url', group: 'photos',
      description: 'Utilisée seulement si aucune photo n’est uploadée.',
    }),
    defineField({
      name: 'photosUrls', title: 'Galerie par lien (optionnel)', group: 'photos',
      type: 'array',
      of: [{ type: 'object', fields: [{ name: 'url', title: 'Lien', type: 'url' }, { name: 'alt', title: 'Texte alternatif', type: 'string' }] }],
    }),

    defineField({
      name: 'verifie', title: 'Vérifications', type: 'object', group: 'badges',
      fields: [
        { name: 'photo', title: 'Photo vérifiée', type: 'boolean' },
        { name: 'email', title: 'Email vérifié', type: 'boolean' },
        { name: 'telephone', title: 'Téléphone vérifié', type: 'boolean' },
        { name: 'premium', title: 'Premium', type: 'boolean' },
      ],
    }),
    defineField({ name: 'online', title: 'En ligne', type: 'boolean', group: 'badges', initialValue: false }),
    defineField({ name: 'vedette', title: '⭐ En vedette', type: 'boolean', group: 'badges', initialValue: false }),
    defineField({ name: 'membreDepuis', title: 'Membre depuis', type: 'string', group: 'badges', description: 'Ex : 2025' }),
    defineField({ name: 'derniereActivite', title: 'Dernière activité', type: 'string', group: 'badges', description: 'Ex : Aujourd’hui' }),

    defineField({ name: 'seoTitle', title: '🔍 Titre SEO', type: 'string', group: 'seo', validation: (r) => r.max(70) }),
    defineField({ name: 'seoDescription', title: '📝 Description SEO', type: 'text', rows: 2, group: 'seo', validation: (r) => r.max(160) }),
  ],
  preview: {
    select: { title: 'nom', age: 'age', city: 'ville.nom', media: 'photo' },
    prepare: ({ title, age, city, media }: any) => ({
      title: `${title || 'Sans nom'}${age ? ', ' + age : ''}`,
      subtitle: city ? `📍 ${city}` : '⚠️ pas de ville',
      media,
    }),
  },
})
