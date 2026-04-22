import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, Alert, ActivityIndicator, KeyboardAvoidingView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, RADIUS, FONTS } from '../theme';
import { styles } from '../styles/LoginScreenStyles';

type Props = {
    onNavigate: (screen: string, params?: any) => void;
    onLogin?: (user: any) => void;
};

export default function LoginScreen({ onNavigate, onLogin }: Props) {
    const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
    const [loginEmail, setLoginEmail] = useState('');
    const [loginPassword, setLoginPassword] = useState('');
    const [regName, setRegName] = useState('');
    const [regEmail, setRegEmail] = useState('');
    const [regPassword, setRegPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const API_URL = 'https://teresopolis-trails-1.onrender.com';

    const handleLogin = async () => {
        if (!loginEmail || !loginPassword) {
            Alert.alert('Erro', 'Preencha email e senha');
            return;
        }
        setLoading(true);
        try {
            // Em React Native fetch com body é no método POST
            const response = await fetch(`${API_URL}/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: loginEmail, password: loginPassword })
            });
            const data = await response.json();

            if (response.ok) {
                if (onLogin) onLogin(data);
                Alert.alert('Sucesso', 'Login efetuado com sucesso!');
            } else {
                Alert.alert('Falha', data.error || 'Não foi possível fazer login.');
            }
        } catch (err) {
            console.error(err);
            Alert.alert('Erro de conexão', 'Verifique se o backend está rodando e a URL está correta na rede.');
        } finally {
            setLoading(false);
        }
    };

    const handleRegister = async () => {
        if (!regName || !regEmail || !regPassword) {
            Alert.alert('Erro', 'Preencha todos os campos');
            return;
        }
        if (regPassword.length < 6) {
            Alert.alert('Erro', 'A senha deve ter no mínimo 6 caracteres');
            return;
        }
        setLoading(true);
        try {
            const response = await fetch(`${API_URL}/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name: regName, email: regEmail, password: regPassword })
            });
            const data = await response.json();

            if (response.ok) {
                if (onLogin) onLogin(data);
                Alert.alert('Sucesso', 'Conta criada com sucesso!');
            } else {
                Alert.alert('Falha', data.error || 'Não foi possível criar a conta.');
            }
        } catch (err) {
            console.error(err);
            Alert.alert('Erro de conexão', 'Verifique se o backend está rodando e a URL está correta na rede.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
        >
            <ScrollView
                style={styles.container}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
            >
                {/* Header */}
                <View style={styles.headerSection}>
                    <View style={styles.iconCircle}>
                        <Ionicons name="trail-sign" size={40} color={COLORS.primary} />
                    </View>
                    <Text style={styles.welcomeTitle}>Bem-vindo ao Guia de Trilhas</Text>
                    <Text style={styles.welcomeSubtitle}>Entre ou crie sua conta para começar</Text>
                </View>

                {/* Tab Switcher */}
                <View style={styles.tabRow}>
                    <TouchableOpacity
                        style={[styles.tab, activeTab === 'login' && styles.tabActive]}
                        onPress={() => setActiveTab('login')}
                    >
                        <Text style={[styles.tabText, activeTab === 'login' && styles.tabTextActive]}>Entrar</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.tab, activeTab === 'register' && styles.tabActive]}
                        onPress={() => setActiveTab('register')}
                    >
                        <Text style={[styles.tabText, activeTab === 'register' && styles.tabTextActive]}>Criar Conta</Text>
                    </TouchableOpacity>
                </View>

                {/* Login Form */}
                {activeTab === 'login' && (
                    <View style={styles.card}>
                        <Text style={styles.cardTitle}>Login</Text>
                        <Text style={styles.cardDesc}>Entre com sua conta para acessar suas trilhas favoritas</Text>

                        <Text style={styles.label}>Email</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="seu@email.com"
                            placeholderTextColor={COLORS.textLight}
                            keyboardType="email-address"
                            autoCapitalize="none"
                            value={loginEmail}
                            onChangeText={setLoginEmail}
                        />

                        <Text style={styles.label}>Senha</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="••••••••"
                            placeholderTextColor={COLORS.textLight}
                            secureTextEntry
                            value={loginPassword}
                            onChangeText={setLoginPassword}
                        />

                        <TouchableOpacity style={styles.primaryBtn} onPress={handleLogin} disabled={loading}>
                            {loading ? <ActivityIndicator color={COLORS.white} /> : <Text style={styles.primaryBtnText}>Entrar</Text>}
                        </TouchableOpacity>
                    </View>
                )}

                {/* Register Form */}
                {activeTab === 'register' && (
                    <View style={styles.card}>
                        <Text style={styles.cardTitle}>Criar Conta</Text>
                        <Text style={styles.cardDesc}>Crie sua conta gratuita e comece a explorar trilhas</Text>

                        <Text style={styles.label}>Nome</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Seu nome completo"
                            placeholderTextColor={COLORS.textLight}
                            value={regName}
                            onChangeText={setRegName}
                        />

                        <Text style={styles.label}>Email</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="seu@email.com"
                            placeholderTextColor={COLORS.textLight}
                            keyboardType="email-address"
                            autoCapitalize="none"
                            value={regEmail}
                            onChangeText={setRegEmail}
                        />

                        <Text style={styles.label}>Senha</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Mínimo 6 caracteres"
                            placeholderTextColor={COLORS.textLight}
                            secureTextEntry
                            value={regPassword}
                            onChangeText={setRegPassword}
                        />

                        <TouchableOpacity style={styles.primaryBtn} onPress={handleRegister} disabled={loading}>
                            {loading ? <ActivityIndicator color={COLORS.white} /> : <Text style={styles.primaryBtnText}>Criar Conta</Text>}
                        </TouchableOpacity>
                    </View>
                )}

                <Text style={styles.terms}>
                    Ao criar uma conta, você concorda com nossos{'\n'}Termos de Serviço e Política de Privacidade
                </Text>

                <View style={{ height: 100 }} />
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

