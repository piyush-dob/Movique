import React, { useEffect } from 'react';
import { StyleSheet, Text, View, Dimensions, StatusBar, Platform } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  withSequence,
  Easing,
  runOnJS
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { useDispatch } from 'react-redux';
import { loadUserSession } from '../redux/slices/authSlice';

const { width } = Dimensions.get('window');

export default function SplashScreen() {
  const dispatch = useDispatch();
  
  // Animation shared values
  const logoOpacity = useSharedValue(0);
  const logoScale = useSharedValue(0.5);
  const glowOpacity = useSharedValue(0);
  const subtitleOpacity = useSharedValue(0);

  useEffect(() => {
    // Sequence of animations
    logoOpacity.value = withTiming(1, { duration: 1000, easing: Easing.out(Easing.ease) });
    logoScale.value = withTiming(1.1, { duration: 1500, easing: Easing.out(Easing.back(1.5)) }, () => {
      // Settle down scale
      logoScale.value = withTiming(1.0, { duration: 500 });
    });
    
    glowOpacity.value = withDelay(
      600,
      withSequence(
        withTiming(0.8, { duration: 800 }),
        withTiming(0.6, { duration: 600 })
      )
    );

    subtitleOpacity.value = withDelay(
      1200,
      withTiming(1, { duration: 800 }, () => {
        // Delay before exiting splash screen
        runOnJS(checkSession)();
      })
    );
  }, []);

  const checkSession = () => {
    setTimeout(() => {
      dispatch(loadUserSession());
    }, 1200);
  };

  const logoAnimatedStyle = useAnimatedStyle(() => {
    return {
      opacity: logoOpacity.value,
      transform: [{ scale: logoScale.value }],
    };
  });

  const glowAnimatedStyle = useAnimatedStyle(() => {
    return {
      opacity: glowOpacity.value,
    };
  });

  const subtitleAnimatedStyle = useAnimatedStyle(() => {
    return {
      opacity: subtitleOpacity.value,
    };
  });

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#07050F" />
      
      {/* Background Subtle Gradient */}
      <LinearGradient
        colors={['#07050F', '#0D0821', '#07050F']}
        style={StyleSheet.absoluteFillObject}
      />

      {/* Cinematic Glowing Background behind Logo */}
      <Animated.View style={[styles.glowRing, glowAnimatedStyle]}>
        <LinearGradient
          colors={['rgba(139, 92, 246, 0.35)', 'transparent']}
          style={styles.glowRingGradient}
        />
      </Animated.View>

      <View style={styles.logoWrapper}>
        <Animated.View style={[logoAnimatedStyle]}>
          <Text style={styles.logoText}>MOVIQUE</Text>
        </Animated.View>
        
        <Animated.View style={[subtitleAnimatedStyle, styles.subtitleWrapper]}>
          <Text style={styles.subtitleText}>STREAM BEYOND LIMITS</Text>
          <View style={styles.lineIndicator} />
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#07050F',
    justifyContent: 'center',
    alignItems: 'center',
  },
  glowRing: {
    position: 'absolute',
    width: width * 0.8,
    height: width * 0.8,
    borderRadius: (width * 0.8) / 2,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  glowRingGradient: {
    width: '100%',
    height: '100%',
    borderRadius: (width * 0.8) / 2,
  },
  logoWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  logoText: {
    fontSize: 52,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: 8,
    textShadowColor: 'rgba(139, 92, 246, 0.8)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 20,
    fontFamily: Platform.OS === 'ios' ? 'Helvetica Neue' : 'sans-serif-condensed',
  },
  subtitleWrapper: {
    alignItems: 'center',
    marginTop: 12,
  },
  subtitleText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#8B5CF6',
    letterSpacing: 4,
  },
  lineIndicator: {
    height: 2,
    width: 40,
    backgroundColor: '#EC4899',
    marginTop: 10,
    borderRadius: 1,
    shadowColor: '#EC4899',
    shadowOpacity: 0.8,
    shadowRadius: 5,
  },
});
