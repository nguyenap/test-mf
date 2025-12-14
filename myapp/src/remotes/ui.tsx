import { getInstance } 
  from '@module-federation/modern-js/runtime';
 import { lazyLoadComponentPlugin } from '@module-federation/modern-js/react';

const instance = getInstance();
instance?.registerPlugins([lazyLoadComponentPlugin()]);

export const LazyComponent = instance?.createLazyComponent({
  // @ts-ignore
  loader: () => import('remote/components'),
  loading: <div>loading...</div>,
  fallback: ({ error }) => {
    console.error(error)
    return <div>fallback</div>;
  },
});

// export const RemoteButton = createLazyComponent<
// // @ts-ignore
//   typeof import('remote/components/Button')
// >('remote/Button');

// export const RemoteButton1 = createLazyComponent<
// // @ts-ignore
//   typeof import('remote/components/Button1')
// >('remote/Button1');
