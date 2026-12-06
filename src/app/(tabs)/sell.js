import { useEffect } from "react";
import { useForm } from "react-hook-form";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

export default function SellScreen() {
  const {
    register,
    setValue,
    watch,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "",
      brand: "",
      category: "",
      price: "",
      size: "",
      condition: "",
      description: "",
      image: "",
    },
  });

  useEffect(() => {
    register("name", {
      required: "Product name is required.",
      minLength: {
        value: 3,
        message: "Enter at least 3 characters.",
      },
    });

    register("brand", {
      required: "Brand is required.",
    });

    register("category", {
      required: "Select a category.",
    });

    register("price", {
      required: "Price is required.",
      validate: (value) =>
        (Number(value) > 0 && Number.isFinite(Number(value))) ||
        "Enter a valid price.",
    });

    register("size", {
      required: "Size is required.",
    });

    register("condition", {
      required: "Select the product condition.",
    });

    register("description", {
      required: "Description is required.",
      minLength: {
        value: 10,
        message: "Enter at least 10 characters.",
      },
    });

    register("image", {
      required: "Image URL is required.",
      validate: (value) =>
        /^https?:\/\/.+/i.test(value) || "Enter a valid image URL.",
    });
  }, [register]);

  const categories = ["Clothing", "Shoes", "Bags", "Accessories"];
  const conditions = ["Like New", "Good", "Fair"];

  const imageUrl = watch("image");

  const updateField = (field, value) => {
    setValue(field, value, {
      shouldValidate: true,
      shouldDirty: true,
    });
  };

  const onSubmit = (data) => {
    console.log("Product Listing:", data);

    alert("Your product listing has been submitted successfully!");
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.heading}>Sell an Item</Text>

      <Text style={styles.subtitle}>
        Enter the details of the product you want to list.
      </Text>

      <Text style={styles.label}>Product Name</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g. Beige Trench Coat"
        placeholderTextColor="#A69A91"
        value={watch("name")}
        onChangeText={(value) => updateField("name", value)}
      />
      {errors.name ? (
        <Text style={styles.error}>{errors.name.message}</Text>
      ) : null}

      <Text style={styles.label}>Brand</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g. Zara"
        placeholderTextColor="#A69A91"
        value={watch("brand")}
        onChangeText={(value) => updateField("brand", value)}
      />
      {errors.brand ? (
        <Text style={styles.error}>{errors.brand.message}</Text>
      ) : null}

      <Text style={styles.label}>Category</Text>
      <View style={styles.optionsRow}>
        {categories.map((category) => (
          <Pressable
            key={category}
            style={[
              styles.option,
              watch("category") === category && styles.selectedOption,
            ]}
            onPress={() => updateField("category", category)}
          >
            <Text
              style={[
                styles.optionText,
                watch("category") === category && styles.selectedOptionText,
              ]}
            >
              {category}
            </Text>
          </Pressable>
        ))}
      </View>
      {errors.category ? (
        <Text style={styles.error}>{errors.category.message}</Text>
      ) : null}

      <Text style={styles.label}>Price (Rs.)</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter price"
        placeholderTextColor="#A69A91"
        keyboardType="numeric"
        value={watch("price")}
        onChangeText={(value) => updateField("price", value)}
      />
      {errors.price ? (
        <Text style={styles.error}>{errors.price.message}</Text>
      ) : null}

      <Text style={styles.label}>Size</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g. M, 38, or One Size"
        placeholderTextColor="#A69A91"
        value={watch("size")}
        onChangeText={(value) => updateField("size", value)}
      />
      {errors.size ? (
        <Text style={styles.error}>{errors.size.message}</Text>
      ) : null}

      <Text style={styles.label}>Condition</Text>
      <View style={styles.optionsRow}>
        {conditions.map((condition) => (
          <Pressable
            key={condition}
            style={[
              styles.option,
              watch("condition") === condition && styles.selectedOption,
            ]}
            onPress={() => updateField("condition", condition)}
          >
            <Text
              style={[
                styles.optionText,
                watch("condition") === condition && styles.selectedOptionText,
              ]}
            >
              {condition}
            </Text>
          </Pressable>
        ))}
      </View>
      {errors.condition ? (
        <Text style={styles.error}>{errors.condition.message}</Text>
      ) : null}

      <Text style={styles.label}>Description</Text>
      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="Describe your product..."
        placeholderTextColor="#A69A91"
        multiline
        numberOfLines={4}
        textAlignVertical="top"
        value={watch("description")}
        onChangeText={(value) => updateField("description", value)}
      />
      {errors.description ? (
        <Text style={styles.error}>{errors.description.message}</Text>
      ) : null}

      <Text style={styles.label}>Product Image URL</Text>
      <TextInput
        style={styles.input}
        placeholder="Paste an image URL"
        placeholderTextColor="#A69A91"
        autoCapitalize="none"
        value={imageUrl}
        onChangeText={(value) => updateField("image", value)}
      />
      {errors.image ? (
        <Text style={styles.error}>{errors.image.message}</Text>
      ) : null}

      {imageUrl && /^https?:\/\/.+/i.test(imageUrl) ? (
        <Image
          source={{ uri: imageUrl }}
          style={styles.preview}
          resizeMode="cover"
        />
      ) : null}

      <Pressable style={styles.submitButton} onPress={handleSubmit(onSubmit)}>
        <Text style={styles.submitText}>Submit Listing</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAF7F2",
  },
  content: {
    padding: 22,
    paddingBottom: 40,
  },
  heading: {
    color: "#722F37",
    fontSize: 27,
    fontWeight: "bold",
  },
  subtitle: {
    color: "#8F8178",
    fontSize: 14,
    marginTop: 7,
    marginBottom: 22,
  },
  label: {
    color: "#302824",
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 8,
    marginTop: 15,
  },
  input: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5D9CC",
    borderRadius: 8,
    padding: 13,
    fontSize: 14,
    color: "#302824",
  },
  textArea: {
    height: 110,
  },
  error: {
    color: "#B04444",
    fontSize: 12,
    marginTop: 5,
  },
  optionsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  option: {
    borderWidth: 1,
    borderColor: "#E5D9CC",
    backgroundColor: "#FFFFFF",
    borderRadius: 8,
    paddingVertical: 11,
    paddingHorizontal: 14,
  },
  selectedOption: {
    backgroundColor: "#722F37",
    borderColor: "#722F37",
  },
  optionText: {
    color: "#8F8178",
    fontSize: 13,
    fontWeight: "600",
  },
  selectedOptionText: {
    color: "#FAF7F2",
  },
  preview: {
    width: "100%",
    height: 200,
    borderRadius: 8,
    marginTop: 12,
    backgroundColor: "#F5EFE6",
  },
  submitButton: {
    backgroundColor: "#722F37",
    padding: 16,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 28,
  },
  submitText: {
    color: "#FAF7F2",
    fontSize: 16,
    fontWeight: "bold",
  },
});
