import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { Stack } from 'expo-router';
import { TrendingUp, TrendingDown } from 'lucide-react-native';
import { useTransactions } from '@/contexts/TransactionContext';
import { TransactionType } from '@/types/transaction';
import { COLORS } from '@/constants/colors';

export default function BalanceSheetScreen() {
  const { transactions, summary } = useTransactions();

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const assetsByCategory = transactions
    .filter((t) => t.type === TransactionType.ASSET)
    .reduce((acc, t) => {
      if (!acc[t.category]) acc[t.category] = 0;
      acc[t.category] += t.amount;
      return acc;
    }, {} as Record<string, number>);

  const liabilitiesByCategory = transactions
    .filter((t) => t.type === TransactionType.LIABILITY)
    .reduce((acc, t) => {
      if (!acc[t.category]) acc[t.category] = 0;
      acc[t.category] += t.amount;
      return acc;
    }, {} as Record<string, number>);

  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          title: 'Balance Sheet',
          headerStyle: {
            backgroundColor: COLORS.white,
          },
        }}
      />

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryTitle}>Net Worth</Text>
            <Text
              style={[
                styles.summaryValue,
                { color: summary.netWorth >= 0 ? COLORS.green : COLORS.red },
              ]}
            >
              {formatCurrency(summary.netWorth)}
            </Text>
            <Text style={styles.summaryFormula}>Assets - Liabilities</Text>
          </View>

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <View style={[styles.sectionIconContainer, { backgroundColor: COLORS.greenLight }]}>
                <TrendingUp size={24} color={COLORS.green} />
              </View>
              <View style={styles.sectionHeaderInfo}>
                <Text style={styles.sectionTitle}>Assets</Text>
                <Text style={[styles.sectionAmount, { color: COLORS.green }]}>
                  {formatCurrency(summary.totalAssets)}
                </Text>
              </View>
            </View>

            <View style={styles.card}>
              {Object.keys(assetsByCategory).length === 0 ? (
                <Text style={styles.emptyText}>No assets recorded</Text>
              ) : (
                Object.entries(assetsByCategory).map(([category, amount]) => (
                  <View key={category} style={styles.categoryRow}>
                    <Text style={styles.categoryName}>{category}</Text>
                    <View style={styles.categoryRight}>
                      <Text style={styles.categoryAmount}>{formatCurrency(amount)}</Text>
                      <Text style={styles.categoryPercent}>
                        {((amount / summary.totalAssets) * 100).toFixed(1)}%
                      </Text>
                    </View>
                  </View>
                ))
              )}
            </View>
          </View>

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <View style={[styles.sectionIconContainer, { backgroundColor: COLORS.orangeLight }]}>
                <TrendingDown size={24} color={COLORS.orange} />
              </View>
              <View style={styles.sectionHeaderInfo}>
                <Text style={styles.sectionTitle}>Liabilities</Text>
                <Text style={[styles.sectionAmount, { color: COLORS.orange }]}>
                  {formatCurrency(summary.totalLiabilities)}
                </Text>
              </View>
            </View>

            <View style={styles.card}>
              {Object.keys(liabilitiesByCategory).length === 0 ? (
                <Text style={styles.emptyText}>No liabilities recorded</Text>
              ) : (
                Object.entries(liabilitiesByCategory).map(([category, amount]) => (
                  <View key={category} style={styles.categoryRow}>
                    <Text style={styles.categoryName}>{category}</Text>
                    <View style={styles.categoryRight}>
                      <Text style={styles.categoryAmount}>{formatCurrency(amount)}</Text>
                      <Text style={styles.categoryPercent}>
                        {((amount / summary.totalLiabilities) * 100).toFixed(1)}%
                      </Text>
                    </View>
                  </View>
                ))
              )}
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Key Metrics</Text>
            <View style={styles.card}>
              <View style={styles.metricRow}>
                <Text style={styles.metricLabel}>Assets to Liabilities Ratio</Text>
                <Text style={styles.metricValue}>
                  {summary.totalLiabilities > 0
                    ? (summary.totalAssets / summary.totalLiabilities).toFixed(2)
                    : summary.totalAssets > 0
                    ? '∞'
                    : '0.00'}
                  :1
                </Text>
              </View>

              <View style={styles.divider} />

              <View style={styles.metricRow}>
                <Text style={styles.metricLabel}>Debt-to-Asset Ratio</Text>
                <Text style={styles.metricValue}>
                  {summary.totalAssets > 0
                    ? ((summary.totalLiabilities / summary.totalAssets) * 100).toFixed(1)
                    : '0.0'}%
                </Text>
              </View>

              <View style={styles.divider} />

              <View style={styles.metricRow}>
                <Text style={styles.metricLabel}>Equity Percentage</Text>
                <Text style={styles.metricValue}>
                  {summary.totalAssets > 0
                    ? ((summary.netWorth / summary.totalAssets) * 100).toFixed(1)
                    : '0.0'}%
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.insightCard}>
            <Text style={styles.insightTitle}>💡 Insight</Text>
            <Text style={styles.insightText}>
              {summary.totalAssets > summary.totalLiabilities * 2
                ? 'Excellent! Your assets significantly exceed your liabilities, indicating strong financial health.'
                : summary.totalAssets > summary.totalLiabilities
                ? 'Good position! Your assets exceed liabilities. Consider reducing debt further.'
                : 'Your liabilities are close to or exceed your assets. Focus on debt reduction.'}
            </Text>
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
  summaryCard: {
    backgroundColor: COLORS.primary,
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  summaryTitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
    fontWeight: '600' as const,
    marginBottom: 8,
  },
  summaryValue: {
    fontSize: 40,
    fontWeight: '700' as const,
    marginBottom: 4,
  },
  summaryFormula: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 12,
  },
  sectionIconContainer: {
    width: 52,
    height: 52,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionHeaderInfo: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: COLORS.text,
    marginBottom: 4,
  },
  sectionAmount: {
    fontSize: 20,
    fontWeight: '700' as const,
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
  categoryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.grayLight,
  },
  categoryName: {
    fontSize: 16,
    color: COLORS.text,
    fontWeight: '500' as const,
    flex: 1,
  },
  categoryRight: {
    alignItems: 'flex-end',
    gap: 4,
  },
  categoryAmount: {
    fontSize: 16,
    fontWeight: '700' as const,
    color: COLORS.text,
  },
  categoryPercent: {
    fontSize: 12,
    color: COLORS.textLight,
  },
  emptyText: {
    fontSize: 14,
    color: COLORS.textLight,
    textAlign: 'center',
    paddingVertical: 20,
  },
  metricRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 4,
  },
  metricLabel: {
    fontSize: 16,
    color: COLORS.text,
  },
  metricValue: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: COLORS.primary,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.grayLight,
    marginVertical: 12,
  },
  insightCard: {
    backgroundColor: '#EFF6FF',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#BFDBFE',
  },
  insightTitle: {
    fontSize: 16,
    fontWeight: '700' as const,
    color: COLORS.text,
    marginBottom: 8,
  },
  insightText: {
    fontSize: 14,
    lineHeight: 22,
    color: COLORS.textLight,
  },
});
