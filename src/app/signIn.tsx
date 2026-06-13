import React, { useState } from "react";
import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StatusBar,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

// Import the icon library
import { MaterialIcon } from "@/components/MaterialIcons";
import { login } from "@/lib/actions";
import { globalStyles } from "@/styles/global";
import { Link, router } from "expo-router";

// Input field component with label
interface FormInputProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder: string;
  icon?: React.ReactNode;
  secureTextEntry?: boolean;
  onToggleVisibility?: () => void;
  showVisibilityToggle?: boolean;
  keyboardType?: "email-address" | "default" | "numeric";
  autoCapitalize?: "none" | "sentences" | "words" | "characters";
}

const FormInput: React.FC<FormInputProps> = ({
  label,
  value,
  onChangeText,
  placeholder,
  icon,
  secureTextEntry = false,
  onToggleVisibility,
  showVisibilityToggle = false,
  keyboardType = "default",
  autoCapitalize = "none",
}) => (
  <View style={{ marginBottom: 16 }}>
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 4,
        marginBottom: 4,
      }}
    >
      <Text
        style={{
          fontSize: 12,
          fontWeight: "bold",
          letterSpacing: 0.6,
          color: "#c4c9ae",
          textTransform: "uppercase",
        }}
      >
        {label}
      </Text>
      {label === "Password" && (
        <TouchableOpacity
          onPress={() =>
            Alert.alert(
              "Reset Password",
              "Password reset functionality would go here",
            )
          }
        >
          <Text
            style={{
              fontSize: 12,
              fontWeight: "bold",
              letterSpacing: 0.6,
              color: "#c6f333",
              textTransform: "uppercase",
            }}
          >
            Forgot?
          </Text>
        </TouchableOpacity>
      )}
    </View>
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#1e2115",
        borderRadius: 8,
        borderWidth: 1,
        borderColor: "#444934",
        overflow: "hidden",
      }}
    >
      <View style={{ paddingLeft: 16 }}>
        <MaterialIcon name={icon as any} size={20} color="#c4c9ae" />
      </View>
      <TextInput
        style={{
          flex: 1,
          paddingVertical: 16,
          paddingHorizontal: 12,
          color: "#e2e4d1",
          fontSize: 16,
        }}
        placeholder={placeholder}
        placeholderTextColor="rgba(196, 201, 174, 0.5)"
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
        autoCorrect={false}
      />
      {showVisibilityToggle && onToggleVisibility && (
        <TouchableOpacity
          onPress={onToggleVisibility}
          style={{ paddingRight: 16 }}
        >
          <MaterialIcon
            name={secureTextEntry ? "visibility" : "visibility_off"}
            size={20}
            color="#c4c9ae"
          />
        </TouchableOpacity>
      )}
    </View>
  </View>
);

// Social login button component
interface SocialButtonProps {
  onPress: () => void;
  icon: React.ReactNode;
  label: string;
}

const SocialButton: React.FC<SocialButtonProps> = ({
  onPress,
  icon,
  label,
}) => (
  <TouchableOpacity
    onPress={onPress}
    activeOpacity={0.7}
    style={{
      flex: 1,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 12,
      backgroundColor: "#282b1f",
      borderWidth: 1,
      borderColor: "#444934",
      paddingVertical: 12,
      borderRadius: 8,
    }}
  >
    {icon}
    <Text
      style={{
        fontSize: 12,
        fontWeight: "bold",
        letterSpacing: 0.6,
        color: "#e2e4d1",
        textTransform: "uppercase",
      }}
    >
      {label}
    </Text>
  </TouchableOpacity>
);

