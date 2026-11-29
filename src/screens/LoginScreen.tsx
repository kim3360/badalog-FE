import {
  Alert,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useColorScheme,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const palettes = {
  dark: {
    background: '#081D23',
    surface: '#102A31',
    title: '#F0F6F3',
    text: '#A8BEC0',
    muted: '#90A9AD',
    accent: '#93DDCF',
    border: '#284653',
    buttonBorder: '#698288',
    decoration: 'rgba(147, 221, 207, 0.07)',
  },
  light: {
    background: '#F2F8F7',
    surface: '#FFFFFF',
    title: '#163D48',
    text: '#55757E',
    muted: '#64838C',
    accent: '#237C80',
    border: '#CCDDE0',
    buttonBorder: '#8EA7AD',
    decoration: 'rgba(70, 140, 144, 0.08)',
  },
};

const providers = [
  { id: 'kakao', name: '카카오' },
  { id: 'google', name: 'Google' },
  { id: 'apple', name: 'Apple' },
] as const;

type Provider = (typeof providers)[number]['id'];

function ProviderIcon({
  provider,
  color,
}: {
  provider: Provider;
  color: string;
}) {
  return (
    <View
      accessible={false}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={styles.providerIcon}
    >
      {provider === 'kakao' ? (
        <View style={styles.kakaoBubble}>
          <View style={styles.kakaoTail} />
        </View>
      ) : provider === 'google' ? (
        <Image
          source={require('../assets/login/google.png')}
          style={styles.brandIcon}
        />
      ) : (
        <Image
          source={require('../assets/login/apple.png')}
          style={[styles.brandIcon, { tintColor: color }]}
        />
      )}
    </View>
  );
}

function LoginScreen() {
  const palette = palettes[useColorScheme() === 'dark' ? 'dark' : 'light'];
  const { fontScale } = useWindowDimensions();
  const compactIntro = fontScale >= 1.6;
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
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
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
                style={[styles.fishFin, { borderBottomColor: palette.accent }]}
              />
              <View
                style={[styles.fishBody, { backgroundColor: palette.accent }]}
              />
              <View
                style={[styles.fishEye, { backgroundColor: palette.surface }]}
              />
              <View style={[styles.bubble, { borderColor: palette.accent }]} />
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
              style={[styles.features, compactIntro && styles.hiddenDecoration]}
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
          <View style={styles.actions}>
            {providers.map(provider => {
              const isApple = provider.id === 'apple';
              const textColor = isApple ? palette.title : '#191919';

              return (
                <Pressable
                  key={provider.id}
                  accessibilityRole="button"
                  accessibilityLabel={`${provider.name}로 시작하기`}
                  accessibilityHint="로그인 서비스의 준비 상태를 확인합니다"
                  onPress={() =>
                    Alert.alert(
                      `${provider.name} 로그인 준비 중`,
                      '아직 소셜 로그인 서비스가 연결되지 않았어요. 계정 정보는 요청하거나 저장하지 않아요.',
                    )
                  }
                  style={({ pressed }) => [
                    styles.socialButton,
                    provider.id === 'kakao'
                      ? styles.kakaoButton
                      : provider.id === 'google'
                      ? styles.googleButton
                      : { borderColor: palette.buttonBorder, borderWidth: 1 },
                    pressed && styles.pressed,
                  ]}
                >
                  <ProviderIcon provider={provider.id} color={textColor} />
                  <Text style={[styles.buttonText, { color: textColor }]}>
                    {provider.name}로 시작하기
                  </Text>
                </Pressable>
              );
            })}
            <Text style={[styles.serviceNote, { color: palette.muted }]}>
              소셜 로그인은 준비 중이에요.
            </Text>
          </View>
          <View style={styles.footer}>
            <Text style={[styles.footerText, { color: palette.muted }]}>
              바다를 아끼는 낚시의 시작
            </Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, overflow: 'hidden' },
  safeArea: { flex: 1 },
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
  actions: { width: '100%', maxWidth: 420, gap: 12 },
  socialButton: {
    minHeight: 60,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  kakaoButton: { backgroundColor: '#FEE500' },
  googleButton: { backgroundColor: '#FFFFFF' },
  buttonText: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '500',
    flexShrink: 1,
    textAlign: 'center',
  },
  pressed: { opacity: 0.75 },
  providerIcon: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandIcon: { width: 24, height: 24, resizeMode: 'contain' },
  kakaoBubble: {
    width: 23,
    height: 18,
    borderRadius: 12,
    backgroundColor: '#191919',
    marginTop: -2,
  },
  kakaoTail: {
    position: 'absolute',
    left: 4,
    bottom: -4,
    width: 8,
    height: 9,
    backgroundColor: '#191919',
    transform: [{ skewX: '-25deg' }, { rotate: '15deg' }],
  },
  serviceNote: {
    fontSize: 11,
    lineHeight: 18,
    textAlign: 'center',
    marginTop: 2,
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
