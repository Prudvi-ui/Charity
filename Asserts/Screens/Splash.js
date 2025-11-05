import React, { useEffect, useRef } from 'react';
import { StyleSheet, View, Image, Animated, Text } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';


const Splash = ({ navigation }) => {
    const scaleValue = useRef(new Animated.Value(0)).current;

   useEffect(() => {
    const checkLoginStatus = async () => {
      try {
        const relogin = await AsyncStorage.getItem('RELOGIN');
        const id = await AsyncStorage.getItem('_id');

        console.log('RELOGIN:', relogin);
        console.log('_id:', id);

        // Start logo animation
        Animated.timing(scaleValue, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }).start();

        // Wait for animation, then check login
        setTimeout(() => {
          if (relogin === 'true' && id && id.trim() !== '') {
            navigation.replace('Main');
          } else {
            navigation.replace('Login');
          }
        }, 2000);
      } catch (error) {
        console.error('Splash Error:', error);
        navigation.replace('Login');
      }
    };

    checkLoginStatus();
  }, []);


    return (
        <View style={styles.container}>
            <Animated.View
                style={[
                    styles.logoContainer,
                    {
                        transform: [{ scale: scaleValue }],
                    },
                ]}>
                <Image
                    source={require('../Images/logowithoutbg.png')}
                    style={styles.logo}
                />
                <Text style={{
                    alignSelf: 'center',
                    fontSize: 11,
                    color: 'red',
                    fontWeight: 'bold',
                    top: 5
                }}>ABABIL EDUCATIONAL SOCIAL CULTURAL SOCIETY</Text>
            </Animated.View>
            <Text style={styles.poweredBy}>POWERED BY</Text>
            <Text style={{
                alignSelf: 'center',
                fontSize: 15,
                color: 'blue',
                fontWeight: 'bold',
                top: 20
            }}>MABERU CREATIONS PVT LTD</Text>
        </View>
    );
};


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "white",
        justifyContent: 'center',
        alignItems: 'center',
    },
    logoContainer: {
        width: '80%',
        height: '80%',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: "white",
    },
    logo: {
        width: 310,
        height: 310,
        borderRadius: 250,
    },
    poweredBy: {
        alignSelf: 'center',
        fontSize: 12,
        color: 'black',
        fontWeight: 'bold',
        top:20

    },
});

export default Splash;
