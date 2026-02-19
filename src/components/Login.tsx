import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import AsyncStorage from "@react-native-async-storage/async-storage";
import axiosInstance from '../axios';

function Login({navigation}: {navigation: any}) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState<{message: string} | null>(null);
    const handleLogin = async () => {
        if (password !== confirmPassword) {
            setError({message: 'Passwords do not match'});
        } else {
            setError(null);
            const user = await axiosInstance.post('/auth/login', {username, password});
            let token = user.headers['set-cookie']?.[0]?.split('token=')[1].split(';')[0] || '';
            await AsyncStorage.setItem('token', token);
            navigation.navigate('Profile', { token });
        }
    }
    const handleRegister = () => {
        navigation.navigate('Register');
    }
    return (
        <View style={styles.container}>
            <Text style={styles.heading}>Login</Text>
            <TextInput placeholder="Username" value={username} onChangeText={setUsername} style={styles.input} />
            <TextInput placeholder="Password" value={password} secureTextEntry={true} onChangeText={setPassword} style={styles.input} />
            <TextInput placeholder="Confirm Password" value={confirmPassword} secureTextEntry={true} onChangeText={setConfirmPassword} style={styles.input} />
            {error && error.message && <Text style={styles.error}>{error.message}</Text>}
            <TouchableOpacity style={styles.button} onPress={handleLogin}>
                <Text style={styles.buttonText}>Login</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.RegisterButton} onPress={handleRegister}>
                <Text style={styles.buttonText}>New User? </Text>
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'orange',
        justifyContent: 'center',
    },
    heading: {
        fontSize: 40,
        fontWeight: 'bold',
        color: 'aqua',
        textAlign: 'center',
        marginBottom: 50,
      },
    error: {
        color: 'red',
        textAlign: 'center',
        margin: 10,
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
    button: {
        backgroundColor: 'green',
        padding: 10,
        marginTop: 50,
        borderRadius: 5,
        alignItems: 'center',
    },
    RegisterButton: {
        backgroundColor: 'skyblue',
        padding: 10,
        marginTop: 50,
        borderRadius: 5,
        alignItems: 'center',
    },
    buttonText: {
        color: 'white',
        textAlign: 'center',
        fontSize: 16,
        fontWeight: 'bold',
    },
});

export default Login;