import { View, Text, TextInput, TouchableOpacity, Alert, StyleSheet,Image } from 'react-native';
import React, { useState, useRef } from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

export default function CreatePin({ route, navigation }) {
    // const { mode } = route.params;
    const [otp, setOtp] = useState(['', '', '', '']);
    const [isSubmitting, setIsSubmitting] = useState(false);


    const textInputs = useRef([]);

    const handleOtpChange = (text, index) => {
        const newOtp = [...otp];
        newOtp[index] = text;
        setOtp(newOtp);
        if (text && index < 3) {
            textInputs.current[index + 1]?.focus();
        }
    };

    const handleSubmit = () => {
        const otpString = otp.join('');
        if (otpString.length === 4) {
            setIsSubmitting(true);

            setTimeout(() => {
                setIsSubmitting(false);
                Alert.alert('Pin Verified', 'The Pin has been verified successfully!', [
                    {
                        text: 'OK',
                        onPress: () => navigation.navigate('Main'),
                    },
                ]);
            }, 2000);
        } else {
            Alert.alert('Invalid Pin', 'Please enter the complete Pin.');
        }
    };

    const handleResendOtp = () => {
        Alert.alert('Pin Resent', `A new OTP has been sent to your ${mode === 'mobile' ? 'mobile number' : 'email'}.`);
    };

    return (
        <View style={{ flex: 1, backgroundColor: 'black' }}>
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                    <Icon name="arrow-left" size={30} color="white" />
                </TouchableOpacity>
                <Text style={styles.headerText}>Enter Pin</Text>
            </View>

            <View style={styles.inputContainer}>
                <View style={styles.imageContainer}>
                    <Image style={styles.image} source={require('../Images/logowithoutbg.png')} />
                    <Text style={styles.label}>ABABIL CHARITABLE SOCIETY</Text>
                </View>
                </View>
                <Text style={{
                    fontSize: 16, color: 'white', marginBottom: 20, textAlign: 'center', marginTop: 50,
                }}>
                    Please check the Pin sent to your
                </Text>

                <View style={{ flexDirection: 'row', justifyContent: 'center', marginBottom: 20 }}>
                    {otp.map((digit, index) => (
                        <TextInput
                            key={index}
                            ref={(ref) => textInputs.current[index] = ref}
                            style={{
                                borderWidth: 1, borderColor: 'white', fontSize: 20, width: 60, height: 60, marginHorizontal: 5, borderRadius: 5, color: "white"
                                , textAlign: 'center',
                            }}
                            secureTextEntry={true}
                            keyboardType='number-pad'
                            maxLength={1}
                            onChangeText={(text) => handleOtpChange(text, index)}
                            value={digit}
                        />
                    ))}
                </View>

                <TouchableOpacity
                    style={{
                        backgroundColor: 'green', padding: 10, borderRadius: 8, alignItems: 'center', marginBottom: 20, width: 150, alignSelf: 'center',
                    }}
                    onPress={handleSubmit}
                    disabled={isSubmitting}
                >
                    <Text style={{
                        color: 'white', fontSize: 16, fontWeight: 'bold',
                    }}>
                        {isSubmitting ? 'Verifying...' : 'create Pin'}
                    </Text>
                </TouchableOpacity>


            </View>
            );
}
            const styles = StyleSheet.create({
                header: {
                backgroundColor: 'black',
            height: 80,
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
    imageContainer: {
        alignItems: 'center',
        marginTop: 20,
    },
    image: {
        width: 200,
        height: 150,
        resizeMode: 'contain',
    },
    label: {
        color: 'red',
        fontSize: 18,
        fontWeight: 'bold',
        marginTop: 10,
        textAlign: 'center',
    },
})