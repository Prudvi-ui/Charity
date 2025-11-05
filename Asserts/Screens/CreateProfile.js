// import React, { useState } from 'react';
// import { View, Text, TouchableOpacity, StyleSheet, Image, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
// import { TextInput } from 'react-native-paper';
// import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
// // 
// const CreateProfile = ({ navigation }) => {
//     const [email, setEmail] = useState('');
//     const [password, setPassword] = useState('');
//     const [name, setName] = useState('');
//     const [phno, setPhno] = useState('');
//     const [address, setAddress] = useState('');
//     const [confirmpassword, setConfirmPassword] = useState('');
//     const [visible, setVisible] = useState(false);
//     const [visible1, setVisible1] = useState(false);

//     return (
//         <View style={styles.container}>
//             {/* Header */}
//             <View style={styles.header}>
//                 <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
//                     <Icon name="arrow-left" size={30} color="white" />
//                 </TouchableOpacity>
//                 <Text style={styles.headerText}>Create Profile</Text>
//             </View>

//             {/* Scrollable Content */}
//             <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
//                 <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
//                     <View style={styles.inputContainer}>
//                         <View style={styles.imageContainer}>
//                             <Image style={styles.image} source={require('../Images/account.png')} />
//                         </View>

//                         {/* Name */}
//                         <Text style={styles.inputLabel}>Full Name</Text>
//                         <TextInput
//                             placeholder="Enter your Name"
//                             value={name}
//                             onChangeText={setName}
//                             mode="outlined"
//                             outlineStyle={styles.inputOutline}
//                             right={<TextInput.Icon icon={'account-circle'} />}
//                             style={styles.input}
//                         />

//                         {/* Email */}
//                         <Text style={styles.inputLabel}>Email</Text>
//                         <TextInput
//                             placeholder="Enter your Email"
//                             value={email}
//                             onChangeText={setEmail}
//                             mode="outlined"
//                             outlineStyle={styles.inputOutline}
//                             right={<TextInput.Icon icon={'email'} />}
//                             style={styles.input}
//                         />

//                         {/* Phone Number */}
//                         <Text style={styles.inputLabel}>Phone Number</Text>
//                         <TextInput
//                             placeholder="Enter your Phone Number"
//                             value={phno}
//                             onChangeText={setPhno}
//                             mode="outlined"
//                             outlineStyle={styles.inputOutline}
//                             right={<TextInput.Icon icon={'cellphone'} />}
//                             style={styles.input}
//                         />

//                         {/* Address */}
//                         <Text style={styles.inputLabel}>Gender</Text>
//                         <TextInput
//                             placeholder="Enter your Gender"
//                             value={address}
//                             onChangeText={setAddress}
//                             mode="outlined"
//                             outlineStyle={styles.inputOutline}
//                             right={<TextInput.Icon icon={'chart-donut'} />}
//                             style={styles.input}
//                         />
//                         <Text style={styles.inputLabel}>City</Text>
//                         <TextInput
//                             placeholder="Enter your City"
//                             value={address}
//                             onChangeText={setAddress}
//                             mode="outlined"
//                             outlineStyle={styles.inputOutline}
//                             right={<TextInput.Icon icon={ 'map-marker-radius'} />}
//                             style={styles.input}
//                         />


//                         {/* Sign Up Button */}
//                         <TouchableOpacity style={styles.saveButton} onPress={()=>navigation.navigate("SelectIntrest")}>
//                             <Text style={styles.saveButtonText}>Create Profile</Text>
//                         </TouchableOpacity>
//                     </View>
//                 </ScrollView>
//             </KeyboardAvoidingView>
//         </View>
//     );
// };

// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//         backgroundColor: 'black',
//     },
//     header: {
//         backgroundColor: 'black',
//         height: 80,
//         flexDirection: 'row',
//         alignItems: 'center',
//         paddingHorizontal: 10,

//     },
//     backButton: {
//         marginRight: 10,
//         top: 20
//     },
//     headerText: {
//         color: '#fff',
//         fontSize: 20,
//         fontWeight: 'bold',
//         top: 20

//     },
//     flex: {
//         flex: 1,
//     },
//     scrollContainer: {
//         paddingHorizontal: 20,
//         paddingBottom: 30,
//     },
//     imageContainer: {
//         alignItems: 'center',
//         marginTop: 20,
//     },
//     image: {
//         width: 200,
//         height: 150,
//         resizeMode: 'contain',
//     },
//     label: {
//         color: 'red',
//         fontSize: 18,
//         fontWeight: 'bold',
//         marginTop: 10,
//         textAlign: 'center',
//     },
//     inputContainer: {
//         marginVertical: 10,
//         paddingBottom: 30,
//     },
//     inputLabel: {
//         color: 'white',
//         fontSize: 16,
//         marginBottom: 5,
//     },
//     input: {
//         backgroundColor: 'white',
//         marginBottom: 20,
//     },
//     inputOutline: {
//         borderRadius: 10,
//         borderColor: 'white',
//     },
//     saveButton: {
//         backgroundColor: '#28a745',
//         padding: 15,
//         borderRadius: 10,
//         marginTop: 10,
//         marginBottom: 35, // Add this line
//         alignItems: 'center',
//         justifyContent: 'center',
//     },
//     saveButtonText: {
//         color: '#fff',
//         fontSize: 20,
//         fontWeight: 'bold'
//     },
// });

