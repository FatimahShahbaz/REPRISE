import { useState } from "react";
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { router } from "expo-router";
import ProductCard from "../../components/ProductCard";

const products = [
  {
    id: "1",
    brand: "Zara",
    name: "Beige Trench Coat",
    price: 4500,
    category: "Clothing",
    condition: "Like New",
    image:
      "https://www.jcrew.com/s7-img-facade/CS400_NA0318?crop=0%2C0%2C512%2C0&hei=640",
  },
  {
    id: "2",
    brand: "Charles & Keith",
    name: "Cream Shoulder Bag",
    price: 3200,
    category: "Bags",
    condition: "Good",
    image:
      "https://cdn.shopify.com/s/files/1/0575/8543/4691/files/2604905038-CREAM-2_1500x1500.jpg?v=1775817493",
  },
  {
    id: "3",
    brand: "Samsøe Samsøe",
    name: "White Leather Sneakers",
    price: 2800,
    category: "Shoes",
    condition: "Like New",
    image:
      "https://www.careofcarl.de/bilder/artiklar/zoom/25482711r_1.jpg?m=1694780544",
  },
  {
    id: "4",
    brand: "H&M",
    name: "Black Midi Dress",
    price: 1900,
    category: "Clothing",
    condition: "Good",
    image:
      "https://img.tkmaxx.com/medias/15754169-large-wl-01.jpg?context=bWFzdGVyfHByb2R1Y3QtaW1hZ2VzfDcxMDQxfGltYWdlL2pwZWd8Y0hKdlpIVmpkQzFwYldGblpYTXZhRGt4TDJnM1pTOHhOREk0TkRBek1ETTBOVEkwTmk1cWNHY3wzNmU2MzY0YzBiYzcyYTMxOWE0MGEwMmFlYWU3N2Q5YWJmMGFlOGVmNmI2N2MxYTE3ZGMwMTA2ODE1OWI1MGE4",
  },
  {
    id: "5",
    brand: "Mango",
    name: "Brown Leather Handbag",
    price: 3500,
    category: "Bags",
    condition: "Like New",
    image:
      "https://usa.jafferjees.com/cdn/shop/articles/i-need-the-pervious-image.png?v=1759996988",
  },
  {
    id: "6",
    brand: "Adidas",
    name: "Beige Casual Sneakers",
    price: 3000,
    category: "Shoes",
    condition: "Good",
    image: "https://www.dinsko.no/pub_images/original/SP_348513_N_G.jpg",
  },
];
const categories = ["All", "Clothing", "Shoes", "Bags"];

export default function HomeScreen() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.brand.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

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
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={filteredProducts}
        renderItem={renderProduct}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.productRow}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View>
            <View style={styles.header}>
              <View>
                <Text style={styles.logo}>REPRISE</Text>
                <Text style={styles.tagline}>
                  Pre-owned finds, thoughtfully chosen.
                </Text>
              </View>
            </View>

            <Text style={styles.heading}>Discover Products</Text>

            <TextInput
              style={styles.searchInput}
              placeholder="Search products or brands..."
              placeholderTextColor="#A69A91"
              value={search}
              onChangeText={setSearch}
              autoCapitalize="none"
            />

            <Text style={styles.sectionTitle}>Categories</Text>

            <View style={styles.categoryContainer}>
              {categories.map((category) => (
                <Pressable
                  key={category}
                  style={[
                    styles.categoryButton,
                    selectedCategory === category && styles.selectedCategory,
                  ]}
                  onPress={() => setSelectedCategory(category)}
                >
                  <Text
                    style={[
                      styles.categoryText,
                      selectedCategory === category &&
                        styles.selectedCategoryText,
                    ]}
                  >
                    {category}
                  </Text>
                </Pressable>
              ))}
            </View>

            <View style={styles.productHeading}>
              <Text style={styles.sectionTitle}>Available Products</Text>
              <Text style={styles.productCount}>
                {filteredProducts.length} items
              </Text>
            </View>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyTitle}>No products found</Text>
            <Text style={styles.emptyText}>
              Try another search or category.
            </Text>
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

  listContent: {
    paddingHorizontal: 18,
    paddingTop: 20,
    paddingBottom: 25,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 30,
  },

  logo: {
    color: "#722F37",
    fontSize: 27,
    fontWeight: "bold",
    letterSpacing: 4,
  },

  tagline: {
    color: "#8F8178",
    fontSize: 12,
    marginTop: 5,
  },

  heading: {
    color: "#722F37",
    fontSize: 23,
    fontWeight: "700",
    marginBottom: 16,
  },

  searchInput: {
    height: 48,
    backgroundColor: "#FAF7F2",
    borderWidth: 1,
    borderColor: "#E5D9CC",
    borderRadius: 9,
    paddingHorizontal: 15,
    color: "#302824",
    fontSize: 13,
    marginBottom: 25,
  },

  sectionTitle: {
    color: "#722F37",
    fontSize: 17,
    fontWeight: "700",
  },

  categoryContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 9,
    marginTop: 13,
    marginBottom: 25,
  },

  categoryButton: {
    paddingVertical: 9,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#D7C6B8",
    backgroundColor: "#FAF7F2",
  },

  selectedCategory: {
    backgroundColor: "#722F37",
    borderColor: "#722F37",
  },

  categoryText: {
    color: "#722F37",
    fontSize: 12,
    fontWeight: "600",
  },

  selectedCategoryText: {
    color: "#FAF7F2",
  },

  productHeading: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },

  productCount: {
    color: "#8F8178",
    fontSize: 12,
  },

  productRow: {
    justifyContent: "space-between",
    gap: 12,
  },

  productWrapper: {
    flex: 1,
  },

  emptyContainer: {
    alignItems: "center",
    paddingVertical: 45,
  },

  emptyTitle: {
    color: "#722F37",
    fontSize: 17,
    fontWeight: "700",
  },

  emptyText: {
    color: "#8F8178",
    fontSize: 13,
    marginTop: 8,
  },
});
