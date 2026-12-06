import { router } from "expo-router";
import { useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";

const sampleOrders = [
  {
    id: "ORD-1001",
    buyer: "Ayesha Khan",
    product: "Beige Trench Coat",
    quantity: 1,
    total: 4500,
    phone: "03001234567",
    address: "Gulberg, Lahore",
    status: "Pending",
  },
  {
    id: "ORD-1002",
    buyer: "Sara Ahmed",
    product: "Cream Shoulder Bag",
    quantity: 1,
    total: 3200,
    phone: "03111234567",
    address: "DHA, Lahore",
    status: "Confirmed",
  },
];

const statuses = ["Pending", "Confirmed", "Shipped", "Delivered"];

export default function SellerOrdersScreen() {
  const [orders, setOrders] = useState(sampleOrders);

  const updateStatus = (id) => {
    setOrders((currentOrders) =>
      currentOrders.map((order) => {
        if (order.id !== id) return order;

        const currentIndex = statuses.indexOf(order.status);
        const nextIndex = Math.min(currentIndex + 1, statuses.length - 1);

        return {
          ...order,
          status: statuses[nextIndex],
        };
      }),
    );
  };

  const renderOrder = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <Text style={styles.orderId}>{item.id}</Text>
        <Text style={styles.status}>{item.status}</Text>
      </View>

      <View style={styles.divider} />

      <Text style={styles.sectionTitle}>Buyer Information</Text>
      <Text style={styles.detail}>Name: {item.buyer}</Text>
      <Text style={styles.detail}>Phone: {item.phone}</Text>
      <Text style={styles.detail}>Address: {item.address}</Text>

      <Text style={styles.sectionTitle}>Order Details</Text>
      <Text style={styles.detail}>Product: {item.product}</Text>
      <Text style={styles.detail}>Quantity: {item.quantity}</Text>

      <View style={styles.totalRow}>
        <Text style={styles.totalLabel}>Order Total</Text>
        <Text style={styles.total}>Rs. {item.total.toLocaleString()}</Text>
      </View>

      <Pressable
        style={[
          styles.button,
          item.status === "Delivered" && styles.completedButton,
        ]}
        onPress={() => updateStatus(item.id)}
        disabled={item.status === "Delivered"}
      >
        <Text style={styles.buttonText}>
          {item.status === "Delivered"
            ? "Order Completed"
            : "Update Order Status"}
        </Text>
      </Pressable>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.pageHeader}>
        <Pressable onPress={() => router.replace("/(tabs)/orders")}>
          <Text style={styles.backText}>← Back to Orders</Text>
        </Pressable>

        <Text style={styles.heading}>Seller Orders</Text>
        <Text style={styles.subtitle}>
          View and manage orders received for your products.
        </Text>
      </View>

      <FlatList
        data={orders}
        keyExtractor={(item) => item.id}
        renderItem={renderOrder}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No orders received yet.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAF7F2",
  },
  pageHeader: {
    padding: 20,
    paddingTop: 25,
  },
  backText: {
    color: "#722F37",
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 18,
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
  list: {
    paddingHorizontal: 18,
    paddingBottom: 25,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5D9CC",
    borderRadius: 10,
    padding: 16,
    marginBottom: 16,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  orderId: {
    color: "#722F37",
    fontSize: 15,
    fontWeight: "bold",
  },
  status: {
    color: "#722F37",
    backgroundColor: "#F5EFE6",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 15,
    fontSize: 12,
    fontWeight: "600",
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
    marginTop: 10,
    marginBottom: 8,
  },
  detail: {
    color: "#302824",
    fontSize: 13,
    marginBottom: 7,
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 15,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: "#E5D9CC",
  },
  totalLabel: {
    color: "#302824",
    fontSize: 14,
    fontWeight: "600",
  },
  total: {
    color: "#722F37",
    fontSize: 16,
    fontWeight: "bold",
  },
  button: {
    backgroundColor: "#722F37",
    padding: 13,
    borderRadius: 7,
    alignItems: "center",
    marginTop: 16,
  },
  completedButton: {
    backgroundColor: "#A69A91",
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "bold",
  },
  emptyText: {
    textAlign: "center",
    color: "#8F8178",
    marginTop: 50,
  },
});
