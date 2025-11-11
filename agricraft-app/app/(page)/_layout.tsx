import { Stack } from "expo-router";
import { View } from "react-native";
import {ThemeProvider} from "@/components/ThemeContent";


export default function PageLayout() {
    return (
        <ThemeProvider>
            <View
                style={{flex: 1, backgroundColor: "#fff"}}>
                <Stack screenOptions={{ headerShown: false }}></Stack>
            </View>
        </ThemeProvider>
    )
}