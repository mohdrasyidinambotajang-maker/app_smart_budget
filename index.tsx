import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  Image,
  Modal,
} from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { TrendingUp, TrendingDown, Plus, ChevronDown, Wallet, DollarSign, LogOut, User as UserIcon, Globe } from 'lucide-react-native';
import { useTransactions } from '@/contexts/TransactionContext';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { TRANSACTION_TYPE_CONFIG } from '@/types/transaction';
import { COLORS } from '@/constants/colors';
import { SUPPORTED_LANGUAGES } from '@/constants/translations';

export default function DashboardScreen() {
  const { summary, transactions } = useTransactions();
  const { user, logout } = useAuth();
  const { language, setLanguage, t } = useLanguage();
  const router = useRouter();
  const scrollViewRef = useRef<ScrollView>(null);
  const [showScrollButton, setShowScrollButton] = useState(false);
  const [showLanguageModal, setShowLanguageModal] = useState(false);
  const scrollButtonOpacity = useRef(new Animated.Value(0)).current;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const recentTransactions = transactions
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
    .slice(0, 5);

  const handleScroll = (event: any) => {
    const offsetY = event.nativeEvent.contentOffset.y;
    const shouldShow = offsetY > 200;
    
    if (shouldShow !== showScrollButton) {
      setShowScrollButton(shouldShow);
      Animated.timing(scrollButtonOpacity, {
        toValue: shouldShow ? 1 : 0,
        duration: 200,
        useNativeDriver: true,
      }).start();
    }
  };

  const scrollToBottom = () => {
    scrollViewRef.current?.scrollToEnd({ animated: true });
  };

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />

      <ScrollView 
        ref={scrollViewRef}
        style={styles.scrollView} 
        showsVerticalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
      >
        <View style={styles.header}>
          <Image 
            source={{ uri: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=800&h=400&fit=crop' }}
            style={styles.headerImage}
          />
          <View style={styles.headerOverlay}>
            <View style={styles.headerTop}>
              <TouchableOpacity 
                style={styles.languageButton}
                onPress={() => setShowLanguageModal(true)}
                activeOpacity={0.8}
              >
                <Globe size={20} color={COLORS.white} />
              </TouchableOpacity>
              <View style={styles.userInfo}>
                <View style={styles.userIcon}>
                  <UserIcon size={20} color={COLORS.white} />
                </View>
                <View>
                  <Text style={styles.welcomeText}>{t.dashboard.welcomeBack}</Text>
                  <Text style={styles.userName}>{user?.name}</Text>
                </View>
              </View>
              <TouchableOpacity 
                style={styles.logoutButton}
                onPress={() => logout()}
                activeOpacity={0.8}
              >
                <LogOut size={20} color={COLORS.white} />
              </TouchableOpacity>
            </View>
            <Text style={styles.headerTitle}>{t.dashboard.title}</Text>
            <Text style={styles.headerSubtitle}>{t.dashboard.subtitle}</Text>
          </View>
        </View>

        <View style={styles.content}>
          <View style={styles.summarySection}>
            <View style={styles.summaryCard}>
              <View style={styles.summaryRow}>
                <View style={styles.summaryItem}>
                  <Text style={styles.summaryLabel}>{t.dashboard.netWorth}</Text>
                  <Text style={[styles.summaryValue, { color: COLORS.green }]}>
                    {formatCurrency(summary.netWorth)}
                  </Text>
                </View>
              </View>
              <View style={styles.summaryDivider} />
              <View style={styles.summaryGrid}>
                <View style={styles.summaryGridItem}>
                  <Text style={styles.summarySmallLabel}>{t.dashboard.assets}</Text>
                  <Text style={styles.summarySmallValue}>{formatCurrency(summary.totalAssets)}</Text>
                </View>
                <View style={styles.summaryGridItem}>
                  <Text style={styles.summarySmallLabel}>{t.dashboard.liabilities}</Text>
                  <Text style={styles.summarySmallValue}>{formatCurrency(summary.totalLiabilities)}</Text>
                </View>
              </View>
            </View>

            <View style={styles.summaryCard}>
              <View style={styles.summaryRow}>
                <View style={styles.summaryItem}>
                  <Text style={styles.summaryLabel}>{t.dashboard.cashFlow}</Text>
                  <Text style={[styles.summaryValue, { color: COLORS.blue }]}>
                    {formatCurrency(summary.netCashFlow)}
                  </Text>
                </View>
              </View>
              <View style={styles.summaryDivider} />
              <View style={styles.summaryGrid}>
                <View style={styles.summaryGridItem}>
                  <Text style={styles.summarySmallLabel}>{t.dashboard.income}</Text>
                  <Text style={styles.summarySmallValue}>{formatCurrency(summary.totalIncome)}</Text>
                </View>
                <View style={styles.summaryGridItem}>
                  <Text style={styles.summarySmallLabel}>{t.dashboard.expenses}</Text>
                  <Text style={styles.summarySmallValue}>{formatCurrency(summary.totalExpenses)}</Text>
                </View>
              </View>
            </View>
          </View>

          <View style={styles.quickActions}>
            <Text style={styles.sectionTitle}>{t.dashboard.quickActions}</Text>
            <View style={styles.actionsGrid}>
              <TouchableOpacity 
                style={[styles.actionCard, { backgroundColor: COLORS.greenLight }]}
                onPress={() => router.push('/assets')}
              >
                <TrendingUp size={28} color={COLORS.green} />
                <Text style={[styles.actionLabel, { color: COLORS.green }]}>{t.dashboard.assets}</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={[styles.actionCard, { backgroundColor: COLORS.orangeLight }]}
                onPress={() => router.push('/liabilities')}
              >
                <TrendingDown size={28} color={COLORS.orange} />
                <Text style={[styles.actionLabel, { color: COLORS.orange }]}>{t.dashboard.liabilities}</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={[styles.actionCard, { backgroundColor: COLORS.blueLight }]}
                onPress={() => router.push('/income')}
              >
                <DollarSign size={28} color={COLORS.blue} />
                <Text style={[styles.actionLabel, { color: COLORS.blue }]}>{t.dashboard.income}</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={[styles.actionCard, { backgroundColor: '#FECACA' }]}
                onPress={() => router.push('/expenses')}
              >
                <Wallet size={28} color={COLORS.red} />
                <Text style={[styles.actionLabel, { color: COLORS.red }]}>{t.dashboard.expenses}</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>{t.dashboard.recentActivity}</Text>
              <TouchableOpacity onPress={() => router.push('/transactions')}>
                <Text style={styles.seeAllButton}>{t.common.seeAll}</Text>
              </TouchableOpacity>
            </View>

            {recentTransactions.length === 0 ? (
              <View style={styles.emptyState}>
                <Text style={styles.emptyStateText}>{t.dashboard.noTransactions}</Text>
                <Text style={styles.emptyStateSubtext}>{t.dashboard.addFirstTransaction}</Text>
              </View>
            ) : (
              <View style={styles.transactionList}>
                {recentTransactions.map((transaction) => {
                  const config = TRANSACTION_TYPE_CONFIG[transaction.type];
                  return (
                    <View key={transaction.id} style={styles.transactionItem}>
                      <View style={[styles.transactionIcon, { backgroundColor: config.bgColor }]}>
                        <View style={[styles.transactionIconDot, { backgroundColor: config.color }]} />
                      </View>
                      <View style={styles.transactionInfo}>
                        <Text style={styles.transactionTitle}>{transaction.title}</Text>
                        <Text style={styles.transactionCategory}>{transaction.category}</Text>
                      </View>
                      <View style={styles.transactionRight}>
                        <Text style={[styles.transactionAmount, { color: config.color }]}>
                          {formatCurrency(transaction.amount)}
                        </Text>
                        <Text style={styles.transactionType}>{config.label}</Text>
                      </View>
                    </View>
                  );
                })}
              </View>
            )}
          </View>
        </View>
      </ScrollView>

      <Animated.View 
        style={[
          styles.scrollDownButton,
          {
            opacity: scrollButtonOpacity,
            pointerEvents: showScrollButton ? 'auto' : 'none',
          },
        ]}
      >
        <TouchableOpacity 
          onPress={scrollToBottom}
          activeOpacity={0.8}
          style={styles.scrollDownTouchable}
        >
          <ChevronDown size={24} color={COLORS.white} />
        </TouchableOpacity>
      </Animated.View>

      <TouchableOpacity 
        style={styles.fab}
        onPress={() => router.push('/add')}
        activeOpacity={0.8}
      >
        <Plus size={28} color={COLORS.white} />
      </TouchableOpacity>

      <Modal
        visible={showLanguageModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowLanguageModal(false)}
      >
        <TouchableOpacity 
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowLanguageModal(false)}
        >
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Globe size={24} color={COLORS.primary} />
              <Text style={styles.modalTitle}>Select Language</Text>
            </View>
            {SUPPORTED_LANGUAGES.map((lang) => (
              <TouchableOpacity
                key={lang.code}
                style={[
                  styles.languageOption,
                  language === lang.code && styles.languageOptionActive,
                ]}
                onPress={() => {
                  setLanguage(lang.code);
                  setShowLanguageModal(false);
                }}
                activeOpacity={0.7}
              >
                <Text style={styles.languageFlag}>{lang.flag}</Text>
                <Text style={[
                  styles.languageName,
                  language === lang.code && styles.languageNameActive,
                ]}>
                  {lang.name}
                </Text>
                {language === lang.code && (
                  <View style={styles.languageCheck} />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    height: 250,
    position: 'relative',
  },
  headerImage: {
    width: '100%',
    height: '100%',
  },
  headerOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    paddingBottom: 32,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  languageButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  userIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  welcomeText: {
    fontSize: 12,
    color: COLORS.white,
    opacity: 0.8,
  },
  userName: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: COLORS.white,
  },
  logoutButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '700' as const,
    color: COLORS.white,
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 16,
    color: COLORS.white,
    opacity: 0.9,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingBottom: 100,
  },
  summarySection: {
    gap: 16,
    marginBottom: 24,
  },
  summaryCard: {
    backgroundColor: COLORS.card,
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  summaryRow: {
    marginBottom: 16,
  },
  summaryItem: {
    gap: 8,
  },
  summaryLabel: {
    fontSize: 14,
    color: COLORS.textLight,
    fontWeight: '600' as const,
  },
  summaryValue: {
    fontSize: 36,
    fontWeight: '700' as const,
  },
  summaryDivider: {
    height: 1,
    backgroundColor: COLORS.cardDark,
    marginBottom: 16,
  },
  summaryGrid: {
    flexDirection: 'row',
    gap: 16,
  },
  summaryGridItem: {
    flex: 1,
    gap: 4,
  },
  summarySmallLabel: {
    fontSize: 12,
    color: COLORS.textLight,
  },
  summarySmallValue: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: COLORS.text,
  },
  quickActions: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700' as const,
    color: COLORS.text,
    marginBottom: 16,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  actionCard: {
    width: '48%',
    aspectRatio: 1.5,
    borderRadius: 16,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  actionLabel: {
    fontSize: 16,
    fontWeight: '700' as const,
  },
  section: {
    gap: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  seeAllButton: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: COLORS.primary,
  },
  transactionList: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    overflow: 'hidden',
  },
  transactionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.grayLight,
  },
  transactionIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  transactionIconDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  transactionInfo: {
    flex: 1,
    gap: 4,
  },
  transactionTitle: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: COLORS.text,
  },
  transactionCategory: {
    fontSize: 14,
    color: COLORS.textLight,
  },
  transactionRight: {
    alignItems: 'flex-end',
    gap: 4,
  },
  transactionAmount: {
    fontSize: 16,
    fontWeight: '700' as const,
  },
  transactionType: {
    fontSize: 12,
    color: COLORS.textLight,
  },
  emptyState: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 48,
    alignItems: 'center',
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
  scrollDownButton: {
    position: 'absolute',
    right: 20,
    bottom: 100,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  scrollDownTouchable: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.green,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: 24,
    width: '100%',
    maxWidth: 400,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 10,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.grayLight,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700' as const,
    color: COLORS.text,
  },
  languageOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
    backgroundColor: COLORS.background,
  },
  languageOptionActive: {
    backgroundColor: COLORS.primaryLight,
  },
  languageFlag: {
    fontSize: 24,
    marginRight: 12,
  },
  languageName: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: COLORS.text,
    flex: 1,
  },
  languageNameActive: {
    color: COLORS.primary,
  },
  languageCheck: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: COLORS.primary,
  },
});
