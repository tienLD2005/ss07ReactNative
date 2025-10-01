import React, { createContext, useContext, useState } from 'react';
import { StyleSheet, Switch, Text, View } from 'react-native';

const ThemeContext = createContext<any>(null);

export default function Ex06() {
    const [isDark, setIsDark] = useState(false);

    const theme = isDark ? darkTheme : lightTheme;

    return (
        <ThemeContext.Provider value={{ theme, isDark, setIsDark }}>
            <View style={[styles.container, { backgroundColor: theme.background }]}>
                <Text style={[styles.title, { color: theme.text }]}>Theme Switcher</Text>
                <Switch
                    value={isDark}
                    onValueChange={() => setIsDark(!isDark)}
                />
                <ChildComponent />
            </View>
        </ThemeContext.Provider>
    );
}

function ChildComponent() {
    const { theme } = useContext(ThemeContext);

    return (
        <View style={[styles.childBox, { backgroundColor: theme.card }]}>
            <Text style={{ color: theme.text, fontWeight: 'bold' }}>
                Đây là Component Con
            </Text>
            <GrandChildComponent />
        </View>
    );
}

function GrandChildComponent() {
    const { theme } = useContext(ThemeContext);

    return (
        <View style={[styles.grandChildBox, { backgroundColor: theme.card }]}>
            <Text style={{ color: theme.text }}>Tôi là Component Cháu</Text>
        </View>
    );
}

const lightTheme = {
    height: 200,
    background: '#F5F6FA',
    text: '#000',
    card: '#fff',
};

const darkTheme = {
    height: 200,
    background: '#121212',
    text: '#fff',
    card: '#2c2c2c',
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 12,
    },
    childBox: {
        padding: 12,
        marginTop: 16,
        borderRadius: 8,
    },
    grandChildBox: {
        marginTop: 8,
        padding: 12,
        borderRadius: 8,
    },
});
