import { useEffect, useState } from "react";
import {
  View,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Keyboard,
  TouchableWithoutFeedback,
} from "react-native";
import * as Location from "expo-location";
import { BoldText, RegularText } from "../../../component/common/text";
import Layout from "../../../component/layout";
import { styles } from "./style";
import CustomInput from "../../../component/common/textInput";
import Button from "../../../component/common/button";
import Selector from "../../../component/common/selector";
import { genderOptions } from "../../../constant/data";
import { useAuth } from "../../../api/hook/useAuth";
import { useAuthActions } from "../../../store/useData.store";
import { useNavigation, NavigationProp } from "@react-navigation/native";

//define your stack params
type RootStackParamList = {
  SignUp: undefined;
  Login: undefined;
};

export default function SignUp() {
  const [userName, setUserName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [gender, setGender] = useState<string>("");
  const [location, setLocation] = useState<Location.LocationObject | null>(
    null,
  );

  const { setIsAuthenticated, setUserData } = useAuthActions();
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const { register } = useAuth();

  // Request location on component mount
  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        Alert.alert("Permission Denied", "Location access is required.");
        return;
      }

      let currentLocation = await Location.getCurrentPositionAsync({});
      setLocation(currentLocation);

      console.log("📍 User Location:", currentLocation);
    })();
  }, []);

  const handleSignUp = () => {
    if (!userName || !email || !password || !gender) {
      Alert.alert("Error", "All fields are required");
      return;
    }

    register.mutate(
      { userName, email, password, gender, location },
      {
        onSuccess: (data) => {
          console.log("Registered:", data);
          Alert.alert("Success", "Account created successfully!");
          setIsAuthenticated(true);

          setUserData({
            user: data.user,
            token: data.token,
            streamToken: data.streamToken,
            streamRole: data.streamRole, // ✅ ADDED
            streamPermissions: data.streamPermissions, // ✅ ADDED
          });
        },
        onError: (error: any) => {
          console.error("Registration failed:", error);
          Alert.alert(
            "Error",
            error?.response?.data?.message || "Something went wrong",
          );
        },
      },
    );
  };

  return (
    <Layout>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
          <ScrollView
            contentContainerStyle={{ flexGrow: 1 }}
            keyboardShouldPersistTaps="handled"
          >
            <View style={styles.root}>
              <View style={styles.header}>
                <View style={styles.title}>
                  <RegularText size="lg">Create Account</RegularText>
                  <BoldText size="xl" color="danger">
                    Konnect
                  </BoldText>
                </View>
                <RegularText size="sm" style={styles.subtitle}>
                  Join our community and start connecting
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
                  placeholder="Enter your email"
                  title="Email Address"
                  value={email}
                  setValue={setEmail}
                  icon="mail-outline"
                />
                <CustomInput
                  placeholder="Create a password"
                  title="Password"
                  value={password}
                  setValue={setPassword}
                  icon="lock-closed-outline"
                  isPassword={true}
                />
                <Selector
                  title="Gender"
                  options={genderOptions}
                  value={gender}
                  onChange={setGender}
                  placeholder="Select your gender"
                />
              </View>

              <View style={styles.footer}>
                <Button
                  func={handleSignUp}
                  label="Create Account"
                  style={styles.button}
                  isLoading={register.isPending}
                  disable={register.isPending}
                />

                <View style={styles.loginContainer}>
                  <RegularText size="sm">Already have an account? </RegularText>
                  <TouchableOpacity
                    onPress={() => navigation.navigate("Login")}
                  >
                    <RegularText size="sm" color="danger">
                      Sign In
                    </RegularText>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </ScrollView>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </Layout>
  );
}