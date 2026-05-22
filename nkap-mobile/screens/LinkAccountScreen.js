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
import { ChevronLeft, Landmark, Smartphone, Lock } from 'lucide-react-native';
import { COLORS, FONTS, ROUNDED, SPACING } from '../constants/theme';

export default function LinkAccountScreen({ navigation }) {
  const [operator, setOperator] = useState('MTN');
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');

  const [isPhoneFocused, setIsPhoneFocused] = useState(false);
  const [isNameFocused, setIsNameFocused] = useState(false);

  const handleLink = () => {
    if (!phone || !name) {
      alert('Veuillez remplir tous les champs obligatoires.');
      return;
    }
    alert(`Compte ${operator} Money lié avec succès !`);
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.surfaceBright} />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <ChevronLeft size={24} color={COLORS.onSurface} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, FONTS.headlineSm]}>Lier un compte</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Text style={[styles.title, FONTS.headlineSm]}>Comptes Financiers</Text>
        <Text style={[styles.subtitle, FONTS.bodySm]}>
          Connectez votre portefeuille Mobile Money ou votre compte bancaire pour automatiser vos cotisations de tontine.
        </Text>

        {/* Sélection Opérateur */}
        <View style={styles.inputGroup}>
          <Text style={[styles.label, FONTS.labelMd]}>Sélectionnez l'opérateur *</Text>
          <View style={styles.operatorRow}>
            <TouchableOpacity
              style={[
                styles.opCard,
                operator === 'MTN' ? styles.opCardActiveMTN : styles.opCardInactive
              ]}
              onPress={() => setOperator('MTN')}
            >
              <Text style={[styles.opText, { color: operator === 'MTN' ? '#E1B000' : COLORS.outline, fontWeight: '700' }]}>
                MTN MoMo
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.opCard,
                operator === 'Orange' ? styles.opCardActiveOrange : styles.opCardInactive
              ]}
              onPress={() => setOperator('Orange')}
            >
              <Text style={[styles.opText, { color: operator === 'Orange' ? '#F16E00' : COLORS.outline, fontWeight: '700' }]}>
                Orange Money
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Numéro Momo */}
        <View style={styles.inputGroup}>
          <Text style={[styles.label, FONTS.labelMd]}>Numéro de téléphone associé *</Text>
          <View style={[styles.inputWrapper, isPhoneFocused && styles.inputWrapperFocused]}>
            <Smartphone size={20} color={COLORS.outline} style={styles.inputIcon} />
            <TextInput
              style={[styles.input, FONTS.bodyMd]}
              placeholder="6xx xx xx xx"
              placeholderTextColor={COLORS.outlineVariant}
              keyboardType="phone-pad"
              value={phone}
              onChangeText={setPhone}
              onFocus={() => setIsPhoneFocused(true)}
              onBlur={() => setIsPhoneFocused(false)}
            />
          </View>
        </View>

        {/* Nom du Titulaire */}
        <View style={styles.inputGroup}>
          <Text style={[styles.label, FONTS.labelMd]}>Nom complet du titulaire *</Text>
          <View style={[styles.inputWrapper, isNameFocused && styles.inputWrapperFocused]}>
            <TextInput
              style={[styles.input, FONTS.bodyMd]}
              placeholder="Ex: John Doe"
              placeholderTextColor={COLORS.outlineVariant}
              value={name}
              onChangeText={setName}
              onFocus={() => setIsNameFocused(true)}
              onBlur={() => setIsNameFocused(false)}
            />
          </View>
        </View>

        {/* Secure Note */}
        <View style={styles.secureCard}>
          <Lock size={18} color={COLORS.secondary} />
          <Text style={[styles.secureText, FONTS.bodySm]}>
            Vos données financières sont chiffrées de bout en bout et protégées selon les normes de sécurité bancaire PCI-DSS.
          </Text>
        </View>

        {/* Submit */}
        <TouchableOpacity
          style={styles.submitBtn}
          onPress={handleLink}
          activeOpacity={0.8}
        >
          <Text style={[styles.submitBtnText, FONTS.headlineSm]}>Lier le portefeuille</Text>
        </TouchableOpacity>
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
  scrollContent: {
    paddingHorizontal: SPACING.containerPaddingMobile,
    paddingTop: SPACING.stackLg,
    paddingBottom: 40,
  },
  title: {
    color: COLORS.onSurface,
    fontWeight: '700',
    marginBottom: 8,
  },
  subtitle: {
    color: COLORS.outline,
    lineHeight: 20,
    marginBottom: 32,
  },
  inputGroup: {
    marginBottom: SPACING.stackLg,
  },
  label: {
    color: COLORS.outline,
    marginBottom: SPACING.stackSm,
    paddingHorizontal: 4,
  },
  operatorRow: {
    flexDirection: 'row',
    gap: 12,
  },
  opCard: {
    flex: 1,
    height: 72,
    borderRadius: ROUNDED.xl,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    backgroundColor: COLORS.lightGrey,
  },
  opCardActiveMTN: {
    backgroundColor: 'rgba(255, 235, 59, 0.08)',
    borderColor: '#E1B000',
  },
  opCardActiveOrange: {
    backgroundColor: 'rgba(255, 110, 0, 0.08)',
    borderColor: '#F16E00',
  },
  opCardInactive: {
    borderColor: 'transparent',
  },
  opText: {
    fontSize: 14,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.lightGrey,
    borderRadius: ROUNDED.xl,
    paddingHorizontal: 16,
    height: 56,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  inputWrapperFocused: {
    backgroundColor: COLORS.surfaceContainerLowest,
    borderColor: COLORS.primary,
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    color: COLORS.onSurface,
    height: '100%',
  },
  secureCard: {
    flexDirection: 'row',
    backgroundColor: 'rgba(0, 108, 73, 0.05)',
    borderRadius: ROUNDED.xl,
    padding: 16,
    gap: 12,
    marginBottom: 32,
    alignItems: 'center',
  },
  secureText: {
    flex: 1,
    color: COLORS.onSurfaceVariant,
    lineHeight: 18,
  },
  submitBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: ROUNDED.xl,
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 3,
  },
  submitBtnText: {
    color: '#ffffff',
  },
});
