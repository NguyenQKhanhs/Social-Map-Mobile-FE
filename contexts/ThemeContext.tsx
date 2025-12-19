import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import { Appearance, ColorSchemeName } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

type Theme = "light" | "dark";

type ThemeContextType = {
  isDark: boolean;
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
};

const ThemeContext = createContext<ThemeContextType | null>(null);

const STORAGE_KEY = "@theme_mode";

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return context;
};

type Props = {
  children: ReactNode;
};

export const ThemeProvider = ({ children }: Props) => {
  const systemTheme = Appearance.getColorScheme(); // light | dark | null
  const [theme, setThemeState] = useState<Theme>(
    systemTheme === "dark" ? "dark" : "light"
  );

  /* ======================
     Load saved theme
  ====================== */
  useEffect(() => {
    (async () => {
      const saved = await AsyncStorage.getItem(STORAGE_KEY);
      if (saved === "dark" || saved === "light") {
        setThemeState(saved);
      }
    })();
  }, []);

  /* ======================
     Listen system change
     (optional – auto follow OS)
  ====================== */
  useEffect(() => {
    const listener = ({ colorScheme }: { colorScheme: ColorSchemeName }) => {
      AsyncStorage.getItem(STORAGE_KEY).then((saved) => {
        if (!saved) {
          setThemeState(colorScheme === "dark" ? "dark" : "light");
        }
      });
    };

    const sub = Appearance.addChangeListener(listener);
    return () => sub.remove();
  }, []);

  /* ======================
     Persist theme
  ====================== */
  const setTheme = async (newTheme: Theme) => {
    setThemeState(newTheme);
    await AsyncStorage.setItem(STORAGE_KEY, newTheme);
  };

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  const value: ThemeContextType = {
    isDark: theme === "dark",
    theme,
    toggleTheme,
    setTheme,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

export default ThemeContext;
