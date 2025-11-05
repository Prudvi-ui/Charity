import React from 'react';
import { View, Text, TextInput, FlatList, Image, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const inboxData = [
    { id: 1, name: 'Kathryn Murphy', message: 'I will make a donation...', time: '20.00', image: require('../Images/c1.jpg'), unread: true },
    { id: 2, name: 'Darrell Steward', message: 'perfect!', time: '16.47', image: require('../Images/c1.jpg'), unread: false },
    { id: 3, name: 'Jane Cooper', message: 'omg, this is amazing', time: '13.36', image: require('../Images/c1.jpg'), unread: true },
    { id: 4, name: 'Eleanor Pena', message: 'just ideas for next time', time: 'Yesterday', image: require('../Images/c1.jpg'), unread: false },
    { id: 5, name: 'Annette Black', message: 'Wow, this is really epic', time: 'Yesterday', image: require('../Images/c1.jpg'), unread: false },
    { id: 7, name: 'Jenny Wilson', message: '', time: '', image: require('../Images/c1.jpg'), unread: false }
];

const Inbox = () => {
    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity>
                    <Icon name='gift' size={24} color='green' style={{}} />
                </TouchableOpacity>
                <Text style={styles.headerText}>Inbox</Text>
                <TouchableOpacity>
                    <Icon name='dots-vertical' size={24} color='green' style={{  }} />
                </TouchableOpacity>
            </View>
            <View style={styles.searchBar}>
                <Icon name='magnify' size={20} color='#666' />
                <TextInput placeholder='Search' placeholderTextColor='#666' style={styles.searchInput} />
                <Icon name='filter-variant' size={20} color='#666' />
            </View>
            <FlatList
                data={inboxData}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <View style={styles.messageCard}>
                        <Image source={item.image} style={styles.avatar} />
                        <View style={styles.messageContent}>
                            <View style={styles.nameRow}>
                                <Text style={styles.name}>{item.name}</Text>
                                <Text style={styles.time}>{item.time}</Text>
                            </View>
                            <Text style={styles.message}>{item.message}</Text>
                        </View>
                        {item.unread && <View style={styles.unreadDot} />}
                    </View>
                )}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: 'black', },
    header: {
        backgroundColor: 'black',
        height: 90,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 10, justifyContent: 'space-between',
        top: 20,margin:10
    },
    backButton: {
        marginRight: 10,
        top: 20
    },
    headerText: { color: 'white', fontSize: 20, fontWeight: 'bold' },
    searchBar: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#2c2c2e', borderRadius: 10, padding: 8, marginBottom: 50,top:30,margin:10 },
    searchInput: { flex: 1, color: 'white', marginLeft: 8 },
    messageCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#2c2c2e', padding: 10, marginVertical: 4, borderRadius: 12,margin:10 },
    avatar: { width: 50, height: 50, borderRadius: 25, marginRight: 12 },
    messageContent: { flex: 1 },
    nameRow: { flexDirection: 'row', justifyContent: 'space-between' },
    name: { color: 'white', fontSize: 18, fontWeight: 'bold' },
    time: { color: '#666', fontSize: 14 },
    message: { color: '#aaa', fontSize: 16 },
    unreadDot: { width: 10, height: 10, backgroundColor: '#00ff99', borderRadius: 5 }
});

export default Inbox;
