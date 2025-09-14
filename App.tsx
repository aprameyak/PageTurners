import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppProvider } from './src/context/AppContext';
import { BookIcon } from './src/components/BookIcon';
import ProgressScreen from './src/screens/ProgressScreen';
import DiscussionScreen from './src/screens/DiscussionScreen';
import ClubsScreen from './src/screens/ClubsScreen';
import VotingScreen from './src/screens/VotingScreen';
import { RootTabParamList } from './types';

const Tab = createBottomTabNavigator<RootTabParamList>();

export default function App(): JSX.Element {
  return (
    <SafeAreaProvider>
      <AppProvider>
        <NavigationContainer>
          <StatusBar style="auto" />
          <Tab.Navigator
            screenOptions={({ route }) => ({
              tabBarIcon: ({ color, size }) => {
                if (route.name === 'Progress') {
                  return <BookIcon size={size} color={color} />;
                }
                
                let iconName: keyof typeof Ionicons.glyphMap;
                
                switch (route.name) {
                  case 'Discuss':
                    iconName = 'chatbubbles';
                    break;
                  case 'Clubs':
                    iconName = 'people';
                    break;
                  case 'Vote':
                    iconName = 'thumbs-up';
                    break;
                  default:
                    iconName = 'help';
                }
                
                return <Ionicons name={iconName} size={size} color={color} />;
              },
              tabBarActiveTintColor: '#6366f1',
              tabBarInactiveTintColor: 'gray',
              headerStyle: {
                backgroundColor: '#6366f1',
              },
              headerTintColor: '#fff',
              headerTitleStyle: {
                fontWeight: 'bold',
              },
            })}
          >
            <Tab.Screen 
              name="Progress" 
              component={ProgressScreen}
              options={{ title: 'Reading Progress' }}
            />
            <Tab.Screen 
              name="Discuss" 
              component={DiscussionScreen}
              options={{ title: 'Discussion' }}
            />
            <Tab.Screen 
              name="Clubs" 
              component={ClubsScreen}
              options={{ title: 'Book Clubs' }}
            />
            <Tab.Screen 
              name="Vote" 
              component={VotingScreen}
              options={{ title: 'Vote' }}
            />
          </Tab.Navigator>
        </NavigationContainer>
      </AppProvider>
    </SafeAreaProvider>
  );
}