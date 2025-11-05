// import React, { useState, useEffect } from 'react';
// import {
//     View,
//     Text,
//     StyleSheet,
//     Image,
//     // TextInput,
//     TouchableOpacity,
//     Alert,
//     ScrollView,
//     KeyboardAvoidingView,
//     Platform,
//     StatusBar,
// } from 'react-native'; import { TextInput } from 'react-native-paper';
// import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
// import { SafeAreaView } from 'react-native-safe-area-context';

// const Setpassword = ({ navigation }) => {
//     const [password, setPassword] = useState('');
//     const [confirmpassword, setConfirmPassword] = useState('');
//     const [visible, setVisible] = useState(false);
//     const [visible1, setVisible1] = useState(false);
//     const [name, setName] = useState('');
//     const [loading, setLoading] = useState(false);

//     const resetpassword = async () => {

//         if (password !== confirmpassword) {
//             Alert.alert('Error', 'Passwords do not match');
//             return;
//         }

//         setLoading(true);

//         try {

//             const response = await fetch('https://server.aescsociety.com/App/Donors/forgot-password', {
//                 method: 'POST',
//                 headers: {
//                     "Accept": 'application/json',
//                     'Content-Type': 'application/json',
//                 },
//                 body: JSON.stringify({
//                     email: name,
//                     newPassword: password
//                 }),
//             });

//             const responseText = await response.text();
//             console.log('Response Text:', responseText);


//             const data = JSON.parse(responseText);
//             console.log('Parsed Response Data:', data);

//             if (data.message === 'Password updated successfully') {
//                 Alert.alert('Success', 'Registration Successful!');
//                 navigation.navigate('Login');
//             } else {
//                 Alert.alert('Error', data?.message || 'Registration failed');
//             }
//         } catch (error) {
//             // console.error('Signup Error:', error);
//             Alert.alert('Invalid Email Or Password');
//         } finally {
//             setLoading(false);
//         }
//     };

//     return (
//         <View style={styles.container}>
//             {/* Header */}
//             <View style={styles.header}>
//                 <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
//                     <Icon name="arrow-left" size={30} color="white" />
//                 </TouchableOpacity>
//                 <Text style={styles.headerText}>Generate Password</Text>
//             </View>

//             {/* Scrollable Content */}
//             <SafeAreaView style={{ flex: 1, backgroundColor: 'black' }}>
//                 <StatusBar backgroundColor="black" barStyle="light-content" />
//                 <KeyboardAvoidingView
//                     behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
//                     style={{ flex: 1 }}
//                 >
//                     <View style={{height:"100%"}}>
//                         <ScrollView
//                             contentContainerStyle={styles.container}
//                             keyboardShouldPersistTaps="handled"
//                         >                <View style={styles.inputContainer}>
//                                 <View style={styles.imageContainer}>
//                                     <Image style={styles.image} source={require('../Images/logowithoutbg.png')} />
//                                     <Text style={styles.label}>ABABIL EDUCATIONAL SOCIAL CULTURAL SOCIETY</Text>
//                                 </View>

//                                 {/* Name */}
//                                 <View style={{ top: 50 }}>
//                                     <Text style={styles.inputLabel}>Past Mail-Id</Text>
//                                     <TextInput
//                                         placeholder="Enter your Email"
//                                         value={name}
//                                         onChangeText={setName}
//                                         mode="outlined"
//                                         outlineStyle={styles.inputOutline}
//                                         style={styles.input}
//                                     />
//                                     <Text style={styles.inputLabel}>New Password</Text>
//                                     <TextInput
//                                         placeholder="Enter your New Password"
//                                         value={password}
//                                         onChangeText={setPassword}
//                                         mode="outlined"
//                                         secureTextEntry={!visible}
//                                         right={<TextInput.Icon icon={visible ? 'eye-off' : 'eye'} onPress={() => setVisible(!visible)} />}
//                                         outlineStyle={styles.inputOutline}
//                                         style={styles.input}
//                                     />

//                                     {/* Confirm Password */}
//                                     <Text style={styles.inputLabel}>Confirm Password</Text>
//                                     <TextInput
//                                         placeholder="Enter your Confirm Password"
//                                         value={confirmpassword}
//                                         onChangeText={setConfirmPassword}
//                                         mode="outlined"
//                                         secureTextEntry={!visible1}
//                                         right={<TextInput.Icon icon={visible1 ? 'eye-off' : 'eye'} onPress={() => setVisible1(!visible1)} />}
//                                         outlineStyle={styles.inputOutline}
//                                         style={styles.input}
//                                     />


