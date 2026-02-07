import { View, TextInput, Button, StyleSheet, Text, TouchableOpacity } from "react-native";
import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage"

type Book = {
    id: String,
    name: string,
    price: string
}



export default function Add() {
    const [bookName, setBookName] = useState("")
    const [bookPrice, setbookPrice] = useState("")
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


    async function addBook() {
        const book = {
            id: Date.now().toString(),
            name: bookName,
            price: bookPrice
        }

        console.log(book)

        const newBook = [...allBook, book]
        await AsyncStorage.setItem("book", JSON.stringify(newBook))
        setAllBook(newBook)

        setBookName("")
        setbookPrice("")

    }


    return (
        <View style={myStyle.bk1}>
            <Text style={myStyle.text1}>ชื่อหนังสือ</Text>

            <TextInput value={bookName}

                onChangeText={setBookName}

                style={myStyle.input} />

            <Text style={myStyle.text1}>ราคาหนังสือ</Text>

            <TextInput value={bookPrice}

                onChangeText={setbookPrice}

                style={myStyle.input} />

            <TouchableOpacity style={myStyle.btn} onPress={addBook}>
                <Text style={myStyle.btnText}>บันทึก</Text>
            </TouchableOpacity>



        </View>
    )
}

const myStyle = StyleSheet.create({
    input: {
        width: "100%",
        borderWidth: 1,
        backgroundColor: "#FF66FF",
        borderColor: "white"
    },
    text1: {
        width: "100%",
        color: "white",
        fontSize: 16,
        fontWeight: "bold",
        textAlign: "center",
        borderWidth: 2,
        height: 30,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#FF66CC",
        borderColor: "white",
    },
    bk1: {
        backgroundColor: "#FFCCFF",
        flex: 1,
        padding: 30,
        justifyContent: "center"
    },
    btn: {
        backgroundColor: "#FF66CC",
        paddingVertical: 6,
        alignItems: "center",
        borderWidth:2,
        borderColor:"white"
    },
    btnText: {
        color: "white",
        fontSize: 15,
        fontWeight: "bold",
    }



})