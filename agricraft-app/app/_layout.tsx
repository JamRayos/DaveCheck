import { Stack } from "expo-router";
import SafeScreen from "../components/SafeScreen";
import {ThemeProvider} from "@/components/ThemeContent";

export default function RootLayout() {
    return (
        <ThemeProvider>
            <SafeScreen>
                <Stack screenOptions={{ headerShown: false }}
                />
            </SafeScreen>
        </ThemeProvider>
    )
}
