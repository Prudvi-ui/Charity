import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Linking,
  Alert,
  StyleSheet,
  ScrollView,
  Platform,
  Image,
  KeyboardAvoidingView,
  StatusBar,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { SafeAreaView } from 'react-native-safe-area-context';

const ContactUsScreen = ({ navigation }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [phno, setPhno] = useState('');
  const [sub, setSub] = useState('');

  const handleSubmit = async () => {
    if (!name || !email || !message || !phno || !sub) {
      Alert.alert('Validation', 'All fields are required.');
      return;
    }
    setLoading(true);
    try {
      const response = await fetch('https://server.aescsociety.com/App/contactUs/create-ContactSupport', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          Name: name,
          email: email,
          Content: message,
          phoneNumber: phno,
          subject: sub,
        }),
      });

      const responseText = await response.text();
      const data = JSON.parse(responseText);

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      if (data.message === 'contact added successfully') {
        Alert.alert('Success', 'Your message has been sent!');
        setName('');
        setEmail('');
        setPhno('');
        setSub('');
        setMessage('');
        navigation.goBack();
      } else {
        Alert.alert('Error', data?.message || 'Something went wrong');
      }
    } catch (error) {
      console.error('Contact Us Error:', error);
      Alert.alert('Error', 'Something went wrong. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const handleEmailPress = () => {
    Linking.openURL('mailto:asocialculturalsociety@gmail.com');
  };

  const handleWhatsAppPress = () => {
    const phoneNumber = '9052976223';
    const text = 'Hello, I need support.';
    const url = `whatsapp://send?phone=${phoneNumber}&text=${text}`;

    Linking.canOpenURL(url)
      .then(supported => {
        if (supported) {
          Linking.openURL(url);
        } else {
          Alert.alert('Error', 'WhatsApp is not installed');
        }
      });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="black" barStyle="light-content" />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.scrollContainer} keyboardShouldPersistTaps="handled">
          <View style={styles.header}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Icon name="arrow-left" size={30} color="white" />
            </TouchableOpacity>
            <Text style={styles.headerText}>Contact Us</Text>
          </View>

          <View style={styles.imageContainer}>
            <Image style={styles.image} source={require('../Images/logowithoutbg.png')} />
            <Text style={styles.label}>ABABIL EDUCATIONAL SOCIAL CULTURAL SOCIETY</Text>
          </View>

          <View style={styles.form}>
            <TextInput
              style={styles.input}
              placeholder="Your Name"
              value={name}
              onChangeText={setName}
            />
            <TextInput
              style={styles.input}
              placeholder="Your Email"
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
            />
            <TextInput
              style={styles.input}
              placeholder="Phone Number"
              value={phno}
              onChangeText={setPhno}
            />
            <TextInput
              style={styles.input}
              placeholder="Subject"
              value={sub}
              onChangeText={setSub}
            />
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Your Message"
              multiline
              numberOfLines={5}
              value={message}
              onChangeText={setMessage}
            />
            <TouchableOpacity style={styles.button} onPress={handleSubmit} disabled={loading}>
              <Text style={styles.buttonText}>{loading ? 'Sending...' : 'Send Message'}</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.contactRow}>
            <TouchableOpacity onPress={handleEmailPress} style={styles.iconButton}>
              <Icon name="email" size={28} color="#007aff" />
              <Text style={styles.iconText}>Email</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={handleWhatsAppPress} style={styles.iconButton}>
              <Icon name="whatsapp" size={28} color="#25D366" />
              <Text style={styles.iconText}>WhatsApp</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default ContactUsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
  },
  scrollContainer: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    gap: 10,
  },
  headerText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  imageContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  image: {
    width: 200,
    height: 150,
    resizeMode: 'contain',
  },
  label: {
    color: 'red',
    fontSize: 15,
    fontWeight: 'bold',
    marginTop: 10,
    textAlign: 'center',
  },
  form: {
    marginBottom: 20,
  },
  input: {
    backgroundColor: '#fff',
    paddingHorizontal: 15,
    paddingVertical: Platform.OS === 'ios' ? 15 : 10,
    borderRadius: 10,
    marginBottom: 15,
    borderColor: '#ccc',
    borderWidth: 1,
  },
  textArea: {
    height: 120,
    textAlignVertical: 'top',
  },
  button: {
    backgroundColor: 'green',
    paddingVertical: 14,
    borderRadius: 10,
    marginTop: 10,
  },
  buttonText: {
    textAlign: 'center',
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  contactRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 10,
  },
  iconButton: {
    alignItems: 'center',
  },
  iconText: {
    marginTop: 5,
    color: '#ccc',
    fontSize: 14,
  },
});
