import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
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
            <View style={styles.header}>
                <Text style={styles.title}>Profile</Text>
                <TouchableOpacity style={styles.button} onPress={handleLogout}>
                    <Text style={styles.buttonText}>Logout</Text>
                </TouchableOpacity>
            </View>
            <View style={styles.content}>
                <Text style={styles.username}>Username: {username}</Text>
                <Image source={require('../assets/profilepic.png')} style={styles.profilePic} />
                <Text style={styles.fullname}>Fullname: {fullname}</Text>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        width: '100%',
        backgroundColor: 'skyblue',
        justifyContent: 'center',
        alignItems: 'center',
    },
    content: {
        flex: 5,
        gap: 10,
        alignItems: 'center',
        width: '100%',
        paddingHorizontal: 20,
        marginBottom: 50,
    },
    header: {
        flexDirection: 'row',
        height: 80,
        justifyContent: 'space-between',
        backgroundColor: 'lightgreen',
        alignItems: 'center',
        gap: 10,
        width: '100%',
        paddingHorizontal: 20,
        marginBottom: 50,
    },
    title: {
        fontSize: 30,
        fontWeight: 'bold',
        color: 'gray',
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
        color: 'green',
        marginBottom: 10,
    },
    button: {
        backgroundColor: 'red',
        padding: 10,
        paddingHorizontal: 25,
        borderRadius: 10,
    },
    buttonText: {
        color: 'white',
        textAlign: 'center',
        fontSize: 16,
        fontWeight: 'bold',
    },
    profilePic: {
        width: 200,
        height: 200,
        borderRadius: 100,
        marginBottom: 10,
    },
});

export default Profile;