const ForgeSignIn: React.FC = () => {
  // Form state
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // Handle sign in
  const handleSignIn = async (): Promise<void> => {
    if (!email || !password) {
      Alert.alert("Error", "Please enter both email and password");
      return;
    }

    setIsLoading(true);

    // Simulate API call
    setTimeout(async () => {
      const user = await login(email, password);
      console.log(user);
      setIsLoading(false);
      if (user) {
        router.push("/dashboard");
      } else {
        Alert.alert("Error", "Invalid credentials");
      }
      // Navigate to main app here
    }, 1500);
  };

  // Handle Google sign in
  const handleGoogleSignIn = (): void => {
    Alert.alert(
      "Google Sign In",
      "Google authentication would be integrated here",
    );
  };

  // Handle Apple sign in
  const handleAppleSignIn = (): void => {
    Alert.alert(
      "Apple Sign In",
      "Apple authentication would be integrated here",
    );
  };

  // Handle create account
  const handleCreateAccount = (): void => {
    Alert.alert("Create Account", "Account creation flow would go here");
  };

  // Toggle password visibility
  const togglePasswordVisibility = (): void => {
    setShowPassword(!showPassword);
  };

  return (
    <View style={globalStyles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#121509" />

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={{
            flexGrow: 1,
            justifyContent: "center",
          }}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Brand Header */}
          <View style={{ alignItems: "center", marginBottom: 48 }}>
            <Text
              style={{
                fontSize: 48,
                fontWeight: "bold",
                color: "#c6f333",
                letterSpacing: -0.02,
              }}
            >
              DFA
            </Text>
            <Text
              style={{
                fontSize: 12,
                fontWeight: "bold",
                letterSpacing: 0.6,
                color: "#c4c9ae",
                marginTop: 4,
                textTransform: "uppercase",
              }}
            >
              Elite Performance
            </Text>
          </View>

          {/* Login Card */}
          <View
            style={{
              width: "100%",
              maxWidth: 400,
              alignSelf: "center",
              backgroundColor: "#1a1d11",
              borderRadius: 12,
              padding: 24,
              borderWidth: 1,
              borderColor: "rgba(255,255,255,0.05)",
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.2,
              shadowRadius: 8,
              elevation: 4,
            }}
          >
            {/* Welcome Text */}
            <View style={{ marginBottom: 24 }}>
              <Text
                style={{
                  fontSize: 28,
                  fontWeight: "600",
                  color: "#e2e4d1",
                  letterSpacing: -0.01,
                }}
              >
                Welcome Back
              </Text>
              <Text style={{ fontSize: 14, color: "#c4c9ae", marginTop: 4 }}>
                Sign in to continue your streak.
              </Text>
            </View>

            {/* Form */}
            <View>
              <FormInput
                label="Email Address"
                value={email}
                onChangeText={setEmail}
                placeholder="name@email.com"
                icon="mail"
                keyboardType="email-address"
                autoCapitalize="none"
              />

              <FormInput
                label="Password"
                value={password}
                onChangeText={setPassword}
                placeholder="••••••••"
                icon="lock"
                secureTextEntry={!showPassword}
                showVisibilityToggle={true}
                onToggleVisibility={togglePasswordVisibility}
              />

              {/* Sign In Button */}
              <TouchableOpacity
                onPress={handleSignIn}
                activeOpacity={0.7}
                disabled={isLoading}
                style={{
                  width: "100%",
                  backgroundColor: "#c6f333",
                  paddingVertical: 16,
                  borderRadius: 8,
                  alignItems: "center",
                  justifyContent: "center",
                  marginTop: 8,
                  shadowColor: "#c6f333",
                  shadowOffset: { width: 0, height: 4 },
                  shadowOpacity: 0.2,
                  shadowRadius: 8,
                  elevation: 4,
                  opacity: isLoading ? 0.7 : 1,
                }}
              >
                <Text
                  style={{
                    fontSize: 20,
                    fontWeight: "600",
                    color: "#161e00",
                  }}
                >
                  {isLoading ? "SIGNING IN..." : "SIGN IN"}
                </Text>
              </TouchableOpacity>
            </View>

            {/* Divider */}
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 16,
                marginVertical: 24,
              }}
            >
              <View
                style={{
                  flex: 1,
                  height: 1,
                  backgroundColor: "rgba(68, 73, 52, 0.3)",
                }}
              />
              <Text
                style={{
                  fontSize: 12,
                  fontWeight: "bold",
                  letterSpacing: 0.6,
                  color: "rgba(196, 201, 174, 0.5)",
                  textTransform: "uppercase",
                }}
              >
                OR
              </Text>
              <View
                style={{
                  flex: 1,
                  height: 1,
                  backgroundColor: "rgba(68, 73, 52, 0.3)",
                }}
              />
            </View>

            {/* Social Logins */}
            <View style={{ flexDirection: "row", gap: 16, marginBottom: 24 }}>
              <SocialButton
                onPress={handleGoogleSignIn}
                icon={<MaterialIcon name="search" size={20} color="#c4c9ae" />}
                label="Google"
              />
              <SocialButton
                onPress={handleAppleSignIn}
                icon={<MaterialIcon name="apps" size={20} color="#c4c9ae" />}
                label="Apple"
              />
            </View>

            {/* Footer Action */}
            <View
              style={{ flexDirection: "row", justifyContent: "center", gap: 4 }}
            >
              <Text style={{ fontSize: 14, color: "#c4c9ae" }}>
                Don't have an account?
              </Text>
              <TouchableOpacity onPress={handleCreateAccount}>
                <Link href="/signUp">
                  <Text
                    style={{
                      fontSize: 14,
                      fontWeight: "bold",
                      color: "#c6f333",
                    }}
                  >
                    Create Account
                  </Text>
                </Link>
              </TouchableOpacity>
            </View>
          </View>

          {/* Footer Links */}
          <View
            style={{
              flexDirection: "row",
              justifyContent: "center",
              gap: 24,
              marginTop: 48,
              opacity: 0.4,
            }}
          >
            <TouchableOpacity
              onPress={() =>
                Alert.alert(
                  "Privacy Policy",
                  "Privacy policy would be shown here",
                )
              }
            >
              <Text
                style={{
                  fontSize: 12,
                  fontWeight: "bold",
                  letterSpacing: 0.6,
                  color: "#e2e4d1",
                  textTransform: "uppercase",
                }}
              >
                Privacy Policy
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() =>
                Alert.alert(
                  "Terms of Service",
                  "Terms of service would be shown here",
                )
              }
            >
              <Text
                style={{
                  fontSize: 12,
                  fontWeight: "bold",
                  letterSpacing: 0.6,
                  color: "#e2e4d1",
                  textTransform: "uppercase",
                }}
              >
                Terms of Service
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

export default ForgeSignIn;
