import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { IpRecord } from '../types/IpRecord';

interface IpCardProps {
  record: IpRecord;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function IpCard({ record, onEdit, onDelete }: IpCardProps) {
  return (
    <View style={styles.card}>
      {/* Fila superior: Alias e IP */}
      <View style={styles.header}>
        <Text style={styles.alias}>{record.alias}</Text>
        <Text style={styles.ip}>{record.ip}</Text>
      </View>
      
      {/* Fila central: Detalles */}
      <View style={styles.details}>
        <Text style={styles.text}>
          <Text style={styles.bold}>Ubicación: </Text> 
          {record.city}, {record.country}
        </Text>
        <Text style={styles.text}>
          <Text style={styles.bold}>ISP: </Text> 
          {record.isp}
        </Text>
      </View>

      {/* Fila inferior: Botones */}
      <View style={styles.actions}>
        <TouchableOpacity 
          style={[styles.button, styles.editButton]} 
          onPress={() => onEdit(record.id)}
        >
          <Ionicons name="pencil" size={16} color="#FFF" />
          <Text style={styles.buttonText}>Editar</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.button, styles.deleteButton]} 
          onPress={() => onDelete(record.id)}
        >
          <Ionicons name="trash" size={16} color="#FFF" />
          <Text style={styles.buttonText}>Eliminar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 16,
    marginBottom: 16,
    // Sombra para iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    // Sombra para Android
    elevation: 3, 
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  alias: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333333',
  },
  ip: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: '600',
  },
  details: {
    marginBottom: 16,
  },
  text: {
    fontSize: 14,
    color: '#555555',
    marginBottom: 4,
  },
  bold: {
    fontWeight: 'bold',
    color: '#333333',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 12, // Agrega espacio entre los botones
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
  },
  editButton: {
    backgroundColor: '#F5A623', // Color Naranja/Amarillo
  },
  deleteButton: {
    backgroundColor: '#D0021B', // Color Rojo
  },
  buttonText: {
    color: '#FFFFFF',
    marginLeft: 6,
    fontSize: 14,
    fontWeight: '600',
  },
});