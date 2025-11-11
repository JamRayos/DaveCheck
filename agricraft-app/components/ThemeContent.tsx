import React, { createContext, useContext, useState, ReactNode } from 'react';

type ThemeContextType = {
    fontScale: number;
    setFontScale: (scale: number) => void;
    highContrast: boolean;
    toggleContrast: () => void;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
    const [fontScale, setFontScale] = useState(1); // default 1 = 100%
    const [highContrast, setHighContrast] = useState(false);

    const toggleContrast = () => setHighContrast((prev) => !prev);

    return (
        <ThemeContext.Provider value={{ fontScale, setFontScale, highContrast, toggleContrast }}>
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (!context) throw new Error("useTheme must be used within ThemeProvider");
    return context;
};