// export default CreateProfile;

import React, { useState, useEffect } from 'react';
import {
    View, Text, TouchableOpacity, StyleSheet, Image,
    ScrollView, KeyboardAvoidingView, Platform, Alert
} from 'react-native';
import { TextInput } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
const CreateProfile = ({ navigation }) => {
    const [email, setEmail] = useState('');
    const [name, setName] = useState('');
    const [phno, setPhno] = useState('');
    const [gender, setGender] = useState('');
    const [city, setCity] = useState('');
    const [imageUri, setImageUri] = useState(null);
    const [address, setAddress] = useState('');


    useEffect(() => {
        const fetchData = async () => {
            try {
                console.log("id------------>", name)
                const id = await AsyncStorage.getItem('_id');
                const name = await AsyncStorage.getItem('NAME');
                const mail = await AsyncStorage.getItem('EMAIL');
                const mn = await AsyncStorage.getItem('NUMBER');
                const count = await AsyncStorage.getItem('country');
                const add = await AsyncStorage.getItem('address');
                const gen = await AsyncStorage.getItem('GENDER');

                setName(name);
                setEmail(mail);
                setPhno(mn);
                setAddress(add);
                setGender(gen);
                // You can store `id` and `count` if needed as well
            } catch (error) {
                console.error('Error retrieving data from AsyncStorage:', error);
            }
        };

        fetchData();
    }, []);
    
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

            const resText = await response.text();
            const result = JSON.parse(resText);

            if (response.ok && result.success) {
                Alert.alert('Success', 'Profile updated successfully!', [
                    { text: 'OK', onPress: () => navigation.goBack() },
                ]);
            } else {
                Alert.alert('Error', result.message || 'Update failed.');
            }
        } catch (error) {
            console.error('Update Error:', error);
            Alert.alert('Error', 'Something went wrong while updating profile.');
        } finally {
            setLoading(false);
        }
    };

    const handleSelectImage = () => {
        launchImageLibrary(
            {
                mediaType: 'photo',
                quality: 1,
            },
            response => {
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
            }
        );
    };

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                    <Icon name="arrow-left" size={30} color="white" />
                </TouchableOpacity>
                <Text style={styles.headerText}>Create Profile</Text>
            </View>

            {/* Scrollable Content */}
            <KeyboardAvoidingView
                style={styles.flex}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            >
                <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
                    <View style={styles.inputContainer}>
                        {/* Profile Image */}
                        <TouchableOpacity onPress={handleSelectImage}>
                            <View style={styles.imageContainer}>
                                <Image
                                    style={styles.image}
                                    source={imageUri ? { uri: imageUri } : require('../Images/account.png')}
                                />
                            </View>
                        </TouchableOpacity>

                        {/* Name */}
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

                        {/* Email */}
                        <Text style={styles.inputLabel}>Email</Text>
                        <TextInput
                            placeholder="Enter your Email"
                            value={email}
                            onChangeText={setEmail}
                            mode="outlined"
                            outlineStyle={styles.inputOutline}
                            right={<TextInput.Icon icon={'email'} />}
                            style={styles.input}
                            keyboardType="email-address"
                            autoCapitalize="none"
                        />

                        {/* Phone Number */}
                        <Text style={styles.inputLabel}>Phone Number</Text>
                        <TextInput
                            placeholder="Enter your Phone Number"
                            value={phno}
                            onChangeText={setPhno}
                            mode="outlined"
                            outlineStyle={styles.inputOutline}
                            right={<TextInput.Icon icon={'cellphone'} />}
                            style={styles.input}
                            keyboardType="phone-pad"
                        />

                        {/* Gender */}
                        <Text style={styles.inputLabel}>Gender</Text>
                        <TextInput
                            placeholder="Enter your Gender"
                            value={gender}
                            onChangeText={setGender}
                            mode="outlined"
                            outlineStyle={styles.inputOutline}
                            right={<TextInput.Icon icon={'gender-male-female'} />}
                            style={styles.input}
                        />

                        {/* City */}
                        <Text style={styles.inputLabel}>Address</Text>
                        <TextInput
                            placeholder="Enter your City"
                            value={address}
                            onChangeText={setAddress}
                            mode="outlined"
                            outlineStyle={styles.inputOutline}
                            right={<TextInput.Icon icon={'map-marker-radius'} />}
                            style={styles.input}
                        />


                        {/* Create Profile Button */}
                        <TouchableOpacity
                            style={styles.saveButton}
                            onPress={() => navigation.navigate("Main")}
                        >
                            <Text style={styles.saveButtonText}>Create Profile</Text>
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
        height: 80,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 10,
    },
    backButton: {
        marginRight: 10,
        top: 20,
    },
    headerText: {
        color: '#fff',
        fontSize: 20,
        fontWeight: 'bold',
        top: 20,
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
});

export default CreateProfile;
