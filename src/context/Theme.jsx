import { createContext, useState, useEffect } from 'react';

export const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {

  const [state, setState] = useState(() => {
    return {
      dark: localStorage.getItem('shen-theme') === 'dark'
    };
  });

  useEffect(() => {
    localStorage.setItem(
      'shen-theme',
      state.dark ? 'dark' : 'light'
    );
  }, [state.dark]);

  function dispatch(action) {
    if (action.type === 'toggle') {
      setState(previous => ({
        ...previous,
        dark: !previous.dark
      }));
    }
  }

  return (
    <ThemeContext.Provider value={{ state, dispatch }}>
      {children}
    </ThemeContext.Provider>
  );
}
