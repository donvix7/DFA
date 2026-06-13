import { MaterialIcon } from "@/components/MaterialIcons";
import { createAccount } from "@/lib/actions";
import { globalStyles } from "@/styles/global";
import { Link, router } from "expo-router";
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

// Form input component
interface FormInputProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder: string;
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
  secureTextEntry = false,
  onToggleVisibility,
  showVisibilityToggle = false,
  keyboardType = "default",
  autoCapitalize = "none",
}) => (
  <View style={{ marginBottom: 16 }}>
    <Text
      style={{
        fontSize: 12,
        fontWeight: "bold",
        letterSpacing: 0.6,
        color: "#c4c9ae",
        marginLeft: 4,
        marginBottom: 4,
        textTransform: "uppercase",
      }}
    >
      {label}
    </Text>
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#1a1d11",
        borderRadius: 12,
        borderWidth: 1,
        borderColor: "#444934",
        overflow: "hidden",
      }}
    >
      <TextInput
        style={{
          flex: 1,
          paddingVertical: 16,
          paddingHorizontal: 16,
          color: "#e2e4d1",
          fontSize: 16,
        }}
        placeholder={placeholder}
        placeholderTextColor="rgba(196, 201, 174, 0.4)"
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
          <MaterialIcon name="visibility" size={20} />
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
      backgroundColor: "#1a1d11",
      borderWidth: 1,
      borderColor: "#444934",
      paddingVertical: 14,
      borderRadius: 12,
    }}
  >
    {icon}
    <Text
      style={{
        fontSize: 16,
        color: "#e2e4d1",
      }}
    >
      {label}
    </Text>
  </TouchableOpacity>
);

