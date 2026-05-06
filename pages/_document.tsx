import { Children } from 'react';
import { Html, Head, Main, NextScript, DocumentContext } from 'next/document';
import { AppRegistry } from 'react-native';

export default function Document() {
  return (
    <Html>
      <Head />
      <body style={{ margin: 0 }}>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}

// Force `react-native-web` styles to be flushed during SSR so the first
// paint is not unstyled.
Document.getInitialProps = async ({ renderPage }: DocumentContext) => {
  AppRegistry.registerComponent('Main', () => Main);
  // @ts-expect-error react-native-web augments AppRegistry at runtime
  const { getStyleElement } = AppRegistry.getApplication('Main');
  const page = await renderPage();
  const styles = [getStyleElement()];
  return { ...page, styles: Children.toArray(styles) };
};
