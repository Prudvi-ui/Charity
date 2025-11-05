import React, { useState } from 'react';
import {
    View, Text, TouchableOpacity, StyleSheet, Image, Alert,
    KeyboardAvoidingView, Platform, ScrollView, StatusBar
} from 'react-native';
import { TextInput } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import { SafeAreaView } from 'react-native-safe-area-context';

const Signup = ({ navigation }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [name, setName] = useState('');
    const [phno, setPhno] = useState('');
    const [address, setAddress] = useState('');
    const [visible, setVisible] = useState(false);
    const [loading, setLoading] = useState(false);
    const [country, setCountry] = useState('');
    const [referralCode, setReferralCode] = useState('');
    const [gender, setGender] = useState('');
    const [imageUri, setImageUri] = useState(null);

    const handleSelectImage = () => {
        Alert.alert(
            "Select Image",
            "Open Gallery",
            [
                {
                    text: "Gallery",
                    onPress: () => {
                        launchImageLibrary({ mediaType: 'photo', quality: 1 }, response => {
                            if (!response.didCancel && !response.errorCode) {
                                const uri = response.assets?.[0]?.uri;
                                if (uri) setImageUri(uri);
                            }
                        });
                    }
                },
                { text: "Cancel", style: "cancel" }
            ]
        );
    };
    const handleSignup = async () => {
        if (!name) {
            Alert.alert('Validation Error', 'Please fill in your name');
            return;
        }

        if (!email) {
            Alert.alert('Validation Error', 'Please fill in your email');
            return;
        }

        if (!phno) {
            Alert.alert('Validation Error', 'Please fill in your phone number');
            return;
        }

        if (!country) {
            Alert.alert('Validation Error', 'Please fill in your country');
            return;
        }

        if (!address) {
            Alert.alert('Validation Error', 'Please fill in your address');
            return;
        }

        if (!password) {
            Alert.alert('Validation Error', 'Please enter a password');
            return;
        }

        if (!confirmPassword) {
            Alert.alert('Validation Error', 'Please confirm your password');
            return;
        }

        if (password !== confirmPassword) {
            Alert.alert('Error', 'Passwords do not match');
            return;
        }

        if (!gender) {
            Alert.alert('Validation Error', 'Please select your gender');
            return;
        }

        if (!imageUri) {
            Alert.alert('Validation Error', 'Please upload your image');
            return;
        }

        setLoading(true);

        try {
            const formData = new FormData();
            formData.append('Name', name);
            formData.append('email', email);
            formData.append('mobileNumber', phno);
            formData.append('Country', country);
            formData.append('address', address);
            formData.append('password', password);
            formData.append('gender', gender);
            formData.append('referralCode', referralCode);

            if (imageUri) {
                const filename = imageUri.split('/').pop();
                const match = /\.(\w+)$/.exec(filename ?? '');
                const type = match ? `image/${match[1]}` : `image`;

                formData.append('image', {
                    uri: imageUri,
                    name: filename,
                    type,
                });
            }

            const response = await fetch('https://server.aescsociety.com/App/Donors/register', {
                method: 'POST',
                headers: {
                    Accept: 'application/json',
                    'Content-Type': 'multipart/form-data',
                },
                body: formData,
            });

            const responseText = await response.text();
            const data = JSON.parse(responseText);

            if (data.message === 'Donor added successfully') {
                Alert.alert('Success', 'Registration Successful!');
                navigation.navigate('Login');
            } else {
                Alert.alert('Error', data?.message || 'Registration failed');
            }
        } catch (error) {
            Alert.alert('Error', 'Something went wrong. Please try again later.');
        } finally {
            setLoading(false);
        }
    };


    return (
        <SafeAreaView style={styles.container}>
            <StatusBar backgroundColor="black" barStyle="light-content" />
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                    <Icon name="arrow-left" size={30} color="white" />
                </TouchableOpacity>
                <Text style={styles.headerText}>SignUp</Text>
            </View>

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{ flex: 1 }}
            >
                <ScrollView contentContainerStyle={styles.scrollContainer} keyboardShouldPersistTaps="handled">
                    <View style={styles.inputContainer}>
                        <TouchableOpacity onPress={handleSelectImage}>
                            <View style={styles.imageContainer}>
                                <Image
                                    style={styles.image}
                                    source={imageUri ? { uri: imageUri } : require('../Images/account.png')}
                                />
                                <TouchableOpacity style={styles.editIconContainer} onPress={handleSelectImage}>
                                    <Icon name="lead-pencil" size={20} color="#fff" />
                                </TouchableOpacity>
                            </View>
                        </TouchableOpacity>
                        <Text style={styles.inputLabel}>Full Name</Text>
                        <TextInput
                            placeholder="Enter your Name"
                            value={name}
                            onChangeText={setName}
                            mode="outlined"
                            outlineStyle={styles.inputOutline}
                            style={styles.input}
                        />
                        <Text style={styles.inputLabel}>Gender</Text>
                        <TextInput
                            placeholder="Enter your Gender"
                            value={gender}
                            onChangeText={setGender}
                            mode="outlined"
                            outlineStyle={styles.inputOutline}
                            style={styles.input}
                        />
                        <Text style={styles.inputLabel}>Email</Text>
                        <TextInput
                            placeholder="Enter your Email"
                            value={email}
                            onChangeText={setEmail}
                            mode="outlined"
                            outlineStyle={styles.inputOutline}
                            style={styles.input}
                        />
                        <Text style={styles.inputLabel}>Phone Number</Text>
                        <TextInput
                            placeholder="Enter your Phone Number"
                            value={phno}
                            onChangeText={setPhno}
                            mode="outlined"
                            outlineStyle={styles.inputOutline}
                            style={styles.input}
                        />
                        <Text style={styles.inputLabel}>Country</Text>
                        <TextInput
                            placeholder="Enter your Country"
                            value={country}
                            onChangeText={setCountry}
                            mode="outlined"
                            outlineStyle={styles.inputOutline}
                            style={styles.input}
                        />
                        <Text style={styles.inputLabel}>Address</Text>
                        <TextInput
                            placeholder="Enter your Address"
                            value={address}
                            onChangeText={setAddress}
                            mode="outlined"
                            outlineStyle={styles.inputOutline}
                            style={styles.input}
                        />
                        <Text style={styles.inputLabel}>Password</Text>
                        <TextInput
                            placeholder="Enter your Password"
                            value={password}
                            onChangeText={setPassword}
                            secureTextEntry={!visible}
                            mode="outlined"
                            outlineStyle={styles.inputOutline}
                            right={<TextInput.Icon icon={visible ? 'eye-off' : 'eye'} onPress={() => setVisible(!visible)} />}
                            style={styles.input}
                        />
                        <Text style={styles.inputLabel}>Confirm Password</Text>
                        <TextInput
                            placeholder="Re-enter your Password"
                            value={confirmPassword}
                            onChangeText={setConfirmPassword}
                            secureTextEntry={!visible}
                            mode="outlined"
                            outlineStyle={styles.inputOutline}
                            style={styles.input}
                        />
                        <Text style={styles.inputLabel}>Referral Code</Text>
                        <TextInput
                            placeholder="Enter your Referral Code"
                            value={referralCode}
                            onChangeText={setReferralCode}
                            mode="outlined"
                            outlineStyle={styles.inputOutline}
                            right={<TextInput.Icon icon="tag" />}
                            style={styles.input}
                        />

                        <TouchableOpacity style={styles.saveButton} onPress={handleSignup} disabled={loading}>
                            <Text style={styles.saveButtonText}>
                                {loading ? 'Signing Up...' : 'Sign Up'}
                            </Text>
                        </TouchableOpacity>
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
    header: {
        backgroundColor: 'black',
        // height: 60,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 10,
    },
    backButton: {
        marginRight: 10,
    },
    headerText: {
        color: '#fff',
        fontSize: 20,
        fontWeight: 'bold',
    },
    scrollContainer: {
        paddingHorizontal: 20,
        paddingBottom: 40,
        flexGrow: 1,
    },
    imageContainer: {
        alignItems: 'center',
        marginTop: 20,
    },
    image: {
        width: 200,
        height: 150,
        resizeMode: 'contain',
        borderRadius: 10,
    },
    inputContainer: {
        marginVertical: 10,
        paddingBottom: 30,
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
    saveButton: {
        backgroundColor: '#28a745',
        padding: 15,
        borderRadius: 10,
        marginTop: 10,
        marginBottom: 35,
        alignItems: 'center',
        justifyContent: 'center',
    },
    saveButtonText: {
        color: '#fff',
        fontSize: 20,
        fontWeight: 'bold',
    },
    editIconContainer: {
        position: 'absolute',
        bottom: 5,
        right: 5,
        backgroundColor: '#00000088', // semi-transparent background
        borderRadius: 20,
        padding: 5,
    },
});

export default Signup;
