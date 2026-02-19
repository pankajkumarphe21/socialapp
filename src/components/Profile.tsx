import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import axiosInstance from '../axios';
import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

function Profile({navigation}: {navigation: any}) {
    const [username, setUsername] = useState('');
    const [fullname, setFullname] = useState('');
    const fetchData = async () => {
        let token=await AsyncStorage.getItem('token');
        try {
            const userdata = await axiosInstance.post('/auth/profile', {token:token});
            if(userdata?.data===null){
                navigation.navigate('Login');
                return;
            }
            setUsername(userdata.data.username);
            setFullname(userdata.data.fullname);
        } catch (error) {
            console.log(error);
            navigation.navigate('Login');
            return;
        }
    }
    useEffect(() => {
        fetchData();
    });
    const handleLogout = async () => {
        await axiosInstance.post('/auth/logout');
        await AsyncStorage.removeItem('token');
        navigation.navigate('Login');
    }
    return (
        <View style={styles.container}>
            
            <Text style={styles.username}>{username}</Text>
            <Text style={styles.fullname}>{fullname}</Text>
            <TouchableOpacity style={styles.button} onPress={handleLogout}>
                <Text style={styles.buttonText}>Logout</Text>
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        width: '100%',
        backgroundColor: 'lightgreen',
        justifyContent: 'center',
        alignItems: 'center',
    },
    username: {
        fontSize: 20,
        fontWeight: 'bold',
        color: 'gray',
        marginBottom: 10,
    },
    fullname: {
        fontSize: 20,
        fontWeight: 'bold',
        color: 'violet',
        marginBottom: 10,
    },
    button: {
        backgroundColor: 'red',
        padding: 15,
        paddingHorizontal: 40,
        marginTop: 50,
        borderRadius: 10,
    },
    buttonText: {
        color: 'white',
        textAlign: 'center',
        fontSize: 16,
        fontWeight: 'bold',
    },
});

export default Profile;