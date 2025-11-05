// import React, { useState } from 'react';
// import {
//     View,
//     Text,
//     TouchableOpacity,
//     StyleSheet,
//     StatusBar,
//     Image,
//     TextInput,
//     Alert,
// } from 'react-native';
// import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
// import { useRoute } from '@react-navigation/native';
// import AsyncStorage from '@react-native-async-storage/async-storage';

// const Donation = ({ navigation }) => {
//     const route = useRoute();
//     const { cardData } = route.params || 0;
//     console.log("cardData====>", cardData);

//     const [category, setCategory] = useState(cardData?.Category_id || '');
//     const [title, setTitle] = useState(cardData?.Title || '');
//     const [amount, setAmount] = useState(cardData?.goalAmount || 0);
//     // const [progress, setProgress] = useState(cardData?.progress || 0);
//     const [categoryName, setCategoryName] = useState(cardData?.Category || '');
//     const [id, setId] = useState(cardData?._id || '');

//     const [image, setImage] = useState(cardData?.Image || '');
//     const [isEditing, setIsEditing] = useState(false);
//     const [customAmount, setCustomAmount] = useState('');
//     const [isAnonymous, setIsAnonymous] = useState(false);
//     const [loading, setLoading] = useState(false);

//     const amounts = [500, 1000, 2000, 3000, 4000, 5000];

//     const handleAmountPress = (value) => {
//         setAmount(value);
//         setIsEditing(false);
//     };

//     const toggleAnonymous = () => {
//         setIsAnonymous(!isAnonymous);
//     };



//     const handlePayment = async () => {
//         if (isEditing) {
//             const value = parseFloat(customAmount);
//             if (!isNaN(value)) {
//                 setAmount(value); // optional
//             } else {
//                 Alert.alert('Invalid Amount', 'Please enter a valid number.');
//                 return;
//             }
//         }

//         const uid = await AsyncStorage.getItem('_id');
//         const uname = await AsyncStorage.getItem('NAME');
//         const uemail = await AsyncStorage.getItem('EMAIL');
//         console.log("Donor ID:", id);
//         setLoading(true);

//         try {
//             const response = await fetch('https://server.aescsociety.com/App/Donations/create-donation', {
//                 method: 'POST',
//                 headers: {
//                     Accept: 'application/json',
//                     'Content-Type': 'application/json',
//                 },
//                 body: JSON.stringify({
//                     donorId: uid,
//                     causesId: id,
//                     title: title,
//                     name: uname,
//                     category: categoryName,
//                     uemail: uemail,
//                     amount: isEditing ? parseFloat(customAmount) : amount,
//                     Image: image
//                     // other fields if needed
//                 }),
//             });

//             const responseText = await response.text();
//             console.log('Response Text:', responseText);

//             if (!response.ok) {
//                 throw new Error(`HTTP error! Status: ${response.status}`);
//             }

//             const data = JSON.parse(responseText);
//             console.log('Parsed Response Data:=====>', data);

//             if (data.message === 'Donation added successfully') {
//                 navigation.navigate('Payment');
//             } else {
//                 Alert.alert('Error', data?.message || 'Payment failed');
//             }
//         } catch (error) {
//             console.error('Payment Error:', error);
//             Alert.alert('Error', 'Something went wrong. Please try again later.');
//         } finally {
//             setLoading(false);
//         }
//     };

//     return (
//         <View style={styles.container}>
//             <StatusBar backgroundColor="#000" barStyle="light-content" />
//             <View style={styles.header}>
//                 <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
//                     <Icon name="arrow-left" size={30} color="white" />
//                 </TouchableOpacity>
//                 <Text style={styles.headerText}>Donate</Text>
//             </View>

//             <View style={styles.imageContainer}>
//                 <Image style={styles.image} source={require('../Images/logowithoutbg.png')} />
//                 <Text style={styles.label}>ABABIL EDUCATIONAL SOCIAL CULTURAL SOCIETY</Text>
//             </View>

