import { useState } from "react";
import {
    FlatList,
    Image,
    Pressable,
    StyleSheet,
    Text,
    View,
} from "react-native";

const myProducts = [
  {
    id: "101",
    name: "Beige Trench Coat",
    brand: "Zara",
    price: 4500,
    size: "M",
    condition: "Like New",
    image:
      "https://www.jcrew.com/s7-img-facade/CS400_NA0318?crop=0%2C0%2C512%2C0&hei=640",
  },
  {
    id: "102",
    name: "Cream Shoulder Bag",
    brand: "Charles & Keith",
    price: 3200,
    size: "One Size",
    condition: "Good",
    image:
      "https://cdn.shopify.com/s/files/1/0575/8543/4691/files/2604905038-CREAM-2_1500x1500.jpg?v=1775817493",
  },
];

export default function MyListingsScreen() {
  const [products, setProducts] = useState(myProducts);

  const deleteProduct = (id) => {
    setProducts((currentProducts) =>
      currentProducts.filter((product) => product.id !== id),
    );
  };

  const renderProduct = ({ item }) => (
    <View style={styles.card}>
      <Image
        source={{ uri: item.image }}
        style={styles.productImage}
        resizeMode="cover"
      />

      <View style={styles.details}>
        <Text style={styles.brand}>{item.brand}</Text>
        <Text style={styles.name}>{item.name}</Text>

        <Text style={styles.price}>Rs. {item.price.toLocaleString()}</Text>

        <Text style={styles.info}>
          Size: {item.size} | {item.condition}
        </Text>

        <Pressable
          style={styles.deleteButton}
          onPress={() => deleteProduct(item.id)}
        >
          <Text style={styles.deleteText}>Delete Listing</Text>
        </Pressable>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.heading}>My Listings</Text>
        <Text style={styles.subtitle}>
          Manage the products you have listed.
        </Text>
      </View>

      {products.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyTitle}>No listings available</Text>
          <Text style={styles.emptyText}>
            Your uploaded products will appear here.
          </Text>
        </View>
      ) : (
        <FlatList
          data={products}
          keyExtractor={(item) => item.id}
          renderItem={renderProduct}
          contentContainerStyle={styles.list}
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
    padding: 20,
    paddingTop: 25,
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
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5D9CC",
    borderRadius: 10,
    padding: 10,
    marginBottom: 15,
  },
  productImage: {
    width: 115,
    height: 145,
    borderRadius: 7,
    backgroundColor: "#F5EFE6",
  },
  details: {
    flex: 1,
    paddingLeft: 13,
    justifyContent: "center",
  },
  brand: {
    color: "#A69A91",
    fontSize: 12,
  },
  name: {
    color: "#302824",
    fontSize: 15,
    fontWeight: "bold",
    marginTop: 4,
  },
  price: {
    color: "#722F37",
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 7,
  },
  info: {
    color: "#8F8178",
    fontSize: 12,
    marginTop: 6,
  },
  deleteButton: {
    backgroundColor: "#F5EFE6",
    borderWidth: 1,
    borderColor: "#E5D9CC",
    paddingVertical: 8,
    borderRadius: 6,
    alignItems: "center",
    marginTop: 12,
  },
  deleteText: {
    color: "#722F37",
    fontSize: 12,
    fontWeight: "bold",
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 25,
  },
  emptyTitle: {
    color: "#722F37",
    fontSize: 19,
    fontWeight: "bold",
  },
  emptyText: {
    color: "#8F8178",
    fontSize: 14,
    marginTop: 8,
    textAlign: "center",
  },
});
