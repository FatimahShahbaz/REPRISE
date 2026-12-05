import { StyleSheet, Text, View } from "react-native";

export default function ProductDetailsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Product Details</Text>
      <Text>Product information will appear here.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5EFE6",
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#722F37",
  },
});
