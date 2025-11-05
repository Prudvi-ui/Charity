import React, { useEffect, useState,useCallback} from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  FlatList,
  card, Alert, Dimensions,BackHandler
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Swiper from 'react-native-swiper';
import { Card } from 'react-native-paper';
import Share from 'react-native-share';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Badge } from 'react-native-elements';
import { useIsFocused, useFocusEffect } from '@react-navigation/native';


const Home = ({ navigation }) => {
  const [selectedTab, setSelectedTab] = useState('All');
  const [loading, setLoading] = useState(false);
  const [banner, setBanner] = useState("")
  const [category, setCategory] = useState([]);
  const [causes, setCauses] = useState([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState(null);
  const [notificationCount, setNotificationCount] = useState(0);
  const [name, setName] = useState('');
  const [donors, setDonors] = useState([]);
  const [donor, setDonor] = useState([]);
  const [totalRaised, setTotalRaised] = useState(0);
  const [totalGoal, setTotalGoal] = useState(0);
  const [TotalDonationAmount, setTotalDonationAmount] = useState([]);
  const [totalPercentage, setTotalPercentage] = useState("0");
  const isFocused = useIsFocused();
  const [totalDonors, setTotalDonors] = useState(0);
  const { width } = Dimensions.get('window');
  const CARD_MARGIN = 10;
  const CARD_WIDTH = (width / 2) - (CARD_MARGIN * 2.5); // adjusts for spacing

  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => {
        Alert.alert('Exit App', 'Are you sure you want to exit?', [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Yes', onPress: () => BackHandler.exitApp() },
        ]);
        return true;
      };

      const backHandler = BackHandler.addEventListener('hardwareBackPress', onBackPress);
      return () => backHandler.remove();
    }, [])
  );
  const getbanners = async () => {
    setLoading(true);
    try {
      const response = await fetch('https://server.aescsociety.com/App/Banners/banners', {
        method: 'GET',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
      });

      const responseText = await response.text();
      console.log('Response Text:', responseText);

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const data = JSON.parse(responseText);
      console.log('Parsed Response Data:=====>', data);

      if (Array.isArray(data)) {
        console.log('✅ Banners fetched successfully:', data);
        setBanner(data)
      } else {

      }

    } catch (error) {
      // navigation.navigate("Nointernet")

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





  const fetchNotifications = async (id) => {
    try {
      const response = await fetch(`https://server.aescsociety.com/App/Notification/notifications`);
      const data = await response.json();
      console.log("data", data);

      // Get previously stored notification count
      const storedCount = await AsyncStorage.getItem('lastNotificationCount');
      const prevCount = storedCount ? parseInt(storedCount, 10) : 0;

      // Filter notifications for the specific donorId
      const filterData = data.filter(item => item.donorId === id);

      // Calculate new notification count for that donor
      const newNotifications = filterData.length - prevCount;

      // Set notification count if any new notifications exist
      if (newNotifications > 0) {
        setNotificationCount(newNotifications);
      } else {
        setNotificationCount(0);
      }

      // Store latest count for next comparison
      await AsyncStorage.setItem('lastNotificationCount', filterData.length.toString());
    } catch (error) {
      // navigation.navigate("Nointernet");
      console.log("=>=>", error);
    }
  };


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
            image: cause.Image,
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


  // const renderCard = ({ item }) => (
  //   <TouchableOpacity
  //     onPress={() => navigation.navigate('Donation', { cardData: item })}
  //   >
  //     <View style={styles.card}>
  //       <Image
  //         source={{ uri: `https://server.aescsociety.com/storage/causeimages/${item.image}` }}
  //         style={styles.cardImage}
  //       />
  //       <Text style={styles.cardTitle}>{item.title}</Text>
  //       <Text style={styles.cardSubtext}>
  //         ₹{item.raised} raised out of ₹{item.goal}
  //       </Text>

  //       <View style={styles.progressBarBackground}>
  //         <View style={[styles.progressBarFill, { width: `${item.percentage}%` }]} />
  //       </View>

  //       <Text style={styles.percentageText}>{item.percentage}% funded</Text>

  //       <View style={styles.cardFooter}>
  //         <Text style={styles.footerText}>{item.donors} Donors</Text>
  //         <Text style={styles.footerText}>{item.daysLeft} days left</Text>
  //       </View>
  //     </View>
  //   </TouchableOpacity>
  // );

  const renderCard = ({ item }) => (
    <TouchableOpacity
      onPress={() => navigation.navigate('Donation', { cardData: item })}
      style={{ width: CARD_WIDTH }} // ✅ Set width here
    >
      <View style={styles.card}>
        <Image
          source={{ uri: `https://server.aescsociety.com/storage/causeimages/${item.image}` }}
          style={styles.cardImage}
        />
        <Text style={styles.cardTitle}>{item.title}</Text>
        <Text style={styles.cardSubtext}>
          ₹{item.raised} raised out of ₹{item.goal}
        </Text>

        <View style={styles.progressBarBackground}>
          <View style={[styles.progressBarFill, { width: `${item.percentage}%` }]} />
        </View>

        <Text style={styles.percentageText}>{item.percentage}% funded</Text>

        <View style={styles.cardFooter}>
          {/* <Text style={styles.footerText}>{item.donors} Donors</Text> */}
          <Text style={styles.footerText}>{item.daysLeft} days left</Text>
        </View>
      </View>
    </TouchableOpacity>
  );



  const filteredCauses = selectedCategoryId
    ? causes.filter(cause => cause.categoryTitle === selectedCategoryId)
    : causes;


  useEffect(() => {
    const fetchData = async () => {
      try {
        const id = await AsyncStorage.getItem('_id');
        const nameValue = await AsyncStorage.getItem('NAME');

        setName(nameValue);
        if (id) {
        }
      } catch (error) {
        console.error('Error retrieving data from AsyncStorage:', error);
      }
    };
    fetchData();
  }, []);


  useEffect(() => {
    const fetchData = async () => {
      const id = await AsyncStorage.getItem('_id');
      if (id) {
        fetchNotifications(id)
      }
      getbanners()
      fetchTotalDonation()
    };
    if (isFocused) {
      fetchData();
    }
  }, [isFocused]);

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#fff" barStyle="dark-content" />
      {/* Header */}
      <View style={{ bottom: 4 }}>

        <View style={styles.header}>
          <TouchableOpacity >
            <Text style={{ color: 'white', fontSize: name.length > 6 ? 14 : 20, fontWeight: 'bold' }}>welcome  {name} </Text>
          </TouchableOpacity>
          <Text style={styles.logo}>Charify</Text>
          <View style={styles.headerIcons}>
            <TouchableOpacity onPress={() => navigation.navigate("Notifications")}>
              <Icon name="bell-circle" size={34} style={styles.icon} />
              {notificationCount > 0 && (
                <Badge
                  value={notificationCount}
                  status="error"
                  containerStyle={{ position: 'absolute', }}
                />
              )}
            </TouchableOpacity>
          </View>
        </View>
        <ScrollView>
          <View>
            <Card style={{ backgroundColor: "gray", height: 50, justifyContent: 'center', margin: 10 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', margin: 5 }}>
                <Icon name="cash-100" size={24} style={styles.icon} />
                <View>
                  <Text style={{ fontSize: 10, fontWeight: 'bold', color: "white" }}>YOUR DONATED AMOUNT</Text>
                  <Text style={{ fontSize: 15, fontWeight: 'bold', color: "white" }}>$ {TotalDonationAmount}</Text>
                </View>
                <TouchableOpacity style={styles.saveButton} onPress={() => navigation.navigate("Donation")}>
                  <Text style={styles.saveButtonText}>DONATE</Text>
                </TouchableOpacity>
              </View>
            </Card>
          </View>
          {Array.isArray(banner) && banner.length > 0 ? (
            <Swiper
              style={styles.swiper}
              showsPagination={true}
              autoplay={true}
              autoplayTimeout={3}
              dotStyle={styles.dot}
              activeDotStyle={styles.activeDot}
            >
              {banner.map((item) => (
                <View key={item._id} style={styles.slide}>
                  <Image
                    source={{
                      uri: item.bannerImage
                        ? `https://server.aescsociety.com/storage/bannerimages/${item.bannerImage}`
                        : "https://via.placeholder.com/45",
                    }}
                    style={styles.swiperImage}
                  />
                </View>
              ))}
            </Swiper>
          ) : (
            <Text style={{ color: 'gray', textAlign: 'center', marginTop: 20 }}>
              No banners available
            </Text>
          )}
          {/* Urgent Fundraising */}
          <View style={styles.sectionHeader}>
            <Text style={{ fontSize: 15, fontWeight: 'bold', color: "white", marginTop: 10 }}>Urgent Fundraising</Text>
            <TouchableOpacity onPress={() => navigation.navigate("UrgentFundraising")}>
              <Text style={{ fontSize: 15, fontWeight: 'bold', color: "green", marginTop: 10 }}>See all</Text>
            </TouchableOpacity>
          </View>
          {/* Filter Buttons */}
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

          <View style={{ marginBottom: 200 }}>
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
                numColumns={2} // 👈 enables 2 columns
                contentContainerStyle={{ paddingBottom: 20, paddingHorizontal: 10 }}
                columnWrapperStyle={{ justifyContent: 'space-between', marginBottom: 15 }} // space between cards
              />
            )}
          </View>
        </ScrollView>

      </View>

    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'black' },
  header: {
    padding: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    top: 5,
    bottom: 10,
    height: 80,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25
  },
  logo: { fontSize: 22, fontWeight: 'bold' },
  headerIcons: { flexDirection: 'row', alignItems: "center", gap: 10, alignSelf: 'center' },
  icon: { color: 'green', borderColor: "gray" },
  banner: {
    width: '100%',
    height: 160,
    borderRadius: 10,
    margin: 10,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    marginTop: 20,
  },
  sectionTitle: { fontWeight: 'bold', fontSize: 16 },
  seeAll: { color: 'green', marginTop: 10 },
  // filterContainer: {
  //   marginVertical: 10,
  // },
  // filterButton: {
  //   paddingVertical: 8,
  //   paddingHorizontal: 15,
  //   backgroundColor: '#eee',
  //   borderRadius: 20,
  //   marginHorizontal: 5,  // Add spacing between tabs
  // },

  // activeFilterButton: {
  //   backgroundColor: '#4caf50',
  // },
  // filterText: {
  //   fontSize: 16,
  //   color: '#555',
  // },
  // activeFilterText: {
  //   color: '#fff',
  //   fontWeight: 'bold',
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
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 10,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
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
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
  },
  footerText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: 'green',
  },
  bottomBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 10,
    borderTopWidth: 0.5,
    borderColor: '#ddd',
    backgroundColor: '#fff',
  },
  swiper: {
    height: 200,  // Adjust height as needed
    marginBottom: 20,
    marginTop: 20,
  },
  slide: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  swiperImage: {
    width: '100%',
    height: '100%',
    borderRadius: 10,
  },
  dot: {
    backgroundColor: 'rgba(0,0,0,0.2)',
    width: 8,
    height: 8,
    borderRadius: 4,
    margin: 3,
  },
  activeDot: {
    backgroundColor: 'green',
    width: 10,
    height: 10,
    borderRadius: 5,
    margin: 3,
  },
  saveButton: {
    backgroundColor: 'white',
    // padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    borderWidth: 3,
    borderColor: "green",
    height: 30,
    width: 80
  },
  saveButtonText: {
    alignItems: 'center',
    alignSelf: "center",
    color: 'green',
    fontSize: 15,
    fontWeight: 'bold'
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
    margin: 10
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  seeAll: {
    fontSize: 14,
    color: '#32CD32',
  },
  card1: {
    backgroundColor: '#1E1E1E',
    borderRadius: 15,
    padding: 15,
    marginHorizontal: 5,
    width: 250,
    marginBottom: 130
  },
  header1: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  profileImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
  date: {
    fontSize: 12,
    color: '#aaa',
  },
  menuButton: {
    marginLeft: 'auto',
  },
  message: {
    fontSize: 14,
    color: '#fff',
    marginVertical: 10,
  },
  likes: {
    fontSize: 12,
    color: '#aaa',
    marginBottom: 8,
  },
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
});

export default Home;
