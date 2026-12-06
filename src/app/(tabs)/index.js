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
import products from "../../constants/products";

const categories = ["All", "Clothing", "Shoes", "Bags", "Accessories"];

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
