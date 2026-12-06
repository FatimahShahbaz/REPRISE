
import { router, useLocalSearchParams } from "expo-router";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import products from "../constants/products";
import { useCart } from "../context/CartContext";

export default function ProductDetails() {
  const { id } = useLocalSearchParams();
  const { addToCart } = useCart();

  const product = products.find((item) => item.id === id);

  if (!product) {
    return (
      <View style={styles.container}>
        <Text style={styles.error}>Product not found.</Text>

        <Pressable onPress={() => router.back()}>
          <Text style={styles.backText}>Go Back</Text>
        </Pressable>
      </View>
    );
  }

  const handleAddToCart = () => {
    addToCart(product);
    alert("Product added to cart!");
  };

  return (
    <ScrollView style={styles.container}>
      <Pressable style={styles.backButton} onPress={() => router.back()}>
        <Text style={styles.backText}>← Back</Text>
      </Pressable>

      <Image
        source={{ uri: product.image }}
        style={styles.productImage}
        resizeMode="cover"
      />

      <View style={styles.details}>
        <Text style={styles.brand}>{product.brand}</Text>

        <Text style={styles.name}>{product.name}</Text>

        <Text style={styles.price}>
          Rs. {product.price.toLocaleString()}
        </Text>

        <View style={styles.infoRow}>
          <View style={styles.conditionBox}>
            <Text style={styles.condition}>{product.condition}</Text>
          </View>

          <View style={styles.sizeBox}>
            <Text style={styles.sizeText}>Size: {product.size}</Text>
          </View>
        </View>

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>Product Details</Text>

        <Text style={styles.description}>{product.description}</Text>

        <Text style={styles.category}>
          Category: {product.category}
        </Text>

        <Pressable
          style={styles.cartButton}
          onPress={handleAddToCart}
        >
          <Text style={styles.cartButtonText}>Add to Cart</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAF7F2",
  },
  backButton: {
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  backText: {
    color: "#722F37",
    fontSize: 16,
    fontWeight: "600",
  },
  productImage: {
    width: "100%",
    height: 350,
    backgroundColor: "#F5EFE6",
  },
  details: {
    padding: 22,
  },
  brand: {
    color: "#8F8178",
    fontSize: 14,
    fontWeight: "600",
  },
  name: {
    color: "#302824",
    fontSize: 25,
    fontWeight: "bold",
    marginTop: 8,
  },
  price: {
    color: "#722F37",
    fontSize: 23,
    fontWeight: "bold",
    marginTop: 12,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginTop: 15,
  },
  conditionBox: {
    backgroundColor: "#F5EFE6",
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 6,
  },
  condition: {
    color: "#722F37",
    fontSize: 13,
    fontWeight: "600",
  },
  sizeBox: {
    backgroundColor: "#F5EFE6",
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 6,
  },
  sizeText: {
    color: "#722F37",
    fontSize: 13,
    fontWeight: "600",
  },
  divider: {
    height: 1,
    backgroundColor: "#E5D9CC",
    marginVertical: 22,
  },
  sectionTitle: {
    color: "#302824",
    fontSize: 18,
    fontWeight: "bold",
  },
  description: {
    color: "#8F8178",
    fontSize: 15,
    lineHeight: 23,
    marginTop: 10,
  },
  category: {
    color: "#8F8178",
    fontSize: 14,
    marginTop: 15,
  },
  cartButton: {
    backgroundColor: "#722F37",
    padding: 16,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 28,
    marginBottom: 25,
  },
  cartButtonText: {
    color: "#FAF7F2",
    fontSize: 16,
    fontWeight: "bold",
  },
  error: {
    color: "#302824",
    fontSize: 18,
    textAlign: "center",
    marginTop: 50,
  },
});
