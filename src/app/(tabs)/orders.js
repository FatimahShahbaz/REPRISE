import { router } from "expo-router";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { useCart } from "../../context/CartContext";

export default function OrdersScreen() {
  const { orders } = useCart();

  const renderOrder = ({ item }) => (
    <View style={styles.orderCard}>
      <View style={styles.orderHeader}>
        <View>
          <Text style={styles.orderLabel}>ORDER ID</Text>
          <Text style={styles.orderId}>#{item.id}</Text>
        </View>

        <View style={styles.statusBox}>
          <Text style={styles.status}>{item.status}</Text>
        </View>
      </View>

      <Text style={styles.date}>Placed on {item.date}</Text>

      <View style={styles.divider} />

      <Text style={styles.sectionTitle}>Items</Text>

      {item.items.map((product) => (
        <View style={styles.itemRow} key={product.id}>
          <View style={styles.itemInfo}>
            <Text style={styles.productName}>{product.name}</Text>
            <Text style={styles.quantity}>Quantity: {product.quantity}</Text>
          </View>

          <Text style={styles.itemPrice}>
            Rs. {(product.price * product.quantity).toLocaleString()}
          </Text>
        </View>
      ))}

      <View style={styles.divider} />

      <Text style={styles.sectionTitle}>Delivery Details</Text>
      <Text style={styles.detailText}>Name: {item.customer.name}</Text>
      <Text style={styles.detailText}>Phone: {item.customer.phone}</Text>
      <Text style={styles.detailText}>Address: {item.customer.address}</Text>

      <View style={styles.paymentRow}>
        <Text style={styles.detailText}>Payment Method</Text>
        <Text style={styles.paymentMethod}>{item.paymentMethod}</Text>
      </View>

      <View style={styles.totalRow}>
        <Text style={styles.totalLabel}>Order Total</Text>
        <Text style={styles.totalPrice}>Rs. {item.total.toLocaleString()}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.heading}>My Orders</Text>
        <Text style={styles.subtitle}>
          View your order history and details.
        </Text>

        <Pressable
          style={styles.sellerButton}
          onPress={() => router.push("/seller-orders")}
        >
          <Text style={styles.sellerButtonText}>📦 Manage Received Orders</Text>
        </Pressable>
      </View>

      {orders.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyTitle}>No orders yet</Text>
          <Text style={styles.emptyText}>
            Your completed orders will appear here.
          </Text>

          <Pressable
            style={styles.button}
            onPress={() => router.replace("/(tabs)")}
          >
            <Text style={styles.buttonText}>Start Shopping</Text>
          </Pressable>
        </View>
      ) : (
        <FlatList
          data={orders}
          keyExtractor={(item) => item.id}
          renderItem={renderOrder}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAF7F2",
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 25,
    paddingBottom: 15,
  },
  heading: {
    color: "#722F37",
    fontSize: 27,
    fontWeight: "bold",
  },
  subtitle: {
    color: "#8F8178",
    fontSize: 14,
    marginTop: 6,
  },
  sellerButton: {
    backgroundColor: "#722F37",
    padding: 13,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 18,
  },
  sellerButtonText: {
    color: "#FAF7F2",
    fontSize: 14,
    fontWeight: "bold",
  },
  listContent: {
    paddingHorizontal: 18,
    paddingBottom: 30,
  },
  orderCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5D9CC",
    padding: 16,
    marginBottom: 16,
  },
  orderHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  orderLabel: {
    color: "#A69A91",
    fontSize: 10,
    fontWeight: "bold",
    letterSpacing: 1,
  },
  orderId: {
    color: "#722F37",
    fontSize: 13,
    fontWeight: "bold",
    marginTop: 4,
  },
  statusBox: {
    backgroundColor: "#F5EFE6",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  status: {
    color: "#722F37",
    fontSize: 12,
    fontWeight: "bold",
  },
  date: {
    color: "#8F8178",
    fontSize: 12,
    marginTop: 8,
  },
  divider: {
    height: 1,
    backgroundColor: "#E5D9CC",
    marginVertical: 15,
  },
  sectionTitle: {
    color: "#722F37",
    fontSize: 15,
    fontWeight: "bold",
    marginBottom: 10,
  },
  itemRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
    gap: 10,
  },
  itemInfo: {
    flex: 1,
  },
  productName: {
    color: "#302824",
    fontSize: 14,
    fontWeight: "600",
  },
  quantity: {
    color: "#8F8178",
    fontSize: 12,
    marginTop: 4,
  },
  itemPrice: {
    color: "#722F37",
    fontSize: 13,
    fontWeight: "600",
  },
  detailText: {
    color: "#302824",
    fontSize: 13,
    marginBottom: 8,
  },
  paymentRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 8,
  },
  paymentMethod: {
    color: "#722F37",
    fontSize: 12,
    fontWeight: "600",
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#E5D9CC",
    paddingTop: 14,
    marginTop: 10,
  },
  totalLabel: {
    color: "#302824",
    fontSize: 15,
    fontWeight: "bold",
  },
  totalPrice: {
    color: "#722F37",
    fontSize: 18,
    fontWeight: "bold",
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 30,
  },
  emptyTitle: {
    color: "#722F37",
    fontSize: 21,
    fontWeight: "bold",
  },
  emptyText: {
    color: "#8F8178",
    fontSize: 14,
    textAlign: "center",
    marginTop: 8,
    marginBottom: 22,
  },
  button: {
    backgroundColor: "#722F37",
    paddingVertical: 13,
    paddingHorizontal: 25,
    borderRadius: 8,
  },
  buttonText: {
    color: "#FAF7F2",
    fontSize: 14,
    fontWeight: "bold",
  },
});
