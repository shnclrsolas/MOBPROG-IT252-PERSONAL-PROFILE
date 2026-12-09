import {createContext,useReducer} from 'react';
export const ThemeContext=createContext(null);
function reducer(state,action){return action.type==='toggle'?{dark:!state.dark}:state;}
export function ThemeProvider({children}){const [state,dispatch]=useReducer(reducer,{dark:false});return <ThemeContext.Provider value={{state,dispatch}}>{children}</ThemeContext.Provider>}
