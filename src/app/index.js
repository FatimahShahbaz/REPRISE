import { useEffect } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { router } from "expo-router";
import { useForm } from "react-hook-form";
import { SafeAreaView } from "react-native-safe-area-context";

export default function LoginScreen() {
  const {
    register,
    setValue,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  useEffect(() => {
    register("email", {
      required: "Email is required",
      pattern: {
        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        message: "Enter a valid email address",
      },
    });

    register("password", {
      required: "Password is required",
      minLength: {
        value: 6,
        message: "Password must contain at least 6 characters",
      },
    });
  }, [register]);

  const onSubmit = (data) => {
    console.log("Login Details:", data);
    alert("Login form submitted successfully!");
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.container}>
            <View style={styles.logoContainer}>
              <Text style={styles.logo}>REPRISE</Text>
              <View style={styles.logoLine} />
            </View>

            <View style={styles.headingContainer}>
              <Text style={styles.heading}>Sign in to REPRISE</Text>
              <Text style={styles.subtitle}>
                Enter your details to access your account.
              </Text>
            </View>

            {/* Email */}
            <View style={styles.formGroup}>
              <Text style={styles.label}>Email Address</Text>

              <TextInput
                style={[styles.input, errors.email && styles.inputError]}
                placeholder="Enter your email"
                placeholderTextColor="#A69A91"
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                value={watch("email")}
                onChangeText={(value) =>
                  setValue("email", value, { shouldValidate: true })
                }
              />

              {errors.email && (
                <Text style={styles.errorText}>{errors.email.message}</Text>
              )}
            </View>

            {/* Password */}
            <View style={styles.formGroup}>
              <Text style={styles.label}>Password</Text>

              <TextInput
                style={[styles.input, errors.password && styles.inputError]}
                placeholder="Enter your password"
                placeholderTextColor="#A69A91"
                secureTextEntry
                autoCapitalize="none"
                value={watch("password")}
                onChangeText={(value) =>
                  setValue("password", value, { shouldValidate: true })
                }
                onSubmitEditing={handleSubmit(onSubmit)}
              />

              {errors.password && (
                <Text style={styles.errorText}>{errors.password.message}</Text>
              )}
            </View>

            <Pressable
              style={({ pressed }) => [
                styles.primaryButton,
                pressed && styles.buttonPressed,
              ]}
              onPress={handleSubmit(onSubmit)}
            >
              <Text style={styles.primaryButtonText}>SIGN IN</Text>
            </Pressable>

            <View style={styles.bottomContainer}>
              <Text style={styles.bottomText}>Don't have an account?</Text>

              <Pressable onPress={() => router.push("/signup")}>
                <Text style={styles.link}> Sign Up</Text>
              </Pressable>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F5EFE6",
  },
  keyboardView: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: 28,
    paddingVertical: 35,
  },
  container: {
    width: "100%",
    maxWidth: 420,
    alignSelf: "center",
  },
  logoContainer: {
    alignItems: "center",
    marginBottom: 55,
  },
  logo: {
    fontSize: 36,
    fontWeight: "bold",
    letterSpacing: 6,
    color: "#722F37",
  },
  logoLine: {
    width: 45,
    height: 3,
    backgroundColor: "#722F37",
    marginTop: 12,
    borderRadius: 2,
  },
  headingContainer: {
    alignItems: "center",
    marginBottom: 35,
  },
  heading: {
    fontSize: 25,
    fontWeight: "700",
    color: "#722F37",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 13,
    color: "#8F8178",
    textAlign: "center",
    marginTop: 10,
    lineHeight: 20,
  },
  formGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#722F37",
    marginBottom: 10,
  },
  input: {
    height: 54,
    backgroundColor: "#FAF7F2",
    borderWidth: 1,
    borderColor: "#E5D9CC",
    borderRadius: 9,
    paddingHorizontal: 16,
    fontSize: 14,
    color: "#302824",
  },
  inputError: {
    borderColor: "#B64040",
  },
  errorText: {
    color: "#B64040",
    fontSize: 12,
    marginTop: 6,
  },
  primaryButton: {
    height: 54,
    backgroundColor: "#722F37",
    borderRadius: 9,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 20,
  },
  buttonPressed: {
    opacity: 0.8,
  },
  primaryButtonText: {
    color: "#FAF7F2",
    fontSize: 14,
    fontWeight: "bold",
    letterSpacing: 2,
  },
  bottomContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 28,
  },
  bottomText: {
    color: "#8F8178",
    fontSize: 14,
  },
  link: {
    color: "#722F37",
    fontWeight: "bold",
    fontSize: 14,
  },
});