//             <View style={styles.amountContainer}>
//                 <Text style={styles.amountLabel}>Enter the Amount</Text>
//                 <View style={styles.amountDisplay}>
//                     {isEditing ? (
//                         <TextInput
//                             style={styles.amountInput}
//                             value={customAmount}
//                             onChangeText={setCustomAmount}
//                             keyboardType="numeric"
//                             placeholder="₹ 0"
//                             placeholderTextColor="#aaa"
//                             onSubmitEditing={() => {
//                                 const value = parseFloat(customAmount);
//                                 if (!isNaN(value)) {
//                                     setAmount(value);
//                                 }
//                                 setIsEditing(false);
//                             }}
//                             autoFocus
//                         />
//                     ) : (
//                         <TouchableOpacity
//                             style={{ flexDirection: 'row', alignItems: 'center' }}
//                             onPress={() => {
//                                 setCustomAmount(amount.toString());
//                                 setIsEditing(true);
//                             }}
//                         >
//                             <Text style={styles.amountText}>₹ {amount}</Text>
//                         </TouchableOpacity>
//                     )}
//                 </View>

//                 <View style={styles.amountButtonsRow}>
//                     {amounts.map((amt) => (
//                         <TouchableOpacity
//                             key={amt}
//                             style={[styles.amountButton, amount === amt && styles.selectedButton]}
//                             onPress={() => handleAmountPress(amt)}
//                         >
//                             <Text style={[styles.amountButtonText, amount === amt && styles.selectedButtonText]}>
//                                 ₹ {amt}
//                             </Text>
//                         </TouchableOpacity>
//                     ))}
//                 </View>

//                 <TouchableOpacity style={styles.checkbox} onPress={toggleAnonymous}>
//                     <Icon name={isAnonymous ? 'checkbox-marked' : 'checkbox-blank-outline'} size={20} color="#00ff99" />
//                     <Text style={styles.checkboxLabel}>Donate as anonymous</Text>
//                 </TouchableOpacity>
                
//                 <TouchableOpacity style={styles.continueButton} onPress={handlePayment} disabled={loading}>
//                     <Text style={styles.continueButtonText}>{loading ? 'Processing...' : 'Continue'}</Text>
//                 </TouchableOpacity>
//             </View>


//         </View>
//     );
// };

// const styles = StyleSheet.create({
//     container: { flex: 1, backgroundColor: 'black' },
//     header: {
//         backgroundColor: 'black',
//         height: 80,
//         flexDirection: 'row',
//         alignItems: 'center',
//         paddingHorizontal: 10,
//     },
//     backButton: {
//         marginRight: 10,
//         top: 20,
//     },
//     headerText: {
//         color: '#fff',
//         fontSize: 20,
//         fontWeight: 'bold',
//         top: 20,
//     },
//     amountContainer: { alignItems: 'center', marginTop: 30 },
//     amountLabel: { color: '#aaa', fontSize: 18, marginBottom: 10 },
//     amountDisplay: {
//         borderWidth: 2,
//         borderColor: '#00ff99',
//         borderRadius: 10,
//         paddingVertical: 20,
//         paddingHorizontal: 40,
//         marginBottom: 20,
//         minWidth: '80%',
//         alignItems: 'center',
//     },
//     amountText: { color: '#00ff99', fontSize: 32, fontWeight: 'bold' },
//     amountInput: {
//         color: '#00ff99',
//         fontSize: 32,
//         fontWeight: 'bold',
//         textAlign: 'center',
//         width: '100%',
//     },
//     amountButtonsRow: {
//         flexDirection: 'row',
//         flexWrap: 'wrap',
//         justifyContent: 'center',
//         width: '90%',
//     },
//     amountButton: {
//         margin: 5,
//         paddingVertical: 10,
//         paddingHorizontal: 20,
//         borderWidth: 1,
//         borderColor: '#00ff99',
//         borderRadius: 20,
//         minWidth: 90,
//         alignItems: 'center',
//     },
//     selectedButton: { backgroundColor: 'green' },
//     amountButtonText: { color: 'white', fontWeight: 'bold' },
//     selectedButtonText: { color: '#fff' },
//     checkbox: { flexDirection: 'row', alignItems: 'center', marginTop: 20 },
//     checkboxLabel: { color: '#aaa', marginLeft: 5 },
//     continueButton: {
//         backgroundColor: 'green',
//         borderRadius: 30,
//         paddingVertical: 15,
//         alignItems: 'center',
//         marginHorizontal: 50,
//         position: 'absolute',
//         bottom: 20,
//         left: 0,
//         right: 0,
//     },
//     continueButtonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
//     imageContainer: {
//         alignItems: 'center',
//         marginTop: 20,
//     },
//     image: {
//         width: 200,
//         height: 150,
//         resizeMode: 'contain',
//     },
//     label: {
//         color: 'red',
//         fontSize: 15,
//         fontWeight: 'bold',
//         marginTop: 10,
//         textAlign: 'center',
//     },
// });

