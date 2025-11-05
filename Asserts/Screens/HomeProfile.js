import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity, Alert, Modal } from 'react-native';
import { Avatar } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';
import Share from 'react-native-share';

const ProfileScreen = ({ navigation }) => {
    const [category, setCategory] = useState([]);
    const [loading, setLoading] = useState(false);
    const [email, setEmail] = useState('');
    const [name, setName] = useState('');
    const [phno, setPhno] = useState('');
    const [profile, setProfile] = useState('');

    const [gender, setGender] = useState('');
    const [city, setCity] = useState('');
    const [imageUri, setImageUri] = useState('');
    const [address, setAddress] = useState('');
    const [TotalDonationAmount, setTotalDonationAmount] = useState([]);

    const [logoutVisible, setLogoutVisible] = useState(false);

    const settingsOptions = [
        { id: 1, label: 'Profile', icon: 'account', navigation: 'EditProfile' },
        { id: 2, label: 'Notification', icon: 'bell', navigation: 'Notifications' },
        { id: 5, label: 'Contact Us', icon: 'help-circle', navigation: 'Help' },
        { id: 6, label: 'Invite Friends', icon: 'account-multiple', action: 'share' },
        { id: 7, label: 'Logout', icon: 'logout' },
    ];

    const handlePress = (item) => {
        if (item.navigation) {
            navigation.navigate(item.navigation);
        } else if (item.action === 'share') {
            onShare();
        } else if (item.label === 'Logout') {
            setLogoutVisible(true);
        }
    };

    const renderItem = ({ id, label, icon, navigation, action }) => (
        <TouchableOpacity
            key={id}
            style={styles.optionContainer}
            onPress={() => handlePress({ id, label, icon, navigation, action })}
        >
            <View style={styles.iconCircle}>
                <Icon name={icon} size={22} color="#fff" />
            </View>
            <Text style={styles.optionText}>{label}</Text>
            <Icon name="chevron-right" size={24} color="#666" style={{ marginLeft: 'auto' }} />
        </TouchableOpacity>
    );

    const getCategories = async () => {
        setLoading(true);
        try {
            const response = await fetch('https://server.aescsociety.com/App/categories/categories');
            const responseText = await response.text();
            if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
            const data = JSON.parse(responseText);
            console.log("Categories Data:", data);
            if (Array.isArray(data)) setCategory(data);
            else Alert.alert('Error', 'Unexpected response from server.');
        } catch (error) {
            console.log('Category fetch error:', error);
            navigation.navigate("Nointernet");
        } finally {
            setLoading(false);
        }
    };

    const fetchTotalDonation = async () => {
        try {
            const rawId = await AsyncStorage.getItem('_id');
            const id = rawId?.trim();

            if (!id) {
                console.warn("❗ No donor ID found in AsyncStorage");
                return;
            }

            const donationsRes = await fetch("https://server.aescsociety.com/App/Donations/all-donations");
            const donationsData = await donationsRes.json();

            // ✅ Correct key here
            const donations = donationsData?.donors || [];

            const donorDonations = donations.filter(donation =>
                donation.donorId?.trim() === id
            );

            console.log("🧾 Matched Donations for donor", id, donorDonations);

            const totalAmount = donorDonations.reduce((sum, donation) => {
                const amount = Number(donation.amount);
                return sum + (isNaN(amount) ? 0 : amount);
            }, 0);

            console.log("💰 Total Donation for ID", id, "=", totalAmount);
            setTotalDonationAmount(totalAmount);

        } catch (error) {
            console.error("❌ Error calculating total donation:", error);
        }
    };

    useFocusEffect(
        useCallback(() => {
            const fetchData = async () => {
                try {
                    const id = await AsyncStorage.getItem('_id');
                    console.log("id===>", id)
                    const nameValue = await AsyncStorage.getItem('NAME');
                    const mail = await AsyncStorage.getItem('EMAIL');
                    const mn = await AsyncStorage.getItem('NUMBER');
                    const count = await AsyncStorage.getItem('country');
                    const add = await AsyncStorage.getItem('address');
                    const gen = await AsyncStorage.getItem('GENDER');
                    setName(nameValue);
                    setEmail(mail);
                    setPhno(mn);
                    setAddress(add);
                    setGender(gen);
                } catch (error) {
                    console.error('Error retrieving data from AsyncStorage:', error);
                }
            };

            fetchData();

            // ✅ Return a cleanup function or nothing
            return () => { };
        }, [])
    );

    useEffect(() => {
        const fetchData = async () => {
            try {
                const image = await AsyncStorage.getItem('Image');
                if (image) {
                    setImageUri(image);
                    // setImageLoaded(true); // force rerender when image is ready
                }
            } catch (e) {
                console.error(e);
            }
        };
        fetchData();
    }, []);

    useEffect(() => {
        const fetchData = async () => {
            try {
                await fetchTotalDonation();
                await getCategories();
            } catch (error) {
                console.error('Data fetch error:', error);
            }
        };

        fetchData();
    }, []);

    

    const onShare = async () => {
        const refcode = await AsyncStorage.getItem('referralCode');
        const appLink = "https://play.google.com/store/apps/details?id=com.aescsociety";

        const shareOptions = {
            title: "Check out this Fund!",
            message: `Use my Referral Code: ${refcode}\nDownload the app: ${appLink}`,
            failOnCancel: false,
        };

        try {
            await Share.open(shareOptions);
        } catch (error) {
            console.log("Error sharing:", error);
        }
    };


    const imageURL = imageUri
        ? `https://server.aescsociety.com/storage/userdp/${imageUri}`
        : "https://randomuser.me/api/portraits/men/1.jpg";
    return (
        <ScrollView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                {/* <TouchableOpacity onPress={() => navigation.navigate("EditProfile")}>
                    <Avatar.Icon size={40} icon="account" color="white" style={{ backgroundColor: 'green' }} />
                </TouchableOpacity> */}
                <Text style={styles.headerTitle}>Profile Two</Text>
                <View style={styles.headerIcons}>
                    <TouchableOpacity>
                        <Text></Text>
                    </TouchableOpacity>
                    {/* <Icon name="dots-horizontal" size={24} color="white" /> */}
                </View>
            </View>

            {/* Profile Section */}
            <View style={styles.imageContainer}>
                <View style={{ flexDirection: 'row', gap: 10, alignItems: 'center' }}>
                    <View style={{ justifyContent: 'flex-start', }}>
                        <Text style={styles.name}>{name}</Text>
                        <Text style={styles.name}>{email}</Text>
                        <Text style={styles.name}>{phno}</Text>
                    </View>
                    {loading && (
                        <Image
                            source={require('../Images/account.png')}
                            style={styles.image}
                        />
                    )}
                    <Image
                        source={{ uri: imageURL }}
                        style={[styles.image, loading && { position: 'absolute', opacity: 0 }]}
                        onLoadStart={() => setLoading(true)}
                        onLoadEnd={() => setLoading(false)}
                    />
                </View>

                {/* Interests */}
                <View style={styles.interests}>

                    {/* Top Up Card */}
                    {/* <Text style={{ top: 15, color: 'white', fontSize: 15, fontWeight: 'bold' }}>Your Donated Amount</Text> */}

                    <View style={{ top: 20 }}>
                        <ScrollView contentContainerStyle={styles.scroll}>
                            {settingsOptions.map(renderItem)}
                        </ScrollView>

                        <Modal
                            visible={logoutVisible}
                            transparent
                            animationType="fade"
                            onRequestClose={() => setLogoutVisible(false)}
                        >
                            <View style={styles.modalOverlay}>
                                <View style={styles.modalContent}>
                                    <Text style={styles.modalTitle}>Are you sure?</Text>
                                    <Text style={styles.modalMessage}>Do you want to log out?</Text>
                                    <View style={styles.modalActions}>
                                        <TouchableOpacity
                                            style={[styles.modalButton, styles.cancelButton]}
                                            onPress={() => setLogoutVisible(false)}
                                        >
                                            <Text style={styles.buttonText}>Cancel</Text>
                                        </TouchableOpacity>
                                        <TouchableOpacity
                                            style={[styles.modalButton, styles.logoutButton]}
                                            onPress={() => {
                                                setLogoutVisible(false);
                                                navigation.replace('Login');
                                            }}
                                        >
                                            <Text style={styles.buttonText}>Logout</Text>
                                        </TouchableOpacity>
                                    </View>
                                </View>
                            </View>
                        </Modal>
                    </View>
                </View>
            </View>
        </ScrollView>
    );
};

