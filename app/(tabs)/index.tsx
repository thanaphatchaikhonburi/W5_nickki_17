import { View, TextInput, Button, StyleSheet, Text, FlatList, TouchableOpacity } from "react-native";
import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage"

type Book = {
    id: string,
    name: string,
    price: string
}


export default function Home() {

    const [allBook, setAllBook] = useState<Book[]>([])

    useEffect(() => {
        loadBook()
    }, [allBook])

    async function loadBook() {
        const data = await AsyncStorage.getItem("book")
        if (data !== null) {
            setAllBook(JSON.parse(data))
        }
    }

    async function removeBook(id: string) {
        const newBook = allBook.filter((_, i) => _.id != id)
        await AsyncStorage.setItem("book", JSON.stringify(newBook))
        setAllBook(newBook)
    }


    return (
        <View style={styles.container}>
            <FlatList
                data={allBook}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <View >
                        <Text style={styles.textidd}>รหัส : {item.id}</Text>
                        <Text style={styles.textidd}>เรื่อง : {item.name}</Text>
                        <Text style={styles.textidd}>ราคา : {item.price}</Text>
                        <View style={styles.center}>
                            <TouchableOpacity onPress={() => removeBook(item.id)}>
                                <Text style={styles.textDelete}>ลบ</Text> </TouchableOpacity>

                        </View>
                    </View>


                )}


            />

        </View>)
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#FFCCFF",
        padding: 120,
    },
    center: {
        alignItems: "center",
        marginTop: 5,
    },
    textidd: {
        color: "white",
        fontSize: 14,
        fontWeight: "bold",
        textAlign: "center",
        borderWidth: 1,
        width: 180,
        height: 23,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#FF99FF",
        borderColor: "white",
    },
    textDelete: {
        color: "white",
        fontSize: 14,
        fontWeight: "bold",
        textAlign: "center",
        borderWidth: 1,
        width: 70,
        height: 23,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#FF99FF",
        borderColor: "white",
    }
})


