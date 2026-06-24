import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Pressable, KeyboardAvoidingView, Platform, ScrollView, StatusBar } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useDispatch } from 'react-redux';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { signupUser, skipAuthentication } from '../redux/slices/authSlice';
import { COLORS } from '../utils/constants';

export default function RegisterScreen({ navigation }) {
  const dispatch = useDispatch();
  const themeColors = COLORS.dark; // Force premium dark theme for registration screen
  const insets = useSafeAreaInsets();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});

  // Input focus states for premium glowing borders
  const [isNameFocused, setIsNameFocused] = useState(false);
  const [isEmailFocused, setIsEmailFocused] = useState(false);
  const [isPasswordFocused, setIsPasswordFocused] = useState(false);

  const validate = () => {
    let valid = true;
    let localErrors = {};

    if (!name) {
      localErrors.name = 'Name is required';
      valid = false;
    }

    if (!email) {
      localErrors.email = 'Email is required';
      valid = false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      localErrors.email = 'Email is invalid';
      valid = false;
    }

    if (!password) {
      localErrors.password = 'Password is required';
      valid = false;
    } else if (password.length < 6) {
      localErrors.password = 'Password must be at least 6 characters';
      valid = false;
    }

    setErrors(localErrors);
    return valid;
  };

  const handleSignup = () => {
    if (validate()) {
      dispatch(signupUser({ email, password, name }));
    }
  };

  const handleSkip = () => {
    dispatch(skipAuthentication());
  };

  return (
    <KeyboardAvoidingView
      behavior="padding"
      style={styles.container}
    >
      <StatusBar barStyle="light-content" backgroundColor="#05030A" />

      {/* Dark Immersive Background */}
      <LinearGradient
        colors={['#05030A', '#0F0B20', '#05030A']}
        style={StyleSheet.absoluteFillObject}
      />

      <ScrollView 
        contentContainerStyle={[
          styles.scrollContainer,
          { 
            paddingTop: insets.top > 0 ? insets.top + 20 : 40,
            paddingBottom: insets.bottom > 0 ? insets.bottom + 20 : 40
          }
        ]} 
        keyboardShouldPersistTaps="handled"
      >
        {/* Skip Button - Sleek Frosted Pill */}
        <Pressable onPress={handleSkip} style={[styles.skipContainer, { top: insets.top > 0 ? insets.top + 10 : 34 }]}>
          <Text style={styles.skipText}>Skip</Text>
        </Pressable>

        {/* Brand/Logo Section */}
        <View style={styles.titleSection}>
          <Text style={styles.brandText}>MOVIQUE</Text>
          <Text style={styles.welcomeText}>JOIN THE CINEMA</Text>
        </View>

        {/* Frosted Glass Card */}
        <View style={styles.card}>
          <Text style={styles.headerText}>Sign Up</Text>

          {/* Full Name Input */}
          <View style={styles.inputWrapper}>
            <Text style={styles.inputLabel}>FULL NAME</Text>
            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="e.g. Alex Carter"
              placeholderTextColor="#6B7280"
              onFocus={() => setIsNameFocused(true)}
              onBlur={() => setIsNameFocused(false)}
              style={[
                styles.input,
                {
                  borderColor: errors.name 
                    ? themeColors.error 
                    : isNameFocused 
                    ? themeColors.primary 
                    : 'rgba(255, 255, 255, 0.08)',
                  shadowColor: isNameFocused ? themeColors.primary : 'transparent',
                  shadowOpacity: isNameFocused ? 0.3 : 0,
                  shadowRadius: 8,
                },
              ]}
            />
            {errors.name ? <Text style={[styles.errorText, { color: themeColors.error }]}>{errors.name}</Text> : null}
          </View>

          {/* Email Input */}
          <View style={styles.inputWrapper}>
            <Text style={styles.inputLabel}>EMAIL ADDRESS</Text>
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="e.g. alex@movique.com"
              placeholderTextColor="#6B7280"
              keyboardType="email-address"
              autoCapitalize="none"
              onFocus={() => setIsEmailFocused(true)}
              onBlur={() => setIsEmailFocused(false)}
              style={[
                styles.input,
                {
                  borderColor: errors.email 
                    ? themeColors.error 
                    : isEmailFocused 
                    ? themeColors.primary 
                    : 'rgba(255, 255, 255, 0.08)',
                  shadowColor: isEmailFocused ? themeColors.primary : 'transparent',
                  shadowOpacity: isEmailFocused ? 0.3 : 0,
                  shadowRadius: 8,
                },
              ]}
            />
            {errors.email ? <Text style={[styles.errorText, { color: themeColors.error }]}>{errors.email}</Text> : null}
          </View>

          {/* Password Input */}
          <View style={styles.inputWrapper}>
            <Text style={styles.inputLabel}>PASSWORD</Text>
            <TextInput
              value={password}
              onChangeText={setPassword}
              placeholder="•••••••• (Min. 6 characters)"
              placeholderTextColor="#6B7280"
              secureTextEntry
              autoCapitalize="none"
              onFocus={() => setIsPasswordFocused(true)}
              onBlur={() => setIsPasswordFocused(false)}
              style={[
                styles.input,
                {
                  borderColor: errors.password 
                    ? themeColors.error 
                    : isPasswordFocused 
                    ? themeColors.primary 
                    : 'rgba(255, 255, 255, 0.08)',
                  shadowColor: isPasswordFocused ? themeColors.primary : 'transparent',
                  shadowOpacity: isPasswordFocused ? 0.3 : 0,
                  shadowRadius: 8,
                },
              ]}
            />
            {errors.password ? <Text style={[styles.errorText, { color: themeColors.error }]}>{errors.password}</Text> : null}
          </View>

          {/* Glowing Create Account Button */}
          <Pressable
            style={({ pressed }) => [
              styles.signUpBtn,
              { 
                backgroundColor: themeColors.primary, 
                opacity: pressed ? 0.9 : 1,
                shadowColor: themeColors.primary,
              },
            ]}
            onPress={handleSignup}
          >
            <Text style={styles.signUpBtnText}>Create Account</Text>
          </Pressable>

          {/* Login Link */}
          <View style={styles.loginContainer}>
            <Text style={styles.hasAccountText}>Already have an account? </Text>
            <Pressable onPress={() => navigation.navigate('Login')}>
              <Text style={[styles.loginLinkText, { color: themeColors.secondary }]}>Sign In</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#05030A',
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  skipContainer: {
    position: 'absolute',
    right: 24,
    zIndex: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderColor: 'rgba(255, 255, 255, 0.08)',
    borderWidth: 1,
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 16,
  },
  skipText: {
    color: '#8B5CF6',
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  titleSection: {
    alignItems: 'center',
    marginBottom: 36,
  },
  brandText: {
    fontSize: 44,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: 8,
    textShadowColor: 'rgba(139, 92, 246, 0.65)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 15,
  },
  welcomeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#9CA3AF',
    marginTop: 8,
    letterSpacing: 3,
  },
  card: {
    backgroundColor: 'rgba(20, 16, 38, 0.6)',
    borderColor: 'rgba(255, 255, 255, 0.06)',
    borderWidth: 1,
    borderRadius: 28,
    padding: 28,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 10,
  },
  headerText: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 24,
    letterSpacing: 0.5,
  },
  inputWrapper: {
    marginBottom: 20,
  },
  inputLabel: {
    color: '#9CA3AF',
    fontSize: 10,
    fontWeight: '800',
    marginBottom: 8,
    letterSpacing: 1,
  },
  input: {
    height: 52,
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 16,
    fontSize: 14,
    fontWeight: '500',
    color: '#FFFFFF',
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    elevation: 1,
  },
  errorText: {
    fontSize: 10,
    fontWeight: '600',
    marginTop: 6,
  },
  signUpBtn: {
    height: 52,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  signUpBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 24,
  },
  hasAccountText: {
    color: '#9CA3AF',
    fontSize: 13,
  },
  loginLinkText: {
    fontSize: 13,
    fontWeight: 'bold',
  },
});
