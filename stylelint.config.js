/** @type {import('stylelint').Config} */
export default {
  extends: ['stylelint-config-standard-scss'],
  plugins: ['stylelint-declaration-strict-value'],
  rules: {
    // px only (see CLAUDE.md → Styles).
    'unit-disallowed-list': ['rem', 'em'],

    // Load Sass files with @use / @forward only.
    'at-rule-disallowed-list': ['import'],

    // CSS Modules classes are accessed as styles.productCard.
    'selector-class-pattern': [
      '^[a-z][a-zA-Z0-9]*$',
      { message: (selector) => `Expected class "${selector}" to be camelCase` },
    ],

    // No magic values: these properties must use design tokens, var(--…).
    'scale-unlimited/declaration-strict-value': [
      [
        '/color$/',
        'fill',
        'stroke',
        'font-family',
        'font-size',
        'z-index',
        'box-shadow',
        'border-radius',
        '/^(margin|padding)/',
        'gap',
        'row-gap',
        'column-gap',
      ],
      {
        ignoreValues: [
          'inherit',
          'initial',
          'unset',
          'currentColor',
          'transparent',
          'none',
          'auto',
          '0',
        ],
      },
    ],
  },
}
