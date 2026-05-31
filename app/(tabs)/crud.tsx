import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    FlatList,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

// Importamos nuestros componentes, utilidades y tipos
import IpCard from '../../src/components/IpCard';
import IpFormModal from '../../src/components/IpFormModal';
import { INITIAL_IPS } from '../../src/constants/initialIps';
import { fetchIpData } from '../../src/services/ipwhoisService';
import { IpRecord } from '../../src/types/IpRecord';

export default function CrudScreen() {
  // --- ESTADO ---
  const [ips, setIps] = useState<IpRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // Estado del Modal
  const [modalVisible, setModalVisible] = useState(false);
  const [modalMode, setModalMode] = useState<'create' | 'edit'>('create');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [initialAlias, setInitialAlias] = useState('');

  // --- READ ---
  // Se ejecuta automáticamente al montar la pantalla
  useEffect(() => {
    const loadInitialData = async () => {
      setIsLoading(true);
      try {
        // Promise.all lanza todas las peticiones fetch al mismo tiempo (en paralelo)
        const results = await Promise.all(
          INITIAL_IPS.map(ip => fetchIpData(ip))
        );

        const newRecords: IpRecord[] = [];
        
        results.forEach((data, index) => {
          if (data) {
            newRecords.push({
              id: Date.now().toString() + index, // Generamos un ID único temporal
              alias: `Router ${index + 1}`,
              ip: data.ip,
              country: data.country,
              region: data.region,
              city: data.city,
              isp: data.connection.isp,
              latitude: data.latitude,
              longitude: data.longitude,
            });
          }
        });

        setIps(newRecords);
      } catch (error) {
        Alert.alert('Error', 'Hubo un problema al cargar las IPs iniciales.');
      } finally {
        setIsLoading(false); // Apagamos el indicador de carga
      }
    };

    loadInitialData();
  }, []);

  // --- CREATE ---
  const handleCreate = async (alias: string, ip: string) => {
    const data = await fetchIpData(ip);
    
    if (!data) {
      Alert.alert('Error', 'No se pudo obtener información. Verifica que sea una IP pública y válida.');
      return;
    }

    const newRecord: IpRecord = {
      id: Date.now().toString(),
      alias,
      ip: data.ip,
      country: data.country,
      region: data.region,
      city: data.city,
      isp: data.connection.isp,
      latitude: data.latitude,
      longitude: data.longitude,
    };

    // Agregamos el nuevo registro al inicio de la lista
    setIps(prevIps => [newRecord, ...prevIps]);
    setModalVisible(false);
  };

  // --- PREPARAR UPDATE ---
  const openEditModal = (id: string) => {
    const recordToEdit = ips.find(item => item.id === id);
    if (recordToEdit) {
      setEditingId(id);
      setInitialAlias(recordToEdit.alias);
      setModalMode('edit');
      setModalVisible(true);
    }
  };

  // --- UPDATE ---
  const handleUpdate = (newAlias: string) => {
    // Usamos map para iterar: si es el ID que estamos editando, modificamos el alias; si no, lo dejamos igual.
    setIps(prevIps => 
      prevIps.map(item => 
        item.id === editingId ? { ...item, alias: newAlias } : item
      )
    );
    setModalVisible(false);
    setEditingId(null);
  };

  // --- DELETE ---
  const handleDelete = (id: string) => {
    Alert.alert(
      'Eliminar Registro',
      '¿Estás seguro de que deseas eliminar esta IP?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { 
          text: 'Eliminar', 
          style: 'destructive',
          onPress: () => {
            // Usamos filter para conservar todos los elementos EXCEPTO el que tiene el ID presionado
            setIps(prevIps => prevIps.filter(item => item.id !== id));
          }
        }
      ]
    );
  };

  // --- MANEJADOR DEL MODAL ---
  const handleModalSubmit = (alias: string, ip: string) => {
    if (modalMode === 'create') {
      handleCreate(alias, ip);
    } else {
      handleUpdate(alias);
    }
  };

  const openCreateModal = () => {
    setModalMode('create');
    setInitialAlias('');
    setModalVisible(true);
  };

  // Renderizado condicional si está cargando el READ inicial
  if (isLoading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.loadingText}>Consultando IPs en la API...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.addButton} onPress={openCreateModal}>
        <Ionicons name="add-circle" size={24} color="#FFF" />
        <Text style={styles.addButtonText}>Agregar Nueva IP</Text>
      </TouchableOpacity>

      <FlatList
        data={ips}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <IpCard 
            record={item} 
            onEdit={openEditModal} 
            onDelete={handleDelete} 
          />
        )}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />

      <IpFormModal
        visible={modalVisible}
        mode={modalMode}
        initialAlias={initialAlias}
        onClose={() => setModalVisible(false)}
        onSubmit={handleModalSubmit}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#666666',
  },
  addButton: {
    flexDirection: 'row',
    backgroundColor: '#007AFF',
    margin: 16,
    paddingVertical: 14,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  listContainer: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
});