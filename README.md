# test-next

Sample Expo + Next.js app sharing one React Native codebase, with **SWC** as the web compiler.

## Stack

- **Expo 53** for iOS / Android (Metro)
- **Next.js 14** for web (`pages/` router) via `@expo/next-adapter`
- **SWC** forced on the web build (`experimental.forceSwcTransforms`) — bypasses the usual Babel fallback that kicks in when `babel.config.js` is present
- `react-native-web` aliased from `react-native` so the same components render on both targets

## Layout

```
test-next/
  App.tsx                 # Expo (native) entry
  app.json                # Expo config
  babel.config.js         # required by Expo for native; SWC ignores it on web
  next.config.js          # @expo/next-adapter + forceSwcTransforms
  pages/
    _app.tsx
    _document.tsx         # SSR-flushes react-native-web styles
    index.tsx             # Next.js home, reuses the shared component
  src/components/Hello.tsx  # shared RN component
```

## Install

```sh
yarn        # or: npm install
```

## Run web (Next.js + SWC)

```sh
yarn web                   # http://localhost:3000
yarn web:build && yarn web:start
```

You can confirm SWC is active: the dev console will not print the
`"Disabled SWC as replacement for Babel because of custom Babel configuration"`
warning that normally appears when a `babel.config.js` exists.

## Run native (Expo)

```sh
yarn ios
yarn android
```

## How the SWC override works

Next.js disables SWC automatically when it finds a `babel.config.js` /
`.babelrc`, falling back to Babel. Expo *requires* `babel-preset-expo` for the
native build, so the file has to exist. Setting:

```js
experimental: { forceSwcTransforms: true }
```

tells Next.js to keep using SWC for the web compile and ignore the Babel
config — Babel is still used by Metro for native, SWC is used by Next.js for
web. This is the same pattern used in `ligue1_front/packages/next`.