//                                     {/* Sign Up Button */}
//                                     <TouchableOpacity style={styles.saveButton} onPress={resetpassword} disabled={loading}>
//                                         <Text style={styles.saveButtonText}>
//                                             {loading ? 'Reset...' : 'Reset'}
//                                         </Text>
//                                     </TouchableOpacity>
//                                 </View>
//                             </View>
//                         </ScrollView>
//                     </View>
//                 </KeyboardAvoidingView>
//             </SafeAreaView>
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
//         height: 60,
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
//         fontSize: 15,
//         fontWeight: 'bold',
//         marginTop: 10,
//         textAlign: 'center',
//     },
//     inputContainer: {
//         marginVertical: 10,
//         paddingBottom: 30,
//         margin: 10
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
//         marginBottom: 35,
//         alignItems: 'center',
//         justifyContent: 'center',
//     },
//     saveButtonText: {
//         color: '#fff',
//         fontSize: 20,
//         fontWeight: 'bold',
//     },
// });

// export default Setpassword;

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
import { SafeAreaView } from 'react-native-safe-area-context';

const Setpassword = ({ navigation }) => {
    const [password, setPassword] = useState('');
    const [confirmpassword, setConfirmPassword] = useState('');
    const [visible, setVisible] = useState(false);
    const [visible1, setVisible1] = useState(false);
    const [name, setName] = useState('');
    const [loading, setLoading] = useState(false);

    const resetpassword = async () => {
        if (password !== confirmpassword) {
            Alert.alert('Error', 'Passwords do not match');
            return;
        }

        setLoading(true);

        try {
            const response = await fetch('https://server.aescsociety.com/App/Donors/forgot-password', {
                method: 'POST',
                headers: {
                    "Accept": 'application/json',
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    email: name,
                    newPassword: password,
                }),
            });

            const responseText = await response.text();
            console.log('Response Text:', responseText);

            const data = JSON.parse(responseText);
            console.log('Parsed Response Data:', data);

            if (data.message === 'Password updated successfully') {
                Alert.alert('Success', 'Password updated successfully!');
                navigation.navigate('Login');
            } else {
                Alert.alert('Error', data?.message || 'Update failed');
            }
        } catch (error) {
            Alert.alert('Invalid Email');
        } finally {
            setLoading(false);
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar backgroundColor="black" barStyle="light-content" />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                    <Icon name="arrow-left" size={30} color="white" />
                </TouchableOpacity>
                <Text style={styles.headerText}>Generate Password</Text>
            </View>

            {/* Scrollable Content */}
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{ flex: 1 }}
            >
                <ScrollView
                    contentContainerStyle={styles.scrollContent}
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                >
                    <View style={styles.inputContainer}>
                        {/* Logo & Title */}
                        <View style={styles.imageContainer}>
                            <Image style={styles.image} source={require('../Images/logowithoutbg.png')} />
                            <Text style={styles.label}>ABABIL EDUCATIONAL SOCIAL CULTURAL SOCIETY</Text>
                        </View>

                        {/* Email */}
                        <Text style={styles.inputLabel}>Past Mail-Id</Text>
                        <TextInput
                            placeholder="Enter your Email"
                            value={name}
                            onChangeText={setName}
                            mode="outlined"
                            outlineStyle={styles.inputOutline}
                            style={styles.input}
                        />

                        {/* New Password */}
                        <Text style={styles.inputLabel}>New Password</Text>
                        <TextInput
                            placeholder="Enter your New Password"
                            value={password}
                            onChangeText={setPassword}
                            mode="outlined"
                            secureTextEntry={!visible}
                            right={<TextInput.Icon icon={visible ? 'eye-off' : 'eye'} onPress={() => setVisible(!visible)} />}
                            outlineStyle={styles.inputOutline}
                            style={styles.input}
                        />

                        {/* Confirm Password */}
                        <Text style={styles.inputLabel}>Confirm Password</Text>
                        <TextInput
                            placeholder="Enter your Confirm Password"
                            value={confirmpassword}
                            onChangeText={setConfirmPassword}
                            mode="outlined"
                            secureTextEntry={!visible1}
                            right={<TextInput.Icon icon={visible1 ? 'eye-off' : 'eye'} onPress={() => setVisible1(!visible1)} />}
                            outlineStyle={styles.inputOutline}
                            style={styles.input}
                        />

                        {/* Submit Button */}
                        <TouchableOpacity
                            style={styles.saveButton}
                            onPress={resetpassword}
                            disabled={loading}
                        >
                            <Text style={styles.saveButtonText}>
                                {loading ? 'Resetting...' : 'Reset'}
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
        // height: 20,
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
    scrollContent: {
        paddingHorizontal: 20,
        paddingBottom: 40,
        backgroundColor: 'black',
        flexGrow: 1,
    },
    imageContainer: {
        alignItems: 'center',
        marginBottom: 20,
        marginTop: 10,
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
    inputContainer: {
        flex: 1,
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
        alignItems: 'center',
        justifyContent: 'center',
    },
    saveButtonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
});

export default Setpassword;
