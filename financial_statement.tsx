import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { Stack } from 'expo-router';
import { TrendingUp, TrendingDown, DollarSign, Wallet } from 'lucide-react-native';
import { useTransactions } from '@/contexts/TransactionContext';
import { COLORS } from '@/constants/colors';

export default function FinancialStatementScreen() {
  const { summary } = useTransactions();

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          title: 'Financial Statement',
          headerStyle: {
            backgroundColor: COLORS.white,
          },
        }}
      />

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Balance Sheet Summary</Text>
            <View style={styles.card}>
              <View style={styles.row}>
                <View style={[styles.iconContainer, {backgroundColor: COLORS.greenLight}]}>
                  <TrendingUp size={20} color={COLORS.green} />
                </View>
                <View style={styles.rowInfo}>
                  <Text style={styles.rowLabel}>Total Assets</Text>
                  <Text style={[styles.rowValue, { color: COLORS.green }]}>
                    {formatCurrency(summary.totalAssets)}
                  </Text>
                </View>
              </View>

              <View style={styles.divider} />

              <View style={styles.row}>
                <View style={[styles.iconContainer, { backgroundColor: COLORS.orangeLight }]}>
                  <TrendingDown size={20} color={COLORS.orange} />
                </View>
                <View style={styles.rowInfo}>
                  <Text style={styles.rowLabel}>Total Liabilities</Text>
                  <Text style={[styles.rowValue, { color: COLORS.orange }]}>
                    {formatCurrency(summary.totalLiabilities)}
                  </Text>
                </View>
              </View>

              <View style={styles.divider} />

              <View style={styles.totalRow}>
                <Text style={styles.totalLabel}>Net Worth</Text>
                <Text style={[styles.totalValue, { color: summary.netWorth >= 0 ? COLORS.green : COLORS.red }]}>
                  {formatCurrency(summary.netWorth)}
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Income Statement Summary</Text>
            <View style={styles.card}>
              <View style={styles.row}>
                <View style={[styles.iconContainer, { backgroundColor: COLORS.blueLight }]}>
                  <DollarSign size={20} color={COLORS.blue} />
                </View>
                <View style={styles.rowInfo}>
                  <Text style={styles.rowLabel}>Total Income</Text>
                  <Text style={[styles.rowValue, { color: COLORS.blue }]}>
                    {formatCurrency(summary.totalIncome)}
                  </Text>
                </View>
              </View>

              <View style={styles.divider} />

              <View style={styles.row}>
                <View style={[styles.iconContainer, { backgroundColor: '#FECACA' }]}>
                  <Wallet size={20} color={COLORS.red} />
                </View>
                <View style={styles.rowInfo}>
                  <Text style={styles.rowLabel}>Total Expenses</Text>
                  <Text style={[styles.rowValue, { color: COLORS.red }]}>
                    {formatCurrency(summary.totalExpenses)}
                  </Text>
                </View>
              </View>

              <View style={styles.divider} />

              <View style={styles.totalRow}>
                <Text style={styles.totalLabel}>Net Cash Flow</Text>
                <Text style={[styles.totalValue, { color: summary.netCashFlow >= 0 ? COLORS.green : COLORS.red }]}>
                  {formatCurrency(summary.netCashFlow)}
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Financial Ratios</Text>
            <View style={styles.card}>
              <View style={styles.ratioRow}>
                <Text style={styles.ratioLabel}>Debt-to-Asset Ratio</Text>
                <Text style={styles.ratioValue}>
                  {summary.totalAssets > 0
                    ? ((summary.totalLiabilities / summary.totalAssets) * 100).toFixed(1)
                    : '0.0'}%
                </Text>
              </View>

              <View style={styles.divider} />

              <View style={styles.ratioRow}>
                <Text style={styles.ratioLabel}>Savings Rate</Text>
                <Text style={styles.ratioValue}>
                  {summary.totalIncome > 0
                    ? ((summary.netCashFlow / summary.totalIncome) * 100).toFixed(1)
                    : '0.0'}%
                </Text>
              </View>

              <View style={styles.divider} />

              <View style={styles.ratioRow}>
                <Text style={styles.ratioLabel}>Expense-to-Income Ratio</Text>
                <Text style={styles.ratioValue}>
                  {summary.totalIncome > 0
                    ? ((summary.totalExpenses / summary.totalIncome) * 100).toFixed(1)
                    : '0.0'}%
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Financial Health</Text>
            <View style={styles.card}>
              <Text style={styles.healthText}>
                {summary.netWorth >= 0
                  ? 'Your net worth is positive, indicating healthy financial standing.'
                  : 'Your liabilities exceed your assets. Consider reducing debt.'}
              </Text>
              <Text style={styles.healthText}>
                {summary.netCashFlow >= 0
                  ? 'Your income exceeds expenses, allowing for savings and investments.'
                  : 'Your expenses exceed income. Review spending to improve cash flow.'}
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: COLORS.text,
    marginBottom: 12,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowInfo: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rowLabel: {
    fontSize: 16,
    color: COLORS.text,
    fontWeight: '500' as const,
  },
  rowValue: {
    fontSize: 18,
    fontWeight: '700' as const,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.grayLight,
    marginVertical: 16,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 8,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: COLORS.text,
  },
  totalValue: {
    fontSize: 24,
    fontWeight: '700' as const,
  },
  ratioRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  ratioLabel: {
    fontSize: 16,
    color: COLORS.text,
  },
  ratioValue: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: COLORS.primary,
  },
  healthText: {
    fontSize: 14,
    lineHeight: 22,
    color: COLORS.textLight,
    marginBottom: 12,
  },
});
