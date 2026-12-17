import { useState } from 'react'
import { ActivityIndicator, StyleSheet, View } from 'react-native'
import { Link} from 'expo-router'
import { client } from '../lib/appwrite'
import ThemedButton from '../components/ThemedButton'
import ThemedView from '../components/ThemedView'
import ThemedLogo from '../components/ThemedLogo'
import ThemedText from '../components/ThemedText'
import Spacer from '../components/Spacer'

const Home = () => {
  const [isPinging, setIsPinging] = useState(false)
  const [pingStatus, setPingStatus] = useState('')

  const checkAppwriteConnection = async () => {
    setIsPinging(true)
    setPingStatus('')

    try {
      await client.ping()
      setPingStatus('Connected to Appwrite.')
    } catch (error) {
      setPingStatus(
        `Could not connect to Appwrite: ${error instanceof Error ? error.message : String(error)}`
      )
    } finally {
      setIsPinging(false)
    }
  }

  return (
    <ThemedView style={styles.container}>
        <ThemedLogo  />
        <Spacer height={20} />
      <ThemedText style={styles.title} title={true}>
        The Number 1
      </ThemedText>

      <Spacer height={10} />
      <ThemedText>Reading List App</ThemedText>
      <ThemedButton
        onPress={checkAppwriteConnection}
        disabled={isPinging}
        accessibilityRole="button"
        accessibilityLabel="Check Appwrite connection"
      >
        {isPinging ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <ThemedText style={styles.buttonText}>Ping Appwrite</ThemedText>
        )}
      </ThemedButton>
      {!!pingStatus && (
        <View accessibilityLiveRegion="polite">
          <ThemedText style={styles.pingStatus}>{pingStatus}</ThemedText>
        </View>
      )}
      <Spacer />

   <Link href="/login" style={styles.link}>
        <ThemedText>Login Page</ThemedText>
      </Link>
      <Link href="/register" style={styles.link}>
        <ThemedText>Register Page</ThemedText>
      </Link>
      <Link href="/profile" style={styles.link}>
        <ThemedText>Profile Page</ThemedText>
      </Link>
    </ThemedView>
  )
}

export default Home

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    title: {
        fontWeight: 'bold',
        fontSize: 18,
    },
    subtitle: {
        marginTop: 10,
        marginBottom: 10,   
    },
    buttonText: {
        color: '#fff',
        textAlign: 'center',
    },
    pingStatus: {
        maxWidth: 280,
        textAlign: 'center',
    },
    link: {
        marginVertical: 10,
        borderBottomWidth: 1,
    }

})