/** @type {import('stylelint').Config} */
export default {
  extends: ['stylelint-config-standard-scss'],
  plugins: ['stylelint-declaration-strict-value', 'stylelint-value-no-unknown-custom-properties'],
  rules: {
    // A typo in var(--…) fails the lint: every custom property must be declared in the tokens.
    'csstools/value-no-unknown-custom-properties': [
      true,
      // The plugin reads only .css/.js/.json, so the tokens file is read as CSS.
      { importFrom: [{ from: 'src/styles/_tokens.scss', type: 'css' }] },
    ],

    // px only (see CLAUDE.md → Styles).
    'unit-disallowed-list': ['rem', 'em'],

    // !important breaks the cascade: later overrides stop working. Raise specificity instead.
    'declaration-no-important': true,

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
        'line-height',
        'letter-spacing',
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
