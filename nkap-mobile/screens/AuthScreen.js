import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar
} from 'react-native';
import { Smartphone, Lock, Eye, EyeOff, Fingerprint } from 'lucide-react-native';
import { COLORS, FONTS, ROUNDED, SPACING } from '../constants/theme';

export default function AuthScreen({ navigation }) {
  const [phone, setPhone] = useState('');
  const [pin, setPin] = useState('');
  const [showPin, setShowPin] = useState(false);
  const [isPhoneFocused, setIsPhoneFocused] = useState(false);
  const [isPinFocused, setIsPinFocused] = useState(false);

  const handleLogin = () => {
    // Navigate to Dashboard
    navigation.navigate('Dashboard');
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.surfaceBright} />
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Logo Section */}
        <View style={styles.logoSection}>
          <View style={styles.logoCircle}>
            <Text style={styles.logoText}>₦</Text>
          </View>
          <Text style={[styles.title, FONTS.headlineMd]}>Bienvenue sur Nkap</Text>
          <Text style={[styles.subtitle, FONTS.bodySm]}>
            Gérez vos finances avec simplicité et sécurité.
          </Text>
        </View>

        {/* Auth Form */}
        <View style={styles.form}>
          {/* Phone Field */}
          <View style={styles.inputGroup}>
            <Text style={[styles.label, FONTS.labelMd]}>Numéro de téléphone</Text>
            <View
              style={[
                styles.inputWrapper,
                isPhoneFocused && styles.inputWrapperFocused
              ]}
            >
              <Smartphone size={20} color={COLORS.outline} style={styles.inputIcon} />
              <TextInput
                style={[styles.input, FONTS.bodyMd]}
                placeholder="06 00 00 00 00"
                placeholderTextColor={COLORS.outlineVariant}
                keyboardType="phone-pad"
                value={phone}
                onChangeText={setPhone}
                onFocus={() => setIsPhoneFocused(true)}
                onBlur={() => setIsPhoneFocused(false)}
                autoComplete="tel"
              />
            </View>
          </View>

          {/* PIN Field */}
          <View style={styles.inputGroup}>
            <View style={styles.labelRow}>
              <Text style={[styles.label, FONTS.labelMd]}>Code PIN</Text>
              <TouchableOpacity onPress={() => alert('PIN oublié ?')}>
                <Text style={[styles.forgotLink, FONTS.labelMd]}>Oublié ?</Text>
              </TouchableOpacity>
            </View>
            <View
              style={[
                styles.inputWrapper,
                isPinFocused && styles.inputWrapperFocused
              ]}
            >
              <Lock size={20} color={COLORS.outline} style={styles.inputIcon} />
              <TextInput
                style={[styles.input, FONTS.bodyMd, styles.pinInput]}
                placeholder="••••"
                placeholderTextColor={COLORS.outlineVariant}
                secureTextEntry={!showPin}
                keyboardType="number-pad"
                maxLength={4}
                value={pin}
                onChangeText={setPin}
                onFocus={() => setIsPinFocused(true)}
                onBlur={() => setIsPinFocused(false)}
                autoComplete="password"
              />
              <TouchableOpacity onPress={() => setShowPin(!showPin)} style={styles.eyeBtn}>
                {showPin ? (
                  <EyeOff size={20} color={COLORS.outline} />
                ) : (
                  <Eye size={20} color={COLORS.outline} />
                )}
              </TouchableOpacity>
            </View>
          </View>

          {/* Action Button */}
          <TouchableOpacity
            style={styles.loginBtn}
            onPress={handleLogin}
            activeOpacity={0.8}
          >
            <Text style={[styles.loginBtnText, FONTS.headlineSm]}>Se connecter</Text>
          </TouchableOpacity>
        </View>

        {/* Footer Call to Action */}
        <View style={styles.footer}>
          <Text style={[styles.footerText, FONTS.bodySm]}>
            Nouveau sur Nkap ?
            <Text style={styles.signUpLink} onPress={() => alert('Créer un compte')}> Créer un compte</Text>
          </Text>
        </View>

        {/* Biometric Hint */}
        <TouchableOpacity style={styles.biometrics} activeOpacity={0.6}>
          <Fingerprint size={42} color={COLORS.onSurface} style={styles.bioIcon} />
          <Text style={[styles.bioText, FONTS.labelMd]}>Utiliser l'empreinte</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.surfaceBright,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: SPACING.containerPaddingMobile,
    paddingTop: 40,
    paddingBottom: 20,
  },
  logoSection: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logoCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: COLORS.surfaceContainer,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: COLORS.onSurface,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  logoText: {
    fontSize: 48,
    fontWeight: '800',
    color: COLORS.primary,
  },
  title: {
    color: COLORS.onSurface,
    textAlign: 'center',
  },
  subtitle: {
    color: COLORS.outline,
    marginTop: 8,
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  form: {
    width: '100%',
  },
  inputGroup: {
    marginBottom: SPACING.stackLg,
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    color: COLORS.outline,
    marginBottom: SPACING.stackSm,
    paddingHorizontal: 4,
  },
  forgotLink: {
    color: COLORS.tertiary,
    marginBottom: SPACING.stackSm,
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
    borderColor: COLORS.tertiary,
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    color: COLORS.onSurface,
    height: '100%',
  },
  pinInput: {
    letterSpacing: 8,
  },
  eyeBtn: {
    padding: 8,
  },
  loginBtn: {
    backgroundColor: COLORS.secondaryContainer,
    borderRadius: ROUNDED.xl,
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
    shadowColor: COLORS.secondary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 3,
  },
  loginBtnText: {
    color: COLORS.onSecondaryContainer,
  },
  footer: {
    marginTop: 24,
    alignItems: 'center',
    marginBottom: 40,
  },
  footerText: {
    color: COLORS.outline,
  },
  signUpLink: {
    color: COLORS.tertiary,
    fontWeight: '700',
  },
  biometrics: {
    alignItems: 'center',
    opacity: 0.5,
    marginTop: 'auto',
    marginBottom: 20,
  },
  bioIcon: {
    marginBottom: 8,
  },
  bioText: {
    color: COLORS.onSurface,
  },
});
