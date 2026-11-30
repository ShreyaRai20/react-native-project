import { palette } from "@/constants/palette";
import { useHabits } from "@/context/habits-context";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function AddScreen() {
    const [name, setName] = useState('');
    const { addHabit } = useHabits();
    const router = useRouter();

    const canSave = name.trim().length > 0;

    const handleSave = () => {
        if (!canSave) return;
        addHabit(name.trim());
        setName('');
        router.navigate('/');
    }


    return (
        <SafeAreaView style={styles.safe}>
            <View style={styles.content}>
                <Text style={styles.title}>New Habit</Text>
                <Text style={styles.label}>Name</Text>
                <TextInput
                    style={styles.input}
                    value={name}
                    onChangeText={setName}
                    placeholder="e.g. Read 20 pages"
                    placeholderTextColor={palette.muted}
                    maxLength={40}
                    returnKeyType="done"
                    onSubmitEditing={handleSave}
                />
                <Pressable
                    style={[styles.save, !canSave && styles.saveDisabled]}
                    onPress={handleSave}
                    disabled={!canSave}
                >
                    <Text style={styles.saveText}>Save habit</Text>
                </Pressable>
            </View>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    safe: { flex: 1, backgroundColor: palette.background },
    content: { padding: 20 },
    title: { fontSize: 32, fontWeight: '700', color: palette.text, marginBottom: 16 },
    label: { fontSize: 13, fontWeight: '600', color: palette.muted, marginTop: 6, marginBottom: 8 },
    input: {
        height: 52,
        borderRadius: 14,
        paddingHorizontal: 16,
        fontSize: 16,
        color: palette.text,
        backgroundColor: palette.card,
    },
    save: {
        marginTop: 24,
        height: 52,
        borderRadius: 16,
        backgroundColor: palette.accent,
        alignItems: 'center',
        justifyContent: 'center',
    },
    saveDisabled: { opacity: 0.4 },
    saveText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
});