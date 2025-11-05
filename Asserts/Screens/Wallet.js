import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const activities = [
    {
        id: 1,
        status: 'Top up Successfully',
        message: 'You have successfully to up wallet in the amount of time',
        icon: 'check-circle',
        iconColor: 'red',
    },
    {
        id: 2,
        status: 'Donation Canceled',
        message: 'You have Donations to up wallet in the amount of Doors to up wallet in the amount',
        icon: 'cancel',
        iconColor: 'blue',
    },
    {
        id: 3,
        status: 'Top up Successfully',
        message: 'You have successfully to up wallet in the amount of time',
        icon: 'check-circle',
        iconColor: 'green',
    },
    {
        id: 4,
        status: 'Donation Canceled',
        message: 'You have Donations to up wallet in the amount of Doors to up wallet in the amount',
        icon: 'cancel',
        iconColor: 'gold',
    },
    {
        id: 5,
        status: 'Top up Successfully',
        message: 'You have successfully to up wallet in the amount of time',
        icon: 'check-circle',
        iconColor: 'orange',
    },
];

const Wallet = ({ navigation }) => {
    return (
        <ScrollView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                    <Icon name="arrow-left" size={30} color="white" />
                </TouchableOpacity>
                <Text style={styles.headerText}>Your Donated Amount</Text>
            </View>
            <View style={styles.balanceCard}>
                <Text style={styles.balanceAmount}>$346</Text>
                <Text style={styles.balanceText}>Balance</Text>
            </View>

            <View style={styles.buttonContainer}>
                <TouchableOpacity style={styles.topUpButton} onPress={() => navigation.navigate("Donation")}>
                    <Text style={styles.buttonText}>DOMATE NOW</Text>
                </TouchableOpacity>
                {/* <TouchableOpacity style={styles.withdrawButton}>
                    <Icon name="arrow-down-bold-circle-outline" size={18} color="#4CAF50" />
                    <Text style={styles.withdrawText}>Withdraw</Text>
                </TouchableOpacity> */}
            </View>

            <Text style={styles.activityTitle}>Activity</Text>
            <Text style={styles.activityDate}>Today, December 25, 2025</Text>

            {activities.map((activity) => (
                <View key={activity.id} style={styles.activityCard}>
                    <Icon name={activity.icon} size={30} color={activity.iconColor} style={styles.activityIcon} />
                    <View style={styles.activityContent}>
                        <Text style={styles.activityStatus}>{activity.status}</Text>
                        <Text style={styles.activityMessage}>{activity.message}</Text>
                    </View>
                </View>
            ))}
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 16,
        backgroundColor: 'black',
    },
    header: {
        backgroundColor: 'black',
        height: 80,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 10,
        marginBottom:20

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
    balanceCard: {
        borderWidth: 1,
        borderColor: '#4CAF50',
        borderRadius: 10,
        padding: 20,
        alignItems: 'center',
        marginBottom: 16,
    },
    balanceAmount: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#4CAF50',
    },
    balanceText: {
        fontSize: 14,
        color: '#444',
        marginTop: 4,
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 20,
    },
    topUpButton: {
        backgroundColor: '#4CAF50',
        flex: 1,
        paddingVertical: 12,
        borderRadius: 30,
        alignItems: 'center',
        marginRight: 10,
    },
    withdrawButton: {
        borderColor: '#4CAF50',
        borderWidth: 1,
        flex: 1,
        paddingVertical: 12,
        borderRadius: 30,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    withdrawText: {
        color: '#4CAF50',
        marginLeft: 6,
    },
    activityTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    activityDate: {
        marginBottom: 12,
        color: 'white',
    },
    activityCard: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        backgroundColor: '#f4f4f4',
        padding: 14,
        borderRadius: 10,
        marginBottom: 12,
    },
    activityIcon: {
        marginRight: 12,
        marginTop: 2,
    },
    activityContent: {
        flex: 1,
    },
    activityStatus: {
        fontWeight: 'bold',
        fontSize: 16,
        marginBottom: 2,
    },
    activityMessage: {
        fontSize: 14,
        color: '#444',
    },
});

export default Wallet;
