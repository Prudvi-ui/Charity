import React, { useState } from 'react';
import { View, Text, TouchableOpacity, TextInput, FlatList, Image, StyleSheet, ScrollView } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const countries = [
    { code: 'AF', name: 'Afghanistan', flag: '🇦🇫' },
    { code: 'AL', name: 'Albania', flag: '🇦🇱' },
    { code: 'DZ', name: 'Algeria', flag: '🇩🇿' },
    { code: 'AD', name: 'Andorra', flag: '🇦🇩' },
    { code: 'AO', name: 'Angola', flag: '🇦🇴' },
    { code: 'AR', name: 'Argentina', flag: '🇦🇷' },
    { code: 'AM', name: 'Armenia', flag: '🇦🇲' },
];

const Countrys = ({navigation}) => {
    const [selectedCountry, setSelectedCountry] = useState(null);
    const [search, setSearch] = useState('');

    const handleSelect = (code) => {
        setSelectedCountry(code);
    };

    const filteredCountries = countries.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={()=>navigation.goBack()}>
                    <Icon name="arrow-left" size={30} color="white" />
                </TouchableOpacity>
                <Text style={styles.headerText}>Select Your Country</Text>
            </View>
            <View style={{top:20}}>
                {/* Search Bar */}
                <View style={styles.searchContainer}>
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Search"
                        placeholderTextColor="#888"
                        value={search}
                        onChangeText={setSearch}
                    />
                    <Icon name="magnify" size={24} color="#888" style={styles.searchIcon} />
                </View>

                {/* Country List */}
                <ScrollView>
                <FlatList
                    data={filteredCountries}
                    keyExtractor={(item) => item.code}
                    renderItem={({ item }) => (
                        <TouchableOpacity style={styles.countryItem} onPress={() => handleSelect(item.code)}>
                            <Text style={styles.flag}>{item.flag}</Text>
                            <Text style={styles.countryName}>{item.name}</Text>
                            <Icon name={selectedCountry === item.code ? 'radiobox-marked' : 'radiobox-blank'} size={24} color="green" />
                        </TouchableOpacity>
                    )}
                />
                </ScrollView>
            {/* Continue Button */}
            <TouchableOpacity style={styles.continueButton} onPress={()=>navigation.navigate("CreateProfile")}>
                <Text style={styles.continueText}>Continue</Text>
            </TouchableOpacity>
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
    searchContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#333', padding: 10, borderRadius: 10, marginBottom: 15, },
    searchInput: { flex: 1, color: 'white', marginLeft: 10 },
    searchIcon: { marginLeft: 5 },
    countryItem: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#2e2e2e', padding: 15, borderRadius: 10, marginVertical: 5 },
    flag: { fontSize: 30 },
    countryName: { color: 'white', fontSize: 18, marginLeft: 10, flex: 1 },
    continueButton: { backgroundColor: 'green', padding: 15, borderRadius: 10, alignItems: 'center', marginTop: 10 },
    continueText: { color: 'white', fontSize: 20, fontWeight: 'bold' },
});

export default Countrys;
