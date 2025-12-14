import { createModuleFederationConfig } from '@module-federation/modern-js';

export default createModuleFederationConfig({
  name: 'remote2',
  manifest: {
    filePath:'static',
  },
  filename: 'static/remoteEntry.js',
   exposes: {
    './components': './src/components/index.ts',
  },
  shared: {
    react: { singleton: true },
    'react-dom': { singleton: true },
  },
});