import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ImageBackground,
  Image,
} from 'react-native';
import { useRouter } from 'expo-router';

export default function Welcome() {
  const router = useRouter();

  return (
    <ImageBackground
      source={require('../assets/welcome-bg.jpeg')}
      style={styles.background}
      resizeMode="cover"
    >
      {/* Bottom Card */}
      <View style={styles.card}>
        {/* Logo Box */}
        <View style={styles.logoBox}>
          <Image
            source={require('../assets/logo.jpeg')}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        <Text style={styles.title}>
          Nourish Your Body,{'\n'}Nurture Our Planet.
        </Text>

        <TouchableOpacity
          style={styles.primaryBtn}
          onPress={() => router.push('/role')}
        >
          <Text style={styles.primaryText}>Sign Up</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryBtn}
          onPress={() => router.push('/login')}
        >
          <Text style={styles.secondaryText}>Login</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: 'flex-end',
  },

  card: {
    backgroundColor: '#fff',
    paddingTop: 36,
    paddingBottom: 28,
    paddingHorizontal: 28,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    alignItems: 'center',
  },

  logoBox: {
    width: 72,
    height: 72,
    backgroundColor: '#fff',
    borderRadius: 18,
    marginTop: -76,
    marginBottom: 20,
    justifyContent: 'center',
    alignItems: 'center',

    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },

  logo: {
    width: 42,
    height: 42,
  },

  title: {
    fontSize: 20,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 26,
    color: '#222',
    fontFamily: 'serif',
  },

  primaryBtn: {
    backgroundColor: '#4CAF50',
    width: '100%',
    paddingVertical: 14,
    borderRadius: 25,
    marginBottom: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },

  primaryText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: '600',
    fontSize: 16,
  },

  secondaryBtn: {
    width: '100%',
    paddingVertical: 14,
    borderRadius: 25,
    borderWidth: 1.5,
    borderColor: '#4CAF50',
    alignItems: 'center',
    justifyContent: 'center',
  },

  secondaryText: {
    color: '#4CAF50',
    textAlign: 'center',
    fontWeight: '600',
    fontSize: 16,
  },
});
