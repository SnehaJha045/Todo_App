
import { useEffect } from "react";
import { View, ActivityIndicator, StyleSheet } from "react-native";
import { router } from "expo-router";

export default function Index() {

    useEffect(() => {
        router.replace("/register");
    }, []);

    return (
        <View style={styles.container}>
            <ActivityIndicator size="large" color="#858BEF" />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#FFFFFF",
    },
});
