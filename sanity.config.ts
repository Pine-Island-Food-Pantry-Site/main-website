'use client'

/**
 * This config is used to set up Sanity Studio that's mounted on the `app/studio/[[...index]]/Studio.tsx` route
 */

import { visionTool } from '@sanity/vision'
import { defineConfig } from 'sanity'
import { presentationTool } from 'sanity/presentation'
import { structureTool } from 'sanity/structure'
// import { unsplashImageAsset } from 'sanity-plugin-asset-source-unsplash'

import { apiVersion, dataset, projectId, studioUrl } from '@/sanity/lib/api'
import { helpPlugin } from '@/sanity/plugins/help'
import { locate } from '@/sanity/plugins/locate'
import { pageStructure, singletonPlugin } from '@/sanity/plugins/settings'
import page from '@/sanity/schemas/documents/page'
import post from '@/sanity/schemas/documents/post'
import duration from '@/sanity/schemas/objects/duration'
import milestone from '@/sanity/schemas/objects/milestone'
import timeline from '@/sanity/schemas/objects/timeline'
import home from '@/sanity/schemas/singletons/home'
import settings from '@/sanity/schemas/singletons/settings'

const title =
	process.env.NEXT_PUBLIC_SANITY_PROJECT_TITLE || 'Pine Island Food Pantry'

export default defineConfig({
	basePath: studioUrl,
	projectId: projectId || '',
	dataset: dataset || '',
	title,
	schema: {
		// If you want more content types, you can add them to this array
		types: [
			// Singletons
			home,
			settings,
			// Documents
			duration,
			page,
			post,
			// Objects
			milestone,
			timeline,
		],
	},
	plugins: [
		structureTool({
			structure: pageStructure([home, settings]),
		}),
		presentationTool({
			resolve: {
				locations: locate,
			},
			previewUrl: {
				draftMode: {
					enable: '/api/draft',
				},
			},
		}),
		// Configures the global "new document" button, and document actions, to suit the Settings document singleton
		singletonPlugin([home.name, settings.name]),
		helpPlugin({ supportEmail: process.env.NEXT_PUBLIC_CMS_SUPPORT_EMAIL }),
		// Add an image asset source for Unsplash
		// unsplashImageAsset({
		// 	// If you don't have an Unsplash API key, you can disable the plugin
		// 	// or add your API key here
		// }),
		// Vision lets you query your content with GROQ in the studio
		// https://www.sanity.io/docs/the-vision-plugin
		visionTool({ defaultApiVersion: apiVersion }),
	],
})
