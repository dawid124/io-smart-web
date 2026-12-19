import React, {useState} from 'react';
import {Pressable, Text, TextInput, View} from 'react-native';
import Colors from '../constants/Colors';
import {login} from '../services/Auth';

export const LoginScreen = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [busy, setBusy] = useState(false);

    const submit = async () => {
        setBusy(true);
        setError(await login(username.trim(), password));
        setBusy(false);
    };

    const input = {
        backgroundColor: Colors.dark.darkBackground,
        color: Colors.dark.text,
        padding: 12,
        borderRadius: 6,
        marginBottom: 12,
    };

    return (
        <View style={{flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: Colors.dark.background}}>
            <View style={{width: 320}}>
                <Text style={{color: Colors.dark.text, fontSize: 22, marginBottom: 20}}>Logowanie</Text>
                <TextInput style={input} placeholder="Login" placeholderTextColor={Colors.dark.text3}
                           autoCapitalize="none" value={username} onChangeText={setUsername}/>
                <TextInput style={input} placeholder="Hasło" placeholderTextColor={Colors.dark.text3}
                           secureTextEntry value={password} onChangeText={setPassword} onSubmitEditing={submit}/>
                {error && <Text style={{color: '#ff6b6b', marginBottom: 12}}>{error}</Text>}
                <Pressable onPress={submit} disabled={busy}
                           style={{backgroundColor: Colors.dark.mainColor, padding: 12, borderRadius: 6, opacity: busy ? 0.6 : 1}}>
                    <Text style={{color: Colors.dark.black, textAlign: 'center', fontWeight: 'bold'}}>Zaloguj</Text>
                </Pressable>
            </View>
        </View>
    );
};
