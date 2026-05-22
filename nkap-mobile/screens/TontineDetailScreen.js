import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar
} from 'react-native';
import { ChevronLeft, MessageSquare, TrendingUp, DollarSign, Calendar, Check, AlertCircle } from 'lucide-react-native';
import { COLORS, FONTS, ROUNDED, SPACING } from '../constants/theme';

export default function TontineDetailScreen({ route, navigation }) {
  const { title } = route.params || { title: 'Détails du Groupe' };

  const members = [
    { id: '1', name: 'Alice Ngo', status: 'payé', amount: '50 000 FCFA', date: 'Hier' },
    { id: '2', name: 'Paul Kamga', status: 'payé', amount: '50 000 FCFA', date: 'Il y a 2 jours' },
    { id: '3', name: 'Jean-Pierre', status: 'retard', amount: '50 000 FCFA', date: 'Dû le 15 Mai' },
    { id: '4', name: 'Marie Sona', status: 'payé', amount: '50 000 FCFA', date: 'Il y a 4 jours' },
    { id: '5', name: 'Vous', status: 'payé', amount: '50 000 FCFA', date: 'Il y a 3 jours' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.surfaceBright} />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <ChevronLeft size={24} color={COLORS.onSurface} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, FONTS.headlineSm]} numberOfLines={1}>{title}</Text>
        <TouchableOpacity
          style={styles.chatBtn}
          onPress={() => navigation.navigate('Chat', { title: title })}
        >
          <MessageSquare size={22} color={COLORS.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Info Card */}
        <View style={styles.infoCard}>
          <View style={styles.infoCardTop}>
            <Text style={[styles.infoLabel, FONTS.labelMd]}>Cagnotte Actuelle</Text>
            <View style={styles.badge}>
              <Text style={[styles.badgeText, FONTS.labelMd]}>En Cours</Text>
            </View>
          </View>
          <Text style={[styles.infoAmount, FONTS.displayLg]}>450 000 FCFA</Text>
          <Text style={[styles.infoTarget, FONTS.bodySm]}>Objectif global: 1 000 000 FCFA</Text>

          <View style={styles.progressBarBg}>
            <View style={[styles.progressBarFill, { width: '45%' }]} />
          </View>
        </View>

        {/* Stats Row */}
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <TrendingUp size={20} color={COLORS.primary} />
            <Text style={[styles.statValue, FONTS.bodyMd]}>50 000 FCFA</Text>
            <Text style={[styles.statLabel, FONTS.labelMd]}>Par membre / mois</Text>
          </View>
          <View style={styles.statBox}>
            <Calendar size={20} color={COLORS.secondary} />
            <Text style={[styles.statValue, FONTS.bodyMd]}>30 Juin 2024</Text>
            <Text style={[styles.statLabel, FONTS.labelMd]}>Prochain tirage</Text>
          </View>
        </View>

        {/* Members List */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, FONTS.headlineSm]}>Membres & Cotisations</Text>
          <Text style={[styles.memberCount, FONTS.labelMd]}>5 membres</Text>
        </View>

        <View style={styles.memberList}>
          {members.map((member) => (
            <View key={member.id} style={styles.memberRow}>
              <View style={styles.memberLeft}>
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>{member.name.substring(0, 2)}</Text>
                </View>
                <View>
                  <Text style={[styles.memberName, FONTS.bodyMd, { fontWeight: '600' }]}>{member.name}</Text>
                  <Text style={[styles.memberDate, FONTS.bodySm]}>{member.date}</Text>
                </View>
              </View>

              <View style={styles.memberRight}>
                <Text style={[styles.memberAmount, FONTS.bodyMd]}>{member.amount}</Text>
                {member.status === 'payé' ? (
                  <View style={styles.paidBadge}>
                    <Check size={12} color={COLORS.success} />
                    <Text style={[styles.paidText, FONTS.labelMd]}>Payé</Text>
                  </View>
                ) : (
                  <TouchableOpacity
                    style={styles.alertBadge}
                    onPress={() => navigation.navigate('Alert', { alertType: 'payment_delay' })}
                  >
                    <AlertCircle size={12} color={COLORS.error} />
                    <Text style={[styles.alertText, FONTS.labelMd]}>En retard</Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Contribute Button */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.contributeBtn}
          onPress={() => alert('Cotisation de 50 000 FCFA effectuée !')}
        >
          <Text style={[styles.contributeText, FONTS.headlineSm]}>Contribuer ce mois (50K)</Text>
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
  backBtn: {
    padding: 8,
  },
  headerTitle: {
    color: COLORS.onSurface,
    fontWeight: '700',
    flex: 1,
    textAlign: 'center',
    marginHorizontal: 16,
  },
  chatBtn: {
    padding: 8,
    backgroundColor: COLORS.surfaceContainerLow,
    borderRadius: 20,
  },
  scrollContent: {
    paddingHorizontal: SPACING.containerPaddingMobile,
    paddingTop: SPACING.stackLg,
    paddingBottom: 100,
  },
  infoCard: {
    backgroundColor: COLORS.surfaceContainerLowest,
    borderWidth: 1,
    borderColor: COLORS.surfaceContainer,
    borderRadius: ROUNDED.xl,
    padding: SPACING.stackMd,
    shadowColor: COLORS.onSurface,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 10,
    elevation: 2,
  },
  infoCardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  infoLabel: {
    color: COLORS.outline,
  },
  badge: {
    backgroundColor: 'rgba(6, 182, 212, 0.1)',
    borderRadius: 20,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  badgeText: {
    color: COLORS.primaryContainer,
    fontWeight: '600',
  },
  infoAmount: {
    color: COLORS.onSurface,
    fontWeight: '700',
    marginBottom: 4,
  },
  infoTarget: {
    color: COLORS.onSurfaceVariant,
    marginBottom: 16,
  },
  progressBarBg: {
    width: '100%',
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.surfaceContainerHighest,
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: COLORS.primary,
    borderRadius: 3,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 16,
  },
  statBox: {
    flex: 1,
    backgroundColor: COLORS.surfaceContainerLow,
    borderRadius: ROUNDED.default,
    padding: 12,
    alignItems: 'center',
    gap: 4,
  },
  statValue: {
    color: COLORS.onSurface,
    fontWeight: '700',
  },
  statLabel: {
    color: COLORS.outline,
    fontSize: 10,
    textAlign: 'center',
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
  memberCount: {
    color: COLORS.outline,
  },
  memberList: {
    gap: SPACING.stackSm,
  },
  memberRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.surfaceContainer,
  },
  memberLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.surfaceContainer,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: COLORS.primary,
    fontWeight: '700',
    fontSize: 12,
  },
  memberName: {
    color: COLORS.onSurface,
  },
  memberDate: {
    color: COLORS.outline,
    fontSize: 12,
  },
  memberRight: {
    alignItems: 'flex-end',
    gap: 4,
  },
  memberAmount: {
    color: COLORS.onSurface,
    fontWeight: '600',
  },
  paidBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 2,
    gap: 4,
  },
  paidText: {
    color: COLORS.success,
    fontSize: 10,
  },
  alertBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(186, 26, 26, 0.1)',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 2,
    gap: 4,
  },
  alertText: {
    color: COLORS.error,
    fontSize: 10,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: COLORS.surfaceBright,
    paddingHorizontal: SPACING.containerPaddingMobile,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: COLORS.surfaceContainer,
  },
  contributeBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: ROUNDED.xl,
    height: 54,
    justifyContent: 'center',
    alignItems: 'center',
  },
  contributeText: {
    color: '#ffffff',
  },
});
