import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList, Alert } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const interests = [
    { name: 'Education', icon: 'school' },
    { name: 'Environment', icon: 'leaf' },
    { name: 'Social', icon: 'account-group' },
    { name: 'Health', icon: 'heart' },
    { name: 'Medical', icon: 'hospital' },
    { name: 'Infrastructure', icon: 'office-building' },
    { name: 'Art', icon: 'palette' },
    { name: 'Orphanage', icon: 'home-heart' },
    { name: 'Old Age', icon: 'account-clock' },
    { name: 'Humanity', icon: 'hand-heart' },
    { name: 'Others', icon: 'dots-horizontal' },
];

const SelectIntrest = ({ navigation }) => {
    const [selectedInterests, setSelectedInterests] = useState([]);
    const [loading, setLoading] = useState(false);
    cont[category, setCategory] = useState("")

    const handleSelect = (name) => {
        if (selectedInterests.includes(name)) {
            setSelectedInterests(selectedInterests.filter((item) => item !== name));
        } else {
            setSelectedInterests([...selectedInterests, name]);
        }
    };

    const get = async () => {
        setLoading(true);
        try {
            const response = await fetch('https://server.aescsociety.com/App/Categories/categories');
            const responseText = await response.text();
            if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
            const data = JSON.parse(responseText);
            console.log("Data:", data);
            if (Array.isArray(data)) setCategory(data);
            else Alert.alert('Error', 'Unexpected response from server.');
        } catch (error) {
            console.error('Causes Fetch Error:', error);
        } finally {
            setLoading(false);
        }
    };



    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                    <Icon name="arrow-left" size={30} color="white" />
                </TouchableOpacity>
                <Text style={styles.headerText}>Select Categories</Text>
            </View>

            <Text style={styles.subtitle}>Choose your categories. You can change them later.</Text>

            <FlatList
                data={category}
                numColumns={3}
                keyExtractor={(item) => item.categoryTitle}
                contentContainerStyle={{ paddingHorizontal: 10 }}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        style={styles.interestItem}
                        onPress={() => navigation.navgate()}
                    >
                        <Image
                            source={{
                                uri: item.categoryImage
                                    ? `https://server.aescsociety.com/storage/categoryimages/${item.categoryImage}`
                                    : 'https://via.placeholder.com/45',
                            }}
                            style={styles.cardImage}
                        />
                        <Text style={styles.interestText}>{item.name}</Text>
                    </TouchableOpacity>
                )}
            />

        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#1a1a1a' },
    header: {
        backgroundColor: 'black',
        height: 80,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 10,
    },
    backButton: { marginRight: 10, top: 20 },
    headerText: { color: '#fff', fontSize: 20, fontWeight: 'bold', top: 20 },
    subtitle: {
        color: 'white',
        fontSize: 16,
        marginVertical: 10,
        paddingHorizontal: 10,
    },
    interestItem: {
        backgroundColor: '#222',
        padding: 20,
        borderRadius: 10,
        margin: 5,
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1,
    },
    selectedItem: {
        backgroundColor: '#1e5f1e',
    },
    interestText: {
        color: 'white',
        marginTop: 5,
        textAlign: 'center',
    },
    continueButton: {
        backgroundColor: 'green',
        padding: 15,
        borderRadius: 10,
        alignItems: 'center',
        marginTop: 20,
        marginBottom: 25,
        marginHorizontal: 20,
    },
    continueText: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
    },
});

export default SelectIntrest;
