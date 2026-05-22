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
import { ChevronLeft, Camera, CheckCircle2 } from 'lucide-react-native';
import { COLORS, FONTS, ROUNDED, SPACING } from '../constants/theme';

export default function KycScreen({ navigation }) {
  const [docType, setDocType] = useState('CNI');
  const [docNumber, setDocNumber] = useState('');
  const [expiry, setExpiry] = useState('');

  const [isNumFocused, setIsNumFocused] = useState(false);
  const [isExpFocused, setIsExpFocused] = useState(false);

  const handleSubmit = () => {
    if (!docNumber || !expiry) {
      alert('Veuillez remplir tous les champs obligatoires.');
      return;
    }
    alert('Documents KYC soumis avec succès ! Notre équipe les examinera sous 24h.');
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
        <Text style={[styles.headerTitle, FONTS.headlineSm]}>Vérification KYC</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Text style={[styles.title, FONTS.headlineSm]}>Sécurité & Conformité</Text>
        <Text style={[styles.subtitle, FONTS.bodySm]}>
          Conformément à la réglementation de la COBAC, veuillez soumettre une pièce d'identité valide pour lever vos limites de transaction.
        </Text>

        {/* Type de Document */}
        <View style={styles.inputGroup}>
          <Text style={[styles.label, FONTS.labelMd]}>Type de pièce d'identité *</Text>
          <View style={styles.docTypeRow}>
            {['CNI', 'Passeport', 'Permis'].map((type) => (
              <TouchableOpacity
                key={type}
                style={[
                  styles.docTypeBtn,
                  docType === type ? styles.docTypeBtnActive : styles.docTypeBtnInactive
                ]}
                onPress={() => setDocType(type)}
              >
                <Text
                  style={[
                    styles.docTypeText,
                    FONTS.labelMd,
                    docType === type ? styles.docTypeTextActive : styles.docTypeTextInactive
                  ]}
                >
                  {type}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Numéro du document */}
        <View style={styles.inputGroup}>
          <Text style={[styles.label, FONTS.labelMd]}>Numéro de pièce d'identité *</Text>
          <View style={[styles.inputWrapper, isNumFocused && styles.inputWrapperFocused]}>
            <TextInput
              style={[styles.input, FONTS.bodyMd]}
              placeholder="Ex: 108392094"
              placeholderTextColor={COLORS.outlineVariant}
              value={docNumber}
              onChangeText={setDocNumber}
              onFocus={() => setIsNumFocused(true)}
              onBlur={() => setIsNumFocused(false)}
            />
          </View>
        </View>

        {/* Date d'expiration */}
        <View style={styles.inputGroup}>
          <Text style={[styles.label, FONTS.labelMd]}>Date d'expiration *</Text>
          <View style={[styles.inputWrapper, isExpFocused && styles.inputWrapperFocused]}>
            <TextInput
              style={[styles.input, FONTS.bodyMd]}
              placeholder="JJ / MM / AAAA"
              placeholderTextColor={COLORS.outlineVariant}
              value={expiry}
              onChangeText={setExpiry}
              onFocus={() => setIsExpFocused(true)}
              onBlur={() => setIsExpFocused(false)}
            />
          </View>
        </View>

        {/* Photo Upload Section */}
        <View style={styles.uploadSection}>
          <Text style={[styles.label, FONTS.labelMd]}>Photos du document *</Text>
          
          <View style={styles.uploadRow}>
            <TouchableOpacity style={styles.uploadBox} onPress={() => alert('Ouvrir caméra (Recto)')}>
              <Camera size={24} color={COLORS.primary} style={{ marginBottom: 8 }} />
              <Text style={[styles.uploadBoxTitle, FONTS.labelMd]}>Face avant (Recto)</Text>
              <Text style={[styles.uploadBoxDesc, FONTS.bodySm]}>Fichier PNG/JPG</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.uploadBox} onPress={() => alert('Ouvrir caméra (Verso)')}>
              <Camera size={24} color={COLORS.primary} style={{ marginBottom: 8 }} />
              <Text style={[styles.uploadBoxTitle, FONTS.labelMd]}>Face arrière (Verso)</Text>
              <Text style={[styles.uploadBoxDesc, FONTS.bodySm]}>Fichier PNG/JPG</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Submit button */}
        <TouchableOpacity
          style={styles.submitBtn}
          onPress={handleSubmit}
          activeOpacity={0.8}
        >
          <Text style={[styles.submitBtnText, FONTS.headlineSm]}>Soumettre mon dossier</Text>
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
  docTypeRow: {
    flexDirection: 'row',
    gap: 8,
  },
  docTypeBtn: {
    flex: 1,
    height: 48,
    borderRadius: ROUNDED.default,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
  },
  docTypeBtnActive: {
    backgroundColor: COLORS.secondaryContainer,
    borderColor: COLORS.secondaryContainer,
  },
  docTypeBtnInactive: {
    backgroundColor: COLORS.lightGrey,
    borderColor: 'transparent',
  },
  docTypeText: {
    fontWeight: '700',
  },
  docTypeTextActive: {
    color: COLORS.onSecondaryContainer,
  },
  docTypeTextInactive: {
    color: COLORS.outline,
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
  uploadSection: {
    marginBottom: 32,
  },
  uploadRow: {
    flexDirection: 'row',
    gap: 12,
  },
  uploadBox: {
    flex: 1,
    height: 120,
    borderWidth: 2,
    borderColor: COLORS.surfaceContainer,
    borderStyle: 'dashed',
    borderRadius: ROUNDED.xl,
    backgroundColor: COLORS.surfaceContainerLow,
    justifyContent: 'center',
    alignItems: 'center',
  },
  uploadBoxTitle: {
    color: COLORS.onSurface,
    fontWeight: '600',
  },
  uploadBoxDesc: {
    color: COLORS.outline,
    fontSize: 10,
    marginTop: 2,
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
