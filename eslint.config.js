import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import prettier from 'eslint-config-prettier/flat'
import { defineConfig, globalIgnores } from 'eslint/config'

// One-way dependencies between layers: app → modules → features → shared
// (see CLAUDE.md → Project structure). Each layer gets the full list of its
// restrictions, because a later `no-restricted-imports` replaces an earlier one.
const crossFolderRelative = {
  regex: '^(\\.\\./)+(app|modules|features|shared|styles|hooks|context|constants|test|mocks)(/|$)',
  message: 'Import across top-level folders with "@/…", not a relative path.',
}
const deepFeatureImport = {
  regex: '^@/features/[^/]+/.+',
  message: 'Import a feature only through its public index: "@/features/<name>".',
}
const restrictImports = (...patterns) => ({
  'no-restricted-imports': ['error', { patterns: [crossFolderRelative, ...patterns] }],
})

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
    },
  },
  {
    files: ['src/**/*.{ts,tsx}'],
    rules: restrictImports(),
  },
  {
    files: ['src/app/**/*.{ts,tsx}'],
    rules: restrictImports(deepFeatureImport),
  },
  {
    files: ['src/modules/**/*.{ts,tsx}'],
    rules: restrictImports(deepFeatureImport, {
      regex: '^@/(app|modules)(/|$)',
      message:
        'Modules must not import from app or from other modules. Move shared code to features or shared.',
    }),
  },
  {
    files: ['src/features/**/*.{ts,tsx}'],
    rules: restrictImports(deepFeatureImport, {
      regex: '^@/(app|modules)(/|$)',
      message: 'Features must not import from app or modules.',
    }),
  },
  {
    files: ['src/shared/**/*.{ts,tsx}'],
    rules: restrictImports({
      regex: '^@/(app|modules|features)(/|$)',
      message: 'Shared code must not depend on app, modules or features.',
    }),
  },
  prettier,
])
