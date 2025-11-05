import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    FlatList,
    StyleSheet,
    TouchableOpacity,
    Alert
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useIsFocused } from '@react-navigation/native';

const Notifications = ({ navigation }) => {
    const [notification, setNotification] = useState([]);
    const [loading, setLoading] = useState(false);
    const isFocused = useIsFocused();

    const getNotification = async (id) => {
        setLoading(true);
        try {
            const response = await fetch('https://server.aescsociety.com/App/Notification/notifications');
            const responseText = await response.text();

            if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);

            const data = JSON.parse(responseText);
            console.log("Full Data from Server:", data);

            if (Array.isArray(data)) {
                const filterData = data.filter(item => item.donorId === id);
                console.log("Filtered Notifications:", filterData);
                setNotification(filterData);
            } else {
                Alert.alert('Error', 'Unexpected response from server.');
            }
        } catch (error) {
            console.error('Fetch Error:', error);
        } finally {
            setLoading(false);
        }
    };

const deleteNotification = async (notificationId) => {
  try {
    const url = `https://server.aescsociety.com/App/Notification/delete-notification`;
    console.log("🔗 Deleting URL:", url);

    const response = await fetch(url, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ _id: notificationId }), // ✅ Send _id in body
    });

    const responseText = await response.text();
    console.log("🧾 Raw Delete Response:", response.status, responseText);

    let responseData = {};
    try {
      responseData = JSON.parse(responseText);
    } catch (e) {
      console.warn("⚠️ Response not in JSON format");
    }

    if (response.ok && responseData.message === "Notification deleted successfully.") {
      setNotification(prev => prev.filter(n => n._id !== notificationId));
    } else {
      Alert.alert("Error", `Failed to delete notification. Status: ${response.status}`);
    }
  } catch (error) {
    console.error("❌ Delete Error:", error);
    Alert.alert("Error", "Something went wrong while deleting");
  }
};





    const NotificationCard = ({ item }) => {
        let icon = 'information';
        let color = '#999';

        if (
            item.notificationTitle === 'Login' ||
            item.notificationTitle === 'Profile Update' ||
            item.notificationTitle === 'Thank you for your donation'
        ) {
            icon = 'check-circle';
            color = '#ff4d4d';
        } else if (item.notificationTitle === 'Donation Canceled') {
            icon = 'close-circle';
            color = '#3399ff';
        }

        return (
            <View style={styles.card}>
                <View style={[styles.iconContainer, { backgroundColor: color }]}>
                    <Icon name={icon} size={24} color="#fff" />
                </View>
                <View style={styles.textContainer}>
                    <Text style={styles.title}>{item.notificationTitle}</Text>
                    <Text style={styles.message}>{item.message}</Text>
                </View>
                <TouchableOpacity onPress={() => deleteNotification(item._id)}>
                    <Icon name="delete" size={24} color="#ff3333" />
                </TouchableOpacity>
            </View>
        );
    };

    useEffect(() => {
        const fetchData = async () => {
            const id = await AsyncStorage.getItem('_id');
            console.log("Fetched id from AsyncStorage:", id);
            if (id) {
                getNotification(id);
            } else {
                console.warn("❗ _id not found in AsyncStorage");
            }
        };
        if (isFocused) {
            fetchData();
        }
    }, [isFocused]);


    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                    <Icon name="arrow-left" size={30} color="white" />
                </TouchableOpacity>
                <Text style={styles.headerText}>Notifications</Text>
            </View>

            <View style={{ top: 20, marginBottom: 100 }}>
                <FlatList
                    data={notification}
                    renderItem={({ item }) => <NotificationCard item={item} />}
                    keyExtractor={item => item._id}
                    contentContainerStyle={styles.list}
                />
            </View>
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
        height: 60,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 10,
        paddingTop: 15,
    },
    backButton: {
        marginRight: 10,
    },
    headerText: {
        color: '#fff',
        fontSize: 20,
        fontWeight: 'bold',
    },
    list: {
        paddingHorizontal: 10,
    },
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        padding: 15,
        marginVertical: 5,
        marginHorizontal: 10,
        borderRadius: 12,
        elevation: 3,
    },
    iconContainer: {
        width: 50,
        height: 50,
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15,
    },
    textContainer: {
        flex: 1,
    },
    title: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    message: {
        fontSize: 14,
        color: '#555',
    },
});

export default Notifications;

