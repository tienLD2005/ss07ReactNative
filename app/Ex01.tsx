import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Ex01() {
    const [count, setCount] = useState<number>(0);

    const increase = () => {
        setCount(count + 1);
    };

    const decrease = () => {
        setCount(count - 1);
    };

    return (
        <View style={styles.container}>
            <Text style={styles.counter}>{count}</Text>

            <View style={styles.buttonRow}>
                <TouchableOpacity style={styles.button} onPress={decrease}>
                    <Text style={styles.buttonText}>GIẢM (-)</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.button} onPress={increase}>
                    <Text style={styles.buttonText}>TĂNG (+)</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',// màu nền nhạt
    },
    counter: {
        fontSize: 80,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 30,
    },
    buttonRow: {
        flexDirection: 'row',
        gap: 15,
    },
    button: {
        backgroundColor: '#1e90ff',
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 6,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
    },
    buttonText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 16,
    },
});
