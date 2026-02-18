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
import axiosInstance from './axios';

function App() {
  const isDarkMode = useColorScheme() === 'dark';
  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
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
      console.log(userdata)
      setError({message:"User created"});
    }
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
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'orange',
    justifyContent: 'center',
  },
  error: {
    color: 'red',
    textAlign: 'center',
    margin: 10,
  },
  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginBottom: 50,
  },
  button: {
    backgroundColor: 'green',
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
