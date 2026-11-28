import { StyleSheet, Text, useColorScheme, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

function HomeScreen() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaView
      style={[styles.container, isDarkMode && styles.darkContainer]}
    >
      <View style={styles.content}>
        <Text style={styles.eyebrow}>BADALOG</Text>
        <Text
          accessibilityRole="header"
          style={[styles.title, isDarkMode && styles.darkText]}
        >
          바다로그
        </Text>
        <Text
          style={[styles.description, isDarkMode && styles.darkDescription]}
        >
          새로운 기록을 시작해 보세요.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4FAFC',
  },
  darkContainer: {
    backgroundColor: '#0B1820',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    padding: 28,
  },
  eyebrow: {
    color: '#239EB8',
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 3,
    marginBottom: 12,
  },
  title: {
    color: '#143747',
    fontSize: 36,
    fontWeight: '700',
    marginBottom: 16,
  },
  darkText: {
    color: '#F4FAFC',
  },
  description: {
    color: '#526E7A',
    fontSize: 17,
    lineHeight: 26,
  },
  darkDescription: {
    color: '#ADC5D0',
  },
});

export default HomeScreen;
