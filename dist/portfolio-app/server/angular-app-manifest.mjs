
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 4690, hash: '819f73677d1f4460969c0028507ea3a18b9f33293a44e03ce52eef83ae8d5911', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 974, hash: '6f57881af64c1b750a51e3834a7babfd9bbf3905bef47701617b39ca45ced8df', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 30811, hash: '608e8552f47cae41d54da884267292ea298bd2b2244fd9de56f32587c814c908', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'styles-422Q52UG.css': {size: 5213, hash: '6xAwTQUgFtM', text: () => import('./assets-chunks/styles-422Q52UG_css.mjs').then(m => m.default)}
  },
};
