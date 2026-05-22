import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  StatusBar
} from 'react-native';
import { ChevronLeft } from 'lucide-react-native';
import { COLORS, FONTS, ROUNDED, SPACING } from '../constants/theme';

export default function CreateTontineScreen({ navigation }) {
  const [name, setName] = useState('');
  const [target, setTarget] = useState('');
  const [contribution, setContribution] = useState('');
  const [members, setMembers] = useState('');
  const [frequency, setFrequency] = useState('Mensuel');

  const [isNameFocused, setIsNameFocused] = useState(false);
  const [isTargetFocused, setIsTargetFocused] = useState(false);
  const [isContributionFocused, setIsContributionFocused] = useState(false);
  const [isMembersFocused, setIsMembersFocused] = useState(false);

  const handleSubmit = () => {
    if (!name || !target || !contribution) {
      alert('Veuillez remplir tous les champs obligatoires.');
      return;
    }
    alert('Tontine créée avec succès (Étape 1 validée) !');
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
        <View style={styles.headerInfo}>
          <Text style={[styles.headerTitle, FONTS.headlineSm]}>Créer une tontine</Text>
          <Text style={[styles.headerSubtitle, FONTS.labelMd]}>Étape 1 sur 3</Text>
        </View>
        <View style={{ width: 40 }} />
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {/* Nom de la Tontine */}
          <View style={styles.inputGroup}>
            <Text style={[styles.label, FONTS.labelMd]}>Nom de la tontine *</Text>
            <View style={[styles.inputWrapper, isNameFocused && styles.inputWrapperFocused]}>
              <TextInput
                style={[styles.input, FONTS.bodyMd]}
                placeholder="Ex: Voyage Famille, Achat Terrain"
                placeholderTextColor={COLORS.outlineVariant}
                value={name}
                onChangeText={setName}
                onFocus={() => setIsNameFocused(true)}
                onBlur={() => setIsNameFocused(false)}
              />
            </View>
          </View>

          {/* Fréquence de cotisation */}
          <View style={styles.inputGroup}>
            <Text style={[styles.label, FONTS.labelMd]}>Fréquence de cotisation *</Text>
            <View style={styles.freqRow}>
              {['Hebdomadaire', 'Mensuel', 'Trimestriel'].map((freq) => (
                <TouchableOpacity
                  key={freq}
                  style={[
                    styles.freqItem,
                    frequency === freq ? styles.freqItemActive : styles.freqItemInactive
                  ]}
                  onPress={() => setFrequency(freq)}
                  activeOpacity={0.8}
                >
                  <Text
                    style={[
                      styles.freqText,
                      FONTS.labelMd,
                      frequency === freq ? styles.freqTextActive : styles.freqTextInactive
                    ]}
                  >
                    {freq}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Montant Cible de la Cagnotte */}
          <View style={styles.inputGroup}>
            <Text style={[styles.label, FONTS.labelMd]}>Montant cible global (FCFA) *</Text>
            <View style={[styles.inputWrapper, isTargetFocused && styles.inputWrapperFocused]}>
              <TextInput
                style={[styles.input, FONTS.bodyMd]}
                placeholder="Ex: 1 000 000"
                placeholderTextColor={COLORS.outlineVariant}
                keyboardType="numeric"
                value={target}
                onChangeText={setTarget}
                onFocus={() => setIsTargetFocused(true)}
                onBlur={() => setIsTargetFocused(false)}
              />
            </View>
          </View>

          {/* Montant de la cotisation individuelle */}
          <View style={styles.inputGroup}>
            <Text style={[styles.label, FONTS.labelMd]}>Montant de cotisation individuelle (FCFA) *</Text>
            <View style={[styles.inputWrapper, isContributionFocused && styles.inputWrapperFocused]}>
              <TextInput
                style={[styles.input, FONTS.bodyMd]}
                placeholder="Ex: 50 000"
                placeholderTextColor={COLORS.outlineVariant}
                keyboardType="numeric"
                value={contribution}
                onChangeText={setContribution}
                onFocus={() => setIsContributionFocused(true)}
                onBlur={() => setIsContributionFocused(false)}
              />
            </View>
          </View>

          {/* Nombre maximum de membres */}
          <View style={styles.inputGroup}>
            <Text style={[styles.label, FONTS.labelMd]}>Nombre maximum de membres</Text>
            <View style={[styles.inputWrapper, isMembersFocused && styles.inputWrapperFocused]}>
              <TextInput
                style={[styles.input, FONTS.bodyMd]}
                placeholder="Ex: 10"
                placeholderTextColor={COLORS.outlineVariant}
                keyboardType="numeric"
                value={members}
                onChangeText={setMembers}
                onFocus={() => setIsMembersFocused(true)}
                onBlur={() => setIsMembersFocused(false)}
              />
            </View>
          </View>

          {/* Action button */}
          <TouchableOpacity
            style={styles.submitBtn}
            onPress={handleSubmit}
            activeOpacity={0.8}
          >
            <Text style={[styles.submitBtnText, FONTS.headlineSm]}>Créer la tontine</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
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
  headerInfo: {
    flex: 1,
    marginLeft: 8,
  },
  headerTitle: {
    color: COLORS.onSurface,
    fontWeight: '700',
  },
  headerSubtitle: {
    color: COLORS.outline,
  },
  scrollContent: {
    paddingHorizontal: SPACING.containerPaddingMobile,
    paddingTop: SPACING.stackLg,
    paddingBottom: 40,
  },
  inputGroup: {
    marginBottom: SPACING.stackLg,
  },
  label: {
    color: COLORS.outline,
    marginBottom: SPACING.stackSm,
    paddingHorizontal: 4,
  },
  inputWrapper: {
    backgroundColor: COLORS.lightGrey,
    borderRadius: ROUNDED.xl,
    paddingHorizontal: 16,
    height: 56,
    borderWidth: 2,
    borderColor: 'transparent',
    justifyContent: 'center',
  },
  inputWrapperFocused: {
    backgroundColor: COLORS.surfaceContainerLowest,
    borderColor: COLORS.primary,
  },
  input: {
    color: COLORS.onSurface,
    width: '100%',
  },
  freqRow: {
    flexDirection: 'row',
    gap: 8,
  },
  freqItem: {
    flex: 1,
    height: 48,
    borderRadius: ROUNDED.default,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
  },
  freqItemActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  freqItemInactive: {
    backgroundColor: COLORS.lightGrey,
    borderColor: 'transparent',
  },
  freqText: {
    fontWeight: '700',
  },
  freqTextActive: {
    color: '#ffffff',
  },
  freqTextInactive: {
    color: COLORS.outline,
  },
  submitBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: ROUNDED.xl,
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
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
