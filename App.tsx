import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { Provider } from 'react-native-paper';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

// Corrected import paths (assuming file names)
import Splash from './Asserts/Screens/Splash';
import Login from './Asserts/Screens/Login';
import Signup from './Asserts/Screens/Signup';
import Checkemail from './Asserts/Screens/Checkemail';
import Setpassword from './Asserts/Screens/Setpassword';
import Countries from './Asserts/Screens/Counterys';
import CreateProfile from './Asserts/Screens/CreateProfile';
import SelectIntrest from './Asserts/Screens/SelectIntrest';
import CreatePin from './Asserts/Screens/CreatePin';
import Home from './Asserts/Screens/Home';
import Search from './Asserts/Screens/Search';
import Notifications from './Asserts/Screens/Notifiction';
import Save from './Asserts/Screens/Save';
import Donation from './Asserts/Screens/Donation';
import MyDonations from './Asserts/Screens/MyDonation';
import Fundraising from './Asserts/Screens/Fundraising';
import Inbox from './Asserts/Screens/Inbox';
import HomeProfile from './Asserts/Screens/HomeProfile';
import UrgentFundraising from './Asserts/Screens/UrgentFundraising'
import Settinigs from './Asserts/Screens/Settinigs'
import EditProfile from './Asserts/Screens/EditProfile';
import Wallet from './Asserts/Screens/Wallet';
// import Payment from './Asserts/Screens/Payment';
import Help from './Asserts/Screens/Help'
import Nointernet from './Asserts/Screens/Nointernet'

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

export default function App() {
  
const linking = {
  prefixes: ['Ababilchritablesociety://'], // Change 'myapp' to your app's unique scheme
  config: {
    screens: {
      FundraisingDetails: 'Fundraising/:id',
    },
  },
};
  return (
    <Provider>
      <SafeAreaProvider>
        <NavigationContainer linking={linking}>
          <Stack.Navigator
            initialRouteName='Splash'
            screenOptions={{
              headerStyle: {
                backgroundColor: 'navy',
              },
              headerTintColor: 'white',
              headerTitleStyle: {
                fontWeight: 'bold',
              },
            }}
          >
            <Stack.Screen name="Splash" component={Splash} options={{ headerShown: false }} />
            <Stack.Screen name="Login" component={Login} options={{ headerShown: false }} />
            <Stack.Screen name="Signup" component={Signup} options={{ headerShown: false }} />
            <Stack.Screen name="Checkemail" component={Checkemail} options={{ headerShown: false }} />
            <Stack.Screen name="Setpassword" component={Setpassword} options={{ headerShown: false }} />
            <Stack.Screen name="Countries" component={Countries} options={{ headerShown: false }} />
            <Stack.Screen name="CreateProfile" component={CreateProfile} options={{ headerShown: false }} />
            <Stack.Screen name="SelectIntrest" component={SelectIntrest} options={{ headerShown: false }} />
            <Stack.Screen name="CreatePin" component={CreatePin} options={{ headerShown: false }} />
            <Stack.Screen name="Home" component={Home} options={{ headerShown: false }} />
            {/* <Stack.Screen name="Search" component={Search} options={{ headerShown: false }} /> */}
            <Stack.Screen name="Notifications" component={Notifications} options={{ headerShown: false }} />
            {/* <Stack.Screen name="Save" component={Save} options={{ headerShown: false }} /> */}
            <Stack.Screen name="Donation" component={Donation} options={{ headerShown: false }} />
            <Stack.Screen name="MyDonations" component={MyDonations} options={{ headerShown: false }} />
            <Stack.Screen name="Fundraising" component={Fundraising} options={{ headerShown: false }} />
            {/* <Stack.Screen name="Inbox" component={Inbox} options={{ headerShown: false }} /> */}
            <Stack.Screen name="HomeProfile" component={HomeProfile} options={{ headerShown: false }} />
            <Stack.Screen name="Main" component={TabStackNav} options={{ headerShown: false }} />
            <Stack.Screen name="UrgentFundraising" component={UrgentFundraising} options={{ headerShown: false }} />
            <Stack.Screen name="Settinigs" component={Settinigs} options={{ headerShown: false }} />
            <Stack.Screen name="EditProfile" component={EditProfile} options={{ headerShown: false }} />
            <Stack.Screen name="Wallet" component={Wallet} options={{ headerShown: false }} />
            {/* <Stack.Screen name="Payment" component={Payment} options={{ headerShown: false }} /> */}
            <Stack.Screen name="Help" component={Help} options={{ headerShown: false }} />
            <Stack.Screen name="Nointernet" component={Nointernet} options={{ headerShown: false }} />

          </Stack.Navigator>
        </NavigationContainer>
      </SafeAreaProvider>
    </Provider>
  );
}

const TabStackNav = () => {
  return (
    <Tab.Navigator
      initialRouteName="Splash"
      screenOptions={{
        tabBarShowLabel: false,  // Hide tab label
        tabBarActiveTintColor: 'green',
        tabBarInactiveTintColor: 'black',
        tabBarStyle: {
          position: 'absolute',
          height: 63,
          paddingTop: 9.5,
          backgroundColor: 'white',
          elevation: 10,
          shadowColor: '#000',
          shadowOpacity: 0.1,
          shadowRadius: 10,
          borderRadius: 30,
          borderWidth: 1,
          borderColor: 'lightgray',
          bottom: 10,
          margin: 10
        },
        tabBarItemStyle: {
          borderRadius: 10,
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={Home}
        options={{
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <Icon name="home-outline" size={32} color={focused ? 'green' : 'black'} />
          ),
        }}
      />
      <Tab.Screen
        name="MyDonations"
        component={MyDonations}
        options={{
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <Icon name="download-box" size={32} color={focused ? 'green' : 'black'} />
          ),
        }}
      />
      <Tab.Screen
        name="Fundraising"
        component={Fundraising}
        options={{
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <Icon name="format-list-bulleted" size={32} color={focused ? 'green' : 'black'} />
          ),
        }}
      />
      {/* <Tab.Screen
        name="Inbox"
        component={Inbox}
        options={{
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            // <Icon name="bookmark-outline" size={34} color={focused ? 'green' : 'black'} />
            <Icon name="message-processing" size={34} color={focused ? 'green' : 'black'} />

          ),
        }}
      /> */}
      <Tab.Screen
        name="Profile"
        component={HomeProfile}
        options={{
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <Icon name="account-circle-outline" size={32} color={focused ? 'green' : 'black'} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

