import { forwardRef, useRef, useState } from 'react';
import type { ComponentRef, ReactNode } from 'react';
import {
  Alert,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  useColorScheme,
  View,
} from 'react-native';
import type { TextInputProps } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLoginForm } from '../hooks/useLoginForm';

const palettes = {
  dark: {
    background: '#081E29',
    surface: '#102C38',
    title: '#F2F8F7',
    text: '#A2BBC1',
    muted: '#7899A3',
    placeholder: '#75929E',
    accent: '#8AD7D2',
    border: '#284653',
    button: '#8AD7D2',
    buttonText: '#0B303B',
    error: '#FFADA7',
    decoration: 'rgba(91, 173, 177, 0.09)',
  },
  light: {
    background: '#F2F8F7',
    surface: '#FFFFFF',
    title: '#163D48',
    text: '#55757E',
    muted: '#64838C',
    placeholder: '#708992',
    accent: '#237C80',
    border: '#CCDDE0',
    button: '#237C80',
    buttonText: '#FFFFFF',
    error: '#B33235',
    decoration: 'rgba(70, 140, 144, 0.08)',
  },
};

type Palette = (typeof palettes)['dark'];
type FieldProps = TextInputProps & {
  label: string;
  error?: string;
  palette: Palette;
  trailing?: ReactNode;
  kind: 'email' | 'password';
};

const LoginField = forwardRef<ComponentRef<typeof TextInput>, FieldProps>(
  function Field(
    { label, error, palette, trailing, kind, onBlur, onFocus, ...inputProps },
    ref,
  ) {
    const [focused, setFocused] = useState(false);

    return (
      <View style={styles.field}>
        <Text style={[styles.label, { color: palette.title }]}>{label}</Text>
        <View
          style={[
            styles.inputContainer,
            {
              backgroundColor: palette.surface,
              borderColor: error
                ? palette.error
                : focused
                ? palette.accent
                : palette.border,
            },
          ]}
        >
          <View
            accessible={false}
            accessibilityElementsHidden
            importantForAccessibility="no-hide-descendants"
            style={styles.fieldIcon}
          >
            {kind === 'email' ? (
              <Text style={[styles.atSymbol, { color: palette.muted }]}>@</Text>
            ) : (
              <View style={styles.lock}>
                <View
                  style={[styles.lockArch, { borderColor: palette.muted }]}
                />
                <View
                  style={[
                    styles.lockBody,
                    {
                      borderColor: palette.muted,
                      backgroundColor: palette.surface,
                    },
                  ]}
                />
              </View>
            )}
          </View>
          <TextInput
            {...inputProps}
            ref={ref}
            accessibilityLabel={label}
            accessibilityHint={error}
            autoCapitalize="none"
            autoCorrect={false}
            placeholderTextColor={palette.placeholder}
            selectionColor={palette.accent}
            style={[styles.input, { color: palette.title }]}
            onFocus={event => {
              setFocused(true);
              onFocus?.(event);
            }}
            onBlur={event => {
              setFocused(false);
              onBlur?.(event);
            }}
          />
          {trailing}
        </View>
        {error ? (
          <Text
            accessibilityRole="alert"
            accessibilityLiveRegion="polite"
            style={[styles.error, { color: palette.error }]}
          >
            {error}
          </Text>
        ) : null}
      </View>
    );
  },
);

