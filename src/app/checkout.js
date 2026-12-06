import { router } from "expo-router";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import {
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";
import { useCart } from "../context/CartContext";

export default function CheckoutScreen() {
  const { cartItems, clearCart, placeOrder } = useCart();

  const {
    register,
    setValue,
    watch,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "",
      phone: "",
      address: "",
    },
  });

  useEffect(() => {
    register("name", {
      required: "Full name is required.",
      minLength: {
        value: 3,
        message: "Name must contain at least 3 characters.",
      },
    });

    register("phone", {
      required: "Phone number is required.",
      pattern: {
        value: /^03\d{9}$/,
        message: "Enter a valid Pakistani number (03XXXXXXXXX).",
      },
    });

    register("address", {
      required: "Delivery address is required.",
      minLength: {
        value: 10,
        message: "Please enter a complete address.",
      },
    });
  }, [register]);

  const updateField = (field, value) => {
    setValue(field, value, {
      shouldValidate: true,
      shouldDirty: true,
    });
  };

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const onSubmit = (data) => {
    placeOrder({
      customer: data,
      items: cartItems,
      total: total,
      paymentMethod: "Cash on Delivery",
    });

    alert("Your order has been placed successfully!");

    clearCart();

    router.replace("/(tabs)/orders");
  };

  if (cartItems.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.heading}>Your cart is empty</Text>

        <Pressable
          style={styles.button}
          onPress={() => router.replace("/(tabs)")}
        >
          <Text style={styles.buttonText}>Continue Shopping</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <Pressable onPress={() => router.back()}>
        <Text style={styles.backText}>← Back to Cart</Text>
      </Pressable>

      <Text style={styles.heading}>Checkout</Text>

      <Text style={styles.subtitle}>
        Enter your delivery information to complete your order.
      </Text>

      <Text style={styles.sectionTitle}>Delivery Information</Text>

      <Text style={styles.label}>Full Name</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter your full name"
        placeholderTextColor="#A69A91"
        value={watch("name")}
        onChangeText={(value) => updateField("name", value)}
      />
      {errors.name ? (
        <Text style={styles.error}>{errors.name.message}</Text>
      ) : null}

      <Text style={styles.label}>Phone Number</Text>
      <TextInput
        style={styles.input}
        placeholder="03XXXXXXXXX"
        placeholderTextColor="#A69A91"
        keyboardType="phone-pad"
        maxLength={11}
        value={watch("phone")}
        onChangeText={(value) => updateField("phone", value)}
      />
      {errors.phone ? (
        <Text style={styles.error}>{errors.phone.message}</Text>
      ) : null}

      <Text style={styles.label}>Delivery Address</Text>
      <TextInput
        style={[styles.input, styles.addressInput]}
        placeholder="Enter your complete delivery address"
        placeholderTextColor="#A69A91"
        multiline
        textAlignVertical="top"
        value={watch("address")}
        onChangeText={(value) => updateField("address", value)}
      />
      {errors.address ? (
        <Text style={styles.error}>{errors.address.message}</Text>
      ) : null}

      <Text style={styles.sectionTitle}>Order Summary</Text>

      {cartItems.map((item) => (
        <View style={styles.orderRow} key={item.id}>
          <Text style={styles.itemName}>
            {item.name} × {item.quantity}
          </Text>

          <Text style={styles.itemPrice}>
            Rs. {(item.price * item.quantity).toLocaleString()}
          </Text>
        </View>
      ))}

      <View style={styles.divider} />

      <View style={styles.orderRow}>
        <Text style={styles.totalLabel}>Total</Text>

        <Text style={styles.totalPrice}>Rs. {total.toLocaleString()}</Text>
      </View>

      <Text style={styles.sectionTitle}>Payment Method</Text>

      <View style={styles.paymentBox}>
        <Text style={styles.paymentTitle}>Cash on Delivery</Text>

        <Text style={styles.paymentDescription}>
          Pay for your order when it arrives at your doorstep.
        </Text>
      </View>

      <Pressable style={styles.button} onPress={handleSubmit(onSubmit)}>
        <Text style={styles.buttonText}>Place Order</Text>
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
  emptyContainer: {
    flex: 1,
    backgroundColor: "#FAF7F2",
    justifyContent: "center",
    alignItems: "center",
    padding: 25,
  },
  backText: {
    color: "#722F37",
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 20,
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
    marginBottom: 20,
  },
  sectionTitle: {
    color: "#722F37",
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 25,
    marginBottom: 10,
  },
  label: {
    color: "#302824",
    fontSize: 14,
    fontWeight: "600",
    marginTop: 15,
    marginBottom: 8,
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
  addressInput: {
    height: 100,
  },
  error: {
    color: "#B04444",
    fontSize: 12,
    marginTop: 5,
  },
  orderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 12,
    gap: 10,
  },
  itemName: {
    color: "#302824",
    fontSize: 14,
    flex: 1,
  },
  itemPrice: {
    color: "#722F37",
    fontSize: 14,
    fontWeight: "600",
  },
  divider: {
    height: 1,
    backgroundColor: "#E5D9CC",
    marginVertical: 18,
  },
  totalLabel: {
    color: "#302824",
    fontSize: 16,
    fontWeight: "bold",
  },
  totalPrice: {
    color: "#722F37",
    fontSize: 20,
    fontWeight: "bold",
  },
  paymentBox: {
    backgroundColor: "#F5EFE6",
    borderWidth: 1,
    borderColor: "#E5D9CC",
    borderRadius: 8,
    padding: 15,
  },
  paymentTitle: {
    color: "#722F37",
    fontSize: 15,
    fontWeight: "bold",
  },
  paymentDescription: {
    color: "#8F8178",
    fontSize: 13,
    marginTop: 6,
  },
  button: {
    backgroundColor: "#722F37",
    padding: 16,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 28,
  },
  buttonText: {
    color: "#FAF7F2",
    fontSize: 16,
    fontWeight: "bold",
  },
});
