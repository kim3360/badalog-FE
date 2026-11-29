import { useEffect, useState } from 'react';
import { AccessibilityInfo, Animated, Easing } from 'react-native';

export function useSplashMotion() {
  const [motion] = useState(() => ({
    logo: new Animated.Value(0),
    title: new Animated.Value(0),
    caption: new Animated.Value(0),
    tide: new Animated.Value(0),
    orbit: new Animated.Value(0),
    ripple: new Animated.Value(0),
    echo: new Animated.Value(0),
  }));

  useEffect(() => {
    let mounted = true;
    let hasRevealed = false;
    let preferenceChanged = false;
    let animations: Animated.CompositeAnimation[] = [];

    const stopAnimations = () => {
      animations.forEach(animation => animation.stop());
      animations = [];
    };

    const updateMotion = (reduceMotion: boolean) => {
      if (!mounted) {
        return;
      }

      stopAnimations();
      motion.tide.setValue(0);
      motion.orbit.setValue(0);
      motion.ripple.setValue(0);
      motion.echo.setValue(0);

      const reveal = [motion.logo, motion.title, motion.caption];

      if (reduceMotion || hasRevealed) {
        reveal.forEach(value => value.setValue(1));
      } else {
        animations.push(
          Animated.stagger(
            180,
            reveal.map(value =>
              Animated.timing(value, {
                toValue: 1,
                duration: 850,
                easing: Easing.out(Easing.cubic),
                useNativeDriver: true,
                isInteraction: false,
              }),
            ),
          ),
        );
      }

      hasRevealed = true;

      if (!reduceMotion) {
        const tideTiming = (toValue: number) =>
          Animated.timing(motion.tide, {
            toValue,
            duration: 4200,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: true,
            isInteraction: false,
          });

        const rippleLoop = (value: Animated.Value) =>
          Animated.loop(
            Animated.timing(value, {
              toValue: 1,
              duration: 3600,
              easing: Easing.out(Easing.quad),
              useNativeDriver: true,
              isInteraction: false,
            }),
          );

        animations.push(
          Animated.loop(Animated.sequence([tideTiming(1), tideTiming(0)])),
          Animated.loop(
            Animated.timing(motion.orbit, {
              toValue: 1,
              duration: 24000,
              easing: Easing.linear,
              useNativeDriver: true,
              isInteraction: false,
            }),
          ),
          rippleLoop(motion.ripple),
          Animated.sequence([Animated.delay(1800), rippleLoop(motion.echo)]),
        );
      }

      animations.forEach(animation => animation.start());
    };

    const subscription = AccessibilityInfo.addEventListener(
      'reduceMotionChanged',
      reduceMotion => {
        preferenceChanged = true;
        updateMotion(reduceMotion);
      },
    );

    AccessibilityInfo.isReduceMotionEnabled().then(
      reduceMotion => {
        if (!preferenceChanged) {
          updateMotion(reduceMotion);
        }
      },
      () => {
        if (!preferenceChanged) {
          updateMotion(true);
        }
      },
    );

    return () => {
      mounted = false;
      subscription.remove();
      stopAnimations();
    };
  }, [motion]);

  return motion;
}
