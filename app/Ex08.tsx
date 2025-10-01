import React, { useEffect, useState } from "react";
import { FlatList, StyleSheet, Text, TextInput, View } from "react-native";
import useDebounce from "./useDebounce";

export default function Ex08() {
    const [search, setSearch] = useState("");
    const [results, setResults] = useState<string[]>([]);

    const debouncedSearch = useDebounce(search, 500);

    useEffect(() => {
        if (debouncedSearch.trim() === "") {
            setResults([]);
            return;
        }

        const fakeAPI = async (query: string) => {
            return new Promise<string[]>((resolve) => {
                setTimeout(() => {
                    resolve([
                        `${query} result 1`,
                        `${query} result 2`,
                        `${query} result 3`,
                    ]);
                }, 300);
            });
        };

        fakeAPI(debouncedSearch).then(setResults);
    }, [debouncedSearch]);

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Tìm kiếm sản phẩm</Text>
            <TextInput
                style={styles.input}
                placeholder="Nhập từ khóa..."
                value={search}
                onChangeText={setSearch}
            />

            <FlatList
                data={results}
                keyExtractor={(item, index) => index.toString()}
                renderItem={({ item }) => <Text style={styles.result}>{item}</Text>}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
    },
    title: {
        fontSize: 20,
        fontWeight: "bold",
        marginBottom: 12,
    },
    input: {
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 8,
        padding: 10,
        marginBottom: 16,
    },
    result: {
        fontSize: 16,
        paddingVertical: 8,
    },
});
