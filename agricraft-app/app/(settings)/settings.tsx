import { router } from 'expo-router';
import { useState } from 'react';
import { Image, ScrollView, Switch, Text, TouchableOpacity, View } from "react-native";
import { Dropdown } from "react-native-element-dropdown";
import { settingStyles } from '@/assets/styles/settingsStyles';
import { useTheme } from "@/components/ThemeContent";

export default function Settings() {
    const { fontScale, setFontScale, highContrast, toggleContrast } = useTheme();
    const [isEnabled, setIsEnabled] = useState(false);
    const [value, setValue] = useState(null);

    const textScaleOptions = [
        { label: 'Default', value: '100' },
        { label: 'Small', value: '125' },
        { label: 'Medium', value: '150' },
        { label: 'Large', value: '175' },
    ];

    return (
        <ScrollView>
            <View>
                <View style={{ flexDirection: "row", marginTop: 50 }}>
                    <TouchableOpacity onPress={() => router.back()}>
                        <Image source={require('../../assets/images/back.png')} style={settingStyles.arrow}/>
                    </TouchableOpacity>
                    <Text style={settingStyles.headerText}>Settings</Text>
                </View>
                <View style={settingStyles.line}/>

                <Text style = {settingStyles.categoryLabel}>My Account</Text>
                <View style = {settingStyles.yellowCard}>
                    <View style = {settingStyles.beigeCard}>
                        <View style = {settingStyles.container}>
                            <Text style = {settingStyles.optionLabel}>My Addresses</Text>
                            <TouchableOpacity
                                onPress={() => router.push('/myAddresses')}>
                                <Image source = {(require('../../assets/images/buttonArrow.png'))}
                                       style = {settingStyles.buttonArrow}/>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>

                <View style = {settingStyles.yellowCard}>
                    <View style = {settingStyles.beigeCard}>
                        <View style = {settingStyles.container}>
                            <Text style = {settingStyles.optionLabel}>E-Wallets</Text>
                            <TouchableOpacity
                                onPress={() => router.push('/(settings)/eWallet')}>
                                <Image source = {(require('../../assets/images/buttonArrow.png'))}
                                       style = {settingStyles.buttonArrow}/>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>

                <Text style = {settingStyles.categoryLabel}>Support</Text>
                <View style = {settingStyles.yellowCard}>
                    <View style = {settingStyles.beigeCard}>
                        <View style = {settingStyles.container}>
                            <Text style = {settingStyles.optionLabel}>App Policies</Text>
                            <TouchableOpacity
                                onPress={() => router.push('/(settings)/policies')}>
                                <Image source = {(require('../../assets/images/buttonArrow.png'))}
                                       style = {settingStyles.buttonArrow}/>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>

                <View style = {settingStyles.yellowCard}>
                    <View style = {settingStyles.beigeCard}>
                        <View style = {settingStyles.container}>
                            <Text style = {settingStyles.optionLabel}>Account Deletion</Text>
                            <TouchableOpacity
                                onPress={() => router.push('/accDelete')}>
                                <Image source = {(require('../../assets/images/buttonArrow.png'))}
                                       style = {settingStyles.buttonArrow}/>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>

                <View style={settingStyles.line}/>
            </View>
        </ScrollView>
    );

}