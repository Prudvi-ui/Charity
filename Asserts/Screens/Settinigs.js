import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    Modal,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const settingsOptions = [
    { id: 1, label: 'Profile', icon: 'account', navigation: 'EditProfile' },
    { id: 2, label: 'Notification', icon: 'bell', navigation: 'Notifications' },
    { id: 5, label: 'Contact Us', icon: 'help-circle', navigation: 'Help' },
    { id: 6, label: 'Invite Friends', icon: 'account-multiple', navigation: 'Invite' },
    { id: 7, label: 'Logout', icon: 'logout' },
];

const SettingsScreen = ({ navigation }) => {
    const [logoutVisible, setLogoutVisible] = useState(false);

    const handlePress = (item) => {
        if (item.navigation) {
            navigation.navigate(item.navigation);
        } else if (item.label === 'Logout') {
            setLogoutVisible(true);
        }
    };

    const renderItem = (item) => (
        <TouchableOpacity
            style={styles.optionContainer}
            key={item.id}
            onPress={() => handlePress(item)}
        >
            <View style={styles.iconCircle}>
                <Icon name={item.icon} size={22} color="#fff" />
            </View>
            <Text style={styles.optionText}>{item.label}</Text>
            <Icon
                name="chevron-right"
                size={24}
                color="#666"
                style={{ marginLeft: 'auto' }}
            />
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Icon name="arrow-left" size={30} color="white" />
                </TouchableOpacity>
                <Text style={styles.headerText}>Settings</Text>
                <View style={{ width: 24 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scroll}>
                {settingsOptions.map(renderItem)}
            </ScrollView>

            <Modal
                visible={logoutVisible}
                transparent
                animationType="fade"
                onRequestClose={() => setLogoutVisible(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <Text style={styles.modalTitle}>Are you sure?</Text>
                        <Text style={styles.modalMessage}>Do you want to log out?</Text>
                        <View style={styles.modalActions}>
                            <TouchableOpacity
                                style={[styles.modalButton, styles.cancelButton]}
                                onPress={() => setLogoutVisible(false)}
                            >
                                <Text style={styles.buttonText}>Cancel</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={[styles.modalButton, styles.logoutButton]}
                                onPress={() => {
                                    setLogoutVisible(false);
                                    navigation.replace('Login');
                                }}
                            >
                                <Text style={styles.buttonText}>Logout</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        </View>
    );
};

export default SettingsScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'black',
    },
    scroll: {
        paddingHorizontal: 15,
        paddingTop: 10,
    },
    header: {
        height: 50,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 15,
        backgroundColor: 'black',
        elevation: 2,
        marginTop: 20,
    },
    headerText: {
        fontSize: 20,
        fontWeight: 'bold',
        color: 'white',
    },
    optionContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#f8f8f8',
        borderRadius: 10,
        padding: 12,
        marginBottom: 10,
    },
    iconCircle: {
        backgroundColor: '#4CAF50',
        borderRadius: 25,
        width: 36,
        height: 36,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    optionText: {
        fontSize: 16,
        color: '#000',
    },
    modalOverlay: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.5)',
    },
    modalContent: {
        width: 300,
        backgroundColor: 'white',
        padding: 20,
        borderRadius: 10,
        alignItems: 'center',
    },
    modalTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    modalMessage: {
        fontSize: 14,
        color: '#555',
        marginBottom: 20,
    },
    modalActions: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
    },
    modalButton: {
        flex: 1,
        paddingVertical: 12,
        borderRadius: 5,
        alignItems: 'center',
        marginHorizontal: 5,
    },
    cancelButton: {
        backgroundColor: 'gray',
    },
    logoutButton: {
        backgroundColor: 'red',
    },
    buttonText: {
        color: 'white',
        fontSize: 16,
    },
});
