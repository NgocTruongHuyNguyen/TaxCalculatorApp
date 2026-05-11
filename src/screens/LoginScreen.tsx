import { StackScreenProps } from "@react-navigation/stack";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import React, { useState } from "react";
import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity
} from "react-native";

import { Image } from "react-native";
import Button from "../components/Button";
import InputField from "../components/inputField";
import { FIREBASE_AUTH } from "../config/firebase";
import colors from "../constants/color";
import fonts from "../constants/font";
import { RootStackParamList } from "../types";


type Props = StackScreenProps<RootStackParamList, "Login">;


export default function LoginScreen({ }: Props) {

  const [email, setEmail]           = useState<string>("");
  const [password, setPassword]     = useState<string>("");
  const [isRegister, setIsRegister] = useState<boolean>(false);
  const [loading, setLoading]       = useState<boolean>(false);

  const handleSubmit = async () => {
    if (!email || !password) {
      Alert.alert("Missing fields", "Please enter your email and password.");
      return;
    }
    if (password.length < 6) {
      Alert.alert("Weak password", "Password must be at least 6 characters.");
      return;
    }

    setLoading(true);
    try {
      if (isRegister) {
        await createUserWithEmailAndPassword(FIREBASE_AUTH, email, password);
      } else {
        await signInWithEmailAndPassword(FIREBASE_AUTH, email, password);
      }
    } catch (err: any) {
      Alert.alert("Error", err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.wrapper}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView contentContainerStyle={styles.container}>

        <Image source={require('../assets/images/LandingPage(2).png')} 
        style={styles.logo}
        resizeMode="contain"></Image>
        <Text style={styles.title}>Tax Calculator</Text>
        <Text style={styles.subtitle}>
          {isRegister ? "Create a new account" : "Welcome back"}
        </Text>

        <Text style={styles.label}>Email</Text>
        <InputField
          placeholder="you@example.com"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
        />

        <Text style={styles.label}>Password</Text>
        <InputField
          placeholder="Min. 6 characters"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        {/* Submit */}
        <Button
          title={loading ? "Please wait..." : isRegister ? "Create Account" : "Log In"}
          onPress={handleSubmit}
          disabled={loading}
        />

        {/* Toggle register/login */}
        <TouchableOpacity
          style={styles.toggleWrapper}
          onPress={() => setIsRegister(!isRegister)}
        >
          <Text style={styles.toggleText}>
            {isRegister
              ? "Already have an account? Log in"
              : "Don't have an account? Register"}
          </Text>
        </TouchableOpacity>

      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flexGrow: 1,
    justifyContent: "flex-start",
    padding: 28,
    paddingTop: 30
  },
  logo: {
    width: 300,
    height: 300,
    marginBottom: 10,
    alignSelf: "center",
  },
  title: {
    fontSize: fonts.xxl,
    fontWeight: fonts.black,
    color: colors.dark,
    textAlign: "center",
  },
  subtitle: {
    fontSize: fonts.sm,
    color: colors.gray,
    textAlign: "center",
    marginBottom: 36,
    marginTop: 6,
  },
  label: {
    fontSize: fonts.sm,
    fontWeight: fonts.bold,
    color: colors.dark,
    marginBottom: 6,
  },
  toggleWrapper: {
    marginTop: 20,
    alignItems: "center",
  },
  toggleText: {
    fontSize: fonts.sm,
    color: colors.primary,
    fontWeight: fonts.bold,
  },
});