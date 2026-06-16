import * as Font from "expo-font";
import React, { createContext, useContext, useEffect, useState } from "react";

export const ThemeContext = createContext<any>(null);

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [fontSize, setFontSize] = useState(16);
  const [highContrast, setHighContrast] = useState(false);
  const [dyslexicFont, setDyslexicFont] = useState(true);
  const [fontsLoaded, setFontsLoaded] = useState(false);

  // Cargamos AMBAS fuentes globalmente
  useEffect(() => {
    async function loadCustomFonts() {
      await Font.loadAsync({
        OpenDyslexic: require("../assets/fonts/OpenDyslexic3-Regular.ttf"),
        "OpenDyslexic-Bold": require("../assets/fonts/OpenDyslexic3-Bold.ttf"), // Tu nueva fuente Bold
      });
      setFontsLoaded(true);
    }
    loadCustomFonts();
  }, []);

  // Creamos dos variables: una para texto normal y otra para títulos
  const currentFontFamily =
    dyslexicFont && fontsLoaded ? "OpenDyslexic" : undefined;
  const titleFontFamily =
    dyslexicFont && fontsLoaded ? "OpenDyslexic-Bold" : undefined;

  // Si no usamos OpenDyslexic, devolvemos el fontWeight original de React Native
  const titleWeight = currentFontFamily ? "normal" : "bold";

  const bgColor = highContrast ? "#000000" : "#f5f7fb";
  const textColor = highContrast ? "#ffff00" : "#1e293b";
  const cardColor = highContrast ? "#0d0d0d" : "#ffffff";
  const borderColor = highContrast ? "#ffff00" : "#e2e8f0";

  return (
    <ThemeContext.Provider
      value={{
        fontSize,
        setFontSize,
        highContrast,
        setHighContrast,
        dyslexicFont,
        setDyslexicFont,
        currentFontFamily,
        titleFontFamily,
        titleWeight, // Exportamos las nuevas variables
        bgColor,
        textColor,
        cardColor,
        borderColor,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
