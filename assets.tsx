import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { Plus, TrendingUp } from 'lucide-react-native';
import { useFilteredTransactions } from '@/contexts/TransactionContext';
import { TransactionType, TRANSACTION_TYPE_CONFIG } from '@/types/transaction';
import { COLORS } from '@/constants/colors';

export default function AssetsScreen() {
  const router = useRouter();
  const assets = useFilteredTransactions(TransactionType.ASSET);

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
    }).format(date);
  };

  const totalAssets = assets.reduce((sum, asset) => sum + asset.amount, 0);
  const config = TRANSACTION_TYPE_CONFIG[TransactionType.ASSET];

  return (
    <View style={styles.container}>
      <Stack.Screen 
        options={{
          title: 'Assets',
          headerStyle: { backgroundColor: config.bgColor },
          headerTintColor: config.color,
        }} 
      />

      <View style={[styles.header, { backgroundColor: config.bgColor }]}>
        <TrendingUp size={40} color={config.color} />
        <Text style={[styles.headerTitle, { color: config.color }]}>Total Assets</Text>
        <Text style={[styles.headerAmount, { color: config.color }]}>
          {formatCurrency(totalAssets)}
        </Text>
        <Text style={styles.headerSubtext}>{assets.length} items</Text>
      </View>

      {assets.length === 0 ? (
        <View style={styles.emptyState}>
          <TrendingUp size={64} color={COLORS.gray} />
          <Text style={styles.emptyStateText}>No assets yet</Text>
          <Text style={styles.emptyStateSubtext}>
            Add your first asset to start tracking your wealth
          </Text>
          <TouchableOpacity 
            style={[styles.addButton, { backgroundColor: config.color }]}
            onPress={() => router.push('/add')}
          >
            <Plus size={20} color={COLORS.white} />
            <Text style={styles.addButtonText}>Add Asset</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          <FlatList
            data={assets.sort((a, b) => b.date.getTime() - a.date.getTime())}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
            renderItem={({ item }) => (
              <View style={styles.card}>
                <View style={styles.cardHeader}>
                  <View style={styles.cardLeft}>
                    <Text style={styles.cardTitle}>{item.title}</Text>
                    <Text style={styles.cardCategory}>{item.category}</Text>
                  </View>
                  <View style={styles.cardRight}>
                    <Text style={[styles.cardAmount, { color: config.color }]}>
                      {formatCurrency(item.amount)}
                    </Text>
                    <Text style={styles.cardDate}>{formatDate(item.date)}</Text>
                  </View>
                </View>
                {item.description ? (
                  <Text style={styles.cardDescription} numberOfLines={2}>
                    {item.description}
                  </Text>
                ) : null}
              </View>
            )}
          />

          <TouchableOpacity 
            style={[styles.fab, { backgroundColor: config.color }]}
            onPress={() => router.push('/add')}
          >
            <Plus size={24} color={COLORS.white} />
          </TouchableOpacity>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    padding: 24,
    alignItems: 'center',
    gap: 8,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '600' as const,
  },
  headerAmount: {
    fontSize: 42,
    fontWeight: '700' as const,
  },
  headerSubtext: {
    fontSize: 14,
    color: COLORS.textLight,
  },
  listContent: {
    padding: 20,
    gap: 12,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  cardLeft: {
    flex: 1,
    gap: 4,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: COLORS.text,
  },
  cardCategory: {
    fontSize: 14,
    color: COLORS.textLight,
  },
  cardRight: {
    alignItems: 'flex-end',
    gap: 4,
  },
  cardAmount: {
    fontSize: 18,
    fontWeight: '700' as const,
  },
  cardDate: {
    fontSize: 12,
    color: COLORS.gray,
  },
  cardDescription: {
    fontSize: 14,
    color: COLORS.textLight,
    lineHeight: 20,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
    gap: 12,
  },
  emptyStateText: {
    fontSize: 20,
    fontWeight: '600' as const,
    color: COLORS.text,
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: COLORS.textLight,
    textAlign: 'center',
    marginBottom: 8,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 24,
  },
  addButtonText: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: COLORS.white,
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
});
