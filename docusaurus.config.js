// @ts-check
// Note: type annotations allow type checking and IDEs autocompletion

const {themes: prismThemes} = require('prism-react-renderer');

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'My Docs',
  tagline: 'Documentation for my open source projects',
  favicon: 'img/favicon.ico',

  // Set the production url of your site here
  url: 'https://josefpihrt.github.io',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  // organizationName: 'josefpihrt', // Usually your GitHub org/user name.
  // projectName: 'Roslynator', // Usually your repo name.

  onBrokenLinks: 'throw',
  // The check only knows anchors of headings, so it reports thousands of links to
  // the raw <a id="..."> elements of the generated .NET API reference.
  onBrokenAnchors: 'ignore',

  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  future: {
    // Build with Rspack, SWC and Lightning CSS
    faster: true,
    v4: {
      // Required by the static site generation worker threads of 'faster'
      removeLegacyPostBuildHeadAttribute: true,
    },
  },

  // Even if you don't use internalization, you can use this field to set useful
  // metadata like html lang. For example, if your site is Chinese, you may want
  // to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          routeBasePath: '/docs/',
          sidebarPath: require.resolve('./sidebars.js'),
        },
        blog: false,
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
      }),
    ],
  ],

  plugins: [
    [
      '@docusaurus/plugin-client-redirects',
      /** @type {import('@docusaurus/plugin-client-redirects').Options} */
      ({
        // Released versions of Roslynator CLI open the original URLs ('roslynator help find-symbol')
        redirects: [
          {
            from: '/docs/roslynator/cli/commands/find-symbol',
            to: '/docs/roslynator/cli/commands/symbol-find',
          },
          {
            from: '/docs/roslynator/cli/commands/list-symbols',
            to: '/docs/roslynator/cli/commands/symbol-list',
          },
          {
            from: '/docs/roslynator/cli/commands/rename-symbol',
            to: '/docs/roslynator/cli/commands/symbol-rename',
          },
        ],
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      navbar: {
        // title: '',
        logo: {
          alt: 'Josef Pihrt',
          src: 'img/logo-large.png',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'roslynatorSidebar',
            position: 'left',
            label: 'Roslynator',
          },
          {
            type: 'docSidebar',
            sidebarId: 'dotmarkdownSidebar',
            position: 'left',
            label: 'DotMarkdown',
          },
          {
            type: 'docSidebar',
            sidebarId: 'snippeticaSidebar',
            position: 'left',
            label: 'Snippetica',
          },
          {
            type: 'docSidebar',
            sidebarId: 'orangSidebar',
            position: 'left',
            label: 'Orang',
          },
          {
            href: 'https://github.com/josefpihrt',
            position: 'right',
            className: 'header-github-link',
            'aria-label': 'GitHub repository',
          },
        ],
      },
      footer: {
        style: 'light',
        links: [
          {
            title: 'GitHub',
            items: [
              {
                label: 'Roslynator',
                href: 'https://github.com/dotnet/roslynator',
              },
              {
                label: 'DotMarkdown',
                href: 'https://github.com/josefpihrt/dotmarkdown',
              },
              {
                label: 'Snippetica',
                href: 'https://github.com/josefpihrt/snippetica',
              },
              {
                label: 'Orang',
                href: 'https://github.com/josefpihrt/orang',
              },
              {
                label: 'Gitalias',
                href: 'https://github.com/josefpihrt/gitalias',
              },
            ],
          },
          {
            title: 'More',
            items: [
              {
                label: 'GitHub',
                href: 'https://github.com/josefpihrt',
              },
              {
                label: 'NuGet',
                href: 'https://www.nuget.org/profiles/jpihrt',
              },
              {
                label: 'Roslynator on X',
                href: 'https://www.twitter.com/roslynator',
              },
            ],
          },
        ],
        copyright: `Copyright © 2022-${new Date().getFullYear()} Josef Pihrt. Built with Docusaurus.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,

        // languages supported by default (https://github.com/FormidableLabs/prism-react-renderer/blob/30a01dcfb3db66f0bfa3b7815e3652b1a3828927/packages/generate-prism-languages/index.ts#L10-L23)
        // cpp
        // go
        // graphql
        // html
        // jsx
        // js-extras
        // kotlin
        // markdown
        // objectivec
        // reason
        // rust
        // swift
        // tsx
        // yaml

        additionalLanguages: // https://prismjs.com/#supported-languages
          [
            'powershell',
            'csharp',
            'editorconfig',
            'bash',
          ],
      },
      docs: {
        sidebar: {
          hideable: true,
        },
      },
      algolia: {
        // The application ID provided by Algolia
        appId: '3VJ5CPZUIK',

        // Public API key: it is safe to commit it
        apiKey: '6c446dc3bb46d032426323a65e41c28d',

        indexName: 'josefpihrtio',

        // Optional: see doc section below
        contextualSearch: true,

        // Optional: Specify domains where the navigation should occur through window.location instead on history.push. Useful when our Algolia config crawls multiple documentation sites and we want to navigate with window.location.href to them.
        // externalUrlRegex: 'external\\.com|domain\\.com',

        // Optional: Replace parts of the item URLs from Algolia. Useful when using the same search index for multiple deployments using a different baseUrl. You can use regexp or string in the `from` param. For example: localhost:3000 vs myCompany.com/docs
        // replaceSearchResultPathname: {
        //   from: '/docs/', // or as RegExp: /\/docs\//
        //   to: '/',
        // },

        // Optional: Algolia search parameters
        searchParameters: {},

        // Optional: path for search page that enabled by default (`false` to disable it)
        searchPagePath: 'search',
      },
    }),
};

module.exports = config;
