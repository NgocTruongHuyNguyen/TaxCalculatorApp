import React from "react";
import { StyleSheet, Text, View } from "react-native";
import colors from "../constants/color";

interface Props {
  label:       string;
  value:       string;
  valueColor?: string;
}

export default function ResultRow({ label, value, valueColor = colors.dark }: Props) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text style={[styles.value, { color: valueColor }]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row:   { flexDirection: "row", justifyContent: "space-between",
           paddingVertical: 10, borderBottomWidth: 1, borderColor: "#f7fafc" },
  label: { fontSize: 15, color: colors.gray },
  value: { fontSize: 15, fontWeight: "700" },
});