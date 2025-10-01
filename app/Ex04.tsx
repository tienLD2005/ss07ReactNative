import { useNetInfo } from '@react-native-community/netinfo';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function Ex04() {
    const netInfo = useNetInfo();

    const isConnected = netInfo.isConnected;
    const typeConnected = netInfo.type;

    return (
        <View style={styles.container}>
            {!isConnected && (
                <View style={styles.banner}>
                    <Text style={styles.bannerText}>Không có kết nối mạng</Text>
                </View>
            )}

            <View style={styles.content}>
                <Text style={styles.title}>Trạng thái kết nối mạng</Text>

                <Text style={styles.text}>
                    Có kết nối không?{" "}
                    <Text style={styles.bold}>{isConnected ? "Có" : "Không"}</Text>
                </Text>

                {isConnected && (
                    <Text style={styles.text}>
                        Loại kết nối: <Text style={styles.bold}>{typeConnected}</Text>
                    </Text>
                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f2f2f2',
    },
    banner: {
        backgroundColor: 'red',
        paddingVertical: 10,
        alignItems: 'center',
    },
    bannerText: {
        color: '#fff',
        fontWeight: 'bold',
    },
    content: {
        flex: 1,
        alignItems: 'center',
        marginTop: 20,
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 15,
    },
    text: {
        fontSize: 16,
        marginBottom: 8,
    },
    bold: {
        fontWeight: 'bold',
    },
});
