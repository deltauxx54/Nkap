import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  StatusBar
} from 'react-native';
import { ChevronLeft, Search, ShieldCheck, Users, ArrowRight } from 'lucide-react-native';
import { COLORS, FONTS, ROUNDED, SPACING } from '../constants/theme';

export default function TontineMarketScreen({ navigation }) {
  const [search, setSearch] = useState('');

  const marketTontines = [
    {
      id: 'm1',
      title: 'Investissement Douala',
      organizer: 'Club Immo Cameroun',
      contribution: '100 000 FCFA',
      members: '12 / 20',
      cycle: 'Mensuel',
      trust: '98%',
    },
    {
      id: 'm2',
      title: 'Projet Achat Moto',
      organizer: 'Moto-Cam Logistique',
      contribution: '30 000 FCFA',
      members: '8 / 10',
      cycle: 'Mensuel',
      trust: '95%',
    },
    {
      id: 'm3',
      title: 'Commerce GIC Ouest',
      organizer: 'Assoc. Femmes Actives',
      contribution: '50 000 FCFA',
      members: '15 / 30',
      cycle: 'Hebdomadaire',
      trust: '92%',
    },
    {
      id: 'm4',
      title: 'Épargne Urgence Santé',
      organizer: 'Mutuelle Nkap',
      contribution: '10 000 FCFA',
      members: '45 / 100',
      cycle: 'Mensuel',
      trust: '99%',
    },
  ];

  const filteredTontines = marketTontines.filter((t) =>
    t.title.toLowerCase().includes(search.toLowerCase()) ||
    t.organizer.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.surfaceBright} />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <ChevronLeft size={24} color={COLORS.onSurface} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, FONTS.headlineSm]}>Marché des Tontines</Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Search Input */}
      <View style={styles.searchSection}>
        <View style={styles.searchWrapper}>
          <Search size={20} color={COLORS.outline} style={styles.searchIcon} />
          <TextInput
            style={[styles.searchInput, FONTS.bodySm]}
            placeholder="Rechercher une tontine..."
            placeholderTextColor={COLORS.outlineVariant}
            value={search}
            onChangeText={setSearch}
          />
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Text style={[styles.listTitle, FONTS.labelMd]}>TONTINES DISPONIBLES</Text>
        
        <View style={styles.listContainer}>
          {filteredTontines.map((tontine) => (
            <View key={tontine.id} style={styles.marketCard}>
              <View style={styles.cardHeader}>
                <View>
                  <Text style={[styles.cardTitle, FONTS.bodyMd, { fontWeight: '600' }]}>
                    {tontine.title}
                  </Text>
                  <Text style={[styles.cardOrganizer, FONTS.bodySm]}>par {tontine.organizer}</Text>
                </View>
                <View style={styles.trustBadge}>
                  <ShieldCheck size={14} color={COLORS.secondary} />
                  <Text style={[styles.trustText, FONTS.labelMd]}>{tontine.trust}</Text>
                </View>
              </View>

              <View style={styles.divider} />

              <View style={styles.cardDetails}>
                <View style={styles.detailItem}>
                  <Text style={[styles.detailLabel, FONTS.labelMd]}>CONTRIBUTION</Text>
                  <Text style={[styles.detailValue, FONTS.bodyMd, { color: COLORS.primary }]}>
                    {tontine.contribution}
                  </Text>
                </View>
                <View style={styles.detailItem}>
                  <Text style={[styles.detailLabel, FONTS.labelMd]}>MEMBRES</Text>
                  <View style={styles.detailRow}>
                    <Users size={14} color={COLORS.onSurfaceVariant} style={{ marginRight: 4 }} />
                    <Text style={[styles.detailValue, FONTS.bodyMd]}>{tontine.members}</Text>
                  </View>
                </View>
                <View style={styles.detailItem}>
                  <Text style={[styles.detailLabel, FONTS.labelMd]}>FRÉQUENCE</Text>
                  <Text style={[styles.detailValue, FONTS.bodyMd]}>{tontine.cycle}</Text>
                </View>
              </View>

              <TouchableOpacity
                style={styles.joinBtn}
                onPress={() => {
                  alert(`Demande d'adhésion envoyée pour "${tontine.title}" !`);
                  navigation.goBack();
                }}
              >
                <Text style={[styles.joinBtnText, FONTS.labelMd]}>Rejoindre le groupe</Text>
                <ArrowRight size={16} color="#ffffff" />
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </ScrollView>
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
  },
  searchSection: {
    paddingHorizontal: SPACING.containerPaddingMobile,
    paddingVertical: 12,
    backgroundColor: COLORS.surfaceBright,
  },
  searchWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.lightGrey,
    borderRadius: ROUNDED.xl,
    paddingHorizontal: 16,
    height: 48,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    color: COLORS.onSurface,
  },
  scrollContent: {
    paddingHorizontal: SPACING.containerPaddingMobile,
    paddingBottom: 40,
  },
  listTitle: {
    color: COLORS.outline,
    marginTop: 16,
    marginBottom: 12,
    letterSpacing: 1,
  },
  listContainer: {
    gap: 16,
  },
  marketCard: {
    backgroundColor: COLORS.surfaceContainerLowest,
    borderRadius: ROUNDED.xl,
    padding: SPACING.stackMd,
    borderWidth: 1,
    borderColor: COLORS.surfaceContainer,
    shadowColor: COLORS.onSurface,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.02,
    shadowRadius: 10,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  cardTitle: {
    color: COLORS.onSurface,
  },
  cardOrganizer: {
    color: COLORS.outline,
    marginTop: 2,
  },
  trustBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 108, 73, 0.1)',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    gap: 4,
  },
  trustText: {
    color: COLORS.secondary,
    fontWeight: '700',
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.surfaceContainer,
    marginVertical: 12,
  },
  cardDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  detailItem: {
    flex: 1,
  },
  detailLabel: {
    color: COLORS.outline,
    fontSize: 9,
    marginBottom: 4,
    letterSpacing: 0.5,
  },
  detailValue: {
    color: COLORS.onSurface,
    fontWeight: '600',
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  joinBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: ROUNDED.default,
    height: 44,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  joinBtnText: {
    color: '#ffffff',
    fontWeight: '700',
  },
});
