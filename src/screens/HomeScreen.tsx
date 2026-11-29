import {
  Animated,
  StyleSheet,
  Text,
  useColorScheme,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSplashMotion } from '../hooks/useSplashMotion';

const colors = {
  dark: {
    background: '#081E29',
    glow: '#123C48',
    title: '#F2F8F7',
    text: '#A2BBC1',
    muted: '#6E939E',
    accent: '#8AD7D2',
    ring: '#204450',
    emblem: '#102F3B',
    wave: 'rgba(32, 95, 109, 0.15)',
    waveEdge: 'rgba(116, 187, 191, 0.18)',
    foregroundWave: 'rgba(26, 76, 91, 0.28)',
  },
  light: {
    background: '#F2F8F7',
    glow: '#DFEFEB',
    title: '#163D48',
    text: '#5A7B82',
    muted: '#718F95',
    accent: '#297E82',
    ring: '#D0E5DF',
    emblem: '#E2F0EB',
    wave: 'rgba(115, 178, 176, 0.10)',
    waveEdge: 'rgba(70, 140, 144, 0.18)',
    foregroundWave: 'rgba(115, 178, 176, 0.13)',
  },
};

function HomeScreen() {
  const theme = colors[useColorScheme() === 'dark' ? 'dark' : 'light'];
  const { width, height } = useWindowDimensions();
  const { logo, title, caption, tide, orbit, ripple, echo } = useSplashMotion();

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View
        pointerEvents="none"
        accessible={false}
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        style={StyleSheet.absoluteFill}
      >
        <Animated.View
          style={[
            styles.glow,
            {
              width: width * 1.5,
              height: width * 1.5,
              top: height * 0.18,
              backgroundColor: theme.glow,
              opacity: tide.interpolate({
                inputRange: [0, 1],
                outputRange: [0.18, 0.32],
              }),
              transform: [
                {
                  scale: tide.interpolate({
                    inputRange: [0, 1],
                    outputRange: [1, 1.04],
                  }),
                },
              ],
            },
          ]}
        />
        <View style={[styles.orbit, { borderColor: theme.ring }]} />
        <View style={[styles.distantOrbit, { borderColor: theme.ring }]} />
        <Animated.View
          style={[
            styles.spark,
            styles.sparkOne,
            {
              backgroundColor: theme.accent,
              opacity: tide.interpolate({
                inputRange: [0, 1],
                outputRange: [0.3, 0.8],
              }),
            },
          ]}
        />
        <Animated.View
          style={[
            styles.spark,
            styles.sparkTwo,
            {
              backgroundColor: theme.accent,
              opacity: tide.interpolate({
                inputRange: [0, 1],
                outputRange: [0.5, 0.2],
              }),
            },
          ]}
        />
        <Animated.View
          style={[
            styles.spark,
            styles.sparkThree,
            {
              backgroundColor: theme.accent,
              opacity: tide.interpolate({
                inputRange: [0, 1],
                outputRange: [0.15, 0.6],
              }),
            },
          ]}
        />
        <Animated.View
          style={[
            StyleSheet.absoluteFill,
            {
              transform: [
                {
                  translateX: tide.interpolate({
                    inputRange: [0, 1],
                    outputRange: [-16, 16],
                  }),
                },
                {
                  translateY: tide.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0, 12],
                  }),
                },
              ],
            },
          ]}
        >
          <View
            style={[
              styles.wave,
              {
                width: width * 2.6,
                height: height * 0.57,
                left: -width * 1.15,
                bottom: -height * 0.26,
                backgroundColor: theme.wave,
                borderColor: theme.waveEdge,
                transform: [{ rotate: '12deg' }],
              },
            ]}
          />
          <View
            style={[
              styles.wave,
              {
                width: width * 2.8,
                height: height * 0.52,
                left: -width * 0.3,
                bottom: -height * 0.29,
                backgroundColor: theme.foregroundWave,
                borderColor: theme.waveEdge,
                transform: [{ rotate: '-10deg' }],
              },
            ]}
          />
        </Animated.View>
      </View>

      <SafeAreaView style={styles.safeArea}>
        <Animated.View style={[styles.topBrand, { opacity: caption }]}>
          <View style={[styles.brandLine, { backgroundColor: theme.accent }]} />
          <Text style={[styles.topLabel, { color: theme.muted }]}>
            A LITTLE OCEAN OF YOUR OWN
          </Text>
        </Animated.View>

        <View style={styles.content}>
          <Animated.View
            style={[
              styles.logoEntry,
              {
                opacity: logo,
                transform: [
                  {
                    translateY: logo.interpolate({
                      inputRange: [0, 1],
                      outputRange: [18, 0],
                    }),
                  },
                  {
                    scale: logo.interpolate({
                      inputRange: [0, 1],
                      outputRange: [0.86, 1],
                    }),
                  },
                ],
              },
            ]}
          >
            <Animated.View
              accessible={false}
              accessibilityElementsHidden
              importantForAccessibility="no-hide-descendants"
              style={[
                styles.logoOrbit,
                {
                  borderColor: theme.ring,
                  transform: [
                    {
                      translateY: tide.interpolate({
                        inputRange: [0, 1],
                        outputRange: [0, -5],
                      }),
                    },
                  ],
                },
              ]}
            >
              {[ripple, echo].map((value, index) => (
                <Animated.View
                  key={index}
                  style={[
                    styles.ripple,
                    {
                      borderColor: theme.accent,
                      opacity: value.interpolate({
                        inputRange: [0, 0.15, 0.6, 1],
                        outputRange: [0, 0.3, 0.12, 0],
                      }),
                      transform: [
                        {
                          scale: value.interpolate({
                            inputRange: [0, 1],
                            outputRange: [0.95, 1.65],
                          }),
                        },
                      ],
                    },
                  ]}
                />
              ))}
              <View
                style={[
                  styles.logo,
                  { backgroundColor: theme.emblem, borderColor: theme.ring },
                ]}
              >
                <View style={[styles.sun, { backgroundColor: theme.accent }]} />
                <View style={styles.waveMark}>
                  {[0, 1].map(row => (
                    <View key={row} style={styles.waveRow}>
                      <View
                        style={[styles.crest, { borderColor: theme.accent }]}
                      />
                      <View
                        style={[styles.trough, { borderColor: theme.accent }]}
                      />
                    </View>
                  ))}
                </View>
              </View>
              <Animated.View
                style={[
                  styles.orbitTrack,
                  {
                    transform: [
                      {
                        rotate: orbit.interpolate({
                          inputRange: [0, 1],
                          outputRange: ['0deg', '360deg'],
                        }),
                      },
                    ],
                  },
                ]}
              >
                <View
                  style={[styles.orbitDot, { backgroundColor: theme.accent }]}
                />
              </Animated.View>
            </Animated.View>
          </Animated.View>

          <Animated.View
            style={[
              styles.wordmark,
              {
                opacity: title,
                transform: [
                  {
                    translateY: title.interpolate({
                      inputRange: [0, 1],
                      outputRange: [14, 0],
                    }),
                  },
                ],
              },
            ]}
          >
            <Text style={[styles.eyebrow, { color: theme.accent }]}>
              BADALOG
            </Text>
            <Text
              accessibilityRole="header"
              style={[styles.title, { color: theme.title }]}
            >
              바다로그
            </Text>
            <View style={[styles.divider, { backgroundColor: theme.accent }]} />
          </Animated.View>
          <Animated.Text
            style={[
              styles.description,
              {
                color: theme.text,
                opacity: caption,
                transform: [
                  {
                    translateY: caption.interpolate({
                      inputRange: [0, 1],
                      outputRange: [10, 0],
                    }),
                  },
                ],
              },
            ]}
          >
            당신의 순간이,{`\n`}하나의 바다가 되도록.
          </Animated.Text>
        </View>

        <Animated.View style={[styles.footer, { opacity: caption }]}>
          <Text style={[styles.footerText, { color: theme.muted }]}>
            오늘의 조각을, 바다에 담다
          </Text>
          <View style={[styles.footerDot, { backgroundColor: theme.accent }]} />
        </Animated.View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    overflow: 'hidden',
  },
  safeArea: {
    flex: 1,
  },
  glow: {
    position: 'absolute',
    alignSelf: 'center',
    borderRadius: 1000,
    opacity: 0.24,
  },
  orbit: {
    position: 'absolute',
    width: 520,
    height: 520,
    borderRadius: 260,
    borderWidth: 1,
    right: -340,
    top: -175,
    opacity: 0.6,
  },
  distantOrbit: {
    position: 'absolute',
    width: 470,
    height: 470,
    borderRadius: 235,
    borderWidth: 1,
    left: -355,
    top: '34%',
    opacity: 0.4,
  },
  spark: {
    position: 'absolute',
    width: 3,
    height: 3,
    borderRadius: 2,
    opacity: 0.45,
  },
  sparkOne: { top: '26%', left: '21%' },
  sparkTwo: { top: '36%', right: '15%', opacity: 0.25 },
  sparkThree: { top: '64%', left: '16%', width: 2, height: 2 },
  wave: {
    position: 'absolute',
    borderRadius: 1000,
    borderWidth: 1,
  },
  topBrand: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
    paddingTop: 28,
    paddingHorizontal: 24,
  },
  brandLine: { width: 14, height: 1, opacity: 0.6 },
  topLabel: {
    fontSize: 9,
    fontWeight: '500',
    letterSpacing: 2.2,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 28,
  },
  logoEntry: { marginBottom: 38 },
  wordmark: { alignItems: 'center' },
  ripple: {
    position: 'absolute',
    width: 146,
    height: 146,
    borderRadius: 73,
    borderWidth: 1,
  },
  orbitTrack: {
    position: 'absolute',
    width: 146,
    height: 146,
  },
  logoOrbit: {
    width: 146,
    height: 146,
    borderRadius: 73,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 108,
    height: 108,
    borderRadius: 54,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sun: {
    position: 'absolute',
    width: 9,
    height: 9,
    borderRadius: 5,
    top: 25,
    right: 29,
  },
  waveMark: { marginTop: 17 },
  waveRow: { width: 58, height: 15, marginTop: 2 },
  crest: {
    position: 'absolute',
    width: 31,
    height: 12,
    left: 0,
    top: 0,
    borderTopWidth: 2.5,
    borderLeftWidth: 2.5,
    borderRightWidth: 2.5,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  trough: {
    position: 'absolute',
    width: 31,
    height: 12,
    left: 28.5,
    top: 9.5,
    borderBottomWidth: 2.5,
    borderLeftWidth: 2.5,
    borderRightWidth: 2.5,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
  },
  orbitDot: {
    position: 'absolute',
    width: 5,
    height: 5,
    borderRadius: 3,
    right: 16,
    top: 22,
  },
  eyebrow: {
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 5,
    marginLeft: 5,
    marginBottom: 13,
  },
  title: {
    fontSize: 42,
    fontWeight: '700',
    letterSpacing: -2,
    textAlign: 'center',
  },
  divider: {
    width: 24,
    height: 1,
    opacity: 0.6,
    marginTop: 26,
    marginBottom: 22,
  },
  description: {
    fontSize: 15,
    lineHeight: 27,
    letterSpacing: 0.2,
    textAlign: 'center',
  },
  footer: {
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 26,
    gap: 17,
  },
  footerText: {
    fontSize: 11,
    letterSpacing: 1.3,
  },
  footerDot: {
    width: 3,
    height: 3,
    borderRadius: 2,
    opacity: 0.6,
  },
});

export default HomeScreen;
