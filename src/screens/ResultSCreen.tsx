import { StackScreenProps } from "@react-navigation/stack";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import React, { useState } from "react";
import {
  Alert,
  Dimensions,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { PieChart } from "react-native-chart-kit";

import Button from "../components/Button";
import ResultRow from "../components/resultRow";
import { FIRESTORE_DB } from "../config/firebase";
import colors from "../constants/color";
import fonts from "../constants/font";
import { useAuth } from "../context/AuthContext";
import { RootStackParamList } from "../types";


type Props = StackScreenProps<RootStackParamList, "Result">;

const SCREEN_WIDTH = Dimensions.get("window").width - 48;

export default function ResultScreen({ route, navigation }: Props) {


  const { user } = useAuth();


  const [saved, setSaved]   = useState<boolean>(false);
  const [saving, setSaving] = useState<boolean>(false);

  // --- Route params ---
  const { result, income, country } = route.params;
  const { totalTax, effectiveRate, netIncome, breakdown } = result;

  // --- 3d. Handlers ---
  const fmt = (n: number) =>
    new Intl.NumberFormat("en-US", {
      style:    "currency",
      currency: country.currency,
    }).format(n);

  const handleSave = async () => {
    if (saved || !user) return;
    setSaving(true);
    try {
      await addDoc(collection(FIRESTORE_DB, "users", user.uid, "calculations"), {
        country:       country.code,
        countryName:   country.name,
        currency:      country.currency,
        income,
        totalTax,
        effectiveRate,
        netIncome,
        createdAt:     serverTimestamp(),
      });
      setSaved(true);
      Alert.alert("Saved!", "Added to your history.");
    } catch (err) {
      Alert.alert("Error", "Could not save. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const pieData = [
    {
      name: "Tax",
      amount: parseFloat(totalTax.toFixed(2)),
      color: colors.danger,
      legendFontColor: colors.dark,
      legendFontSize: 13,
    },
    {
      name: "Net Income",
      amount: parseFloat(netIncome.toFixed(2)),
      color: colors.success,
      legendFontColor: colors.dark,
      legendFontSize: 13,
    },
  ];

  return (
    <ScrollView style={styles.container}>

      {/* Title */}
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.back}>← Back</Text>
      </TouchableOpacity>
      <Text style={styles.title}>{country.name}</Text>

      {/* Summary Card */}
      <View style={styles.card}>
        <ResultRow
          label="Gross Income"
          value={fmt(income)}
          valueColor={colors.dark}
        />
        <ResultRow
          label="Total Tax"
          value={fmt(totalTax)}
          valueColor={colors.danger}
        />
        <ResultRow
          label="Net Income"
          value={fmt(netIncome)}
          valueColor={colors.success}
        />
        <ResultRow
          label="Effective Rate"
          value={`${effectiveRate.toFixed(2)}%`}
          valueColor={colors.purple}
        />
      </View>
       {/* Pie Chart */}
      <Text style={styles.sectionTitle}>Income Breakdown</Text>
      <View style={styles.chartCard}>

      <PieChart
          data={pieData}
          width={SCREEN_WIDTH}
          height={200}
          chartConfig={{
            color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
          }}
          accessor="amount"
          backgroundColor="transparent"
          paddingLeft="16"
          absolute={false}          // shows percentages not raw numbers
        />

      {/* Chart Legend */}
        <View style={styles.legendRow}>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: colors.danger }]} />
            <View>
              <Text style={styles.legendLabel}>Tax</Text>
              <Text style={styles.legendValue}>{effectiveRate.toFixed(1)}%</Text>
            </View>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: colors.success }]} />
            <View>
              <Text style={styles.legendLabel}>Net Income</Text>
              <Text style={styles.legendValue}>
                {(100 - effectiveRate).toFixed(1)}%
              </Text>
            </View>
          </View>
        </View>

      </View>

      {/* Save Button */}
      <Button
        title={saved ? "✓ Saved to History" : saving ? "Saving..." : "💾 Save to History"}
        onPress={handleSave}
        disabled={saved || saving}
      />

      {/* Back Button */}
      <TouchableOpacity
        style={styles.backBtn}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.backBtnText}>← Calculate Again</Text>
      </TouchableOpacity>

    </ScrollView>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 24,
  },
  back: {
    color: colors.primary,
    fontSize: fonts.sm,
    fontWeight: fonts.bold,
    marginTop: 52,
    marginBottom: 12,
  },
  title: {
    fontSize: fonts.xl,
    fontWeight: fonts.black,
    color: colors.dark,
    marginBottom: 24,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 20,
    marginBottom: 28,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  chartCard: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 28,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: fonts.lg,
    fontWeight: fonts.bold,
    color: colors.dark,
    marginBottom: 12,
  },
  bracketRow: {
    flexDirection: "row",
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    alignItems: "center",
  },
  bracketRate: {
    fontSize: 20,
    fontWeight: fonts.black,
    color: colors.primary,
    width: 60,
    marginRight: 12,
  },
  bracketDetails: {
    flex: 1,
  },
  bracketTaxable: {
    fontSize: fonts.xs,
    color: colors.gray,
  },
  bracketTax: {
    fontSize: fonts.sm,
    fontWeight: fonts.bold,
    color: colors.dark,
  },
  backBtn: {
    alignItems: "center",
    paddingVertical: 16,
    marginBottom: 40,
  },
  backBtnText: {
    color: colors.primary,
    fontSize: fonts.md,
    fontWeight: fonts.bold,
  },
  
  legendRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "100%",
    marginTop: 8,
    paddingTop: 16,
    borderTopWidth: 1,
    borderColor: colors.lightGray,
  },
  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  legendDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
  },
  legendLabel: {
    fontSize: fonts.xs,
    color: colors.gray,
  },
  legendValue: {
    fontSize: fonts.md,
    fontWeight: fonts.bold,
    color: colors.dark,
  },
});