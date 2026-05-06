const { withExpo } = require('@expo/next-adapter');

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: [
    'react-native',
    'react-native-web',
    'react-native-reanimated',
    'react-native-worklets',
    'expo',
    'expo-modules-core',
    'expo-status-bar',
  ],
  experimental: {
    // Force SWC even though `babel.config.js` (required by Expo for native)
    // would normally make Next.js fall back to Babel for the web build.
    forceSwcTransforms: true,
  },
  webpack: (config) => {
    config.resolve.alias = {
      ...(config.resolve.alias || {}),
      'react-native$': 'react-native-web',
      // react-native-worklets@0.8.x ships without a built `lib/` dir but its
      // package.json `main` points to `./lib/module/index`. Metro reads the
      // `react-native` field (`./src/index`); webpack does not — alias it.
      'react-native-worklets$': require.resolve(
        'react-native-worklets/src/index.ts',
      ),
    };
    config.resolve.extensions = [
      '.web.js',
      '.web.jsx',
      '.web.ts',
      '.web.tsx',
      ...config.resolve.extensions,
    ];
    return config;
  },
};

module.exports = withExpo(nextConfig);
