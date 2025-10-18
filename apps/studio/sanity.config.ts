import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'

export default defineConfig({
  name: 'default',
  title: 'demo',

  projectId: 'x66lln8y',
  dataset: 'demo',

  plugins: [structureTool(), visionTool()],

  schema: {
    types: schemaTypes,
  },
})
