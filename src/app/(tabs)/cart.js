import { router } from "expo-router";
import {
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useCart } from "../../context/CartContext";

export default function CartScreen() {
  const { cartItems, removeFromCart, updateQuantity } = useCart();

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Image
        source={{ uri: item.image }}
        style={styles.productImage}
        resizeMode="cover"
      />

      <View style={styles.productDetails}>
        <Text style={styles.brand}>{item.brand}</Text>

        <Text style={styles.name}>{item.name}</Text>

        <Text style={styles.price}>Rs. {item.price.toLocaleString()}</Text>

        <View style={styles.quantityRow}>
          <Pressable
            style={styles.quantityButton}
            onPress={() => updateQuantity(item.id, item.quantity - 1)}
          >
            <Text style={styles.quantityText}>−</Text>
          </Pressable>

          <Text style={styles.quantity}>{item.quantity}</Text>

          <Pressable
            style={styles.quantityButton}
            onPress={() => updateQuantity(item.id, item.quantity + 1)}
          >
            <Text style={styles.quantityText}>+</Text>
          </Pressable>
        </View>

        <Pressable onPress={() => removeFromCart(item.id)}>
          <Text style={styles.removeText}>Remove</Text>
        </Pressable>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>My Cart</Text>

      {cartItems.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyTitle}>Your cart is empty</Text>

          <Text style={styles.emptyText}>
            Products you add will appear here.
          </Text>

          <Pressable
            style={styles.shopButton}
            onPress={() => router.push("/(tabs)")}
          >
            <Text style={styles.shopButtonText}>Continue Shopping</Text>
          </Pressable>
        </View>
      ) : (
        <>
          <FlatList
            data={cartItems}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          />

          <View style={styles.summary}>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Subtotal</Text>

              <Text style={styles.totalPrice}>
                Rs. {total.toLocaleString()}
              </Text>
            </View>

            <Text style={styles.deliveryText}>
              Delivery charges calculated at checkout.
            </Text>

            <Pressable
              style={styles.checkoutButton}
              onPress={() => router.push("/checkout")}
            >
              <Text style={styles.checkoutButtonText}>Proceed to Checkout</Text>
            </Pressable>
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAF7F2",
    paddingTop: 20,
  },
  heading: {
    color: "#722F37",
    fontSize: 27,
    fontWeight: "bold",
    paddingHorizontal: 20,
    marginBottom: 15,
  },
  listContent: {
    paddingHorizontal: 18,
    paddingBottom: 15,
  },
  card: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    padding: 12,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#E5D9CC",
  },
  productImage: {
    width: 115,
    height: 135,
    borderRadius: 7,
    backgroundColor: "#F5EFE6",
  },
  productDetails: {
    flex: 1,
    marginLeft: 13,
    justifyContent: "center",
  },
  brand: {
    color: "#8F8178",
    fontSize: 12,
    fontWeight: "600",
  },
  name: {
    color: "#302824",
    fontSize: 15,
    fontWeight: "bold",
    marginTop: 5,
  },
  price: {
    color: "#722F37",
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 7,
  },
  quantityRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
    gap: 13,
  },
  quantityButton: {
    width: 28,
    height: 28,
    borderRadius: 6,
    backgroundColor: "#F5EFE6",
    justifyContent: "center",
    alignItems: "center",
  },
  quantityText: {
    color: "#722F37",
    fontSize: 19,
    fontWeight: "bold",
  },
  quantity: {
    color: "#302824",
    fontSize: 14,
    fontWeight: "600",
  },
  removeText: {
    color: "#B04444",
    fontSize: 12,
    fontWeight: "600",
    marginTop: 9,
  },
  summary: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: "#E5D9CC",
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  totalLabel: {
    color: "#302824",
    fontSize: 16,
    fontWeight: "600",
  },
  totalPrice: {
    color: "#722F37",
    fontSize: 20,
    fontWeight: "bold",
  },
  deliveryText: {
    color: "#8F8178",
    fontSize: 12,
    marginTop: 8,
  },
  checkoutButton: {
    backgroundColor: "#722F37",
    padding: 16,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 18,
  },
  checkoutButtonText: {
    color: "#FAF7F2",
    fontSize: 15,
    fontWeight: "bold",
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 25,
  },
  emptyTitle: {
    color: "#722F37",
    fontSize: 21,
    fontWeight: "bold",
  },
  emptyText: {
    color: "#8F8178",
    fontSize: 14,
    marginTop: 9,
    textAlign: "center",
  },
  shopButton: {
    backgroundColor: "#722F37",
    paddingVertical: 14,
    paddingHorizontal: 22,
    borderRadius: 8,
    marginTop: 22,
  },
  shopButtonText: {
    color: "#FAF7F2",
    fontWeight: "bold",
  },
});
