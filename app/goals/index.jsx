import { View, Text, StyleSheet, } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Link } from 'expo-router'


const Goals = () => {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Your Goals</Text>
      <Link href="../app/index" style={styles.loginButtonText}>
                Log Out
      </Link>
     </SafeAreaView>
       
  )
}

export default Goals

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#E2DFD2',
    flex: 1,
    paddingTop: 30,
  },
  title: {
    fontSize: 24,
    textAlign: 'center',
    marginBottom: 30,
  },
   loginButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
})