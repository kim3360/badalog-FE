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
  useWindowDimensions,
  View,
} from 'react-native';
import type { TextInputProps } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLoginForm } from '../hooks/useLoginForm';

const palettes = {
  dark: {
    background: '#081D23',
    surface: '#102A31',
    title: '#F0F6F3',
    text: '#A8BEC0',
    muted: '#90A9AD',
    placeholder: '#8CA5AA',
    accent: '#93DDCF',
    border: '#284653',
    button: '#93DDCF',
    buttonText: '#0B303B',
    error: '#FFADA7',
    decoration: 'rgba(147, 221, 207, 0.07)',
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
              <Text
                allowFontScaling={false}
                style={[styles.atSymbol, { color: palette.muted }]}
              >
                @
              </Text>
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
  const { fontScale } = useWindowDimensions();
  const compactIntro = fontScale >= 1.6;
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
        <View style={[styles.waterline, { borderColor: palette.decoration }]} />
        <View
          style={[
            styles.waterline,
            styles.secondWaterline,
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
            automaticallyAdjustKeyboardInsets={false}
          >
            <View style={styles.topSpace} />
            <View style={styles.intro}>
              <View
                accessible={false}
                accessibilityElementsHidden
                importantForAccessibility="no-hide-descendants"
                style={[styles.emblem, compactIntro && styles.hiddenDecoration]}
              >
                <View
                  style={[
                    styles.emblemRing,
                    {
                      borderColor: palette.border,
                      backgroundColor: palette.surface,
                    },
                  ]}
                />
                <View
                  style={[styles.fishTail, { borderLeftColor: palette.accent }]}
                />
                <View
                  style={[
                    styles.fishFin,
                    { borderBottomColor: palette.accent },
                  ]}
                />
                <View
                  style={[styles.fishBody, { backgroundColor: palette.accent }]}
                />
                <View
                  style={[styles.fishEye, { backgroundColor: palette.surface }]}
                />
                <View
                  style={[styles.bubble, { borderColor: palette.accent }]}
                />
                <View
                  style={[
                    styles.bubble,
                    styles.smallBubble,
                    { borderColor: palette.accent },
                  ]}
                />
              </View>
              <Text
                accessibilityRole="header"
                maxFontSizeMultiplier={1.5}
                style={[styles.title, { color: palette.title }]}
              >
                바다로그
              </Text>
              <Text style={[styles.subtitle, { color: palette.text }]}>
                잡은 물고기를 알아가고,{`\n`}오늘의 조과를 함께 나눠요.
              </Text>
              <View
                style={[
                  styles.features,
                  compactIntro && styles.hiddenDecoration,
                ]}
              >
                {['AI 물고기 가이드', '낚시 조과 피드'].map(feature => (
                  <View
                    key={feature}
                    style={[
                      styles.feature,
                      {
                        borderColor: palette.border,
                        backgroundColor: palette.surface,
                      },
                    ]}
                  >
                    <View
                      style={[
                        styles.featureDot,
                        { backgroundColor: palette.accent },
                      ]}
                    />
                    <Text style={[styles.featureText, { color: palette.text }]}>
                      {feature}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
            <View style={styles.middleSpace} />
            <View style={styles.form}>
              <Text style={[styles.formHeading, { color: palette.text }]}>
                이메일로 로그인
              </Text>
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
                placeholder="이메일 주소를 입력해 주세요"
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
                  바다로그 로그인
                </Text>
                <Text
                  accessible={false}
                  allowFontScaling={false}
                  importantForAccessibility="no"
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
              <Text style={[styles.footerText, { color: palette.muted }]}>
                바다를 아끼는 낚시의 시작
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
    alignItems: 'center',
    paddingHorizontal: 28,
    paddingBottom: 22,
  },
  waterline: {
    position: 'absolute',
    width: 700,
    height: 460,
    borderRadius: 350,
    borderWidth: 1,
    left: -360,
    bottom: -300,
    transform: [{ rotate: '-18deg' }],
  },
  secondWaterline: {
    left: -40,
    bottom: -360,
    transform: [{ rotate: '14deg' }],
  },
  topSpace: { flexGrow: 0.8, flexBasis: 0, minHeight: 24 },
  middleSpace: { flexGrow: 0.65, flexBasis: 0, minHeight: 32 },
  intro: { alignItems: 'center', width: '100%', maxWidth: 420 },
  hiddenDecoration: { display: 'none' },
  emblem: { width: 100, height: 92, marginBottom: 16 },
  emblemRing: {
    position: 'absolute',
    width: 82,
    height: 82,
    borderWidth: 1,
    borderRadius: 41,
    top: 5,
    left: 9,
  },
  fishBody: {
    position: 'absolute',
    width: 45,
    height: 27,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 28,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 28,
    left: 32,
    top: 34,
    transform: [{ rotate: '-8deg' }],
  },
  fishTail: {
    position: 'absolute',
    width: 0,
    height: 0,
    borderTopWidth: 12,
    borderTopColor: 'transparent',
    borderBottomWidth: 12,
    borderBottomColor: 'transparent',
    borderLeftWidth: 18,
    left: 20,
    top: 37,
    transform: [{ rotate: '-8deg' }],
  },
  fishFin: {
    position: 'absolute',
    borderLeftWidth: 8,
    borderLeftColor: 'transparent',
    borderRightWidth: 5,
    borderRightColor: 'transparent',
    borderBottomWidth: 13,
    left: 46,
    top: 25,
    transform: [{ rotate: '-8deg' }],
  },
  fishEye: {
    position: 'absolute',
    width: 4,
    height: 4,
    borderRadius: 2,
    top: 42,
    left: 65,
  },
  bubble: {
    position: 'absolute',
    width: 8,
    height: 8,
    borderRadius: 4,
    borderWidth: 1.5,
    right: 10,
    top: 13,
  },
  smallBubble: {
    width: 4,
    height: 4,
    borderRadius: 2,
    right: 3,
    top: 2,
    opacity: 0.5,
  },
  title: {
    fontSize: 38,
    lineHeight: 49,
    fontWeight: '700',
    letterSpacing: -1.8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 24,
    marginTop: 10,
    textAlign: 'center',
  },
  features: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
    marginTop: 20,
  },
  feature: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 20,
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  featureDot: { width: 4, height: 4, borderRadius: 2 },
  featureText: { fontSize: 11, lineHeight: 16 },
  form: { width: '100%', maxWidth: 420 },
  formHeading: {
    fontSize: 12,
    fontWeight: '500',
    lineHeight: 18,
    textAlign: 'center',
    marginBottom: 20,
  },
  field: { marginBottom: 16 },
  label: { fontSize: 12, fontWeight: '500', marginBottom: 8 },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 12,
    minHeight: 54,
  },
  fieldIcon: { width: 44, alignItems: 'center', justifyContent: 'center' },
  atSymbol: { fontSize: 19, fontWeight: '400' },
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
    paddingVertical: 16,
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
    minHeight: 58,
    borderRadius: 12,
    marginTop: 4,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    gap: 12,
  },
  pressed: { opacity: 0.8 },
  loginButtonText: {
    fontSize: 15,
    lineHeight: 24,
    fontWeight: '700',
    flexShrink: 1,
    textAlign: 'center',
  },
  arrow: { fontSize: 20 },
  serviceNote: {
    fontSize: 11,
    lineHeight: 18,
    textAlign: 'center',
    marginTop: 14,
  },
  footer: {
    flexGrow: 0.6,
    flexBasis: 0,
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingTop: 24,
  },
  footerText: { fontSize: 11, lineHeight: 18, textAlign: 'center' },
});

export default LoginScreen;
