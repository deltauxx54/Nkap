import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  SafeAreaView,
  StatusBar
} from 'react-native';
import { ChevronLeft, AlertTriangle, ShieldAlert, CreditCard, ArrowRight, MessageSquare } from 'lucide-react-native';
import { COLORS, FONTS, ROUNDED, SPACING } from '../constants/theme';

export default function AlertScreen({ route, navigation }) {
  const { alertType } = route.params || { alertType: 'payment_delay' };

  const isPaymentDelay = alertType === 'payment_delay';

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.surfaceBright} />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <ChevronLeft size={24} color={COLORS.onSurface} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, FONTS.headlineSm]}>Alerte Système</Text>
        <View style={{ width: 40 }} />
      </View>

      <View style={styles.content}>
        {/* Icon Card */}
        <View style={[styles.iconCard, isPaymentDelay ? styles.iconCardWarning : styles.iconCardError]}>
          {isPaymentDelay ? (
            <AlertTriangle size={48} color={COLORS.tertiary} />
          ) : (
            <ShieldAlert size={48} color={COLORS.error} />
          )}
        </View>

        {/* Title */}
        <Text style={[styles.title, FONTS.headlineMd]}>
          {isPaymentDelay ? 'Retard de Paiement détecté' : 'Sécurité : Alerte de non-correspondance'}
        </Text>

        {/* Message */}
        <Text style={[styles.message, FONTS.bodyMd]}>
          {isPaymentDelay
            ? "Attention, votre cotisation de 50 000 FCFA pour la tontine 'Voyage 2024' est en retard depuis plus de 5 jours. Des pénalités de retard de 2 500 FCFA ont été appliquées conformément au règlement intérieur du groupe."
            : "Lors de la liaison de votre compte Mobile Money, nous avons constaté que le nom enregistré chez l'opérateur ne correspond pas au nom fourni lors de votre vérification KYC Nkap.\n\nPar mesure de sécurité contre les fraudes et le blanchiment d'argent, cette liaison a été suspendue."}
        </Text>

        {/* Details Card */}
        <View style={styles.detailsCard}>
          <View style={styles.detailsRow}>
            <Text style={[styles.detailLabel, FONTS.labelMd]}>TONTINE CONCERNÉE</Text>
            <Text style={[styles.detailValue, FONTS.bodySm]}>
              {isPaymentDelay ? 'Voyage 2024' : 'MTN Mobile Money'}
            </Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.detailsRow}>
            <Text style={[styles.detailLabel, FONTS.labelMd]}>
              {isPaymentDelay ? 'MONTANT REQUIS' : 'STATUT DU LIEN'}
            </Text>
            <Text style={[styles.detailValue, FONTS.bodySm, { color: isPaymentDelay ? COLORS.tertiary : COLORS.error, fontWeight: '700' }]}>
              {isPaymentDelay ? '52 500 FCFA' : 'Bloqué / Action Requise'}
            </Text>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actions}>
          {isPaymentDelay ? (
            <TouchableOpacity
              style={styles.primaryBtn}
              onPress={() => {
                alert('Paiement de 52 500 FCFA effectué !');
                navigation.goBack();
              }}
            >
              <Text style={[styles.primaryBtnText, FONTS.headlineSm]}>Payer maintenant</Text>
              <CreditCard size={20} color="#ffffff" />
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={styles.primaryBtn}
              onPress={() => navigation.navigate('Kyc')}
            >
              <Text style={[styles.primaryBtnText, FONTS.headlineSm]}>Vérifier mon identité (KYC)</Text>
              <ArrowRight size={20} color="#ffffff" />
            </TouchableOpacity>
          )}

          <TouchableOpacity
            style={styles.secondaryBtn}
            onPress={() => navigation.navigate('Support')}
          >
            <Text style={[styles.secondaryBtnText, FONTS.headlineSm]}>Contacter le support client</Text>
            <MessageSquare size={20} color={COLORS.primary} />
          </TouchableOpacity>
        </View>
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
  },
  content: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: SPACING.containerPaddingMobile,
    paddingTop: 40,
  },
  iconCard: {
    width: 96,
    height: 96,
    borderRadius: 48,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  iconCardWarning: {
    backgroundColor: 'rgba(180, 19, 109, 0.1)',
  },
  iconCardError: {
    backgroundColor: 'rgba(186, 26, 26, 0.1)',
  },
  title: {
    color: COLORS.onSurface,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 16,
  },
  message: {
    color: COLORS.onSurfaceVariant,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 32,
    paddingHorizontal: 8,
  },
  detailsCard: {
    width: '100%',
    backgroundColor: COLORS.surfaceContainerLow,
    borderRadius: ROUNDED.xl,
    padding: 16,
    marginBottom: 40,
    borderWidth: 1,
    borderColor: COLORS.surfaceContainer,
  },
  detailsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  detailLabel: {
    color: COLORS.outline,
  },
  detailValue: {
    color: COLORS.onSurface,
    fontWeight: '600',
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.surfaceContainer,
    marginVertical: 12,
  },
  actions: {
    width: '100%',
    gap: 12,
  },
  primaryBtn: {
    width: '100%',
    height: 56,
    backgroundColor: COLORS.primary,
    borderRadius: ROUNDED.xl,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
  },
  primaryBtnText: {
    color: '#ffffff',
  },
  secondaryBtn: {
    width: '100%',
    height: 56,
    backgroundColor: COLORS.surfaceContainerLowest,
    borderRadius: ROUNDED.xl,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  secondaryBtnText: {
    color: COLORS.primary,
  },
});
