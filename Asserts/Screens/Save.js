import React, { useState,useRef } from 'react';
import {
    View,
    Text,
    Image,
    ScrollView,
    TouchableOpacity,
    StyleSheet,
    StatusBar,
    FlatList,
    card,
    TextInput,
    Animated,
    Dimensions
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Swiper from 'react-native-swiper';
import { Card } from 'react-native-paper';
import { PanGestureHandler, State } from 'react-native-gesture-handler';


const dummyData = [
    {
        id: '1',
        title: 'Health in Mind is a service',
        amount: '5,2251',
        donors: '5,2251',
        daysLeft: 2,
        image: require('../Images/banner1.jpeg'), // replace with your image
        progress: 0.7,
    },
    {
        id: '2',
        title: 'Education Support for Kids',
        amount: '4,000',
        donors: '3,800',
        daysLeft: 3,
        image: require('../Images/banner2.jpg'),
        progress: 0.95,
    },
    {
        id: '3',
        title: 'Medical Aid for Family',
        amount: '10,000',
        donors: '7,200',
        daysLeft: 5,
        image: require('../Images/banner3.jpg'),
        progress: 0.72,
    },
];

const { height } = Dimensions.get('window');

const Save = ({ navigation }) => {
    const [selectedTab, setSelectedTab] = useState('All');
    const [search, setSearch] = useState('');
    const [selectedItem, setSelectedItem] = useState(null);

    const translateY = useRef(new Animated.Value(height)).current;
    const handleCardPress = (item) => {
        setSelectedItem(item);
        Animated.timing(translateY, {
            toValue: 0,
            duration: 300,
            useNativeDriver: true,
        }).start();
    };

    const closeBottomSheet = () => {
        Animated.timing(translateY, {
            toValue: height,
            duration: 300,
            useNativeDriver: true,
        }).start();
    };
    const renderCard = ({ item }) => (
        <View style={styles.card}>
            <Image source={item.image} style={styles.cardImage} />
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardSubtext}>
                <Text style={styles.amount}>{item.amount}</Text> Found reside from {item.amount}
            </Text>
            <View style={styles.progressBarBackground}>
                <View style={[styles.progressBarFill, { width: `${item.progress * 100}%` }]} />
            </View>
            <View style={styles.cardFooter}>
                <Text style={styles.footerText}>{item.donors} Donators</Text>
                <Text style={styles.footerText}>{item.daysLeft} days left</Text>
            </View>
        </View>
    );


    const filteredData =
        selectedTab === 'All'
            ? dummyData
            : dummyData.filter((item) => item.category === selectedTab)
    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                    <Icon name="arrow-left" size={30} color="white" />
                </TouchableOpacity>
                <Text style={styles.headerText}>BookMark</Text>
            </View>
            <StatusBar backgroundColor="#fff" barStyle="dark-content" />
            {/* Header */}

            <ScrollView>

                {/* Urgent Fundraising */}


                {/* Filter Buttons */}
                <View style={styles.filterContainer}>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                        {['All', 'Medical', 'Education', 'Fashion', 'Manicure'].map((item, index) => (
                            <TouchableOpacity
                                key={index}
                                onPress={() => setSelectedTab(item)}
                                style={[
                                    styles.filterButton,
                                    selectedTab === item && styles.activeFilterButton,
                                ]}
                            >
                                <Text
                                    style={[
                                        styles.filterText,
                                        selectedTab === item && styles.activeFilterText,
                                    ]}
                                >
                                    {item}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </View>

                {/* Fundraising Cards in FlatList */}
                <FlatList
                    data={dummyData}
                    renderItem={renderCard}
                    keyExtractor={item => item.id}
                    contentContainerStyle={{ paddingBottom: 100 }}
                />

                {/* Coming to an end */}

            </ScrollView>
            <Animated.View style={[styles.bottomSheet, { transform: [{ translateY }] }]}>
                {selectedItem && (
                    <View style={styles.bottomSheetContent}>
                        <Image source={selectedItem.image} style={styles.bottomImage} />
                        <Text style={styles.bottomTitle}>{selectedItem.title}</Text>
                        <Text style={styles.bottomSubtext}>
                            {selectedItem.amount} Found | {selectedItem.donors} Donators | {selectedItem.daysLeft} days left
                        </Text>
                        <TouchableOpacity onPress={closeBottomSheet} style={styles.closeButton}>
                            <Text style={styles.closeText}>Close</Text>
                        </TouchableOpacity>
                    </View>
                )}
            </Animated.View>
            {/* Bottom Bar */}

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
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 15,
        marginTop: 20,
    },
    sectionTitle: { fontWeight: 'bold', fontSize: 16 },
    filterContainer: {
        marginVertical: 10,
    },
    filterButton: {
        paddingVertical: 8,
        paddingHorizontal: 15,
        backgroundColor: '#eee',
        borderRadius: 20,
        marginHorizontal: 5,  // Add spacing between tabs
    },

    activeFilterButton: {
        backgroundColor: '#4caf50',
    },
    filterText: {
        fontSize: 16,
        color: '#555',
    },
    activeFilterText: {
        color: '#fff',
        fontWeight: 'bold',
    },
    card: {
        backgroundColor: '#fff',
        marginHorizontal: 10,
        marginVertical: 5,
        borderRadius: 10,
        elevation: 3,
        padding: 10,
    },
    cardImage: {
        width: '100%',
        height: 150,
        borderRadius: 8,
    },
    cardTitle: {
        fontWeight: 'bold',
        fontSize: 14,
        marginVertical: 6,
    },
    cardSubtext: {
        fontSize: 12,
        marginBottom: 4,
    },
    amount: {
        color: 'green',
        fontWeight: 'bold',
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
    cardFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    footerText: {
        fontSize: 12,
        fontWeight: 'bold',
        color: 'green',
    },

});

export default Save;
