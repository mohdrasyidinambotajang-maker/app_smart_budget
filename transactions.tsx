import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { Stack } from 'expo-router';
import { Filter, TrendingUp, TrendingDown, DollarSign, Wallet } from 'lucide-react-native';
import { useTransactions } from '@/contexts/TransactionContext';
import { TransactionType, TRANSACTION_TYPE_CONFIG, Transaction } from '@/types/transaction';
import { COLORS } from '@/constants/colors';

export default function TransactionsScreen() {
  const { transactions } = useTransactions();
  const [selectedType, setSelectedType] = useState<TransactionType | 'all'>('all');

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(date);
  };

  const filteredTransactions = selectedType === 'all'
    ? transactions
    : transactions.filter(t => t.type === selectedType);

  const sortedTransactions = [...filteredTransactions].sort(
    (a, b) => b.date.getTime() - a.date.getTime()
  );

  const getTypeIcon = (type: TransactionType) => {
    const iconSize = 20;
    const config = TRANSACTION_TYPE_CONFIG[type];
    
    switch (type) {
      case TransactionType.ASSET:
        return <TrendingUp size={iconSize} color={config.color} />;
      case TransactionType.LIABILITY:
        return <TrendingDown size={iconSize} color={config.color} />;
      case TransactionType.INCOME:
        return <DollarSign size={iconSize} color={config.color} />;
      case TransactionType.EXPENSE:
        return <Wallet size={iconSize} color={config.color} />;
    }
  };

  const renderTransaction = ({ item }: { item: Transaction }) => {
    const config = TRANSACTION_TYPE_CONFIG[item.type];
    
    return (
      <View style={styles.transactionCard}>
        <View style={[styles.iconContainer, { backgroundColor: config.bgColor }]}>
          {getTypeIcon(item.type)}
        </View>
        
        <View style={styles.transactionContent}>
          <View style={styles.transactionHeader}>
            <Text style={styles.transactionTitle}>{item.title}</Text>
            <Text style={[styles.transactionAmount, { color: config.color }]}>
              {formatCurrency(item.amount)}
            </Text>
          </View>
          
          <View style={styles.transactionFooter}>
            <Text style={styles.transactionCategory}>{item.category}</Text>
            <Text style={styles.transactionDate}>{formatDate(item.date)}</Text>
          </View>
          
          {item.description ? (
            <Text style={styles.transactionDescription} numberOfLines={2}>
              {item.description}
            </Text>
          ) : null}
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Stack.Screen 
        options={{
          title: 'Transactions',
          headerLargeTitle: true,
        }} 
      />

      <View style={styles.filterContainer}>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterScrollContent}
        >
          <TouchableOpacity
            style={[
              styles.filterButton,
              selectedType === 'all' && { backgroundColor: COLORS.primary },
            ]}
            onPress={() => setSelectedType('all')}
          >
            <Filter size={16} color={selectedType === 'all' ? COLORS.white : COLORS.textLight} />
            <Text style={[
              styles.filterButtonText,
              selectedType === 'all' && styles.filterButtonTextActive,
            ]}>
              All
            </Text>
          </TouchableOpacity>

          {Object.values(TransactionType).map((type) => {
            const config = TRANSACTION_TYPE_CONFIG[type];
            const isActive = selectedType === type;
            
            return (
              <TouchableOpacity
                key={type}
                style={[
                  styles.filterButton,
                  isActive && { backgroundColor: config.color },
                ]}
                onPress={() => setSelectedType(type)}
              >
                <Text style={[
                  styles.filterButtonText,
                  isActive && styles.filterButtonTextActive,
                ]}>
                  {config.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {sortedTransactions.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyStateText}>No transactions found</Text>
          <Text style={styles.emptyStateSubtext}>
            {selectedType === 'all' 
              ? 'Add your first transaction to get started'
              : `No ${TRANSACTION_TYPE_CONFIG[selectedType as TransactionType].label.toLowerCase()} transactions yet`
            }
          </Text>
        </View>
      ) : (
        <FlatList
          data={sortedTransactions}
          renderItem={renderTransaction}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  filterContainer: {
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.grayLight,
  },
  filterScrollContent: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    gap: 12,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: COLORS.grayLight,
  },
  filterButtonText: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: COLORS.textLight,
  },
  filterButtonTextActive: {
    color: COLORS.white,
  },
  listContent: {
    padding: 20,
    gap: 12,
  },
  transactionCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  transactionContent: {
    flex: 1,
    gap: 8,
  },
  transactionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  transactionTitle: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: COLORS.text,
    flex: 1,
  },
  transactionAmount: {
    fontSize: 18,
    fontWeight: '700' as const,
    marginLeft: 12,
  },
  transactionFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  transactionCategory: {
    fontSize: 14,
    color: COLORS.textLight,
  },
  transactionDate: {
    fontSize: 12,
    color: COLORS.gray,
  },
  transactionDescription: {
    fontSize: 14,
    color: COLORS.textLight,
    lineHeight: 20,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
    gap: 8,
  },
  emptyStateText: {
    fontSize: 18,
    fontWeight: '600' as const,
    color: COLORS.textLight,
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: COLORS.gray,
    textAlign: 'center',
  },
});
