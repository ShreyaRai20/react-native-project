import { palette } from "@/constants/palette";
import { Habit } from "@/types/habit"
import { Pressable, StyleSheet, Text, View } from "react-native"

type Props = {
    habit: Habit;
    onToggle: (id: string) => void
}

export function HabitRow({ habit, onToggle }: Props) {
    return (
        <Pressable
            style={styles.row}
            onPress={() => onToggle(habit.id)}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: habit.done }}
        >
            <View style={[styles.check, habit.done && styles.checkDone]}>
                {habit.done && <Text style={styles.checkMark}>✓</Text>}
            </View>
            <View>
                <Text style={styles.name}>{habit.name}</Text>
                <Text style={styles.muted}>
                    {habit.streak > 0 ? `${habit.streak} day of streak` : `Not started yet`}
                </Text>
            </View>
        </Pressable>
    )
}

const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
        backgroundColor: palette.card,
        borderRadius: 16,
        paddingVertical: 14,
        paddingHorizontal: 16,
        marginBottom: 10
    },
    check: {
        width: 28,
        height: 28,
        borderRadius: 14,
        borderWidth: 2,
        borderColor: palette.border,
        alignItems: 'center',
        justifyContent: 'center',
    },
    checkDone: { backgroundColor: palette.accent, borderColor: palette.accent },
    checkMark: { color: '#FFFFFF', fontSize: 14, fontWeight: '700' },
    name: { fontSize: 16, fontWeight: '600', color: palette.text },
    muted: { fontSize: 14, color: palette.muted },
})