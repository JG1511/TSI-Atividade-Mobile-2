import { useState } from "react";
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
export default function Contador() {
    const [numero, setNumero] = useState<number>(0)


    const increment = () => {
        const incrementNumber = numero + 1;
        setNumero(incrementNumber);
    }

    const decrement = () => {

        if (numero <= 0) {
            return;
        }
        const decrementNumber = numero - 1;
        setNumero(decrementNumber);
    }


    return (
        <View style={stylesContador.conatainerMain}>
            <View style={stylesContador.box}>
                <View style={stylesContador.title}>
                    <Text>Contador</Text>
                </View>
                <View style={stylesContador.container}>
                    <TouchableOpacity style={stylesContador.button} onPress={decrement}>
                        <Text style={stylesContador.buttonText}>-</Text>
                    </TouchableOpacity>
                    <Text style={stylesContador.result}>{numero}</Text>
                    <TouchableOpacity style={stylesContador.button} onPress={increment}>
                        <Text style={stylesContador.buttonText}>+</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    )
}


const SIZEBUTTONANDTEXT = 80;

const stylesContador = StyleSheet.create({
    conatainerMain: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f5f5f5",
    },

    box: {
        backgroundColor: "#00A8FF",
        padding: 40,
        borderRadius: 40,
        alignItems: "center", // centraliza tudo dentro da caixa
    },

    title: {
        textAlign: "center",
        fontSize: 50,
        fontWeight: "bold",
        marginBottom: 20,
        color: "#fff",
    },

    container: {
        flexDirection: 'row',
        alignItems: "center",
        justifyContent: "center",
    },

    button: {
        backgroundColor: "blue",
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center",
        width: SIZEBUTTONANDTEXT,
        height: SIZEBUTTONANDTEXT,
    },

    buttonText: {
        color: "#fff",
        fontWeight: "bold",
        fontSize: SIZEBUTTONANDTEXT * 0.5,
    },

    result: {
        marginHorizontal: 30,
        fontSize: 32,
        fontWeight: "bold",
        color: "#fff",
    }
})
