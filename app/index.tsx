import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import Ex01 from './Ex01';
import Ex02 from './Ex02';
import Ex03 from './Ex03';
import Ex04 from './Ex04';
import Ex05 from './Ex05';
import Ex06 from './Ex06';
import Ex07 from './Ex07';
import Ex08 from './Ex08';

const lessons = [
    { id: '1', title: 'Bài 1', component: <Ex01 /> },
    { id: '2', title: 'Bài 2', component: <Ex02 /> },
    { id: '3', title: 'Bài 3', component: <Ex03 /> },
    { id: '4', title: 'Bài 4', component: <Ex04 /> },
    { id: '5', title: 'Bài 5', component: <Ex05 /> },
    { id: '6', title: 'Bài 6', component: <Ex06 /> },
    { id: '7', title: 'Bài 7', component: <Ex07 /> },
    { id: '8', title: 'Bài 8', component: <Ex08 /> },

];

export default function HomeScreen() {
    const renderItem = ({ item }: any) => (
        <View style={styles.section}>
            <Text style={styles.textBold}>{item.title}</Text>
            {item.component}
        </View>
    );

    return (
        <FlatList
            data={lessons}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.container}
        />
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 16,
    },
    section: {
        marginBottom: 20,
    },
    textBold: {
        fontWeight: 'bold',
        fontSize: 30,
        marginVertical: 10,
    },
});
