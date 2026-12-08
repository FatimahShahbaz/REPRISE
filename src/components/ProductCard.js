import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product, onPress }) {
  const { addToWishlist, removeFromWishlist, isInWishlist } = useCart();

  const saved = isInWishlist(product.id);

  const toggleWishlist = () => {
    if (saved) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  return (
    <View style={styles.card}>
      <Pressable onPress={onPress}>
        <Image
          source={{ uri: product.image }}
          style={styles.productImage}
          resizeMode="cover"
        />

        <View style={styles.details}>
          <Text style={styles.brand}>{product.brand}</Text>

          <Text style={styles.name} numberOfLines={1}>
            {product.name}
          </Text>

          <Text style={styles.price}>Rs. {product.price.toLocaleString()}</Text>

          <Text style={styles.condition}>{product.condition}</Text>
        </View>
      </Pressable>

      <Pressable style={styles.heartButton} onPress={toggleWishlist}>
        <Text style={styles.heart}>{saved ? "❤️" : "♡"}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: "#FAF7F2",
    borderRadius: 12,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#E5D9CC",
    marginBottom: 16,
  },

  productImage: {
    width: "100%",
    height: 165,
    backgroundColor: "#E5D9CC",
  },

  details: {
    padding: 12,
  },

  brand: {
    color: "#8F8178",
    fontSize: 11,
    marginBottom: 5,
    textTransform: "uppercase",
    letterSpacing: 1,
  },

  name: {
    color: "#722F37",
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 7,
  },

  price: {
    color: "#302824",
    fontSize: 15,
    fontWeight: "bold",
    marginBottom: 5,
  },

  condition: {
    color: "#8F8178",
    fontSize: 12,
  },

  heartButton: {
    position: "absolute",
    top: 9,
    right: 9,
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "#FAF7F2",
    alignItems: "center",
    justifyContent: "center",
  },

  heart: {
    fontSize: 21,
    color: "#722F37",
  },
});
