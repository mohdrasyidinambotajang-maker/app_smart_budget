import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Stack } from 'expo-router';
import { TrendingDown } from 'lucide-react-native';
import { useTransactions } from '@/contexts/TransactionContext';
import { useFilteredReports } from '@/contexts/ReportContext';
import { TransactionType } from '@/types/transaction';
import { COLORS } from '@/constants/colors';

type ViewMode = 'daily' | 'monthly';

export default function LiabilitiesReportScreen() {
  const { transactions } = useTransactions();
  const [viewMode, setViewMode] = useState<ViewMode>('monthly');
  
  const { dayReports, monthReports, total } = useFilteredReports(
    transactions,
    TransactionType.LIABILITY
  );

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
          title: 'Liabilities Report',
          headerStyle: {
            backgroundColor: COLORS.white,
          },
        }}
      />

      <View style={styles.header}>
        <View style={styles.totalCard}>
          <View style={styles.totalIcon}>
            <TrendingDown size={28} color={COLORS.orange} />
          </View>
          <View style={styles.totalInfo}>
            <Text style={styles.totalLabel}>Total Liabilities</Text>
            <Text style={[styles.totalValue, { color: COLORS.orange }]}>
              {formatCurrency(total)}
            </Text>
          </View>
        </View>

        <View style={styles.tabs}>
          <TouchableOpacity
            style={[styles.tab, viewMode === 'daily' && styles.tabActive]}
            onPress={() => setViewMode('daily')}
            activeOpacity={0.7}
          >
            <Text style={[styles.tabText, viewMode === 'daily' && styles.tabTextActive]}>
              Daily
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, viewMode === 'monthly' && styles.tabActive]}
            onPress={() => setViewMode('monthly')}
            activeOpacity={0.7}
          >
            <Text style={[styles.tabText, viewMode === 'monthly' && styles.tabTextActive]}>
              Monthly
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          {viewMode === 'daily' ? (
            <>
              {dayReports.length === 0 ? (
                <View style={styles.emptyState}>
                  <Text style={styles.emptyText}>No liability transactions yet</Text>
                </View>
              ) : (
                dayReports.map((day, index) => (
                  <View key={index} style={styles.reportCard}>
                    <View style={styles.reportHeader}>
                      <Text style={styles.reportDate}>{day.dateString}</Text>
                      <Text style={[styles.reportAmount, { color: COLORS.orange }]}>
                        {formatCurrency(day.total)}
                      </Text>
                    </View>
                    <View style={styles.transactionList}>
                      {day.transactions.map((transaction) => (
                        <View key={transaction.id} style={styles.transactionItem}>
                          <View style={styles.transactionInfo}>
                            <Text style={styles.transactionTitle}>{transaction.title}</Text>
                            <Text style={styles.transactionCategory}>{transaction.category}</Text>
                          </View>
                          <Text style={styles.transactionAmount}>
                            {formatCurrency(transaction.amount)}
                          </Text>
                        </View>
                      ))}
                    </View>
                  </View>
                ))
              )}
            </>
          ) : (
            <>
              {monthReports.length === 0 ? (
                <View style={styles.emptyState}>
                  <Text style={styles.emptyText}>No liability transactions yet</Text>
                </View>
              ) : (
                monthReports.map((month, index) => (
                  <View key={index} style={styles.reportCard}>
                    <View style={styles.reportHeader}>
                      <Text style={styles.reportMonth}>{month.monthString}</Text>
                      <Text style={[styles.reportAmount, { color: COLORS.orange }]}>
                        {formatCurrency(month.total)}
                      </Text>
                    </View>
                    {month.days.map((day, dayIndex) => (
                      <View key={dayIndex} style={styles.dayInMonth}>
                        <View style={styles.dayHeader}>
                          <Text style={styles.dayDate}>{day.dateString}</Text>
                          <Text style={styles.dayAmount}>{formatCurrency(day.total)}</Text>
                        </View>
                        {day.transactions.map((transaction) => (
                          <View key={transaction.id} style={styles.transactionItem}>
                            <View style={styles.transactionInfo}>
                              <Text style={styles.transactionTitle}>{transaction.title}</Text>
                              <Text style={styles.transactionCategory}>{transaction.category}</Text>
                            </View>
                            <Text style={styles.transactionAmount}>
                              {formatCurrency(transaction.amount)}
                            </Text>
                          </View>
                        ))}
                      </View>
                    ))}
                  </View>
                ))
              )}
            </>
          )}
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
  header: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.grayLight,
  },
  totalCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    paddingVertical: 16,
  },
  totalIcon: {
    width: 56,
    height: 56,
    borderRadius: 14,
    backgroundColor: COLORS.orangeLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  totalInfo: {
    flex: 1,
    gap: 4,
  },
  totalLabel: {
    fontSize: 14,
    color: COLORS.textLight,
    fontWeight: '600' as const,
  },
  totalValue: {
    fontSize: 32,
    fontWeight: '700' as const,
  },
  tabs: {
    flexDirection: 'row',
    backgroundColor: COLORS.background,
    borderRadius: 12,
    padding: 4,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 8,
  },
  tabActive: {
    backgroundColor: COLORS.white,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: COLORS.textLight,
  },
  tabTextActive: {
    color: COLORS.text,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  reportCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  reportHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.grayLight,
  },
  reportDate: {
    fontSize: 16,
    fontWeight: '700' as const,
    color: COLORS.text,
  },
  reportMonth: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: COLORS.text,
  },
  reportAmount: {
    fontSize: 20,
    fontWeight: '700' as const,
  },
  transactionList: {
    gap: 12,
  },
  transactionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  transactionInfo: {
    flex: 1,
    gap: 2,
  },
  transactionTitle: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: COLORS.text,
  },
  transactionCategory: {
    fontSize: 12,
    color: COLORS.textLight,
  },
  transactionAmount: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: COLORS.text,
  },
  dayInMonth: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.grayLight,
  },
  dayHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  dayDate: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: COLORS.textLight,
  },
  dayAmount: {
    fontSize: 14,
    fontWeight: '700' as const,
    color: COLORS.text,
  },
  emptyState: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 48,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: COLORS.textLight,
  },
});
