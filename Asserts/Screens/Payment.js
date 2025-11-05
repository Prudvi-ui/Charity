import { View, Text, Image, ScrollView, TouchableOpacity,StyleSheet } from 'react-native';
import React, { useState } from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

export default function Payment({ navigation }) {
    const [selectedPayment, setSelectedPayment] = useState(null);

    const upiOptions = [
        { id: 'phonepe', name: 'PhonePe', image: require('../Images/phonepay.png') },
        { id: 'amazonpay', name: 'Amazon Pay UPI', image: require('../Images/amazon.png') },
        { id: 'paytm', name: 'Paytm', image: require('../Images/paytm.png') },
        { id: 'gpay', name: 'GPay', image: require('../Images/gpay.jpg') }
    ];

    const renderUPIOption = (option) => (
        <TouchableOpacity key={option.id} onPress={() => {

            setSelectedPayment(prev => prev === option.id ? null : option.id);
        }}>
            <View style={{ alignItems: 'center', marginRight: 15 }}>
                <View style={{
                    borderWidth: selectedPayment === option.id ? 2 : 1,
                    borderColor: selectedPayment === option.id ? 'red' : 'gray',
                    padding: 5,
                    borderRadius: 10
                }}>
                    <Image source={option.image} resizeMode='contain' style={{ width: 20, height: 20 }} />
                </View>
                <Text style={{ color: 'black', fontSize: 15 }}>{option.name}</Text>
            </View>
        </TouchableOpacity>
    );

    return (
        <View style={{ flex: 1, backgroundColor: 'white' }}>
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                    <Icon name="arrow-left" size={30} color="white" />
                </TouchableOpacity>
                <Text style={styles.headerText}>Payment</Text>
            </View>



            <ScrollView style={{ marginBottom: 15 }}>

                <View style={{ marginTop: 10, borderWidth: 1, width: '95%', alignSelf: 'center', padding: 10, borderRadius: 10, borderColor: 'lightgray', backgroundColor: 'white' }}>


                    <View>
                        <Text style={{ color: 'black', marginTop: 10, marginLeft: 10, fontWeight: 'bold', }}>Redeem with</Text>
                        {/* <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 10,marginTop: 10, }}>
                            <Text>Coupon Amount </Text>
                            <Text>RS 150</Text>
                        </View> */}
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginHorizontal: 10, borderBottomWidth: 1, borderColor: 'lightgray' }}>
                            <View>
                                {/* <Text style={{}}>Wallet</Text> */}
                                <View style={{ flexDirection: 'row', marginBottom: 10 }}>
                                    <Text style={{}}>Your Donated Amount: Rs</Text>
                                    <Text>398</Text>
                                </View>
                            </View>


                        </View>
                        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginHorizontal: 10 }}>
                            <Text style={{ color: 'black', marginTop: 10, fontWeight: 'bold', }}>Amount Payable</Text>
                            <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 10 }}>
                                <Text> Rs</Text>
                                <Text>398</Text>
                            </View>
                        </View>
                    </View>
                </View>



                <Text style={{ margin: 20, color: 'black', fontSize: 16, fontWeight: 'bold' }}>Payment Option</Text>

                <View style={{ marginTop: 10, borderWidth: 1, width: '95%', alignSelf: 'center', padding: 10, borderRadius: 10, borderColor: 'lightgray', backgroundColor: 'white' }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                        <Image source={require('../Images/upi.png')} resizeMode='contain' style={{ width: 60, height: 60 }} />
                        <Text style={{ color: 'black', fontSize: 15 }}>UPI Apps</Text>
                    </View>

                    <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 10 }}>
                        {upiOptions.map(renderUPIOption)}
                    </View>
                </View>

                <TouchableOpacity onPress={() => {

                    setSelectedPayment(prev => prev === 'COD' ? null : 'COD');
                }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', borderTopWidth: 1, marginTop: 15, borderColor: 'lightgray', justifyContent: 'space-between', paddingHorizontal: 10, paddingVertical: 10 }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <Icon
                                name={selectedPayment === 'COD' ? 'radiobox-marked' : 'radiobox-blank'}
                                size={24}
                                color="black"
                            />
                            <Text style={{ color: 'black', fontSize: 15, marginLeft: 10 }}>Cash on Delivery</Text>
                        </View>

                    </View>
                </TouchableOpacity>


                {(selectedPayment) && (
                    <View style={{ width: '95%', alignSelf: 'center', marginTop: 20 }}>
                        <TouchableOpacity style={{ backgroundColor: 'orangered', padding: 15, borderRadius: 5, alignItems: 'center' }} onPress={() => navigation.navigate('Ordersuccess')}>
                            <Text style={{ color: 'white', fontSize: 16, fontWeight: 'bold' }}>Place Order & Pay</Text>
                        </TouchableOpacity>
                    </View>
                )}





                <TouchableOpacity onPress={() => navigation.navigate('Cards')} activeOpacity={0.6}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', borderTopWidth: 1, marginTop: 15, borderColor: 'lightgray', justifyContent: 'space-between', marginHorizontal: 10 }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <Image source={require('../Images/credit.png')} resizeMode='contain' style={{ width: 60, height: 60 }}></Image>
                            <Text style={{ color: 'black', fontSize: 15 }}> Credit Card / Debit Card</Text>
                        </View>
                        <View>
                            <Icon name='chevron-right' size={29} color='black'></Icon>
                        </View>
                    </View>
                </TouchableOpacity>

                <TouchableOpacity onPress={() => navigation.navigate('Wallets')} activeOpacity={0.6}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', borderTopWidth: 1, marginTop: 15, borderColor: 'lightgray', justifyContent: 'space-between', marginHorizontal: 10 }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <Image source={require('../Images/wallet.png')} resizeMode='contain' style={{ width: 60, height: 60 }}></Image>
                            <Text style={{ color: 'black', fontSize: 15 }}> Wallets</Text>
                        </View>
                        <View>
                            <Icon name='chevron-right' size={29} color='black'></Icon>
                        </View>
                    </View>
                </TouchableOpacity>

                <TouchableOpacity onPress={() => navigation.navigate('')} activeOpacity={0.6}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', borderTopWidth: 1, marginTop: 15, borderColor: 'lightgray', justifyContent: 'space-between', marginHorizontal: 10, paddingBottom: 20 }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <Image source={require('../Images/net.jpg')} resizeMode='contain' style={{ width: 60, height: 60 }}></Image>
                            <Text style={{ color: 'black', fontSize: 15 }}> Net Banking</Text>
                        </View>
                        <View>
                            <Icon name='chevron-right' size={29} color='black'></Icon>
                        </View>
                    </View>
                </TouchableOpacity>

            </ScrollView>
        </View >
    );
}

const styles = StyleSheet.create({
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
})