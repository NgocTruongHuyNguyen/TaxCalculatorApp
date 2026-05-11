import React from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";
import colors from "../constants/color";

interface Props {
  title:     string;
  onPress:   () => void;
  disabled?: boolean;
  variant?:  "primary" | "danger";
}

export default function Button({ title, onPress, disabled, variant = "primary" }: Props) {
  const bg = variant === "danger" ? colors.danger : colors.primary;
  return (
    <TouchableOpacity
      style={[styles.btn, { backgroundColor: bg }, disabled && styles.disabled]}
      onPress={onPress}
      disabled={disabled}
    >
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn:      { borderRadius: 14, padding: 16, alignItems: "center" },
  disabled: { opacity: 0.5 },
  text:     { color: "#fff", fontSize: 16, fontWeight: "700" },
});