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

export default function SignupScreen() {
  const {
    register,
    setValue,
    handleSubmit,
    watch,
    getValues,
    formState: { errors },
  } = useForm({
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  useEffect(() => {
    register("fullName", {
      required: "Full name is required",
      minLength: {
        value: 3,
        message: "Name must contain at least 3 characters",
      },
    });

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

    register("confirmPassword", {
      required: "Please confirm your password",
      validate: (value) =>
        value === getValues("password") || "Passwords do not match",
    });
  }, [register, getValues]);

  const onSubmit = (data) => {
    console.log("Registration Details:", data);
    alert("Account created successfully! Please sign in.");
    router.replace("/");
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
              <Text style={styles.heading}>Create Account</Text>
              <Text style={styles.subtitle}>
                Enter your details to get started.
              </Text>
            </View>

            {/* Full Name */}
            <View style={styles.formGroup}>
              <Text style={styles.label}>Full Name</Text>

              <TextInput
                style={[styles.input, errors.fullName && styles.inputError]}
                placeholder="Enter your full name"
                placeholderTextColor="#A69A91"
                autoCapitalize="words"
                value={watch("fullName")}
                onChangeText={(value) =>
                  setValue("fullName", value, { shouldValidate: true })
                }
              />

              {errors.fullName && (
                <Text style={styles.errorText}>{errors.fullName.message}</Text>
              )}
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
                placeholder="Create a password"
                placeholderTextColor="#A69A91"
                secureTextEntry
                autoCapitalize="none"
                value={watch("password")}
                onChangeText={(value) =>
                  setValue("password", value, { shouldValidate: true })
                }
              />

              {errors.password && (
                <Text style={styles.errorText}>{errors.password.message}</Text>
              )}
            </View>

            {/* Confirm Password */}
            <View style={styles.formGroup}>
              <Text style={styles.label}>Confirm Password</Text>

              <TextInput
                style={[
                  styles.input,
                  errors.confirmPassword && styles.inputError,
                ]}
                placeholder="Re-enter your password"
                placeholderTextColor="#A69A91"
                secureTextEntry
                autoCapitalize="none"
                value={watch("confirmPassword")}
                onChangeText={(value) =>
                  setValue("confirmPassword", value, {
                    shouldValidate: true,
                  })
                }
                onSubmitEditing={handleSubmit(onSubmit)}
              />

              {errors.confirmPassword && (
                <Text style={styles.errorText}>
                  {errors.confirmPassword.message}
                </Text>
              )}
            </View>

            <Pressable
              style={({ pressed }) => [
                styles.primaryButton,
                pressed && styles.buttonPressed,
              ]}
              onPress={handleSubmit(onSubmit)}
            >
              <Text style={styles.primaryButtonText}>CREATE ACCOUNT</Text>
            </Pressable>

            <View style={styles.bottomContainer}>
              <Text style={styles.bottomText}>Already have an account?</Text>

              <Pressable onPress={() => router.replace("/")}>
                <Text style={styles.link}> Sign In</Text>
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
    paddingVertical: 30,
  },
  container: {
    width: "100%",
    maxWidth: 420,
    alignSelf: "center",
  },
  logoContainer: {
    alignItems: "center",
    marginBottom: 35,
  },
  logo: {
    fontSize: 34,
    fontWeight: "bold",
    letterSpacing: 6,
    color: "#722F37",
  },
  logoLine: {
    width: 45,
    height: 3,
    backgroundColor: "#722F37",
    marginTop: 10,
    borderRadius: 2,
  },
  headingContainer: {
    alignItems: "center",
    marginBottom: 25,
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
    marginTop: 9,
  },
  formGroup: {
    marginBottom: 15,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#722F37",
    marginBottom: 8,
  },
  input: {
    height: 52,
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
    marginTop: 5,
  },
  primaryButton: {
    height: 54,
    backgroundColor: "#722F37",
    borderRadius: 9,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 15,
  },
  buttonPressed: {
    opacity: 0.8,
  },
  primaryButtonText: {
    color: "#FAF7F2",
    fontSize: 14,
    fontWeight: "bold",
    letterSpacing: 1.5,
  },
  bottomContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 25,
  },
  bottomText: {
    color: "#8F8178",
    fontSize: 14,
  },
  link: {
    color: "#722F37",
    fontSize: 14,
    fontWeight: "bold",
  },
});
