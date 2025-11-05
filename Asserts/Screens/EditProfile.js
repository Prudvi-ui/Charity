import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, ScrollView, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { TextInput } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';

const EditProfile = ({ navigation }) => {
    const [email, setEmail] = useState('');
    const [gender, setGender] = useState('');
    const [name, setName] = useState('');
    const [phno, setPhno] = useState('');
    const [address, setAddress] = useState('');
    const [imageUri, setImageUri] = useState(null);
    const [loading, setLoading] = useState(false);
    const [image, setImage] = useState(null);


    // useEffect(() => {
    //     const loadUserData = async () => {
    //         const name = await AsyncStorage.getItem('NAME');
    //         const mail = await AsyncStorage.getItem('EMAIL');
    //         const mn = await AsyncStorage.getItem('NUMBER');
    //         const add = await AsyncStorage.getItem('address');
    //         const gen = await AsyncStorage.getItem('GENDER');

    //         setName(name || '');
    //         setEmail(mail || '');
    //         setPhno(mn || '');
    //         setAddress(add || '');
    //         setGender(gen || '');

    //         if (img) {
    //             // If `img` is already a full URL, use it directly
    //             setImage(img);
    //             setImageUri(`https://server.aescsociety.com/storage/userdp/${img}`);
    //         }
    //     };
    //     loadUserData();
    // }, []);

    useFocusEffect(
        useCallback(() => {
            const fetchData = async () => {
                try {
                    const id = await AsyncStorage.getItem('_id');
                    const nameValue = await AsyncStorage.getItem('NAME');
                    const mail = await AsyncStorage.getItem('EMAIL');
                    const mn = await AsyncStorage.getItem('NUMBER');
                    const count = await AsyncStorage.getItem('country');
                    const add = await AsyncStorage.getItem('address');
                    const gen = await AsyncStorage.getItem('GENDER');
                    const img = await AsyncStorage.getItem('Image');

                    setName(nameValue);
                    setEmail(mail);
                    setPhno(mn);
                    setAddress(add);
                    setGender(gen);
                    if (img) {
                        // If `img` is already a full URL, use it directly
                        setImage(img);
                        setImageUri(`https://server.aescsociety.com/storage/userdp/${img}`);
                    }
                } catch (error) {
                    console.error('Error retrieving data from AsyncStorage:', error);
                }
            };

            fetchData();

            // ✅ Return a cleanup function or nothing
            return () => { };
        }, [])
    );

    const handleUpdateProfile = async () => {
        const id = await AsyncStorage.getItem('_id');
        if (!id) {
            Alert.alert("Error", "User ID not found.");
            return;
        }

        setLoading(true);
        try {
            const formData = new FormData();
            formData.append('_id', id);
            formData.append('Name', name);
            formData.append('email', email);
            formData.append('mobileNumber', phno);
            formData.append('address', address);
            formData.append('gender', gender);

            if (imageUri) {
                const filename = imageUri.split('/').pop();
                const match = /\.(\w+)$/.exec(filename ?? '');
                const type = match ? `image/${match[1]}` : 'image';

                formData.append('image', {
                    uri: imageUri,
                    name: filename,
                    type,
                });
            }

            const response = await fetch('https://server.aescsociety.com/App/Donors/donor-update', {
                method: 'PUT',
                headers: {
                    Accept: 'application/json',
                    'Content-Type': 'multipart/form-data',
                },
                body: formData,
            });

            const responseText = await response.text();
            const data = JSON.parse(responseText);

            if (data.success === true) {
                Alert.alert('Success', 'Profile updated successfully!');
                await AsyncStorage.setItem('_id', data.donor._id || '');
                await AsyncStorage.setItem('NAME', data.donor.Name || '');
                await AsyncStorage.setItem('EMAIL', data.donor.email || '');
                await AsyncStorage.setItem('NUMBER', data.donor.mobileNumber || '');
                await AsyncStorage.setItem('country', data.donor.Country || '');
                await AsyncStorage.setItem('address', data.donor.address || '');
                await AsyncStorage.setItem('GENDER', data.donor.gender || '');
                await AsyncStorage.setItem('Image', data.donor.image || '');
            } else {
                Alert.alert('Error', data.message || 'Update failed.');
            }
        } catch (error) {
            console.error('Update Error:', error);
            Alert.alert('Error', 'Something went wrong while updating profile.');
        } finally {
            setLoading(false);
        }
    };

    const handleSelectImage = () => {
        launchImageLibrary({ mediaType: 'photo', quality: 1 }, response => {
            if (response.didCancel) {
                console.log('User cancelled image picker');
            } else if (response.errorCode) {
                console.log('ImagePicker Error:', response.errorMessage);
            } else {
                const uri = response.assets?.[0]?.uri;
                if (uri) {
                    setImageUri(uri);
                }
            }
        });
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                    <Icon name="arrow-left" size={30} color="white" />
                </TouchableOpacity>
                <Text style={styles.headerText}>Edit Profile</Text>
            </View>

            <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
                <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
                    <View style={styles.inputContainer}>
                        <TouchableOpacity onPress={handleSelectImage}>
                            <View style={styles.imageContainer}>
                                {/* Show default image while loading */}
                                {loading && (
                                    <Image
                                        source={require('../Images/account.png')}
                                        style={styles.image}
                                    />
                                )}

                                {/* Actual Image */}
                                <Image
                                    source={{ uri: imageUri }}
                                    style={[styles.image, loading && { position: 'absolute', opacity: 0 }]}
                                    onLoadStart={() => setLoading(true)}
                                    onLoadEnd={() => setLoading(false)}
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
                            right={<TextInput.Icon icon={'account-circle'} />}
                            style={styles.input}
                        />

                        <Text style={styles.inputLabel}>Email</Text>
                        <TextInput
                            placeholder="Enter your Email"
                            value={email}
                            onChangeText={setEmail}
                            mode="outlined"
                            outlineStyle={styles.inputOutline}
                            right={<TextInput.Icon icon={'email'} />}
                            style={styles.input}
                        />

                        <Text style={styles.inputLabel}>Phone Number</Text>
                        <TextInput
                            placeholder="Enter your Phone Number"
                            value={phno}
                            onChangeText={setPhno}
                            mode="outlined"
                            outlineStyle={styles.inputOutline}
                            right={<TextInput.Icon icon={'cellphone'} />}
                            style={styles.input}
                        />

                        <Text style={styles.inputLabel}>Gender</Text>
                        <TextInput
                            placeholder="Enter your Gender"
                            value={gender}
                            onChangeText={setGender}
                            mode="outlined"
                            outlineStyle={styles.inputOutline}
                            right={<TextInput.Icon icon={'chart-donut'} />}
                            style={styles.input}
                        />

                        <Text style={styles.inputLabel}>City</Text>
                        <TextInput
                            placeholder="Enter your City"
                            value={address}
                            onChangeText={setAddress}
                            mode="outlined"
                            outlineStyle={styles.inputOutline}
                            right={<TextInput.Icon icon={'map-marker-radius'} />}
                            style={styles.input}
                        />

                        <TouchableOpacity
                            style={[styles.saveButton, loading && { backgroundColor: '#999' }]}
                            onPress={handleUpdateProfile}
                            disabled={loading}
                        >
                            <Text style={styles.saveButtonText}>
                                {loading ? 'Saving...' : 'Save Changes'}
                            </Text>
                        </TouchableOpacity>

                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'black',
    },
    header: {
        backgroundColor: 'black',
        height: 30,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 10,

    },
    backButton: {
        marginRight: 10,
        top: 20
    },
    headerText: {
        color: '#fff',
        fontSize: 20,
        fontWeight: 'bold',
        top: 20

    },
    flex: {
        flex: 1,
    },
    scrollContainer: {
        paddingHorizontal: 20,
        paddingBottom: 30,
    },
    imageContainer: {
        alignItems: 'center',
        marginTop: 20,
    },
    image: {
        width: 150,
        height: 150,
        resizeMode: 'cover',
        borderRadius: 75,
        borderWidth: 2,
        borderColor: 'white',
    },

    label: {
        color: 'red',
        fontSize: 18,
        fontWeight: 'bold',
        marginTop: 10,
        textAlign: 'center',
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
        marginBottom: 35, // Add this line
        alignItems: 'center',
        justifyContent: 'center',
    },
    saveButtonText: {
        color: '#fff',
        fontSize: 20,
        fontWeight: 'bold'
    },
    ditIconContainer: {
        position: 'absolute',
        bottom: 5,
        right: 5,
        backgroundColor: '#00000088', // semi-transparent background
        borderRadius: 20,
        padding: 5,
    },
});

export default EditProfile;