// export default Donation;


import React, { useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    StatusBar,
    Image,
    TextInput,
    Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useRoute } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Donation = ({ navigation }) => {
    const route = useRoute();
    const { cardData } = route.params || {};
    console.log("cardData====>", cardData);

    const [category, setCategory] = useState(cardData?.id || '');
    const [title, setTitle] = useState(cardData?.title || '');
    const [amount, setAmount] = useState(Number(cardData?.goal) || 0);
    const [categoryName, setCategoryName] = useState(cardData?.categoryTitle || '');
    const [id, setId] = useState(cardData?.id || '');
    const [image, setImage] = useState(cardData?.image || '');

    const [isEditing, setIsEditing] = useState(false);
    const [customAmount, setCustomAmount] = useState('');
    const [isAnonymous, setIsAnonymous] = useState(false);
    const [loading, setLoading] = useState(false);

    const amounts = [500, 1000, 2000, 3000, 4000, 5000];

    const handleAmountPress = (value) => {
        setAmount(value);
        setIsEditing(false);
    };

    const toggleAnonymous = () => {
        setIsAnonymous((prev) => !prev);
    };

    const handlePayment = async () => {
        const value = isEditing ? parseFloat(customAmount) : amount;

        if (!value || isNaN(value) || value <= 0) {
            Alert.alert('Invalid Amount', 'Please enter a valid donation amount.');
            return;
        }

        const uid = await AsyncStorage.getItem('_id');
        const uname = await AsyncStorage.getItem('NAME');
        const uemail = await AsyncStorage.getItem('EMAIL');

        setLoading(true);

        try {
            const response = await fetch('https://server.aescsociety.com/App/Donations/create-donation', {
                method: 'POST',
                headers: {
                    Accept: 'application/json',
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    donorId: uid,
                    causesId: id,
                    title: title,
                    name: uname,
                    category: categoryName,
                    uemail: uemail,
                    amount: value,
                    Image: image,
                    anonymous: isAnonymous,
                }),
            });

            const resText = await response.text();
            const data = JSON.parse(resText);

            if (data.message === 'Donation added successfully') {
                navigation.navigate('Main');
            } else {
                Alert.alert('Error', data?.message || 'Payment failed');
            }
        } catch (error) {
            console.error('Payment Error:', error);
            Alert.alert('Error', 'Something went wrong. Please try again later.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <View style={styles.container}>
            <StatusBar backgroundColor="#000" barStyle="light-content" />
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                    <Icon name="arrow-left" size={30} color="white" />
                </TouchableOpacity>
                <Text style={styles.headerText}>Donate</Text>
            </View>

            <View style={styles.imageContainer}>
                <Image style={styles.image} source={require('../Images/logowithoutbg.png')} />
                <Text style={styles.label}>ABABIL EDUCATIONAL SOCIAL CULTURAL SOCIETY</Text>
            </View>

            <View style={styles.amountContainer}>
                <Text style={styles.amountLabel}>Enter the Amount</Text>
                <View style={styles.amountDisplay}>
                    {isEditing ? (
                        <TextInput
                            style={styles.amountInput}
                            value={customAmount}
                            onChangeText={setCustomAmount}
                            keyboardType="numeric"
                            placeholder="₹ 0"
                            placeholderTextColor="#aaa"
                            onSubmitEditing={() => {
                                const value = parseFloat(customAmount);
                                if (!isNaN(value)) {
                                    setAmount(value);
                                }
                                setIsEditing(false);
                            }}
                            autoFocus
                        />
                    ) : (
                        <TouchableOpacity
                            style={{ flexDirection: 'row', alignItems: 'center' }}
                            onPress={() => {
                                setCustomAmount(amount.toString());
                                setIsEditing(true);
                            }}
                        >
                            <Text style={styles.amountText}>₹ {amount}</Text>
                        </TouchableOpacity>
                    )}
                </View>

                <View style={styles.amountButtonsRow}>
                    {amounts.map((amt) => (
                        <TouchableOpacity
                            key={amt}
                            style={[styles.amountButton, amount === amt && styles.selectedButton]}
                            onPress={() => handleAmountPress(amt)}
                        >
                            <Text style={[styles.amountButtonText, amount === amt && styles.selectedButtonText]}>
                                ₹ {amt}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>

                <TouchableOpacity style={styles.checkbox} onPress={toggleAnonymous}>
                    <Icon name={isAnonymous ? 'checkbox-marked' : 'checkbox-blank-outline'} size={20} color="#00ff99" />
                    <Text style={styles.checkboxLabel}>Donate as anonymous</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[
                        styles.continueButton,
                        (loading || amount <= 0) && styles.continueButtonDisabled,
                    ]}
                    onPress={handlePayment}
                    disabled={loading || amount <= 0}
                >
                    <Text style={styles.continueButtonText}>
                        {loading ? 'Processing...' : 'Continue'}
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'black',
        // paddingHorizontal: 20,
        // paddingTop: 40,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#000',
        paddingVertical: 15,
        paddingHorizontal: 10,
        borderRadius: 10,
    },
    backButton: {
        marginRight: 10,
    },
    headerText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
    imageContainer: {
        alignItems: 'center',
        marginVertical: 20,
        margin:15
    },
    image: {
        width: 120,
        height: 120,
        resizeMode: 'contain',
    },
    label: {
        marginTop: 10,
        fontSize: 16,
        textAlign: 'center',
        color: 'red',
        fontWeight: '600',
    },
    amountContainer: {
        marginTop: 10,
        margin:20
    },
    amountLabel: {
        fontSize: 16,
        marginBottom: 10,
        fontWeight: '500',
    },
    amountDisplay: {
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 15,
        borderRadius: 10,
        marginBottom: 10,
    },
    amountInput: {
        fontSize: 18,
        color: 'white',
    },
    amountText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: 'white',
    },
    amountButtonsRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        marginTop: 10,
    },
    amountButton: {
        backgroundColor: '#eee',
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 8,
        marginVertical: 5,
    },
    selectedButton: {
        backgroundColor: '#00ff99',
    },
    amountButtonText: {
        fontSize: 16,
        color: '#333',
    },
    selectedButtonText: {
        fontWeight: 'bold',
        color: '#000',
    },
    checkbox: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 15,
    },
    checkboxLabel: {
        marginLeft: 8,
        color: '#444',
        fontSize: 14,
    },
    continueButton: {
        backgroundColor: '#00ff99',
        paddingVertical: 15,
        borderRadius: 10,
        alignItems: 'center',
        marginTop: 30,
    },
    continueButtonDisabled: {
        backgroundColor: '#ccc',
    },
    continueButtonText: {
        color: '#000',
        fontWeight: 'bold',
        fontSize: 16,
    },
});

export default Donation;
