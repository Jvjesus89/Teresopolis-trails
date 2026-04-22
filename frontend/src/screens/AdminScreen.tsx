import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Alert, Platform, SafeAreaView, ActivityIndicator } from 'react-native';
import { COLORS, FONTS, SPACING, RADIUS } from '../theme';
import { LoggedInUser } from '../../App';
import { Ionicons } from '@expo/vector-icons';

type Props = {
    onNavigate: (screen: string, params?: any) => void;
    user: LoggedInUser | null;
};

const API_URL = 'https://teresopolis-trails-1.onrender.com';

export default function AdminScreen({ onNavigate, user }: Props) {
    const [viewMode, setViewMode] = useState<'menu' | 'Parques' | 'Trilhas' | 'Eventos'>('menu');
    const [items, setItems] = useState<any[]>([]);
    const [parentOptions, setParentOptions] = useState<any[]>([]); // Para os botões de vincular Parque ou Trilha
    const [loading, setLoading] = useState(false);

    // Controle de edição/criação
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState<any>({});

    if (user?.role !== 'ADMIN') {
        return (
            <View style={styles.container}>
                <Text style={styles.errorText}>Acesso negado. Apenas administradores.</Text>
            </View>
        );
    }

    const loadData = async (mode: string) => {
        setViewMode(mode as any);
        setIsEditing(false);
        setLoading(true);
        let endpoint = '';
        if (mode === 'Parques') endpoint = '/parks';
        if (mode === 'Trilhas') endpoint = '/trails';
        if (mode === 'Eventos') endpoint = '/events';

        try {
            // Fetch itens
            const resp = await fetch(`${API_URL}${endpoint}`);
            const data = await resp.json();
            setItems(Array.isArray(data) ? data : []);

            // Fetch parents para poder vincular
            if (mode === 'Trilhas') {
                const pResp = await fetch(`${API_URL}/parks`);
                setParentOptions(await pResp.json());
            } else if (mode === 'Eventos') {
                const tResp = await fetch(`${API_URL}/trails`);
                setParentOptions(await tResp.json());
            } else {
                setParentOptions([]);
            }
        } catch (err) {
            console.error(err);
            Alert.alert('Erro', 'Não foi possível carregar os registros da rede.');
        } finally {
            setLoading(false);
        }
    };

    const openEditForm = (item: any = {}) => {
        setFormData(item);
        setIsEditing(true);
    };

    const handleSave = async () => {
        if (!formData.name && (viewMode === 'Parques' || viewMode === 'Trilhas')) {
            Alert.alert('Atenção', 'O campo Nome é obrigatório!');
            return;
        }
        if (!formData.title && viewMode === 'Eventos') {
            Alert.alert('Atenção', 'O campo Título é obrigatório!');
            return;
        }
        if (viewMode === 'Trilhas' && !formData.parkId) {
            Alert.alert('Atenção', 'Para salvar uma Trilha, você deve selecionar uma bolha (chip) de Parque acima para vinculá-la!');
            return;
        }
        if (viewMode === 'Eventos' && !formData.eventDate) {
            Alert.alert('Atenção', 'Você precisa informar a Data do Evento antes de salvar!');
            return;
        }

        setLoading(true);
        let endpoint = '';
        const method = formData.id ? 'PUT' : 'POST';

        if (viewMode === 'Parques') endpoint = formData.id ? `/parks/${formData.id}` : '/parks';
        if (viewMode === 'Trilhas') endpoint = formData.id ? `/trails/${formData.id}` : '/trails';
        if (viewMode === 'Eventos') endpoint = formData.id ? `/events/${formData.id}` : '/events';

        try {
            const resp = await fetch(`${API_URL}${endpoint}`, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            if (resp.ok) {
                Alert.alert('Sucesso', formData.id ? 'Registro atualizado!' : 'Criado com sucesso!');
                setIsEditing(false);
                loadData(viewMode);
            } else {
                Alert.alert('Falha', 'Não foi possível salvar o registro.');
            }
        } catch (err) {
            console.error(err);
            Alert.alert('Erro', 'Verifique a conexão ou se o seu backend já possui as rotas deployadas!');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async () => {
        Alert.alert('Confirmação', 'Excluir registro?', [
            { text: 'Cancelar', style: 'cancel' },
            {
                text: 'Excluir', style: 'destructive', onPress: async () => {
                    setLoading(true);
                    let endpoint = '';
                    if (viewMode === 'Parques') endpoint = `/parks/${formData.id}`;
                    if (viewMode === 'Trilhas') endpoint = `/trails/${formData.id}`;
                    if (viewMode === 'Eventos') endpoint = `/events/${formData.id}`;

                    try {
                        const resp = await fetch(`${API_URL}${endpoint}`, { method: 'DELETE' });
                        if (resp.ok) {
                            Alert.alert('Sucesso', 'Excluído com sucesso!');
                            setIsEditing(false);
                            loadData(viewMode);
                        } else {
                            Alert.alert('Falha', 'Não foi possível excluir.');
                        }
                    } catch (e) {
                        console.error(e);
                    } finally {
                        setLoading(false);
                    }
                }
            }
        ]);
    };

    const renderMenu = () => (
        <View>
            <Text style={styles.subtitle}>Gerencie o conteúdo do aplicativo.</Text>

            <TouchableOpacity style={styles.card} onPress={() => loadData('Parques')}>
                <Ionicons name="leaf" size={24} color={COLORS.primary} style={styles.icon} />
                <View style={styles.cardInfo}>
                    <Text style={styles.cardTitle}>Parques</Text>
                    <Text style={styles.cardDesc}>Visualizar e editar detalhes e horários</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color={COLORS.textLight} />
            </TouchableOpacity>

            <TouchableOpacity style={styles.card} onPress={() => loadData('Trilhas')}>
                <Ionicons name="map" size={24} color={COLORS.primary} style={styles.icon} />
                <View style={styles.cardInfo}>
                    <Text style={styles.cardTitle}>Trilhas</Text>
                    <Text style={styles.cardDesc}>Editar percursos, distâncias e status</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color={COLORS.textLight} />
            </TouchableOpacity>

            <TouchableOpacity style={styles.card} onPress={() => loadData('Eventos')}>
                <Ionicons name="calendar" size={24} color={COLORS.primary} style={styles.icon} />
                <View style={styles.cardInfo}>
                    <Text style={styles.cardTitle}>Eventos</Text>
                    <Text style={styles.cardDesc}>Ativar alertas ou gerenciar datas</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color={COLORS.textLight} />
            </TouchableOpacity>
        </View>
    );

    const renderList = () => (
        <View>
            <TouchableOpacity style={styles.backButtonInner} onPress={() => setViewMode('menu')}>
                <Ionicons name="arrow-back" size={20} color={COLORS.primary} />
                <Text style={styles.backTextInner}>Voltar ao Menu</Text>
            </TouchableOpacity>

            <View style={styles.listHeader}>
                <Text style={styles.listSectionTitle}>Registros de {viewMode}</Text>
                <TouchableOpacity style={styles.createBtn} onPress={() => openEditForm({})}>
                    <Text style={styles.createBtnText}>+ Novo</Text>
                </TouchableOpacity>
            </View>

            {loading ? (
                <ActivityIndicator size="large" color={COLORS.primary} style={{ marginTop: 20 }} />
            ) : (
                items.map(item => (
                    <View key={item.id} style={styles.listItem}>
                        <Text style={styles.itemTitle}>{item.name || item.title || `Item ${item.id}`}</Text>
                        <TouchableOpacity style={styles.editBtn} onPress={() => openEditForm(item)}>
                            <Text style={styles.editBtnText}>Editar</Text>
                        </TouchableOpacity>
                    </View>
                ))
            )}
        </View>
    );

    const renderForm = () => {
        return (
            <View>
                <TouchableOpacity style={styles.backButtonInner} onPress={() => setIsEditing(false)}>
                    <Ionicons name="arrow-back" size={20} color={COLORS.primary} />
                    <Text style={styles.backTextInner}>Voltar sem salvar</Text>
                </TouchableOpacity>
                <Text style={styles.listSectionTitle}>{formData.id ? 'Editando' : 'Criando'} {viewMode}</Text>

                {/* Formulário Dinamico */}
                {(viewMode === 'Parques' || viewMode === 'Trilhas') && (
                    <>
                        <Text style={styles.label}>Nome</Text>
                        <TextInput style={styles.input} value={formData.name} onChangeText={t => setFormData({ ...formData, name: t })} />
                    </>
                )}
                {viewMode === 'Eventos' && (
                    <>
                        <Text style={styles.label}>Título</Text>
                        <TextInput style={styles.input} value={formData.title} onChangeText={t => setFormData({ ...formData, title: t })} />
                    </>
                )}

                <Text style={styles.label}>Descrição</Text>
                <TextInput style={[styles.input, { height: 80 }]} multiline value={formData.description} onChangeText={t => setFormData({ ...formData, description: t })} />

                {viewMode === 'Parques' && (
                    <>
                        <Text style={styles.label}>Horário de Funcionamento</Text>
                        <TextInput style={styles.input} value={formData.openingHours} onChangeText={t => setFormData({ ...formData, openingHours: t })} />
                    </>
                )}

                {viewMode === 'Trilhas' && (
                    <>
                        <Text style={styles.label}>Vincular a qual Parque?</Text>
                        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: SPACING.md }}>
                            {parentOptions.map(p => (
                                <TouchableOpacity key={p.id}
                                    style={[styles.chip, formData.parkId === p.id && styles.chipActive]}
                                    onPress={() => setFormData({ ...formData, parkId: p.id })}>
                                    <Text style={[styles.chipText, formData.parkId === p.id && styles.chipTextActive]}>{p.name}</Text>
                                </TouchableOpacity>
                            ))}
                        </ScrollView>

                        <Text style={styles.label}>Distância (km)</Text>
                        <TextInput style={styles.input} keyboardType="numeric" value={formData.distance?.toString()} onChangeText={t => setFormData({ ...formData, distance: parseFloat(t) || 0 })} />
                        <Text style={styles.label}>Duração (minutos)</Text>
                        <TextInput style={styles.input} keyboardType="numeric" value={formData.duration?.toString()} onChangeText={t => setFormData({ ...formData, duration: parseInt(t) || 0 })} />
                    </>
                )}

                {viewMode === 'Eventos' && (
                    <>
                        <Text style={styles.label}>Vincular Tratamento de Trilha (Opcional)</Text>
                        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: SPACING.md }}>
                            <TouchableOpacity
                                style={[styles.chip, !formData.trailId && styles.chipActive]}
                                onPress={() => setFormData({ ...formData, trailId: null })}>
                                <Text style={[styles.chipText, !formData.trailId && styles.chipTextActive]}>Evento Geral (Sem vínculo)</Text>
                            </TouchableOpacity>
                            {parentOptions.map(t => (
                                <TouchableOpacity key={t.id}
                                    style={[styles.chip, formData.trailId === t.id && styles.chipActive]}
                                    onPress={() => setFormData({ ...formData, trailId: t.id })}>
                                    <Text style={[styles.chipText, formData.trailId === t.id && styles.chipTextActive]}>{t.name}</Text>
                                </TouchableOpacity>
                            ))}
                        </ScrollView>

                        <Text style={styles.label}>Data (YYYY-MM-DD)</Text>
                        <TextInput style={styles.input} value={formData.eventDate ? String(formData.eventDate).substring(0, 10) : ''} onChangeText={t => setFormData({ ...formData, eventDate: t })} />
                    </>
                )}

                <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
                    {loading ? <ActivityIndicator color={COLORS.white} /> : <Text style={styles.saveBtnText}>Salvar {viewMode}</Text>}
                </TouchableOpacity>

                {formData.id && (
                    <TouchableOpacity style={[styles.saveBtn, { backgroundColor: COLORS.red, marginTop: SPACING.md }]} onPress={handleDelete}>
                        {loading ? <ActivityIndicator color={COLORS.white} /> : <Text style={styles.saveBtnText}>Excluir {viewMode}</Text>}
                    </TouchableOpacity>
                )}
            </View>
        );
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView style={styles.container} contentContainerStyle={{ padding: SPACING.lg }}>
                {viewMode === 'menu' && (
                    <TouchableOpacity style={styles.backButton} onPress={() => onNavigate('Home')}>
                        <Ionicons name="arrow-back" size={24} color={COLORS.text} />
                        <Text style={styles.backText}>Voltar / Sair do Admin</Text>
                    </TouchableOpacity>
                )}

                <Text style={styles.title}>Painel Administrativo</Text>

                {viewMode === 'menu' && renderMenu()}
                {viewMode !== 'menu' && !isEditing && renderList()}
                {viewMode !== 'menu' && isEditing && renderForm()}

                <View style={{ height: 40 }} />
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: COLORS.white, paddingTop: Platform.OS === 'android' ? 40 : 0 },
    container: { flex: 1, backgroundColor: COLORS.white },
    backButton: { flexDirection: 'row', alignItems: 'center', marginBottom: SPACING.lg },
    backText: { fontSize: 16, color: COLORS.text, marginLeft: SPACING.xs, fontWeight: FONTS.medium },
    title: { fontSize: 24, fontWeight: FONTS.bold, color: COLORS.text, marginBottom: SPACING.xs },
    subtitle: { fontSize: 14, color: COLORS.textLight, marginBottom: SPACING.xl },
    errorText: { fontSize: 16, textAlign: 'center', marginTop: 40, color: COLORS.error },

    card: {
        flexDirection: 'row', backgroundColor: COLORS.white, padding: SPACING.md,
        borderRadius: RADIUS.md, alignItems: 'center', marginBottom: SPACING.md,
        ...Platform.select({
            ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4 },
            android: { elevation: 3 },
        }),
    },
    icon: { marginRight: SPACING.md },
    cardInfo: { flex: 1 },
    cardTitle: { fontSize: 16, fontWeight: FONTS.semibold, color: COLORS.text, marginBottom: 2 },
    cardDesc: { fontSize: 12, color: COLORS.textLight },

    backButtonInner: { flexDirection: 'row', alignItems: 'center', marginBottom: SPACING.md },
    backTextInner: { fontSize: 14, color: COLORS.primary, marginLeft: 4, fontWeight: FONTS.semibold },
    listHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: SPACING.md },
    listSectionTitle: { fontSize: 18, fontWeight: FONTS.semibold, color: COLORS.text },
    createBtn: { backgroundColor: COLORS.primary, paddingHorizontal: 12, paddingVertical: 6, borderRadius: RADIUS.md },
    createBtnText: { color: COLORS.white, fontWeight: FONTS.bold, fontSize: 12 },

    listItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: SPACING.md, borderBottomWidth: 1, borderBottomColor: COLORS.borderLight },
    itemTitle: { fontSize: 16, color: COLORS.text, flex: 1 },
    editBtn: { backgroundColor: COLORS.primaryBg, paddingHorizontal: 12, paddingVertical: 6, borderRadius: RADIUS.sm },
    editBtnText: { color: COLORS.primary, fontWeight: FONTS.bold, fontSize: 12 },

    label: { fontSize: 14, color: COLORS.textLight, marginBottom: 4, marginTop: 8 },
    input: {
        backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.border,
        borderRadius: RADIUS.sm, padding: SPACING.sm, color: COLORS.text,
    },
    chip: { borderWidth: 1, borderColor: COLORS.border, padding: 8, borderRadius: RADIUS.lg, backgroundColor: COLORS.white, marginRight: 8 },
    chipActive: { backgroundColor: COLORS.primaryBg, borderColor: COLORS.primary },
    chipText: { fontSize: 12, color: COLORS.textLight },
    chipTextActive: { color: COLORS.primary, fontWeight: FONTS.bold },

    saveBtn: { backgroundColor: COLORS.primary, padding: SPACING.md, borderRadius: RADIUS.sm, alignItems: 'center', marginTop: SPACING.xl },
    saveBtnText: { color: COLORS.white, fontWeight: FONTS.bold, fontSize: 16 }
});
