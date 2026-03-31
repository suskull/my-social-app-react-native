import React, { createContext, useContext, useMemo } from 'react';
import { themes, Theme, ThemeName } from './themes';
import { atoms } from './atoms';
import * as platform from './util/platform';
import * as tokens from './tokens';

export type AlfContextType = {
  themeName: ThemeName;
  theme: Theme;
  themes: typeof themes;
};

const Context = createContext<AlfContextType>({
  themeName: 'light',
  theme: themes.light,
  themes,
});

export function ThemeProvider({
  children,
  theme,
}: React.PropsWithChildren<{ theme: ThemeName }>) {
  const value = useMemo(
    () => ({
      themeName: theme,
      theme: themes[theme],
      themes,
    }),
    [theme]
  );

  return <Context.Provider value={value}>{children}</Context.Provider>;
}

export function useAlf() {
  return useContext(Context);
}

export function useTheme(theme?: ThemeName) {
  const alf = useAlf();
  return useMemo(() => {
    return theme ? alf.themes[theme] : alf.theme;
  }, [theme, alf]);
}

export { atoms, platform, tokens };
