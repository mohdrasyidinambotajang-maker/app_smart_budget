import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Wallet, 
  FileText, 
  Scale,
  ChevronRight 
} from 'lucide-react-native';
import { COLORS } from '@/constants/colors';

const reportTypes = [
  {
    id: 'assets',
    title: 'Assets Report',
    description: 'View your assets by day and month',
    icon: TrendingUp,
    color: COLORS.green,
    bgColor: COLORS.greenLight,
    route: '/assets-report' as const,
  },
  {
    id: 'liabilities',
    title: 'Liabilities Report',
    description: 'Track your liabilities over time',
    icon: TrendingDown,
    color: COLORS.orange,
    bgColor: COLORS.orangeLight,
    route: '/liabilities-report' as const,
  },
  {
    id: 'income',
    title: 'Income Report',
    description: 'Analyze your income sources',
    icon: DollarSign,
    color: COLORS.blue,
    bgColor: COLORS.blueLight,
    route: '/income-report' as const,
  },
  {
    id: 'expenses',
    title: 'Expenses Report',
    description: 'Monitor your spending patterns',
    icon: Wallet,
    color: COLORS.red,
    bgColor: '#FECACA',
    route: '/expenses-report' as const,
  },
  {
    id: 'financial-statement',
    title: 'Financial Statement',
    description: 'Complete overview of finances',
    icon: FileText,
    color: '#8B5CF6',
    bgColor: '#EDE9FE',
    route: '/financial-statement' as const,
  },
  {
    id: 'balance-sheet',
    title: 'Balance Sheet',
    description: 'Assets vs liabilities breakdown',
    icon: Scale,
    color: '#EC4899',
    bgColor: '#FCE7F3',
    route: '/balance-sheet' as const,
  },
];

export default function ReportsScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Stack.Screen 
        options={{ 
          headerShown: true,
          title: 'Reports',
          headerLargeTitle: true,
        }} 
      />

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <Text style={styles.description}>
            Generate detailed reports to analyze your financial data
          </Text>

          <View style={styles.reportList}>
            {reportTypes.map((report) => {
              const Icon = report.icon;
              return (
                <TouchableOpacity
                  key={report.id}
                  style={styles.reportCard}
                  onPress={() => router.push(report.route as any)}
                  activeOpacity={0.7}
                >
                  <View style={[styles.reportIconContainer, { backgroundColor: report.bgColor }]}>
                    <Icon size={28} color={report.color} />
                  </View>
                  <View style={styles.reportInfo}>
                    <Text style={styles.reportTitle}>{report.title}</Text>
                    <Text style={styles.reportDescription}>{report.description}</Text>
                  </View>
                  <ChevronRight size={20} color={COLORS.gray} />
                </TouchableOpacity>
              );
            })}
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
  description: {
    fontSize: 16,
    color: COLORS.textLight,
    marginBottom: 24,
    lineHeight: 24,
  },
  reportList: {
    gap: 16,
  },
  reportCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 20,
    gap: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  reportIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  reportInfo: {
    flex: 1,
    gap: 4,
  },
  reportTitle: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: COLORS.text,
  },
  reportDescription: {
    fontSize: 14,
    color: COLORS.textLight,
    lineHeight: 20,
  },
});
