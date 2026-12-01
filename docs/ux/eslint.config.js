import checkFile from 'eslint-plugin-check-file'
import importX from 'eslint-plugin-import-x'
import perfectionist from 'eslint-plugin-perfectionist'
import unicorn from 'eslint-plugin-unicorn'
import { globalIgnores } from 'eslint/config'
import globals from 'globals'
import tseslint from 'typescript-eslint'

/**
@type {import("eslint").Linter.Config[]}
*/
export default [
  globalIgnores(['**/.cache/**', '**/node_modules/**', '**/dist/**', '**/*.json', '.yarn/**']),

  {
    languageOptions: {
      globals: {
        ...globals.browser,
      },
    },
    plugins: {
      import: importX,
    },
    rules: {
      'import/no-duplicates': ['warn', { 'prefer-inline': true }],
      'no-unexpected-multiline': 'error',
      'no-warning-comments': ['error', { location: 'anywhere', terms: ['FIXME'] }],
    },
  },

  {
    files: ['*.config.{js,ts}'],
    languageOptions: {
      globals: {
        ...globals.node,
      },
    },
  },

  {
    files: ['**/*.ts'],
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        projectService: true,
      },
    },
    plugins: {
      '@typescript-eslint': tseslint.plugin,
    },
    rules: {
      '@typescript-eslint/consistent-type-imports': [
        'warn',
        {
          disallowTypeAnnotations: true,
          fixStyle: 'inline-type-imports',
          prefer: 'type-imports',
        },
      ],
      '@typescript-eslint/no-floating-promises': 'error',
      '@typescript-eslint/no-misused-promises': ['error', { checksVoidReturn: false }],
      '@typescript-eslint/no-unused-vars': [
        'warn',
        {
          args: 'after-used',
          argsIgnorePattern: '^(_|ignored)',
          ignoreRestSiblings: true,
          varsIgnorePattern: '^(_|ignored)',
        },
      ],
      'import/consistent-type-specifier-style': ['warn', 'prefer-inline'],
    },
  },

  unicorn.configs.recommended,
  {
    rules: {
      'unicorn/consistent-function-scoping': 'off',
      'unicorn/filename-case': 'off',
      'unicorn/import-style': 'off',
      // Unicorn 80 renamed prevent-abbreviations (off below) to name-replacements.
      'unicorn/name-replacements': 'off',
      'unicorn/no-array-callback-reference': 'off',
      'unicorn/no-array-reduce': 'off',
      'unicorn/no-array-sort': 'warn',
      'unicorn/no-for-loop': 'off',
      'unicorn/no-immediate-mutation': 'off',
      'unicorn/no-nested-ternary': 'off',
      'unicorn/no-null': 'off',
      'unicorn/no-useless-undefined': 'off',
      'unicorn/prefer-add-event-listener': 'off',
      'unicorn/prefer-global-this': 'off',
      // Iterator#toArray() needs Safari 18.4. Mermaid 12 supports Safari 17.4, and so does this page.
      'unicorn/prefer-iterator-to-array': 'off',
      'unicorn/prefer-single-call': 'off',
      'unicorn/prefer-spread': 'off',
      'unicorn/prefer-ternary': 'off',
      'unicorn/prefer-top-level-await': 'off',
      'unicorn/prevent-abbreviations': 'off',
    },
  },

  perfectionist.configs['recommended-natural'],

  {
    files: ['**/*.js', '**/*.ts'],
    plugins: {
      'check-file': checkFile,
    },
    rules: {
      'check-file/filename-naming-convention': [
        'error',
        {
          '**/*.{js,ts}': 'KEBAB_CASE',
        },
        {
          ignoreMiddleExtensions: true,
        },
      ],
    },
  },
]
