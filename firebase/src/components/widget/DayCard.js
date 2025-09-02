import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function DayCard() {
  const date = new Date();

  // Días de la semana en español
  const days = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  const dayName = days[date.getDay()]; // Ej: "Lunes"
  const dayNumber = date.getDate();    // Ej: 2

  return (
    <View style={styles.card}>
      <Text style={styles.dayName}>{dayName}</Text>
      <Text style={styles.dayNumber}>{dayNumber}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    marginVertical: 10,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 5,
    alignItems: 'center',
  },
  dayName: {
    fontWeight: 'bold',
    fontSize: 24,
    color: '#000',
  },
  dayNumber: {
    fontWeight: 'bold',
    fontSize: 42,
    color: '#888',
  },
});