function LoginScreen() {
  const palette = palettes[useColorScheme() === 'dark' ? 'dark' : 'light'];
  const form = useLoginForm();
  const emailRef = useRef<ComponentRef<typeof TextInput>>(null);
  const passwordRef = useRef<ComponentRef<typeof TextInput>>(null);
  const [passwordVisible, setPasswordVisible] = useState(false);

  const submit = () => {
    const result = form.validate();

    if (!result.credentials) {
      const input =
        result.firstInvalidField === 'email' ? emailRef : passwordRef;
      input.current?.focus();
      return;
    }

    Keyboard.dismiss();
    Alert.alert(
      '로그인 서비스 준비 중',
      '현재는 화면 미리보기 단계예요. 입력한 정보는 전송하거나 저장하지 않아요.',
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: palette.background }]}>
      <View
        pointerEvents="none"
        accessible={false}
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        style={StyleSheet.absoluteFill}
      >
        <View
          style={[styles.topGlow, { backgroundColor: palette.decoration }]}
        />
        <View style={[styles.wave, { borderColor: palette.decoration }]} />
        <View
          style={[
            styles.wave,
            styles.secondWave,
            { borderColor: palette.decoration },
          ]}
        />
      </View>

      <SafeAreaView style={styles.safeArea}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.keyboardView}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
            keyboardDismissMode="on-drag"
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.brandRow}>
              <View style={styles.brand}>
                <View
                  accessible={false}
                  accessibilityElementsHidden
                  importantForAccessibility="no-hide-descendants"
                  style={[styles.brandIcon, { borderColor: palette.border }]}
                >
                  <Text style={[styles.brandWave, { color: palette.accent }]}>
                    ≈
                  </Text>
                </View>
                <Text style={[styles.brandName, { color: palette.accent }]}>
                  BADALOG
                </Text>
              </View>
              <View
                style={[styles.previewBadge, { borderColor: palette.border }]}
              >
                <View
                  style={[styles.badgeDot, { backgroundColor: palette.accent }]}
                />
                <Text style={[styles.previewText, { color: palette.text }]}>
                  미리보기
                </Text>
              </View>
            </View>

            <View style={styles.intro}>
              <Text style={[styles.eyebrow, { color: palette.muted }]}>
                YOUR EVERYDAY, ARCHIVED.
              </Text>
              <Text
                accessibilityRole="header"
                style={[styles.title, { color: palette.title }]}
              >
                다시 만나{`\n`}반가워요.
              </Text>
              <Text style={[styles.subtitle, { color: palette.text }]}>
                흘려보내기 아쉬운 오늘,{`\n`}당신의 바다에 이어 담아보세요.
              </Text>
            </View>

            <View>
              <LoginField
                ref={emailRef}
                label="이메일"
                kind="email"
                palette={palette}
                value={form.email}
                error={form.errors.email}
                onChangeText={form.changeEmail}
                onBlur={form.blurEmail}
                keyboardType="email-address"
                autoComplete="email"
                placeholder="hello@example.com"
                returnKeyType="next"
                submitBehavior="submit"
                onSubmitEditing={() => passwordRef.current?.focus()}
              />
              <LoginField
                ref={passwordRef}
                label="비밀번호"
                kind="password"
                palette={palette}
                value={form.password}
                error={form.errors.password}
                onChangeText={form.changePassword}
                onBlur={form.blurPassword}
                autoComplete="current-password"
                placeholder="비밀번호를 입력해 주세요"
                secureTextEntry={!passwordVisible}
                returnKeyType="done"
                onSubmitEditing={submit}
                trailing={
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={
                      passwordVisible ? '비밀번호 숨기기' : '비밀번호 표시'
                    }
                    onPress={() => setPasswordVisible(current => !current)}
                    hitSlop={4}
                    style={styles.visibilityButton}
                  >
                    <Text
                      style={[styles.visibilityText, { color: palette.text }]}
                    >
                      {passwordVisible ? '숨김' : '보기'}
                    </Text>
                  </Pressable>
                }
              />

              <Pressable
                accessibilityRole="button"
                accessibilityLabel="로그인"
                onPress={submit}
                style={({ pressed }) => [
                  styles.loginButton,
                  { backgroundColor: palette.button },
                  pressed && styles.pressed,
                ]}
              >
                <Text
                  style={[
                    styles.loginButtonText,
                    { color: palette.buttonText },
                  ]}
                >
                  로그인
                </Text>
                <Text
                  accessible={false}
                  style={[styles.arrow, { color: palette.buttonText }]}
                >
                  →
                </Text>
              </Pressable>
              <Text style={[styles.serviceNote, { color: palette.muted }]}>
                로그인 서비스는 준비 중이에요.
              </Text>
            </View>

            <View style={styles.footer}>
              <View
                style={[styles.footerLine, { backgroundColor: palette.accent }]}
              />
              <Text style={[styles.footerText, { color: palette.muted }]}>
                오늘의 조각을, 바다에 담다
              </Text>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, overflow: 'hidden' },
  safeArea: { flex: 1 },
  keyboardView: { flex: 1 },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 28,
    paddingTop: 26,
    paddingBottom: 24,
  },
  topGlow: {
    position: 'absolute',
    width: 420,
    height: 420,
    borderRadius: 210,
    right: -255,
    top: -155,
  },
  wave: {
    position: 'absolute',
    width: 900,
    height: 500,
    borderRadius: 450,
    borderWidth: 1,
    left: -430,
    bottom: -370,
    transform: [{ rotate: '-16deg' }],
  },
  secondWave: { left: -75, bottom: -400, transform: [{ rotate: '12deg' }] },
  brandRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
  },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 10, flexShrink: 1 },
  brandIcon: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandWave: { fontSize: 27, lineHeight: 30, marginTop: -2 },
  brandName: { fontSize: 11, fontWeight: '700', letterSpacing: 2.6 },
  previewBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 6,
    gap: 6,
  },
  badgeDot: { width: 4, height: 4, borderRadius: 2 },
  previewText: { fontSize: 10 },
  intro: { marginTop: 48, marginBottom: 32 },
  eyebrow: {
    fontSize: 9,
    fontWeight: '500',
    letterSpacing: 1.8,
    marginBottom: 18,
  },
  title: {
    fontSize: 36,
    lineHeight: 47,
    fontWeight: '700',
    letterSpacing: -1.8,
  },
  subtitle: { fontSize: 14, lineHeight: 23, marginTop: 18 },
  field: { marginBottom: 20 },
  label: { fontSize: 12, fontWeight: '600', marginBottom: 10 },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 15,
    minHeight: 58,
  },
  fieldIcon: { width: 46, alignItems: 'center', justifyContent: 'center' },
  atSymbol: { fontSize: 20, fontWeight: '400' },
  lock: { width: 15, height: 19 },
  lockArch: {
    width: 9,
    height: 10,
    borderWidth: 1.5,
    borderRadius: 5,
    alignSelf: 'center',
  },
  lockBody: {
    position: 'absolute',
    top: 7,
    width: 15,
    height: 12,
    borderWidth: 1.5,
    borderRadius: 3,
  },
  input: {
    flex: 1,
    minWidth: 0,
    fontSize: 14,
    paddingVertical: 17,
    paddingLeft: 0,
    paddingRight: 14,
  },
  visibilityButton: {
    minWidth: 48,
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
    marginRight: 4,
  },
  visibilityText: { fontSize: 11, fontWeight: '500' },
  error: { fontSize: 12, lineHeight: 18, marginTop: 8 },
  loginButton: {
    minHeight: 56,
    borderRadius: 15,
    marginTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    gap: 12,
  },
  pressed: { opacity: 0.8 },
  loginButtonText: { fontSize: 15, fontWeight: '700', letterSpacing: 0.3 },
  arrow: { fontSize: 20 },
  serviceNote: {
    fontSize: 11,
    lineHeight: 18,
    textAlign: 'center',
    marginTop: 14,
  },
  footer: {
    flexGrow: 1,
    minHeight: 76,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingTop: 32,
    gap: 15,
  },
  footerLine: { width: 20, height: 1, opacity: 0.45 },
  footerText: {
    fontSize: 10,
    lineHeight: 16,
    letterSpacing: 1.2,
    textAlign: 'center',
  },
});

export default LoginScreen;
