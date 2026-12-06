import { Image, Pressable, StyleSheet, Text, View } from "react-native";

export default function ProductCard({ product, onPress }) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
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
});