export default ProfileScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'black',

    },
    scroll: {
        paddingHorizontal: 15,
        paddingTop: 10,
        width: '100%',

    }, modalOverlay: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.5)',
    },
    modalContent: {
        width: 300,
        backgroundColor: 'white',
        padding: 20,
        borderRadius: 10,
        alignItems: 'center',
    },
    modalTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    modalMessage: {
        fontSize: 14,
        color: '#555',
        marginBottom: 20,
    },
    modalActions: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
    },
    modalButton: {
        flex: 1,
        paddingVertical: 12,
        borderRadius: 5,
        alignItems: 'center',
        marginHorizontal: 5,
    },
    cancelButton: {
        backgroundColor: 'gray',
    },
    logoutButton: {
        backgroundColor: 'red',
    },
    buttonText: {
        color: 'white',
        fontSize: 16,
    },
    optionContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#f8f8f8',
        borderRadius: 10,
        padding: 12,
        marginBottom: 10,
    },
    iconCircle: {
        backgroundColor: '#4CAF50',
        borderRadius: 25,
        width: 36,
        height: 36,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    optionText: {
        fontSize: 16,
        color: '#000',
    },
    header: {
        marginTop: 30,
        paddingHorizontal: 20,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    headerIcons: {
        flexDirection: 'row',
        gap: 20,
    },
    profileSection: {
        alignItems: 'center',
        paddingHorizontal: 20,
    },
    avatar: {
        width: 90,
        height: 90,
        borderRadius: 45,
        marginVertical: 10,
    },
    name: {
        top: 10,
        fontSize: 18,
        fontWeight: 'bold',
        color: "white"

    },
    followerRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        width: '100%',
        marginTop: 20,
    },
    followerBox: {
        alignItems: 'center',
    },
    followerCount: {
        fontSize: 18,
        fontWeight: 'bold',
        color: "white"
    },
    followerLabel: {
        fontSize: 12,
        color: "white"

    },
    circle: {
        width: 30,
        height: 30,
        borderRadius: 15,
        backgroundColor: '',
    },
    balance: {
        flex: 1,
        marginLeft: 10,
        fontSize: 20,
        color: "white",
        fontWeight: 'bold'

    },
    topUpButton: {
        borderWidth: 1,
        borderColor: 'green',
        paddingHorizontal: 15,
        paddingVertical: 5,
        borderRadius: 20,
    },
    topUpText: {
        color: "green",
        fontWeight: 'bold',

    },
    aboutSection: {
        marginTop: 25,
        width: '100%',
    },
    sectionTitle: {
        fontWeight: 'bold',
        fontSize: 16,
        color: 'white',
        margin: 20
    },
    aboutText: {
        marginTop: 5,
        color: 'white',
    },
    interests: {
        width: '100%',
        marginTop: 20,
    },
    interestHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        color: "white",
        gap: 10,
    },
    interestTags: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 10,
    },
    tag: {
        borderColor: 'green',
        borderWidth: 1,
        borderRadius: 20,
        paddingVertical: 5,
        paddingHorizontal: 15,
    },
    tagText: {
        color: 'green',
        fontSize: 13,
    },
    image: {
        width: 100,
        height: 100,
        resizeMode: 'cover',
        borderRadius: 75,
        borderWidth: 2,
        borderColor: 'white',
    },

    imageContainer: {
        alignItems: 'center',
        borderRadius: 30,
        marginTop: 20,
        margin: 10
    },
});
