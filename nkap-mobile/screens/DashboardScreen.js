import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Image,
  SafeAreaView,
  StatusBar,
  Platform
} from 'react-native';
import {
  Bell,
  PlusCircle,
  Users,
  QrCode,
  Plane,
  Home,
  GraduationCap,
  ArrowLeftRight,
  CreditCard,
  User,
  LayoutDashboard
} from 'lucide-react-native';
import { COLORS, FONTS, ROUNDED, SPACING } from '../constants/theme';

export default function DashboardScreen({ navigation }) {
  const activeTontines = [
    {
      id: '1',
      title: 'Voyage 2024',
      type: 'Collectif Famille',
      saved: 450000,
      target: 1000000,
      progress: 0.45,
      icon: Plane,
      iconBg: '#E6F4FF',
      iconColor: COLORS.primary,
    },
    {
      id: '2',
      title: 'Épargne Famille',
      type: 'Mensuel',
      saved: 800000,
      target: 2000000,
      progress: 0.4,
      icon: Home,
      iconBg: '#E8F8F5',
      iconColor: COLORS.secondary,
    },
    {
      id: '3',
      title: 'Scolarité Septembre',
      type: 'Privé',
      saved: 150000,
      target: 300000,
      progress: 0.5,
      icon: GraduationCap,
      iconBg: '#FDF2F8',
      iconColor: COLORS.tertiary,
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.surfaceBright} />
      
      {/* Header / TopAppBar */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity onPress={() => navigation.navigate('Kyc')}>
            <View style={styles.profileContainer}>
              <View style={styles.avatarPlaceholder}>
                <Text style={styles.avatarText}>JD</Text>
              </View>
              <View style={styles.flagBadge}>
                <Text style={styles.flagText}>🇨🇲</Text>
              </View>
            </View>
          </TouchableOpacity>
          <Text style={[styles.brandText, FONTS.headlineMd]}>Nkap</Text>
        </View>
        <TouchableOpacity
          style={styles.notifBtn}
          onPress={() => navigation.navigate('Alert', { alertType: 'payment_delay' })}
        >
          <Bell size={24} color={COLORS.tertiary} />
          <View style={styles.notifBadge} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Balance Card */}
        <View style={styles.balanceCard}>
          <View style={styles.balanceHeader}>
            <Text style={[styles.balanceLabel, FONTS.labelMd]}>Solde Total Épargné</Text>
            <View style={styles.balanceHeaderSub}></View>
          </View>
          <View style={styles.balanceRow}>
            <Text style={[styles.balanceAmount, FONTS.displayLg]}>1 250 000</Text>
            <Text style={[styles.balanceCurrency, FONTS.headlineSm]}> FCFA</Text>
          </View>
          <View style={styles.balanceDecorator1} />
          <View style={styles.balanceDecorator2} />
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <TouchableOpacity
            style={styles.actionItem}
            onPress={() => navigation.navigate('CreateTontine')}
          >
            <View style={styles.actionIconContainer}>
              <PlusCircle size={28} color={COLORS.primary} />
            </View>
            <Text style={[styles.actionLabel, FONTS.labelMd]} numberOfLines={2}>
              Créer une tontine
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionItem}
            onPress={() => navigation.navigate('TontineMarket')}
          >
            <View style={styles.actionIconContainer}>
              <Users size={28} color={COLORS.primary} />
            </View>
            <Text style={[styles.actionLabel, FONTS.labelMd]} numberOfLines={2}>
              Rejoindre
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionItem}
            onPress={() => navigation.navigate('LinkAccount')}
          >
            <View style={styles.actionIconContainer}>
              <QrCode size={28} color={COLORS.primary} />
            </View>
            <Text style={[styles.actionLabel, FONTS.labelMd]} numberOfLines={2}>
              Lier un compte
            </Text>
          </TouchableOpacity>
        </View>

        {/* Active Tontines Section */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, FONTS.headlineSm]}>Mes Tontines Actives</Text>
          <TouchableOpacity onPress={() => navigation.navigate('TontineMarket')}>
            <Text style={[styles.seeAllText, FONTS.labelMd]}>Voir tout</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.tontineList}>
          {activeTontines.map((tontine) => {
            const IconComponent = tontine.icon;
            return (
              <TouchableOpacity
                key={tontine.id}
                style={styles.tontineCard}
                onPress={() => navigation.navigate('TontineDetail', { tontineId: tontine.id, title: tontine.title })}
                activeOpacity={0.7}
              >
                <View style={styles.tontineTopRow}>
                  <View style={styles.tontineMeta}>
                    <View style={[styles.tontineIconWrapper, { backgroundColor: tontine.iconBg }]}>
                      <IconComponent size={20} color={tontine.iconColor} />
                    </View>
                    <View>
                      <Text style={[styles.tontineTitle, FONTS.bodyMd, { fontWeight: '600' }]}>{tontine.title}</Text>
                      <Text style={[styles.tontineSubtitle, FONTS.bodySm]}>{tontine.type}</Text>
                    </View>
                  </View>
                  <View style={styles.tontineAmounts}>
                    <Text style={[styles.tontineSaved, FONTS.bodyMd]}>
                      {tontine.saved.toLocaleString()} FCFA
                    </Text>
                    <Text style={[styles.tontineTarget, FONTS.labelMd]}>
                      / {tontine.target.toLocaleString()}
                    </Text>
                  </View>
                </View>

                {/* Progress Bar */}
                <View style={styles.progressBarBg}>
                  <View
                    style={[
                      styles.progressBarFill,
                      { width: `${tontine.progress * 100}%` }
                    ]}
                  />
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      {/* Bottom Navigation Bar */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItemActive}>
          <View style={styles.activePill}>
            <LayoutDashboard size={20} color={COLORS.onSecondaryContainer} />
            <Text style={[styles.navTextActive, FONTS.labelMd]}>Dashboard</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem} onPress={() => alert('Transfert')}>
          <ArrowLeftRight size={24} color={COLORS.onSurfaceVariant} />
          <Text style={[styles.navText, FONTS.labelMd]}>Transfer</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('Alert', { alertType: 'momo_security' })}>
          <CreditCard size={24} color={COLORS.onSurfaceVariant} />
          <Text style={[styles.navText, FONTS.labelMd]}>Cards</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('Support')}>
          <User size={24} color={COLORS.onSurfaceVariant} />
          <Text style={[styles.navText, FONTS.labelMd]}>Support</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.surfaceBright,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.containerPaddingMobile,
    paddingVertical: SPACING.base,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.surfaceContainer,
    backgroundColor: COLORS.surfaceBright,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  profileContainer: {
    position: 'relative',
    width: 40,
    height: 40,
  },
  avatarPlaceholder: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.primaryContainer,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: COLORS.onPrimaryContainer,
    fontWeight: '700',
    fontSize: 14,
  },
  flagBadge: {
    position: 'absolute',
    bottom: -4,
    right: -4,
    backgroundColor: COLORS.surfaceContainerLowest,
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.surfaceVariant,
  },
  flagText: {
    fontSize: 12,
  },
  brandText: {
    color: COLORS.primary,
    fontWeight: '700',
  },
  notifBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.surfaceContainerLow,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  notifBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.error,
  },
  scrollContent: {
    paddingHorizontal: SPACING.containerPaddingMobile,
    paddingTop: SPACING.stackLg,
    paddingBottom: 100,
  },
  balanceCard: {
    backgroundColor: COLORS.success,
    borderRadius: ROUNDED.xl,
    padding: SPACING.stackLg,
    position: 'overflow',
    overflow: 'hidden',
    shadowColor: COLORS.secondary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 15,
    elevation: 4,
  },
  balanceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  balanceLabel: {
    color: '#ffffff',
    opacity: 0.9,
  },
  balanceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  balanceAmount: {
    color: '#ffffff',
    fontWeight: '700',
  },
  balanceCurrency: {
    color: '#ffffff',
  },
  balanceDecorator1: {
    position: 'absolute',
    width: 128,
    height: 128,
    borderRadius: 64,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    top: -64,
    right: -32,
  },
  balanceDecorator2: {
    position: 'absolute',
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: 'rgba(0, 0, 0, 0.05)',
    bottom: -48,
    left: -16,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginTop: SPACING.stackLg,
    paddingHorizontal: 8,
  },
  actionItem: {
    alignItems: 'center',
    width: 80,
  },
  actionIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.surfaceContainerLowest,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    shadowColor: COLORS.onSurface,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  actionLabel: {
    textAlign: 'center',
    color: COLORS.onSurface,
    fontSize: 11,
    lineHeight: 14,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 32,
    marginBottom: SPACING.stackMd,
  },
  sectionTitle: {
    color: COLORS.onSurface,
    fontWeight: '600',
  },
  seeAllText: {
    color: COLORS.primary,
  },
  tontineList: {
    gap: SPACING.stackSm,
  },
  tontineCard: {
    backgroundColor: COLORS.surfaceBright,
    borderRadius: ROUNDED.xl,
    padding: SPACING.stackMd,
    borderWidth: 1,
    borderColor: COLORS.surfaceContainer,
  },
  tontineTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  tontineMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  tontineIconWrapper: {
    width: 40,
    height: 40,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tontineTitle: {
    color: COLORS.onSurface,
  },
  tontineSubtitle: {
    color: COLORS.onSurfaceVariant,
    fontSize: 12,
  },
  tontineAmounts: {
    alignItems: 'flex-end',
  },
  tontineSaved: {
    color: COLORS.onSurface,
    fontWeight: '700',
  },
  tontineTarget: {
    color: COLORS.onSurfaceVariant,
  },
  progressBarBg: {
    width: '100%',
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.surfaceContainerHighest,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: COLORS.success,
    borderRadius: 4,
  },
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 72,
    backgroundColor: COLORS.surfaceContainerLowest,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingBottom: Platform.OS === 'ios' ? 12 : 0,
    borderTopLeftRadius: ROUNDED.lg,
    borderTopRightRadius: ROUNDED.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 10,
  },
  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  navItemActive: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1.2,
  },
  activePill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.secondaryContainer,
    borderRadius: 9999,
    paddingHorizontal: 12,
    paddingVertical: 6,
    gap: 6,
  },
  navText: {
    color: COLORS.onSurfaceVariant,
    fontSize: 10,
    marginTop: 4,
  },
  navTextActive: {
    color: COLORS.onSecondaryContainer,
    fontSize: 11,
    fontWeight: '600',
  },
});
