import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, Image, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const UrgentFundraising = ({ navigation }) => {
    const [searchText, setSearchText] = useState('');
    const [loading, setLoading] = useState(false);
    const [category, setCategory] = useState([]);
    const [causes, setCauses] = useState([]);
    const [selectedCategoryId, setSelectedCategoryId] = useState(null);
    const [totalRaised, setTotalRaised] = useState(0);
    const [totalGoal, setTotalGoal] = useState(0);
    const [TotalDonationAmount, setTotalDonationAmount] = useState([]);
    const [totalPercentage, setTotalPercentage] = useState("0");


    useEffect(() => {
        const fetchData = async () => {
            try {
                const causesRes = await fetch("https://server.aescsociety.com/App/Causes/causes");
                if (!causesRes.ok) throw new Error("Failed to fetch causes");
                const causesData = await causesRes.json();

                const categoryRes = await fetch("https://server.aescsociety.com/App/categories/categories");
                const categoryData = await categoryRes.json();
                setCategory(categoryData);

                const donationsRes = await fetch("https://server.aescsociety.com/App/Donations/all-donations");
                const donationsData = await donationsRes.json();

                let donations = [];
                if (Array.isArray(donationsData.donors)) {
                    donations = donationsData.donors;
                } else if (Array.isArray(donationsData)) {
                    donations = donationsData;
                } else if (Array.isArray(donationsData.data)) {
                    donations = donationsData.data;
                } else {
                    console.warn("⚠️ Donations response format not recognized:", donationsData);
                }

                console.log("📦 Donations:", donations);

                const causeTotals = {};
                donations.forEach((donation) => {
                    const causeId = String(donation.causesId);
                    const amount = parseFloat(donation.amount);
                    if (!isNaN(amount)) {
                        causeTotals[causeId] = (causeTotals[causeId] || 0) + amount;
                    } else {
                        console.warn("❌ Invalid donation amount:", donation.amount);
                    }
                });

                const formatted = causesData.map((cause, index) => {
                    const causeId = String(cause._id);
                    const raised = causeTotals[causeId] || 0;
                    const goal = parseFloat(cause.goalAmount);
                    const cleanGoal = !isNaN(goal) && goal > 0 ? goal : 100000;
                    const percentage = ((raised / cleanGoal) * 100).toFixed(1);

                    return {
                        id: causeId,
                        title: cause.Title || "Untitled",
                        description: cause.Content || "",
                        raised,
                        goal: cleanGoal,
                        percentage,
                        image: cause.Image
                            ? `https://server.aescsociety.com/storage/causeimages/${cause.Image}`
                            : "https://via.placeholder.com/300x200?text=No+Image",
                        status: cause.status || "Inactive",
                        categoryTitle: cause.Category || "Uncategorized",
                        donors: cause.donors || 0,
                        daysLeft: cause.daysLeft || 0,
                    };
                });

                setCauses(formatted);

                let totalRaisedCalc = 0;
                let totalGoalCalc = 0;
                formatted.forEach((cause) => {
                    totalRaisedCalc += cause.raised;
                    totalGoalCalc += cause.goal;
                });

                console.log("✅ Total Raised:", totalRaisedCalc);
                console.log("✅ Total Goal:", totalGoalCalc);

                const totalPercentageCalc = totalGoalCalc > 0 ? ((totalRaisedCalc / totalGoalCalc) * 100).toFixed(1) : "0";

                console.log("📊 donor % ====>", totalPercentageCalc);

                setTotalRaised(totalRaisedCalc);
                setTotalGoal(totalGoalCalc);
                setTotalPercentage(totalPercentageCalc);
            } catch (err) {
                console.error("❌ Error fetching data:", err);
                Alert.alert("Error", "Failed to load data");
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);


    const filteredCauses = causes.filter((cause) => {
        const categoryMatch =
            !selectedCategoryId || cause.categoryTitle === selectedCategoryId;
        const searchMatch =
            cause.title?.toLowerCase().includes(searchText.toLowerCase()) ||
            cause.goal?.toString().includes(searchText);
        return categoryMatch && searchMatch;
    });



    // const renderCard = ({ item }) => (
    //     <TouchableOpacity onPress={() => navigation.navigate('Donation', { cardData: item })}>
    //         <View style={styles.card}>
    //             <View style={{ flexDirection: 'row' }}>
    //                 <Image source={{ uri: item.image }} style={styles.cardImage} />
    //                 <View style={{ flex: 1, marginLeft: 10 }}>
    //                     <Text style={styles.cardTitle} numberOfLines={2}>{item.title}</Text>
    //                     <Text style={styles.cardSubtext}>
    //                         ₹{item.raised} raised out of ₹{item.goal}
    //                     </Text>

    //                     <View style={styles.progressBarBackground}>
    //                         <View style={[styles.progressBarFill, { width: `${item.percentage}%` }]} />
    //                     </View>

    //                     <Text style={styles.percentageText}>{item.percentage}% funded</Text>
    //                     <View style={styles.cardFooter}>
    //                         <Text style={styles.footerText}>{item.donors} Donors</Text>
    //                         <Text style={styles.footerText}>{item.daysLeft} Days Left</Text>
    //                     </View>
    //                 </View>
    //             </View>
    //         </View>
    //     </TouchableOpacity>
    // );

    // useEffect(() => {
    //     getCategories()
    //     getCauses()
    // }, [])

    const renderCard = ({ item }) => (
        <TouchableOpacity
            onPress={() => navigation.navigate('Donation', { cardData: item })}
            style={{ width: '48%' }} // 👈 48% width to fit two cards in a row
        >
            <View style={styles.card}>
                <Image source={{ uri: item.image }} style={styles.cardImage} />
                <Text style={styles.cardTitle} numberOfLines={2}>{item.title}</Text>
                <Text style={styles.cardSubtext}>
                    ₹{item.raised} raised out of ₹{item.goal}
                </Text>

                <View style={styles.progressBarBackground}>
                    <View style={[styles.progressBarFill, { width: `${item.percentage}%` }]} />
                </View>

                <Text style={styles.percentageText}>{item.percentage}% funded</Text>
                <View style={styles.cardFooter}>
                    <Text style={styles.footerText}>{item.donors} Donors</Text>
                    <Text style={styles.footerText}>{item.daysLeft} Days Left</Text>
                </View>
            </View>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Icon name="arrow-left" size={30} color="white" />
                </TouchableOpacity>
                <Text style={styles.headerText}>Urgent Fundraising</Text>
                <Text style={styles.headerText}></Text>
            </View>

            {/* Filter Tabs */}

            {/* <View style={styles.filterContainer}>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                    <TouchableOpacity
                        onPress={() => setSelectedCategoryId(null)}
                        style={[
                            styles.filterButton,
                            selectedCategoryId === null && styles.activeFilterButton,
                        ]}
                    >
                        <Text
                            style={[
                                styles.filterText,
                                selectedCategoryId === null && styles.activeFilterText,
                            ]}
                        >
                            All
                        </Text>
                    </TouchableOpacity>

                    {category.map((item) => (
                        <TouchableOpacity
                            key={item._id}
                            onPress={() => {
                                console.log("Selected category title =>", item.categoryTitle);
                                setSelectedCategoryId(item.categoryTitle);
                            }}
                            style={[
                                styles.filterButton,
                                selectedCategoryId === item.categoryTitle && styles.activeFilterButton,
                            ]}
                        >
                            <Text
                                style={[
                                    styles.filterText,
                                    selectedCategoryId === item.categoryTitle && styles.activeFilterText,
                                ]}
                            >
                                {item.categoryTitle}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>
            </View> */}
            <ScrollView >
                <View style={styles.searchContainer}>
                    <Icon name="magnify" size={20} color="#888" />
                    <TextInput
                        placeholder="Search"
                        placeholderTextColor="#888"
                        value={searchText}
                        onChangeText={setSearchText}
                        style={styles.searchInput}
                    />
                </View>
                <View style={styles.filterContainer}>
                    <TouchableOpacity
                        onPress={() => setSelectedCategoryId(null)}
                        style={[
                            styles.filterButton,
                            selectedCategoryId === null && styles.activeFilterButton,
                        ]}
                    >
                        <Text
                            style={[
                                styles.filterText,
                                selectedCategoryId === null && styles.activeFilterText,
                            ]}
                        >
                            All
                        </Text>
                    </TouchableOpacity>

                    <View style={styles.categoryGrid}>
                        {category.map((item) => (
                            <TouchableOpacity
                                key={item._id}
                                onPress={() => {
                                    console.log("Selected category title =>", item.categoryTitle);
                                    setSelectedCategoryId(item.categoryTitle);
                                }}
                                style={[
                                    styles.filterButton,
                                    selectedCategoryId === item.categoryTitle && styles.activeFilterButton,
                                ]}
                            >
                                <Text
                                    style={[
                                        styles.filterText,
                                        selectedCategoryId === item.categoryTitle && styles.activeFilterText,
                                    ]}
                                >
                                    {item.categoryTitle}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>
                {/* Search Bar */}


                {/* Fundraising List */}
                <View style={{ marginBottom: 100 }}>
                    {filteredCauses.length === 0 ? (
                        <View style={{ alignItems: 'center', marginTop: 20 }}>
                            <Image
                                source={require('../Images/nocate1.png')} // replace with your image path
                                style={{ width: 200, height: 200, resizeMode: 'contain' }}
                            />
                            <Text style={{ fontSize: 16, color: 'gray', marginTop: 10 }}>
                                No causes available in this category
                            </Text>
                        </View>
                    ) : (
                        <FlatList
                            data={filteredCauses}
                            keyExtractor={(item) => item._id}
                            renderItem={renderCard}
                            numColumns={2}
                            contentContainerStyle={{ paddingBottom: 20, paddingHorizontal: 10 }}
                            columnWrapperStyle={{ justifyContent: 'space-between', marginBottom: 15 }}
                        />
                    )}
                </View>
            </ScrollView>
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
        paddingHorizontal: 10, justifyContent: 'space-between', top: 10
    },
    headerText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: 'white',
    },
    // filterContainer: {
    //     marginVertical: 10,
    // },
    // filterButton: {
    //     paddingVertical: 8,
    //     paddingHorizontal: 15,
    //     backgroundColor: '#eee',
    //     borderRadius: 20,
    //     marginHorizontal: 5,  // Add spacing between tabs
    // },

    // activeFilterButton: {
    //     backgroundColor: '#4caf50',
    // },
    // filterText: {
    //     fontSize: 16,
    //     color: '#555',
    // },
    // activeFilterText: {
    //     color: '#fff',
    //     fontWeight: 'bold',
    // },
    // activeFilterText: {
    //     color: '#fff',
    //     fontWeight: 'bold',
    // },
    filterContainer: {
        paddingHorizontal: 10,
        marginBottom: 10,
    },

    categoryGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },

    filterButton: {
        width: '48%',
        backgroundColor: '#eee',
        padding: 10,
        marginBottom: 10,
        borderRadius: 8,
        alignItems: 'center',
    },

    activeFilterButton: {
        backgroundColor: '#4CAF50',
    },

    filterText: {
        color: '#333',
    },

    activeFilterText: {
        color: '#fff',
        fontWeight: 'bold',
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#eee',
        borderRadius: 25,
        marginHorizontal: 15,
        paddingHorizontal: 15,
        paddingVertical: 6,
        marginBottom: 25,
        top: 5
    },
    searchInput: {
        flex: 1,
        color: '#000',
        marginLeft: 10,
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 10,
        padding: 10,
        elevation: 3,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },

    cardImage: {
        width: '100%',
        height: 120,
        borderRadius: 8,
        marginBottom: 8,
    },
    cardTitle: {
        fontWeight: 'bold',
        fontSize: 14,
        marginBottom: 4,
    },
    cardSubtext: {
        fontSize: 12,
        color: '#555',
    },
    progressBarBackground: {
        height: 10,
        width: '100%', // Ensure full width
        backgroundColor: 'lightgray',
        borderRadius: 5,
        overflow: 'hidden', // Clip the fill inside the background
        marginTop: 8,
    },

    progressBarFill: {
        height: '100%',
        backgroundColor: 'green',
        borderRadius: 5, // Match or less than background for smooth edges
    },
    cardFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    footerText: {
        fontSize: 12,
        color: '#555',
        fontWeight: '600',
    },
});

export default UrgentFundraising;
