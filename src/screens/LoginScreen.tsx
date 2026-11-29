import {
  Alert,
  Image,
  Pressable,
  ScrollView,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { cssInterop } from 'nativewind';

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
  color?: string;
  className?: string;
}) {
  return (
    <View
      accessible={false}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      className="h-6 w-6 items-center justify-center"
    >
      {provider === 'kakao' ? (
        <View className="-mt-0.5 h-[18px] w-[23px] rounded-xl bg-provider">
          <View
            className="absolute -bottom-1 left-1 h-[9px] w-2 bg-provider"
            style={{ transform: [{ skewX: '-25deg' }, { rotate: '15deg' }] }}
          />
        </View>
      ) : provider === 'google' ? (
        <Image
          source={require('../assets/login/google.png')}
          className="h-6 w-6"
          resizeMode="contain"
        />
      ) : (
        <Image
          testID="apple-login-icon"
          source={require('../assets/login/apple.png')}
          className="h-6 w-6"
          resizeMode="contain"
          tintColor={color}
        />
      )}
    </View>
  );
}

cssInterop(ProviderIcon, {
  className: { target: false, nativeStyleToProp: { color: true } },
});

function LoginScreen() {
  const { fontScale } = useWindowDimensions();
  const compactIntro = fontScale >= 1.6;

  return (
    <View
      testID="login-screen"
      className="flex-1 overflow-hidden bg-canvas dark:bg-canvas-dark"
    >
      <View
        pointerEvents="none"
        accessible={false}
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        className="absolute inset-0"
      >
        <View className="absolute -bottom-[300px] -left-[360px] h-[460px] w-[700px] -rotate-[18deg] rounded-[350px] border border-waterline dark:border-waterline-dark" />
        <View className="absolute -bottom-[360px] -left-10 h-[460px] w-[700px] rotate-[14deg] rounded-[350px] border border-waterline dark:border-waterline-dark" />
      </View>
      <SafeAreaView className="flex-1">
        <ScrollView
          contentContainerClassName="grow items-center px-7 pb-[22px]"
          showsVerticalScrollIndicator={false}
        >
          <View className="min-h-6 basis-0 grow-[0.8]" />
          <View className="w-full max-w-[420px] items-center">
            <View
              accessible={false}
              accessibilityElementsHidden
              importantForAccessibility="no-hide-descendants"
              className={`mb-4 h-[92px] w-[100px] ${
                compactIntro ? 'hidden' : ''
              }`}
            >
              <View className="absolute left-[9px] top-[5px] h-[82px] w-[82px] rounded-[41px] border border-edge bg-surface dark:border-edge-dark dark:bg-surface-dark" />
              <View className="absolute left-5 top-[37px] h-0 w-0 -rotate-[8deg] border-y-[12px] border-l-[18px] border-y-transparent border-l-sea dark:border-l-sea-dark" />
              <View className="absolute left-[46px] top-[25px] -rotate-[8deg] border-b-[13px] border-l-[8px] border-r-[5px] border-b-sea border-l-transparent border-r-transparent dark:border-b-sea-dark" />
              <View className="absolute left-8 top-[34px] h-[27px] w-[45px] -rotate-[8deg] rounded-l-[24px] rounded-r-[28px] bg-sea dark:bg-sea-dark" />
              <View className="absolute left-[65px] top-[42px] h-1 w-1 rounded-full bg-surface dark:bg-surface-dark" />
              <View className="absolute right-[10px] top-[13px] h-2 w-2 rounded-full border-[1.5px] border-sea dark:border-sea-dark" />
              <View className="absolute right-[3px] top-0.5 h-1 w-1 rounded-full border-[1.5px] border-sea opacity-50 dark:border-sea-dark" />
            </View>
            <Text
              accessibilityRole="header"
              maxFontSizeMultiplier={1.5}
              className="text-center text-[38px] font-bold leading-[49px] tracking-[-1.8px] text-ink dark:text-ink-dark"
            >
              바다로그
            </Text>
            <Text className="mt-[10px] text-center text-[15px] leading-6 text-copy dark:text-copy-dark">
              잡은 물고기를 알아가고,{`\n`}오늘의 조과를 함께 나눠요.
            </Text>
            <View
              className={`mt-5 flex-row flex-wrap justify-center gap-2 ${
                compactIntro ? 'hidden' : ''
              }`}
            >
              {['AI 물고기 가이드', '낚시 조과 피드'].map(feature => (
                <View
                  key={feature}
                  className="flex-row items-center gap-1.5 rounded-[20px] border border-edge bg-surface px-3 py-[7px] dark:border-edge-dark dark:bg-surface-dark"
                >
                  <View className="h-1 w-1 rounded-full bg-sea dark:bg-sea-dark" />
                  <Text className="text-[11px] leading-4 text-copy dark:text-copy-dark">
                    {feature}
                  </Text>
                </View>
              ))}
            </View>
          </View>
          <View className="min-h-8 basis-0 grow-[0.65]" />
          <View className="w-full max-w-[420px] gap-3">
            {providers.map(provider => {
              const isApple = provider.id === 'apple';
              const providerClassName =
                provider.id === 'kakao'
                  ? 'bg-kakao'
                  : provider.id === 'google'
                  ? 'bg-white'
                  : 'border border-outline dark:border-outline-dark';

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
                  className={`min-h-[60px] flex-row items-center justify-center gap-3 rounded-xl px-5 py-4 active:opacity-75 ${providerClassName}`}
                >
                  <ProviderIcon
                    provider={provider.id}
                    className="text-ink dark:text-ink-dark"
                  />
                  <Text
                    className={`shrink text-center text-base font-medium leading-6 ${
                      isApple ? 'text-ink dark:text-ink-dark' : 'text-provider'
                    }`}
                  >
                    {provider.name}로 시작하기
                  </Text>
                </Pressable>
              );
            })}
            <Text className="mt-0.5 text-center text-[11px] leading-[18px] text-muted dark:text-muted-dark">
              소셜 로그인은 준비 중이에요.
            </Text>
          </View>
          <View className="min-h-12 basis-0 grow-[0.6] items-center justify-end pt-6">
            <Text className="text-center text-[11px] leading-[18px] text-muted dark:text-muted-dark">
              바다를 아끼는 낚시의 시작
            </Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

export default LoginScreen;
