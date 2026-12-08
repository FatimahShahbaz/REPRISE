import { router } from "expo-router";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import ProductCard from "../../components/ProductCard";
import { useCart } from "../../context/CartContext";

export default function WishlistScreen() {
  const { wishlistItems, removeFromWishlist } = useCart();

  const renderProduct = ({ item }) => (
    <View style={styles.productWrapper}>
      <ProductCard
        product={item}
        onPress={() =>
          router.push({
            pathname: "/product-details",
            params: { id: item.id },
          })
        }
      />

      <Pressable
        style={styles.removeButton}
        onPress={() => removeFromWishlist(item.id)}
      >
        <Text style={styles.removeText}>♥ Remove from Wishlist</Text>
      </Pressable>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.heading}>My Wishlist ♥</Text>
        <Text style={styles.subtitle}>Products you've saved for later.</Text>
      </View>

      <FlatList
        data={wishlistItems}
        renderItem={renderProduct}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.productRow}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>♡</Text>
            <Text style={styles.emptyTitle}>Your wishlist is empty</Text>
            <Text style={styles.emptyText}>
              Save products you love and find them here.
            </Text>

            <Pressable
              style={styles.shopButton}
              onPress={() => router.push("/(tabs)")}
            >
              <Text style={styles.shopButtonText}>Explore Products</Text>
            </Pressable>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5EFE6",
  },
  header: {
    paddingHorizontal: 18,
    paddingTop: 25,
    paddingBottom: 18,
  },
  heading: {
    color: "#722F37",
    fontSize: 25,
    fontWeight: "bold",
  },
  subtitle: {
    color: "#8F8178",
    fontSize: 13,
    marginTop: 6,
  },
  listContent: {
    paddingHorizontal: 18,
    paddingBottom: 25,
    flexGrow: 1,
  },
  productRow: {
    justifyContent: "space-between",
    gap: 12,
  },
  productWrapper: {
    flex: 1,
    marginBottom: 18,
  },
  removeButton: {
    borderWidth: 1,
    borderColor: "#722F37",
    borderRadius: 7,
    padding: 9,
    alignItems: "center",
    marginTop: 8,
    backgroundColor: "#FAF7F2",
  },
  removeText: {
    color: "#722F37",
    fontSize: 11,
    fontWeight: "600",
  },
  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 25,
  },
  emptyIcon: {
    color: "#722F37",
    fontSize: 55,
  },
  emptyTitle: {
    color: "#722F37",
    fontSize: 19,
    fontWeight: "bold",
    marginTop: 12,
  },
  emptyText: {
    color: "#8F8178",
    fontSize: 13,
    textAlign: "center",
    marginTop: 8,
  },
  shopButton: {
    backgroundColor: "#722F37",
    paddingVertical: 12,
    paddingHorizontal: 22,
    borderRadius: 8,
    marginTop: 20,
  },
  shopButtonText: {
    color: "#FAF7F2",
    fontWeight: "bold",
    fontSize: 13,
  },
});
