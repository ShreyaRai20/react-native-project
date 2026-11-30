import { HabitRow } from '@/components/habit-row';
import { Habit } from '@/types/habit';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const palette = {
    background: '#F6F5F1',
    card: '#FFFFFF',
    text: '#1B1B1A',
    muted: '#5F5E5A',
    accent: '#2F6F5E',
    track: '#DEDCD4',
    border: '#8E8C84',
};

const initialHabits: Habit[] = [
    { id: '1', name: 'Morning run', streak: 12, done: true },
    { id: '2', name: 'Read 20 pages', streak: 5, done: true },
    { id: '3', name: 'Drink 2L of water', streak: 21, done: true },
    { id: '4', name: 'Meditate 10 min', streak: 2, done: false },
    { id: '5', name: 'Journal', streak: 0, done: false },
];

const week = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
const todayIndex = 6;

export default function TodayScreen() {
    const [habits, setHabits] = useState<Habit[]>(initialHabits);
    const toggleHabit = (id: string) => {
        setHabits((current) =>
            current.map((h) => (h.id === id ? { ...h, done: !h.done } : h))
        );
    };
    const doneCount = habits.filter((h) => h.done).length;
    const progress = doneCount / habits.length;
    const dateLabel = new Date().toLocaleDateString('en-US', {
        weekday: "long",
        month: "short",
        day: "numeric"
    });

    return (
        <SafeAreaView style={styles.safe}>
            <ScrollView contentContainerStyle={styles.content}>
                <Text style={styles.muted}>{dateLabel}</Text>
                <Text style={styles.title}>Today</Text>

                <View style={styles.progressHeader}>
                    <Text style={styles.progressText}>
                        {doneCount} of {habits.length} done
                    </Text>
                    <Text style={styles.muted}>{Math.round(progress * 100)}%</Text>
                </View>
                <View style={styles.track}>
                    <View style={[styles.fill, { width: `${progress * 100}%` }]} />
                </View>

                <View style={styles.week}>
                    {week.map((d, i) => (
                        <View key={i} style={[styles.day, i === todayIndex && styles.dayToday]}>
                            <Text style={[styles.dayText, i === todayIndex && styles.dayTextToday]}>{d}</Text>
                        </View>
                    ))}
                </View>

                {habits.map((habit) => (
                    <HabitRow key={habit.id} habit={habit} onToggle={toggleHabit} />
                ))}
            </ScrollView>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    safe: { flex: 1, backgroundColor: palette.background },
    content: { padding: 20 },
    muted: { fontSize: 14, color: palette.muted },
    title: { fontSize: 32, fontWeight: '700', color: palette.text, marginBottom: 16 },
    progressHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
    progressText: { fontSize: 16, fontWeight: '600', color: palette.text },
    track: { height: 8, borderRadius: 4, backgroundColor: palette.track },
    fill: { height: 8, borderRadius: 4, backgroundColor: palette.accent },
    week: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 22 },
    day: {
        width: 44, height: 56, borderRadius: 14,
        backgroundColor: palette.card, alignItems: 'center', justifyContent: 'center',
    },
    dayToday: { backgroundColor: palette.accent },
    dayText: { fontSize: 14, fontWeight: '600', color: palette.text },
    dayTextToday: { color: '#FFFFFF' }
});