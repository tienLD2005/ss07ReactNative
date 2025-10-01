import React, { useRef } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function Ex03() {
    const inputRef = useRef<TextInput>(null);

    const handleFocus = () => {
        inputRef.current?.focus();
    };

    return (
        <View style={styles.container}>
            <Text style={styles.label}>Ô nhập liệu:</Text>

            <TextInput
                ref={inputRef}
                style={styles.input}
                placeholder="Nhập gì đó..."
            />

            <TouchableOpacity style={styles.button} onPress={handleFocus}>
                <Text style={styles.buttonText}>FOCUS VÀO Ô NHẬP LIỆU</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#f9f9f9',
    },
    label: {
        fontSize: 16,
        marginBottom: 8,
        color: '#333',
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 6,
        paddingHorizontal: 12,
        paddingVertical: 10,
        fontSize: 16,
        marginBottom: 20,
        backgroundColor: '#fff',
    },
    button: {
        backgroundColor: '#1e90ff',
        paddingVertical: 14,
        borderRadius: 6,
        alignItems: 'center',
        elevation: 3,
    },
    buttonText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 15,
    },
});
