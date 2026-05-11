import { Picker } from "@react-native-picker/picker";
import { StackScreenProps } from "@react-navigation/stack";
import React, { useEffect, useState } from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import Button from "../components/Button";
import InputField from "../components/inputField";
import colors from "../constants/color";
import fonts from "../constants/font";
import { useAuth } from "../context/AuthContext";
import { countries } from "../data/taxRules";
import { Country, RootStackParamList } from "../types";
import { calculateTax } from "../utils/taxCalculator";


type Props = StackScreenProps<RootStackParamList, "Home">;


export default function HomeScreen({ navigation }: Props) {


  const { user, profile, logout, saveProfile } = useAuth();


  const [selectedCountry, setSelectedCountry] = useState<Country>(countries[0]);
  const [income, setIncome]                   = useState<string>("");


  useEffect(() => {
    if (profile?.country) {
      const found = countries.find((c) => c.code === profile.country);
      if (found) setSelectedCountry(found);
    }
    if (profile?.income) {
      setIncome(profile.income.toString());
    }
  }, [profile]);


  const handleCountryChange = (code: string) => {
    const found = countries.find((c) => c.code === code);
    if (found) setSelectedCountry(found);
  };

  const handleCalculate = async () => {
    const numericIncome = parseFloat(income.replace(/,/g, ""));

    // console.log (numericIncome);
    // console.log (isNaN(numericIncome))

    if (!income || isNaN(numericIncome) || numericIncome <= 0) {
      Alert.alert("Invalid Input", "Please enter a valid income amount.");
      return;
    }


    const saved = await saveProfile({
      country: selectedCountry.code,
      income:  numericIncome,
    });

    console.log (saved)

    const result = calculateTax(numericIncome, selectedCountry.brackets);

    console.log (result)

    navigation.navigate("Result", {
      result,
      income:  numericIncome,
      country: selectedCountry,
    });
  };

  const handleLogout = async () => {
    Alert.alert("Log out", "Are you sure you want to log out?", [
      { text: "Cancel", style: "cancel" },
      { text: "Log out", style: "destructive", onPress: logout },
    ]);
  };

  // --- 3f. Return ---
  return (
    <ScrollView style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>🧾 Tax Calculator</Text>
          <Text style={styles.email}>{user?.email}</Text>
        </View>
        <View style={styles.headerActions}>
          <TouchableOpacity
            style={styles.historyBtn}
            onPress={() => navigation.navigate("History")}
          >
            <Text style={styles.historyBtnText}>History</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
            <Text style={styles.logoutBtnText}>Log out</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Country Picker */}
      <Text style={styles.label}>Select Country</Text>
      <View style={styles.pickerWrapper}>
        <Picker
          selectedValue={selectedCountry.code}
          onValueChange={handleCountryChange}
        >
          {countries.map((c) => (
            <Picker.Item key={c.code} label={c.name} value={c.code} />
          ))}
        </Picker>
      </View>

      {/* Income Input */}
      <Text style={styles.label}>
        Annual Income ({selectedCountry.currency})
      </Text>
      <InputField
        placeholder={`Enter income in ${selectedCountry.currency}`}
        value={income}
        onChangeText={setIncome}
        keyboardType="numeric"
      />

      {/* Calculate Button */}
      <Button title="Calculate Tax →" onPress={handleCalculate} />

    </ScrollView>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 24,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginTop: 52,
    marginBottom: 36,
  },
  title: {
    fontSize: fonts.xl,
    fontWeight: fonts.black,
    color: colors.dark,
  },
  email: {
    fontSize: fonts.xs,
    color: colors.gray,
    marginTop: 4,
  },
  headerActions: {
    flexDirection: "row",
    gap: 8,
  },
  historyBtn: {
    backgroundColor: "#ebf4ff",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  historyBtnText: {
    color: colors.primary,
    fontWeight: fonts.bold,
    fontSize: fonts.sm,
  },
  logoutBtn: {
    backgroundColor: "#fff5f5",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  logoutBtnText: {
    color: colors.danger,
    fontWeight: fonts.bold,
    fontSize: fonts.sm,
  },
  label: {
    fontSize: fonts.sm,
    fontWeight: fonts.bold,
    color: colors.dark,
    marginBottom: 8,
  },
  pickerWrapper: {
    backgroundColor: colors.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.lightGray,
    marginBottom: 20,
  },
});