import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { schemaTypes } from './schemas'

// ─────────────────────────────────────────────────────────────────────────────
// Le Project ID vient du fichier .env (SANITY_STUDIO_PROJECT_ID).
// ─────────────────────────────────────────────────────────────────────────────
const projectId = process.env.SANITY_STUDIO_PROJECT_ID || ''
const dataset = process.env.SANITY_STUDIO_DATASET || 'production'

if (!projectId || projectId === 'votre_project_id') {
  throw new Error(
    '❌ SANITY_STUDIO_PROJECT_ID manquant. Copiez .env.example en .env et mettez votre Project ID (sanity.io/manage).'
  )
}

// Documents uniques : un seul exemplaire, pas de « créer », pas de suppression
const SINGLETONS = new Set(['settings', 'siteTexts'])
const SINGLETON_ACTIONS = new Set(['publish', 'discardChanges', 'restore'])

export default defineConfig({
  name: 'sexquebec-swipe',
  title: 'SexQuébec — Admin',
  projectId,
  dataset,

  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('SexQuébec')
          .items([
            S.listItem()
              .title('👤 Profils')
              .child(
                S.list()
                  .title('Profils')
                  .items([
                    S.listItem()
                      .title('Tous les profils')
                      .child(
                        S.documentTypeList('profile')
                          .title('Tous les profils')
                          .defaultOrdering([{ field: '_createdAt', direction: 'desc' }])
                      ),
                    S.listItem()
                      .title('⭐ En vedette')
                      .child(
                        S.documentList()
                          .title('Profils en vedette')
                          .schemaType('profile')
                          .filter('_type == "profile" && vedette == true')
                      ),
                    S.listItem()
                      .title('⚠️ À compléter (sans ville, sans photo ou sans lien)')
                      .child(
                        S.documentList()
                          .title('Profils incomplets')
                          .schemaType('profile')
                          .filter('_type == "profile" && (!defined(ville) || (!defined(photo.asset) && !defined(photoUrl)) || !defined(affiliateUrl))')
                      ),
                  ])
              ),

            S.listItem()
              .title('📍 Villes')
              .child(S.documentTypeList('ville').title('Villes').defaultOrdering([{ field: 'nom', direction: 'asc' }])),

            S.listItem()
              .title('💝 Catégories')
              .child(S.documentTypeList('categorie').title('Catégories')),

            S.divider(),

            S.listItem()
              .title('📝 Blog')
              .child(
                S.documentTypeList('blog')
                  .title('Articles du blog')
                  .defaultOrdering([{ field: 'datePublication', direction: 'desc' }])
              ),

            S.listItem()
              .title('📧 Leads (emails)')
              .child(
                S.documentTypeList('lead')
                  .title('Emails collectés')
                  .defaultOrdering([{ field: 'createdAt', direction: 'desc' }])
              ),

            S.divider(),

            S.listItem()
              .title('⚙️ Réglages du site')
              .id('settings')
              .child(S.document().schemaType('settings').documentId('site-settings')),

            S.listItem()
              .title('🌐 Textes du site')
              .id('siteTexts')
              .child(S.document().schemaType('siteTexts').documentId('site-texts')),
          ]),
    }),
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
    templates: (prev) => [
      ...prev.filter((t) => !SINGLETONS.has(t.schemaType)),
    ],
  },

  document: {
    newDocumentOptions: (prev, { creationContext }) =>
      creationContext.type === 'global'
        ? prev.filter((item) => !SINGLETONS.has(item.templateId))
        : prev,
    actions: (prev, { schemaType }) =>
      SINGLETONS.has(schemaType) ? prev.filter(({ action }) => action && SINGLETON_ACTIONS.has(action)) : prev,
  },
})
