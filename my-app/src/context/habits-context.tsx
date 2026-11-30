import { Habit } from "@/types/habit";
import { createContext, ReactNode, useContext, useState } from "react";

const initialHabits: Habit[] = [
    { id: '1', name: 'Morning run', streak: 12, done: true },
    { id: '2', name: 'Read 20 pages', streak: 5, done: true },
    { id: '3', name: 'Drink 2L of water', streak: 21, done: true },
    { id: '4', name: 'Meditate 10 min', streak: 2, done: false },
    { id: '5', name: 'Journal', streak: 0, done: false },
];

type HabitsContextValue = {
    habits: Habit[];
    toggleHabit: (id: string) => void;
    addHabit: (name: string) => void
};

const HabitsContext = createContext<HabitsContextValue | null>(null);

export function HabitsProvider({ children }: { children: ReactNode }) {
    const [habits, setHabits] = useState<Habit[]>(initialHabits)

    const toggleHabit = (id: string) => {
        setHabits((current) =>
            current.map((h) => (h.id === id ? { ...h, done: !h.done } : h))
        );
    };

    const addHabit = (name: string) => {
        setHabits((current) => [
            ...current,
            { id: Date.now().toString(), name, streak: 0, done: false }
        ]);
    }

    return (
        <HabitsContext.Provider value={{
            habits,
            toggleHabit,
            addHabit
        }}>
            {children}
        </HabitsContext.Provider>
    )
}

export function useHabits() {
    const ctx = useContext(HabitsContext);
    if (!ctx) throw new Error('useHabits must be used inside HabitsProvider')
    return ctx;
}