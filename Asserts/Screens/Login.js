import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
} from 'react-native';
import { TextInput } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SafeAreaView } from 'react-native-safe-area-context';

const Login = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [visible, setVisible] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);
    try {
      const response = await fetch('https://server.aescsociety.com/App/Donors/login', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: email,
          password: password
        }),
      });

      const responseText = await response.text();
      console.log('Response Text:', responseText);

      if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);

      const data = JSON.parse(responseText);
      console.log('Parsed Response Data:', data);

      if (data.message === 'Login successful') {
        await AsyncStorage.setItem('_id', data.donor._id || " ");
        await AsyncStorage.setItem('NAME', data.donor.Name || " ");
        await AsyncStorage.setItem('EMAIL', data.donor.email || " ");
        await AsyncStorage.setItem('NUMBER', data.donor.mobileNumber || " ");
        await AsyncStorage.setItem('country', data.donor.Country || " ");
        await AsyncStorage.setItem('address', data.donor.address || " ");
        await AsyncStorage.setItem('GENDER', data.donor.gender || " ");
        await AsyncStorage.setItem('Image', data.donor.image || " ");
        await AsyncStorage.setItem('referralCode', data.donor.referralCode || " ");
        await AsyncStorage.setItem('RELOGIN', JSON.stringify(true));

        navigation.navigate('Main');
      } else {
        Alert.alert('Error', data?.message || 'Login failed');
      }
    } catch (error) {
      console.error('Login Error:', error);
      Alert.alert('Error', 'Something went wrong. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="black" barStyle="light-content" />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.flex}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <Image style={styles.image} source={require('../Images/logowithoutbg.png')} />
          <Text style={styles.label}>ABABIL EDUCATIONAL SOCIAL CULTURAL SOCIETY</Text>

          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Name/email</Text>
            <TextInput
              placeholder="Enter your Name"
              value={email}
              onChangeText={setEmail}
              mode="outlined"
              outlineStyle={styles.inputOutline}
              style={styles.input}
            />

            <Text style={styles.inputLabel}>Password</Text>
            <TextInput
              placeholder="Enter your password"
              value={password}
              onChangeText={setPassword}
              mode="outlined"
              secureTextEntry={!visible}
              right={<TextInput.Icon icon={visible ? 'eye-off' : 'eye'} onPress={() => setVisible(!visible)} />}
              outlineStyle={styles.inputOutline}
              style={styles.input}
            />

            <TouchableOpacity style={styles.forgotContainer} onPress={() => navigation.navigate("Setpassword")}>
              <Text style={styles.forgotText}>Forgot Password?</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.saveButton} onPress={handleLogin} disabled={loading}>
              <Text style={styles.saveButtonText}>{loading ? 'Loading...' : 'Login'}</Text>
            </TouchableOpacity>

            <View style={styles.signupContainer}>
              <Text style={styles.signupText}>Don't have Account? </Text>
              <TouchableOpacity onPress={() => navigation.navigate("Signup")}>
                <Text style={styles.signupLink}>SignUp</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: 200,
    height: 150,
    marginTop: 30,
  },
  label: {
    color: 'red',
    fontSize: 15,
    marginTop: 10,
    marginBottom: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  inputContainer: {
    width: '100%',
  },
  inputLabel: {
    color: 'white',
    fontSize: 16,
    marginBottom: 5,
  },
  input: {
    backgroundColor: 'white',
    marginBottom: 20,
  },
  inputOutline: {
    borderRadius: 10,
    borderColor: 'white',
  },
  forgotContainer: {
    alignItems: 'flex-end',
    marginBottom: 20,
  },
  forgotText: {
    color: 'white',
    fontSize: 16,
  },
  saveButton: {
    backgroundColor: '#28a745',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20,
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  signupContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  signupText: {
    color: 'white',
    fontSize: 16,
  },
  signupLink: {
    color: 'blue',
    fontSize: 16,
  },
});

export default Login;
