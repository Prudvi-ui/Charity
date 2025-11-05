import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    FlatList,
    TouchableOpacity,
    StyleSheet,
    Image,
    Alert,
    StatusBar,
} from 'react-native'; import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Share from 'react-native-share';
import { useRoute } from "@react-navigation/native";
import AsyncStorage from '@react-native-async-storage/async-storage';


const Fundraising = ({ navigation }) => {
    const [causes, setCauses] = useState([]);
    const [loading, setLoading] = useState(false);

    const getCauses = async (id) => {
        setLoading(true);
        try {
            const response = await fetch('https://server.aescsociety.com/App/Donations/all-donations');
            const responseText = await response.text();

            if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);

            let parsed;
            try {
                parsed = JSON.parse(responseText);
            } catch (parseError) {
                console.error("JSON parsing failed:", parseError);
                Alert.alert('Error', 'Invalid JSON format from server.');
                return;
            }

            let data = Array.isArray(parsed) ? parsed : Array.isArray(parsed?.donors) ? parsed.donors : [];

            const filterData = data.filter((item) => item.donorId === id);
            setCauses(filterData);
        } catch (error) {
            console.error("Error fetching causes:", error);
            Alert.alert('Error', 'Failed to load fundraising data');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const fetchData = async () => {
            try {
                const id = await AsyncStorage.getItem('_id');
                if (id) {
                    getCauses(id);
                } else {
                    console.warn("User ID not found in AsyncStorage");
                }
            } catch (error) {
                console.error("AsyncStorage Error:", error);
            }
        };

        fetchData();
    }, []);

    const renderItem = ({ item }) => {
        const onShare = async () => {
            const appLink = "https://play.google.com/store/apps/details?id=com.aescsociety";
            const imageUrl = item.Image
                ? `https://server.aescsociety.com/storage/causeimages/${item.Image}`
                : "https://via.placeholder.com/100";
           const refcode= await AsyncStorage.getItem('referralCode')
            const shareOptions = {
                title: "Check out this Fund!",
                message: `Take a look at this Fund: ${item.title}\nAmount: ₹${item.amount}\nReferralCode: ${refcode}\nDownload the app: ${appLink}`,
                url: imageUrl, // this shares the image
                failOnCancel: false,
            };

            try {
                await Share.open(shareOptions);
            } catch (error) {
                console.log("Error sharing:", error);
            }
        };

        return (
            <TouchableOpacity onPress={() => navigation.navigate('Donation', { cardData: item })}>
                <View style={styles.card}>
                    <View style={styles.cardContent}>
                        <Image
                            source={{
                                uri: item.Image
                                    ? `https://server.aescsociety.com/storage/causeimages/${item.Image}`
                                    : "https://via.placeholder.com/100"
                            }}
                            style={styles.image}
                        />
                        <View style={styles.cardText}>
                            <Text style={styles.title}>{item.title}</Text>
                            <Text style={styles.raisedText}>₹{item.amount} donated</Text>
                            <Text style={styles.details}>Date: {new Date(item.donatedAt).toDateString()}</Text>
                        </View>
                    </View>
                    <View style={styles.actions}>
                        <TouchableOpacity style={styles.actionButton} onPress={onShare}>
                            <Icon name="share-variant" size={20} color="#4CAF50" />
                            <Text style={styles.actionText}>Share</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </TouchableOpacity>
        );
    };

    return (
        <View style={styles.container}>
            <StatusBar backgroundColor="black" barStyle="light-content" />
            <View style={styles.header}>
                <Text style={styles.headerText}>My Fundraising</Text>
            </View>
            <View style={{ marginBottom: 130, top: 30 }}>
                <FlatList
                    data={causes}
                    keyExtractor={(item) => item._id?.toString()}
                    renderItem={renderItem}
                    contentContainerStyle={{ paddingBottom: 20, flexGrow: 1 }}
                    ListEmptyComponent={() => (
                        <View style={{ alignItems: 'center', marginTop: 50 }}>
                            <Image
                                source={require('../Images/nodonations1.png')}
                                style={{ width: 200, height: 200, resizeMode: 'contain' }}
                            />
                            <Text style={{ marginTop: 10, fontSize: 16, color: '#555' }}>
                                No donations found
                            </Text>
                        </View>
                    )}
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: 'black', padding: 16 },
    header: {
        backgroundColor: 'black',
        // height: 80,
        flexDirection: 'row',
        alignItems: 'center',
        alignSelf: "center",
        paddingHorizontal: 10, justifyContent: 'space-between'
    },
    headerText: { color: 'white', fontSize: 20, fontWeight: 'bold' },
    tabHeader: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 16 },
    activeTab: { color: '#00ff99', fontWeight: 'bold' },
    inactiveTab: { color: '#aaa' },
    card: { backgroundColor: '#333', padding: 12, marginVertical: 8, borderRadius: 12 },
    cardContent: { flexDirection: 'row', alignItems: 'center' },
    image: { width: 80, height: 80, borderRadius: 8 },
    cardText: { marginLeft: 12, flex: 1 },
    title: { color: 'white', fontSize: 16, fontWeight: 'bold' },
    raisedText: { color: '#00ff99' },
    details: { color: '#aaa' },
    buttonRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
    actionText: { color: '#00ff99', marginHorizontal: 8 },
    resultButton: { backgroundColor: 'green', padding: 6, borderRadius: 8 },
    resultText: { color: 'white' },
    thankButton: { backgroundColor: 'green', padding: 6, borderRadius: 8, marginLeft: 'auto' },
    actions: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginTop: 5,
    },
    actionButton: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    actionText: {
        fontSize: 14,
        color: '#4CAF50',
        marginLeft: 5,
    },
    progressBarBackground: {
        height: 6,
        backgroundColor: '#ccc',
        borderRadius: 4,
        marginVertical: 6,
    },
    progressBarFill: {
        height: 6,
        backgroundColor: 'green',
        borderRadius: 4,
    },
});

export default Fundraising;
