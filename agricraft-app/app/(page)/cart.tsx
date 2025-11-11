import { View, Text, Image, ScrollView, TouchableOpacity, Alert } from "react-native";
import { inputStyles } from "@/assets/styles/inputStyles";
import { cartStyles } from "@/assets/styles/cartStyles";
import { shop } from "@/assets/styles/shop";
import { useRouter } from "expo-router";
import React, { useEffect, useState, useCallback, useMemo } from "react";
import { getFirestore, collection, query, where, getDocs, writeBatch } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { app } from "../../firebaseConfig";
import Checkbox from "expo-checkbox";

type CartItem = {
    id: string;
    productName: string;
    price: number;
    amount: number;
    image?: string;
    shopName: string;
    status?: string;
};

export default function Cart() {
    const styles = inputStyles();
    const cartStyle = cartStyles();
    const shopStyle = shop();
    const router = useRouter();

    const [cartItems, setCartItems] = useState<CartItem[]>([]);
    const [selectedItems, setSelectedItems] = useState<Set<string>>(new Set());
    const [loading, setLoading] = useState(true);

    const db = getFirestore(app);
    const auth = getAuth(app);
    const user = auth.currentUser;

    /** ✅ Fetch cart once on mount */
    const fetchCart = useCallback(async () => {
        if (!user) return;

        setLoading(true);
        try {
            const q = query(
                collection(db, "cart"),
                where("userId", "==", user.uid),
                where("status", "==", "To Place")
            );

            const snapshot = await getDocs(q);
            const items: CartItem[] = snapshot.docs.map((docSnap) => {
                const data = docSnap.data();
                return {
                    id: docSnap.id,
                    productName: data.productName,
                    price: Number(data.price) || 0,
                    amount: Number(data.amount) || 1,
                    image: data.image,
                    shopName: data.shopName,
                    status: data.status || "To Place",
                };
            });

            setCartItems(items);
        } catch (error) {
            console.error("Error fetching cart:", error);
            Alert.alert("Error", "Failed to load cart items");
        } finally {
            setLoading(false);
        }
    }, [db, user]);

    useEffect(() => {
        fetchCart();
    }, [fetchCart]);

    /** ✅ Memoized total (faster recalculation) */
    const storeTotal = useMemo(() => {
        return cartItems
            .filter((item) => selectedItems.has(item.id))
            .reduce((sum, item) => sum + item.price * item.amount, 0);
    }, [selectedItems, cartItems]);

    /** ✅ Efficient checkout: Use batched writes */
    const handleCheckout = useCallback(async () => {
        if (!user) return;
        if (selectedItems.size === 0) {
            Alert.alert("Select Items", "Please select at least one item to checkout");
            return;
        }

        try {
            const q = query(collection(db, "cart"), where("userId", "==", user.uid));
            const snapshot = await getDocs(q);
            const batch = writeBatch(db);

            snapshot.forEach((docSnap) => {
                const ref = docSnap.ref;
                const shouldSelect = selectedItems.has(docSnap.id);
                batch.update(ref, { selected: shouldSelect });
            });

            await batch.commit();
            router.push("/(page)/checkout");
        } catch (error) {
            console.error("Error updating selection:", error);
            Alert.alert("Error", "Failed to proceed to checkout");
        }
    }, [db, user, selectedItems]);

    if (loading) {
        return (
            <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
                <Text>Loading cart...</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <ScrollView style={shopStyle.scrollContainer} contentContainerStyle={{ paddingBottom: 100 }}>
                {cartItems.map((item) => {
                    const isSelected = selectedItems.has(item.id);
                    return (
                        <View key={item.id} style={{ alignItems: "center", marginBottom: 10 }}>
                            <View style={cartStyle.card}>
                                {/* Shop Header */}
                                <View style={{ flexDirection: "row", alignItems: "center", marginTop: 10 }}>
                                    <Checkbox
                                        value={isSelected}
                                        onValueChange={() => {
                                            const updated = new Set(selectedItems);
                                            if (isSelected) updated.delete(item.id);
                                            else updated.add(item.id);
                                            setSelectedItems(updated);
                                        }}
                                        color={isSelected ? "green" : undefined}
                                        style={cartStyle.checkbox}
                                    />
                                    <Text style={cartStyle.headerText}>{item.shopName}</Text>
                                </View>

                                <View style={cartStyle.cardContainer}>
                                    <Image
                                        source={item.image ? { uri: item.image } : require("../../assets/images/apple.png")}
                                        style={cartStyle.cartImage}
                                    />
                                    <View style={cartStyle.cartInfoContainer}>
                                        <Text style={{ fontSize: 18, fontWeight: "bold" }}>{item.productName}</Text>
                                        <Text style={{ fontSize: 18, marginTop: 5 }}>₱{(item.price * item.amount).toFixed(2)}</Text>
                                        <Text style={{ fontSize: 16 }}>Quantity: {item.amount}</Text>
                                        <Text style={{ fontSize: 16 }}>Status: {item.status}</Text>
                                    </View>
                                </View>
                            </View>
                        </View>
                    );
                })}
            </ScrollView>

            {/* ✅ Sticky Bottom Bar */}
            <View style={cartStyle.bottomTab}>
                <Text style={{ marginRight: 15, fontSize: 16, fontWeight: "bold" }}>
                    ₱{storeTotal.toFixed(2)}
                </Text>
                <TouchableOpacity style={cartStyle.checkOutButton} onPress={handleCheckout}>
                    <Text>Checkout</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}
