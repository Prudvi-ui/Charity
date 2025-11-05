import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, Image, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { ProgressBar } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { Calendar } from 'react-native-calendars';
import AsyncStorage from '@react-native-async-storage/async-storage';

const MyDonations = ({ navigation }) => {
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
    const [causes, setCauses] = useState([]);
    const [loading, setLoading] = useState(false);
    const today = new Date().toISOString().split('T')[0];
    const getCauses = async (id) => {
        setLoading(true);
        try {
            const response = await fetch('https://server.aescsociety.com/App/Donations/all-donations');
            const responseText = await response.text();

            console.log("Raw response text:", responseText); // Debugging raw API response

            if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);

            // Safely parse the JSON response
            let parsed;
            try {
                parsed = JSON.parse(responseText);
            } catch (parseError) {
                console.error("JSON parsing failed:", parseError);
                Alert.alert('Error', 'Invalid JSON format from server.');
                return;
            }

            // Extract actual data array from response
            let data = [];
            if (Array.isArray(parsed)) {
                data = parsed;
            } else if (Array.isArray(parsed?.donors)) {
                data = parsed.donors;
            } else {
                console.warn("Unexpected API structure:", parsed);
                Alert.alert('Error', 'Unexpected response structure from server.');
                return;
            }

            console.log("AsyncStorage ID:", id);
            console.log("Parsed Donations Data:", data);

            // Filter the causes by donorId
            const filterData = data.filter((item) => item.donorId === id);
            console.log("Filtered Causes Data:", filterData);
            setCauses(filterData);

        } catch (error) {
            console.error("Error fetching causes:", error);
            // navigation.navigate('Nointernet');
        } finally {
            setLoading(false);
        }
    };


    useEffect(() => {
        const fetchData = async () => {
            try {
                const id = await AsyncStorage.getItem('_id');
                console.log("Fetched ID from AsyncStorage:", id);

                if (id) {
                    getCauses(id);
                } else {
                    console.warn("ID not found in AsyncStorage");
                }
            } catch (error) {
                console.error("Error fetching ID from AsyncStorage:", error);
            }
        };

        fetchData();
    }, []);


    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity>
                    <View style={styles.iconBox}>
                        <Text style={styles.headerText}></Text>
                    </View>
                </TouchableOpacity>
                <Text style={styles.headerText}>My Donation</Text>
                <TouchableOpacity>
                    <View style={styles.iconBox}>
                        <Text style={styles.headerText}></Text>
                    </View>
                </TouchableOpacity>
            </View>

            <ScrollView>
                <Calendar
                    current={selectedDate}
                    onDayPress={(day) => {
                        if (day.dateString !== today) {
                            setSelectedDate(day.dateString);
                        }
                    }}
                    markedDates={{
                        [selectedDate]: {
                            selected: true,
                            selectedColor: '#4caf50',
                        },
                    }}
                    theme={{
                        backgroundColor: '#eef8e9',
                        calendarBackground: '#eef8e9',
                        textSectionTitleColor: '#000',
                        selectedDayBackgroundColor: '#4caf50',
                        selectedDayTextColor: '#ffffff',
                        todayTextColor: '#4caf50',
                        dayTextColor: '#000',
                        arrowColor: '#4caf50',
                        monthTextColor: '#000',
                        textMonthFontWeight: 'bold',
                        margin: 10,
                    }}
                    style={{ margin: 10, borderTopRightRadius: 25, borderTopLeftRadius: 25 }}
                />

                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>My donation ({causes.length})</Text>
                    {/* <Text style={styles.seeAll}>See All</Text> */}
                </View>

                <View style={{ marginBottom: 200 }}>
                    <FlatList
                        data={causes}
                        keyExtractor={(item) => item._id}
                        renderItem={({ item }) => (
                            <View style={styles.card}>
                                <View style={{ flexDirection: 'row' }}>
                                    <Image
                                        source={{
                                            uri: item.Image
                                                ? `https://server.aescsociety.com/storage/causeimages/${item.Image}`
                                                : 'https://via.placeholder.com/45',
                                        }}
                                        style={styles.cardImage}
                                    />
                                    <View style={styles.cardContent}>
                                        <Text style={styles.cardTitle}>{item.title}</Text>
                                        <Text style={styles.details}>Date: {new Date(item.donatedAt).toDateString()}</Text>

                                        {/* <ProgressBar
                                            progress={item.progress}
                                            color="#4caf50"
                                            style={styles.progressBar}
                                        /> */}
                                        <View style={styles.donatedRow}>
                                            <Text style={styles.donatedText}>
                                                You have donated {item.amount}
                                            </Text>
                                            <TouchableOpacity
                                                style={styles.donateAgainBtn}
                                                onPress={() => navigation.navigate('Donation', { cardData: item })}
                                            >
                                                <Text style={styles.donateAgainText}>Donate Again</Text>
                                            </TouchableOpacity>
                                        </View>
                                    </View>
                                </View>

                            </View>
                        )}
                        contentContainerStyle={{ paddingBottom: 20, flexGrow: 1 }}
                        ListEmptyComponent={() => (
                            <View style={{ alignItems: 'center', marginTop: 50 }}>
                                <Image
                                    source={require('../Images/nodonations1.png')} // 👈 replace with your actual image path
                                    style={{ width: 200, height: 200, resizeMode: 'contain' }}
                                />
                                <Text style={{ marginTop: 10, fontSize: 16, color: '#555' }}>No donations found</Text>
                            </View>
                        )}
                    />
                </View>
            </ScrollView>
        </View>
    );
};
const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: 'black' },
    header: {
        backgroundColor: 'black',
        height: 80,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 10, justifyContent: 'space-between',
        top: 20
    },
    backButton: {
        marginRight: 10,
        top: 20
    },
    headerText: { color: 'white', fontSize: 20, fontWeight: 'bold' },

    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 15,
        marginTop: 20,
    },

    calendarContainer: { padding: 16 },
    month: { fontSize: 16, fontWeight: 'bold', marginBottom: 10, color: 'white' },
    calendarDummy: {
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 20,
        borderRadius: 10,
        alignItems: 'center',
        color: "white"
    },

    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        marginTop: 16,
    },
    sectionTitle: { fontSize: 16, fontWeight: 'bold', color: 'white' },
    seeAll: { color: 'green' },

    card: {
        backgroundColor: '#fff',
        margin: 10,
        padding: 10,
        borderRadius: 12,
        elevation: 2,
    },
    cardImage: {
        width: 80,
        height: 80,
        borderRadius: 10,
        marginRight: 10,
    },
    cardContent: { flex: 1 },
    cardTitle: { fontWeight: 'bold', fontSize: 14 },
    raisedAmount: { color: 'green', fontSize: 12, marginVertical: 4 },
    progressBar: { height: 8, borderRadius: 10 },
    infoRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 4,
    },
    infoText: { fontSize: 12, color: '#555' },

    donatedRow: {
        marginTop: 10,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    donatedText: { fontSize: 13, color: '#4caf50' },
    donateAgainBtn: {
        borderWidth: 1,
        borderColor: '#4caf50',
        paddingHorizontal: 12,
        // paddingVertical: 6,
        borderRadius: 20,
    },
    donateAgainText: { color: '#4caf50', fontWeight: 'bold' },

    bottomNav: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        paddingVertical: 12,
        borderTopWidth: 1,
        borderColor: '#eee',
        backgroundColor: '#fff',
    },
    activeIcon: {
        backgroundColor: '#4caf50',
        padding: 10,
        borderRadius: 20,
    },
});

export default MyDonations;
