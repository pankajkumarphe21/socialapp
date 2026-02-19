/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { useState } from 'react';
import { StatusBar, StyleSheet, useColorScheme, View, TextInput, Text, TouchableOpacity } from 'react-native';
import {
  SafeAreaProvider,
} from 'react-native-safe-area-context';
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import axiosInstance from './axios';
import { enableScreens } from "react-native-screens";
enableScreens();
import Profile from './components/Profile';
import Login from './components/Login';

const Stack = createNativeStackNavigator();

function App() {
  const isDarkMode = useColorScheme() === 'dark';
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen name="Profile" component={Profile} options={{headerBackVisible: false,headerShown: false,headerStyle: {backgroundColor: 'aqua'}}}/>
          <Stack.Screen name="Register" component={AppContent} options={{headerBackVisible: false,headerShown: false,headerStyle: {backgroundColor: 'aqua'}}}/>
          <Stack.Screen name="Login" component={Login} options={{headerBackVisible: false,headerShown: false,headerStyle: {backgroundColor: 'aqua'}}}/>
        </Stack.Navigator>
      </NavigationContainer>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
    </SafeAreaProvider>
  );
}

function AppContent({route,navigation}: {route: any, navigation: any}) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [fullname, setFullname] = useState("");
  const [data,setData] = useState({username,fullname,password});
  const [error, setError] = useState<{message: string} | null>(null);
  const handleConfirmPasswordChange = (text: string) => {
    setConfirmPassword(text);
    if (password !== text) {
      setError({message: 'Passwords do not match'});
    } else {
      setError(null);
    }
  };
  const handleRegister = async () => {
    if (password !== confirmPassword) {
      setError({message: 'Passwords do not match'});
    } else {
      setError(null);
      setData({username,fullname,password});
      const user= await axiosInstance.post('/auth/register',data);
      const userdata=user.data;
      route.navigate('Profile', { userdata });
    }
  };
  const handleLogin = () => {
    navigation.navigate('Login');
  };
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Social</Text>
    <TextInput
        placeholder="Username"
        value={username}
        onChangeText={setUsername}
        style={styles.input}
      />
    <TextInput
        placeholder="Fullname"
        value={fullname}
        onChangeText={setFullname}
        style={styles.input}
      />
      <TextInput
        placeholder="Password"
        value={password}
        secureTextEntry={true}
        onChangeText={setPassword}
        style={styles.input}
      />
      <TextInput
        placeholder="Confirm Password"
        value={confirmPassword}
        secureTextEntry={true}
        onChangeText={handleConfirmPasswordChange}
        style={styles.input}
      />
      {error && error.message && <Text style={styles.error}>{error.message}</Text>}
      <TouchableOpacity
        style={styles.button}
        onPress={handleRegister}
      >
        <Text style={styles.buttonText}>Register</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.LoginButton}
        onPress={handleLogin}
      >
        <Text style={styles.buttonText}>Already have an account?</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    backgroundColor: 'orange',
    justifyContent: 'center',
  },
  error: {
    color: 'red',
    textAlign: 'center',
    margin: 10,
  },
  heading: {
    fontSize: 40,
    fontWeight: 'bold',
    color: 'aqua',
    textAlign: 'center',
    marginBottom: 50,
  },
  button: {
    backgroundColor: 'green',
    padding: 10,
    marginTop: 50,
    borderRadius: 5,
  },
  LoginButton: {
    backgroundColor: 'skyblue',
    padding: 10,
    marginTop: 50,
    borderRadius: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: 'gray',
    padding: 10,
    margin: 10,
    borderRadius: 5,
    color: 'white',
    backgroundColor: 'blue',
  },
  buttonText: {
    color: 'white',
    textAlign: 'center',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default App;
