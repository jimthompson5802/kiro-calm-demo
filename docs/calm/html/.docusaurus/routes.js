import React from 'react';
import ComponentCreator from '@docusaurus/ComponentCreator';

export default [
  {
    path: '/__docusaurus/debug',
    component: ComponentCreator('/__docusaurus/debug', '5ff'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/config',
    component: ComponentCreator('/__docusaurus/debug/config', '5ba'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/content',
    component: ComponentCreator('/__docusaurus/debug/content', 'a2b'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/globalData',
    component: ComponentCreator('/__docusaurus/debug/globalData', 'c3c'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/metadata',
    component: ComponentCreator('/__docusaurus/debug/metadata', '156'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/registry',
    component: ComponentCreator('/__docusaurus/debug/registry', '88c'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/routes',
    component: ComponentCreator('/__docusaurus/debug/routes', '000'),
    exact: true
  },
  {
    path: '/search',
    component: ComponentCreator('/search', '044'),
    exact: true
  },
  {
    path: '/',
    component: ComponentCreator('/', 'b85'),
    routes: [
      {
        path: '/',
        component: ComponentCreator('/', '261'),
        routes: [
          {
            path: '/',
            component: ComponentCreator('/', '898'),
            routes: [
              {
                path: '/nodes/the-application',
                component: ComponentCreator('/nodes/the-application', 'c7e'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/nodes/the-database',
                component: ComponentCreator('/nodes/the-database', 'be4'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/nodes/the-kiro-user',
                component: ComponentCreator('/nodes/the-kiro-user', 'bf6'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/relationships/app-to-database',
                component: ComponentCreator('/relationships/app-to-database', '002'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/relationships/user-interacts-with-app',
                component: ComponentCreator('/relationships/user-interacts-with-app', '7d0'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/',
                component: ComponentCreator('/', 'bea'),
                exact: true,
                sidebar: "docs"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    path: '*',
    component: ComponentCreator('*'),
  },
];
