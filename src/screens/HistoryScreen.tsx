import { StackScreenProps } from "@react-navigation/stack";
import React from "react";
import {
    ActivityIndicator,
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

import colors from "../constants/color";
import fonts from "../constants/font";
import useHistory from "../hooks/useHistory";
import { CalculationRecord, RootStackParamList } from "../types";


type Props = StackScreenProps<RootStackParamList, "History">;


export default function HistoryScreen({ navigation }: Props) {


  const { records, loading, deleteRecord, refresh } = useHistory();


  const handleDelete = (id: string) => {
    Alert.alert("Delete", "Remove this record?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => deleteRecord(id),
      },
    ]);
  };

  const fmt = (n: number, currency: string) =>
    new Intl.NumberFormat("en-US", { style: "currency", currency }).format(n);

  const formatDate = (record: CalculationRecord): string => {
    if (!record.createdAt) return "";
    return record.createdAt.toDate().toLocaleDateString("en-NZ", {
      day:   "numeric",
      month: "short",
      year:  "numeric",
    });
  };


  const renderEmpty = () => (
    <View style={styles.empty}>
      <Text style={styles.emptyIcon}>📭</Text>
      <Text style={styles.emptyTitle}>No history yet</Text>
      <Text style={styles.emptySubtitle}>
        Run a calculation and tap "Save to History"
      </Text>
    </View>
  );

  const renderRecord = (record: CalculationRecord) => (
    <View key={record.id} style={styles.card}>

      {/* Card Header */}
      <View style={styles.cardHeader}>
        <Text style={styles.countryName}>{record.countryName}</Text>
        <Text style={styles.date}>{formatDate(record)}</Text>
      </View>

      {/* Card Rows */}
      <View style={styles.row}>
        <Text style={styles.rowLabel}>Income</Text>
        <Text style={styles.rowValue}>{fmt(record.income, record.currency)}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.rowLabel}>Tax Paid</Text>
        <Text style={[styles.rowValue, { color: colors.danger }]}>
          {fmt(record.totalTax, record.currency)}
        </Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.rowLabel}>Net Income</Text>
        <Text style={[styles.rowValue, { color: colors.success }]}>
          {fmt(record.netIncome, record.currency)}
        </Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.rowLabel}>Effective Rate</Text>
        <Text style={[styles.rowValue, { color: colors.purple }]}>
          {record.effectiveRate.toFixed(2)}%
        </Text>
      </View>

      {/* Delete Button */}
      <TouchableOpacity
        style={styles.deleteBtn}
        onPress={() => handleDelete(record.id)}
      >
        <Text style={styles.deleteBtnText}>🗑 Delete</Text>
      </TouchableOpacity>

    </View>
  );

  // --- 3f. Return ---
  return (
    <ScrollView style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.back}>← Back</Text>
        </TouchableOpacity>
        <View style={styles.headerRow}>
          <Text style={styles.title}>History</Text>
          <TouchableOpacity onPress={refresh}>
            <Text style={styles.refreshBtn}>↻ Refresh</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Loading */}
      {loading && (
        <ActivityIndicator
          size="large"
          color={colors.primary}
          style={styles.loader}
        />
      )}

      {/* Empty State */}
      {!loading && records.length === 0 && renderEmpty()}

      {/* Records */}
      {!loading && records.map(renderRecord)}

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
    marginTop: 52,
    marginBottom: 24,
  },
  back: {
    color: colors.primary,
    fontSize: fonts.sm,
    fontWeight: fonts.bold,
    marginBottom: 12,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: {
    fontSize: fonts.xl,
    fontWeight: fonts.black,
    color: colors.dark,
  },
  refreshBtn: {
    color: colors.primary,
    fontSize: fonts.sm,
    fontWeight: fonts.bold,
  },
  loader: {
    marginTop: 60,
  },
  empty: {
    alignItems: "center",
    marginTop: 80,
  },
  emptyIcon: {
    fontSize: 52,
    marginBottom: 12,
  },
  emptyTitle: {
    fontSize: fonts.lg,
    fontWeight: fonts.black,
    color: colors.dark,
  },
  emptySubtitle: {
    fontSize: fonts.sm,
    color: colors.gray,
    marginTop: 6,
    textAlign: "center",
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 18,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  countryName: {
    fontSize: fonts.md,
    fontWeight: fonts.black,
    color: colors.dark,
  },
  date: {
    fontSize: fonts.xs,
    color: colors.gray,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderColor: "#f7fafc",
  },
  rowLabel: {
    fontSize: fonts.sm,
    color: colors.gray,
  },
  rowValue: {
    fontSize: fonts.sm,
    fontWeight: fonts.bold,
    color: colors.dark,
  },
  deleteBtn: {
    marginTop: 12,
    alignItems: "center",
    paddingVertical: 8,
  },
  deleteBtnText: {
    color: colors.danger,
    fontSize: fonts.sm,
    fontWeight: fonts.bold,
  },
});