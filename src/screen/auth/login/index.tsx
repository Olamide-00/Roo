import { useState } from "react";
import {
  View,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from "react-native";
import { BoldText, RegularText } from "../../../component/common/text";
import Layout from "../../../component/layout";
import { styles } from "./style";
import CustomInput from "../../../component/common/textInput";
import Button from "../../../component/common/button";
import { COLORS } from "../../../constant/color";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useAuth } from "../../../api/hook/useAuth";
import { useAuthActions } from "../../../store/useData.store";

export default function Login() {
  const navigation = useNavigation();
  const [userName, setUserName] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const { login } = useAuth();
  const { setIsAuthenticated, setUserData } = useAuthActions();

  const handleLogin = () => {
    if (!userName || !password) {
      Alert.alert("Error", "Username and password are required");
      return;
    }

    login.mutate(
      { userName, password },
      {
        onSuccess: (data) => {
          console.log("✅ Logged in:", data);
          Alert.alert("Success", "Welcome back!");

          setUserData({
            user: data.user,
            token: data.token,
            streamToken: data.streamToken,
            streamRole: data.streamRole, // ✅ ADDED
            streamPermissions: data.streamPermissions, // ✅ ADDED
          });
          setIsAuthenticated(true);
        },
        onError: (error: any) => {
          console.error("❌ Login failed:", error);
          Alert.alert(
            "Error",
            error?.response?.data?.message || "Invalid credentials"
          );
        },
      }
    );
  };

  return (
    <Layout>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.root}>
            <View style={styles.header}>
              <View style={styles.title}>
                <RegularText size="lg">Welcome Back to</RegularText>
                <BoldText size="xl" color="danger">
                  Konnect
                </BoldText>
              </View>
              <RegularText size="sm" style={styles.subtitle}>
                Sign in to continue your journey
              </RegularText>
            </View>

            <View style={styles.inputs}>
              <CustomInput
                placeholder="Enter your username"
                title="Username"
                value={userName}
                setValue={setUserName}
                icon="person-outline"
              />
              <CustomInput
                placeholder="Enter your password"
                title="Password"
                value={password}
                setValue={setPassword}
                icon="lock-closed-outline"
                isPassword={true}
              />
              <TouchableOpacity style={styles.forgotPassword}>
                <RegularText size="sm" color="danger">
                  Forgot Password?
                </RegularText>
              </TouchableOpacity>
            </View>

            <View style={styles.footer}>
              <Button
                func={handleLogin}
                label="Sign In"
                style={styles.button}
                disable={!userName || !password || login.isPending}
                isLoading={login.isPending}
              />

              <View style={styles.orContainer}>
                <View style={styles.divider} />
                <RegularText size="sm" style={styles.orText}>
                  OR
                </RegularText>
                <View style={styles.divider} />
              </View>

              <View style={styles.socialButtons}>
                <TouchableOpacity style={styles.socialButton}>
                  <Ionicons name="logo-google" size={20} color={COLORS.brand} />
                </TouchableOpacity>
                <TouchableOpacity style={styles.socialButton}>
                  <Ionicons name="logo-apple" size={20} color={COLORS.brand} />
                </TouchableOpacity>
              </View>

              <View style={styles.signupContainer}>
                <RegularText size="sm">Don't have an account? </RegularText>
                <TouchableOpacity onPress={() => navigation.navigate("SignUp")}>
                  <RegularText size="sm" color="danger">
                    Sign Up
                  </RegularText>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </Layout>
  );
}
