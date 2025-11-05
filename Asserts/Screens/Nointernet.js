import { View, Text, ImageBackground, TouchableOpacity, ActivityIndicator, Image } from 'react-native';
import React, { useState } from 'react';
// import LottieView from 'lottie-react-native';


export default function Network({ navigation }) {
    const [loading, setLoading] = useState(false);


    const handleRetry = () => {
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
        }, 2000);
    };


    return (
        <View style={{ backgroundColor: 'black', flex: 1, justifyContent: 'center' }}>
            {/* <ImageBackground
                source={require('../Image/RK.png')}
                resizeMode="cover"
                style={{ flex: 1, justifyContent: 'center' }}
            > */}
            <View style={{alignItems:"center"}}>
                <Image style={{
                    width: 250,
                    height: 250,
                    marginTop: 30,
                }} source={require('../Images/Nointernet.png')} />
            </View>
            <Text
                style={{
                    fontSize: 20,
                    textAlign: 'center',
                    color: 'white',
                }}
            >
                Oops! We are not able to connect
            </Text>
            <Text
                style={{
                    fontSize: 15,
                    textAlign: 'center',
                    color: 'white',
                    marginTop: 10,
                }}
            >
                Please check your internet connection
            </Text>


            <TouchableOpacity
                style={{
                    backgroundColor: 'green',
                    width: '30%',
                    alignSelf: 'center',
                    borderRadius: 10,
                    marginBottom: 80,
                    marginTop: 20,
                    flexDirection: 'row',
                    justifyContent: 'center',
                    alignItems: 'center',
                    paddingVertical: 7,
                }}
                onPress={handleRetry}
                disabled={loading}
            >
                {loading ? (
                    <ActivityIndicator color="white" />
                ) : (
                    <Text
                        style={{
                            fontSize: 16,
                            color: 'white',
                            textAlign: 'center',
                            fontWeight: 'bold',
                        }}
                    >
                        Try Again
                    </Text>
                )}
            </TouchableOpacity>
            {/* </ImageBackground> */}
        </View>
    );
}
