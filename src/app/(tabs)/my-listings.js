import { useState } from "react";
import {
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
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
  const [editingProduct, setEditingProduct] = useState(null);
  const [unavailableIds, setUnavailableIds] = useState([]);

  const [name, setName] = useState("");
  const [brand, setBrand] = useState("");
  const [price, setPrice] = useState("");
  const [size, setSize] = useState("");
  const [condition, setCondition] = useState("Like New");

  const deleteProduct = (id) => {
    setProducts((currentProducts) =>
      currentProducts.filter((product) => product.id !== id),
    );

    setUnavailableIds((currentIds) =>
      currentIds.filter((itemId) => itemId !== id),
    );
  };

  const toggleAvailability = (id) => {
    setUnavailableIds((currentIds) =>
      currentIds.includes(id)
        ? currentIds.filter((itemId) => itemId !== id)
        : [...currentIds, id],
    );
  };

  const startEditing = (product) => {
    setEditingProduct(product);
    setName(product.name);
    setBrand(product.brand);
    setPrice(product.price.toString());
    setSize(product.size);
    setCondition(product.condition);
  };

  const saveChanges = () => {
    if (
      !name.trim() ||
      !brand.trim() ||
      !price.trim() ||
      !size.trim() ||
      !Number.isFinite(Number(price)) ||
      Number(price) <= 0
    ) {
      alert("Please enter valid information in all fields.");
      return;
    }

    setProducts((currentProducts) =>
      currentProducts.map((product) =>
        product.id === editingProduct.id
          ? {
              ...product,
              name: name.trim(),
              brand: brand.trim(),
              price: Number(price),
              size: size.trim(),
              condition,
            }
          : product,
      ),
    );

    setEditingProduct(null);
    alert("Listing updated successfully!");
  };

  const renderProduct = ({ item }) => {
    const isUnavailable = unavailableIds.includes(item.id);

    return (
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

          <Text
            style={[styles.availability, isUnavailable && styles.unavailable]}
          >
            {isUnavailable ? "Unavailable" : "Available"}
          </Text>

          <Pressable
            style={styles.editButton}
            onPress={() => startEditing(item)}
          >
            <Text style={styles.editText}>Edit Listing</Text>
          </Pressable>

          <Pressable
            style={styles.availabilityButton}
            onPress={() => toggleAvailability(item.id)}
          >
            <Text style={styles.availabilityButtonText}>
              {isUnavailable ? "Mark Available" : "Mark Unavailable"}
            </Text>
          </Pressable>

          <Pressable
            style={styles.deleteButton}
            onPress={() => deleteProduct(item.id)}
          >
            <Text style={styles.deleteText}>Delete Listing</Text>
          </Pressable>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.heading}>My Listings</Text>
        <Text style={styles.subtitle}>
          Manage the products you have listed.
        </Text>
      </View>

      {editingProduct ? (
        <View style={styles.form}>
          <Text style={styles.formHeading}>Edit Listing</Text>

          <Text style={styles.label}>Product Name</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="Product name"
            placeholderTextColor="#A69A91"
          />

          <Text style={styles.label}>Brand</Text>
          <TextInput
            style={styles.input}
            value={brand}
            onChangeText={setBrand}
            placeholder="Brand"
            placeholderTextColor="#A69A91"
          />

          <Text style={styles.label}>Price (Rs.)</Text>
          <TextInput
            style={styles.input}
            value={price}
            onChangeText={setPrice}
            keyboardType="numeric"
            placeholder="Price"
            placeholderTextColor="#A69A91"
          />

          <Text style={styles.label}>Size</Text>
          <TextInput
            style={styles.input}
            value={size}
            onChangeText={setSize}
            placeholder="Size"
            placeholderTextColor="#A69A91"
          />

          <Text style={styles.label}>Condition</Text>
          <View style={styles.conditionContainer}>
            {["Like New", "Good"].map((value) => (
              <Pressable
                key={value}
                style={[
                  styles.conditionButton,
                  condition === value && styles.selectedCondition,
                ]}
                onPress={() => setCondition(value)}
              >
                <Text
                  style={[
                    styles.conditionText,
                    condition === value && styles.selectedConditionText,
                  ]}
                >
                  {value}
                </Text>
              </Pressable>
            ))}
          </View>

          <Pressable style={styles.saveButton} onPress={saveChanges}>
            <Text style={styles.saveText}>Save Changes</Text>
          </Pressable>

          <Pressable
            style={styles.cancelButton}
            onPress={() => setEditingProduct(null)}
          >
            <Text style={styles.cancelText}>Cancel</Text>
          </Pressable>
        </View>
      ) : products.length === 0 ? (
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
    width: 105,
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
  availability: {
    color: "#477A57",
    fontSize: 12,
    fontWeight: "bold",
    marginTop: 7,
  },
  unavailable: {
    color: "#A34B4B",
  },
  editButton: {
    backgroundColor: "#722F37",
    paddingVertical: 8,
    borderRadius: 6,
    alignItems: "center",
    marginTop: 12,
  },
  editText: {
    color: "#FAF7F2",
    fontSize: 12,
    fontWeight: "bold",
  },
  availabilityButton: {
    borderWidth: 1,
    borderColor: "#722F37",
    paddingVertical: 8,
    borderRadius: 6,
    alignItems: "center",
    marginTop: 7,
  },
  availabilityButtonText: {
    color: "#722F37",
    fontSize: 12,
    fontWeight: "bold",
  },
  deleteButton: {
    backgroundColor: "#F5EFE6",
    borderWidth: 1,
    borderColor: "#E5D9CC",
    paddingVertical: 8,
    borderRadius: 6,
    alignItems: "center",
    marginTop: 7,
  },
  deleteText: {
    color: "#722F37",
    fontSize: 12,
    fontWeight: "bold",
  },
  form: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  formHeading: {
    color: "#722F37",
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 18,
  },
  label: {
    color: "#722F37",
    fontSize: 13,
    fontWeight: "600",
    marginBottom: 6,
    marginTop: 10,
  },
  input: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5D9CC",
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 45,
    color: "#302824",
  },
  conditionContainer: {
    flexDirection: "row",
    gap: 10,
    marginTop: 5,
  },
  conditionButton: {
    borderWidth: 1,
    borderColor: "#D7C6B8",
    borderRadius: 20,
    paddingVertical: 9,
    paddingHorizontal: 16,
    backgroundColor: "#FFFFFF",
  },
  selectedCondition: {
    backgroundColor: "#722F37",
    borderColor: "#722F37",
  },
  conditionText: {
    color: "#722F37",
    fontSize: 12,
  },
  selectedConditionText: {
    color: "#FAF7F2",
  },
  saveButton: {
    backgroundColor: "#722F37",
    padding: 13,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 25,
  },
  saveText: {
    color: "#FAF7F2",
    fontWeight: "bold",
  },
  cancelButton: {
    padding: 12,
    alignItems: "center",
    marginTop: 5,
  },
  cancelText: {
    color: "#8F8178",
    fontWeight: "600",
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
