import React from 'react';
import { FlatList, StyleSheet, Text, useWindowDimensions, View } from 'react-native';

export default function Ex07() {
    const { width, height } = useWindowDimensions();

    const isPortrait = height >= width;

    const data = [
        { id: '1', name: 'Item 1' },
        { id: '2', name: 'Item 2' },
        { id: '3', name: 'Item 3' },
        { id: '4', name: 'Item 4' },
        { id: '5', name: 'Item 5' },
        { id: '6', name: 'Item 6' },
        { id: '7', name: 'Item 7' },
    ];

    const renderItem = ({ item }: any) => (
        <View style={styles.item}>
            <Text>{item.name}</Text>
        </View>
    );

    return (
        <View style={styles.container}>
            <Text style={styles.title}>
                Chế độ hiển thị: {isPortrait ? 'Dọc (Portrait)' : 'Ngang (Landscape)'}
            </Text>

            <FlatList
                data={data}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
                numColumns={isPortrait ? 1 : 2}
                key={isPortrait ? 'portrait' : 'landscape'}
                columnWrapperStyle={!isPortrait ? styles.row : undefined}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 10,
    },
    title: {
        fontSize: 16,
        fontWeight: 'bold',
        textAlign: 'center',
        marginVertical: 10,
    },
    row: {
        justifyContent: 'space-between',
    },
    item: {
        flex: 1,
        backgroundColor: '#fff',
        margin: 5,
        padding: 20,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#ddd',
        alignItems: 'center',
    },
});
