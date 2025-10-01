import React, { useReducer, useState } from 'react';
import {
    FlatList,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

interface Todo {
    id: string;
    name: string;
    completed: boolean;
}

// Action types
type Action =
    | { type: 'ADD_TODO'; payload: string }
    | { type: 'TOGGLE_TODO'; payload: string }
    | { type: 'DELETE_TODO'; payload: string };

// Reducer function
function todoReducer(state: Todo[], action: Action): Todo[] {
    switch (action.type) {
        case 'ADD_TODO':
            if (!action.payload.trim()) return state;
            return [
                ...state,
                { id: Date.now().toString(), name: action.payload, completed: false },
            ];
        case 'TOGGLE_TODO':
            return state.map((todo) =>
                todo.id === action.payload
                    ? { ...todo, completed: !todo.completed }
                    : todo
            );
        case 'DELETE_TODO':
            return state.filter((todo) => todo.id !== action.payload);
        default:
            return state;
    }
}

export default function Ex05() {
    const [todos, dispatch] = useReducer(todoReducer, []);
    const [text, setText] = useState('');

    const addTodo = () => {
        dispatch({ type: 'ADD_TODO', payload: text });
        setText('');
    };

    return (
        <View style={styles.container}>
            <View style={styles.inputRow}>
                <TextInput
                    style={styles.input}
                    placeholder="Thêm công việc mới..."
                    value={text}
                    onChangeText={setText}
                />
                <TouchableOpacity style={styles.addButton} onPress={addTodo}>
                    <Text style={styles.addButtonText}>THÊM</Text>
                </TouchableOpacity>
            </View>

            <FlatList
                data={todos}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View style={styles.todoItem}>
                        <TouchableOpacity
                            style={{ flex: 1 }}
                            onPress={() =>
                                dispatch({ type: 'TOGGLE_TODO', payload: item.id })
                            }
                        >
                            <Text
                                style={[
                                    styles.todoText,
                                    item.completed && styles.todoCompleted,
                                ]}
                            >
                                {item.name}
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            onPress={() =>
                                dispatch({ type: 'DELETE_TODO', payload: item.id })
                            }
                        >
                            <Text style={styles.deleteButton}>✕</Text>
                        </TouchableOpacity>
                    </View>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: '#f9f9f9',
    },
    inputRow: {
        flexDirection: 'row',
        marginBottom: 16,
    },
    input: {
        flex: 1,
        height: 40,
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 6,
        paddingHorizontal: 12,
        backgroundColor: '#fff',
    },
    addButton: {
        marginLeft: 8,
        backgroundColor: '#1e90ff',
        paddingHorizontal: 16,
        justifyContent: 'center',
        borderRadius: 6,
    },
    addButtonText: {
        color: '#fff',
        fontWeight: 'bold',
    },
    todoItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        paddingVertical: 12,
        paddingHorizontal: 12,
        borderRadius: 6,
        marginBottom: 10,
        elevation: 2,
    },
    todoText: {
        fontSize: 16,
    },
    todoCompleted: {
        textDecorationLine: 'line-through',
        color: 'gray',
    },
    deleteButton: {
        fontSize: 20,
        color: 'red',
        marginLeft: 12,
    },
});
