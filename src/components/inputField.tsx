import React from "react";
import { StyleSheet, TextInput, TextInputProps } from "react-native";
import colors from "../constants/color";

interface Props extends TextInputProps {
  placeholder:    string;
  value:          string;
  onChangeText:   (text: string) => void;
}

export default function InputField({ placeholder, value, onChangeText, ...props }: Props) {
  return (
    <TextInput
      style={styles.input}
      placeholder={placeholder}
      value={value}
      onChangeText={onChangeText}
      placeholderTextColor={colors.gray}
      {...props}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    backgroundColor: colors.white, borderRadius: 12, padding: 14,
    fontSize: 16, borderWidth: 1, borderColor: colors.lightGray, marginBottom: 14,
  },
});