const ForgeCreateAccount: React.FC = () => {
  // Form state
  const [fullName, setFullName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // Handle sign up
  const handleSignUp = async (): Promise<void> => {
    if (!fullName || !email || !password) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    if (password.length < 6) {
      Alert.alert("Error", "Password must be at least 6 characters");
      return;
    }

    setIsLoading(true);

    // Simulate API call
    setTimeout(async () => {
      const isCreated = await createAccount(fullName, email, password);
      console.log(isCreated);
      if (isCreated) {
        setIsLoading(false);
        router.push("/signIn");
      } else {
        setIsLoading(false);
        Alert.alert("Error", "Failed to create account!");
      }
    }, 1500);
  };

  // Handle Google sign up
  const handleGoogleSignUp = (): void => {
    Alert.alert(
      "Google Sign Up",
      "Google authentication would be integrated here",
    );
  };

  // Handle Apple sign up
  const handleAppleSignUp = (): void => {
    Alert.alert(
      "Apple Sign Up",
      "Apple authentication would be integrated here",
    );
  };

  // Handle sign in navigation
  const handleSignIn = (): void => {
    Alert.alert("Sign In", "Navigate to sign in screen");
  };

  // Toggle password visibility
  const togglePasswordVisibility = (): void => {
    setShowPassword(!showPassword);
  };

  // Handle help button press
  const handleHelp = (): void => {
    Alert.alert("Help", "How can we help you today?");
  };

  return (
    <View style={globalStyles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#121509" />

      {/* Top Branding Anchor */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Text
          style={{
            fontSize: 32,
            fontWeight: "bold",
            color: "#c6f333",
            letterSpacing: -0.02,
          }}
        >
          DFA
        </Text>
        <TouchableOpacity
          onPress={handleHelp}
          activeOpacity={0.7}
          style={{
            width: 40,
            height: 40,
            borderRadius: 20,
            backgroundColor: "#282b1f",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <MaterialIcon name="help_outline" size={24} color="#c4c9ae" />
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={{
            flexGrow: 1,
            paddingTop: 24,
            paddingBottom: 48,
          }}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Hero / Headline Section */}
          <View style={{ marginBottom: 32 }}>
            <Text
              style={{
                fontSize: 28,
                fontWeight: "600",
                color: "#e2e4d1",
                letterSpacing: -0.01,
                marginBottom: 4,
              }}
            >
              Create Account
            </Text>
            <Text
              style={{
                fontSize: 16,
                color: "#c4c9ae",
                maxWidth: 280,
              }}
            >
              Forge your future. Start your elite fitness journey today.
            </Text>
          </View>

          {/* Form Section */}
          <View>
            <FormInput
              label="Full Name"
              value={fullName}
              onChangeText={setFullName}
              placeholder="John Doe"
              autoCapitalize="words"
            />

            <FormInput
              label="Email Address"
              value={email}
              onChangeText={setEmail}
              placeholder="name@example.com"
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <FormInput
              label="Password"
              value={password}
              onChangeText={setPassword}
              placeholder="••••••••"
              secureTextEntry={!showPassword}
              showVisibilityToggle={true}
              onToggleVisibility={togglePasswordVisibility}
            />

            {/* Primary Action */}
            <TouchableOpacity
              onPress={handleSignUp}
              activeOpacity={0.7}
              disabled={isLoading}
              style={{
                width: "100%",
                backgroundColor: "#c6f333",
                paddingVertical: 16,
                borderRadius: 12,
                alignItems: "center",
                justifyContent: "center",
                marginTop: 16,
                shadowColor: "#c6f333",
                shadowOffset: { width: 0, height: 10 },
                shadowOpacity: 0.3,
                shadowRadius: 20,
                elevation: 8,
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
                {isLoading ? "CREATING ACCOUNT..." : "CREATE ACCOUNT"}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Divider */}
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 16,
              marginVertical: 32,
            }}
          >
            <View style={{ flex: 1, height: 1, backgroundColor: "#444934" }} />
            <Text
              style={{
                fontSize: 12,
                fontWeight: "bold",
                letterSpacing: 0.6,
                color: "#c4c9ae",
                textTransform: "uppercase",
              }}
            >
              OR SIGN UP WITH
            </Text>
            <View style={{ flex: 1, height: 1, backgroundColor: "#444934" }} />
          </View>

          {/* Social Logins */}
          <View style={{ flexDirection: "row", gap: 16 }}>
            <SocialButton
              onPress={handleGoogleSignUp}
              icon={<MaterialIcon name="search" size={20} color="#c4c9ae" />}
              label="Google"
            />
            <SocialButton
              onPress={handleAppleSignUp}
              icon={<MaterialIcon name="apps" size={20} color="#c4c9ae" />}
              label="Apple"
            />
          </View>

          {/* Footer Links */}
          <View style={{ marginTop: 32, alignItems: "center", gap: 24 }}>
            <TouchableOpacity onPress={handleSignIn}>
              <Text
                style={{
                  fontSize: 16,
                  color: "#c4c9ae",
                }}
              >
                Already have an account?{" "}
                <Link href="/signIn">
                  <Text
                    style={{
                      fontWeight: "600",
                      color: "#c6f333",
                    }}
                  >
                    Sign In
                  </Text>
                </Link>
              </Text>
            </TouchableOpacity>

            <Text
              style={{
                textAlign: "center",
                fontSize: 14,
                color: "#c4c9ae",
                opacity: 0.6,
                paddingHorizontal: 16,
              }}
            >
              By signing up, you agree to our{" "}
              <Text
                style={{ textDecorationLine: "underline" }}
                onPress={() =>
                  Alert.alert("Terms of Service", "Terms would be shown here")
                }
              >
                Terms of Service
              </Text>{" "}
              and{" "}
              <Text
                style={{ textDecorationLine: "underline" }}
                onPress={() =>
                  Alert.alert(
                    "Privacy Policy",
                    "Privacy policy would be shown here",
                  )
                }
              >
                Privacy Policy
              </Text>
              .
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Bottom Background Decoration (Atmospheric) */}
      <View
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "25%",
          overflow: "hidden",
          zIndex: -1,
        }}
      >
        <View
          style={{
            position: "absolute",
            bottom: -50,
            left: -50,
            width: 256,
            height: 256,
            backgroundColor: "#c6f333",
            opacity: 0.1,
            borderRadius: 128,
          }}
        />
        <View
          style={{
            position: "absolute",
            bottom: -30,
            right: -30,
            width: 192,
            height: 192,
            backgroundColor: "#c6f333",
            opacity: 0.05,
            borderRadius: 96,
          }}
        />
      </View>
    </View>
  );
};

export default ForgeCreateAccount;
