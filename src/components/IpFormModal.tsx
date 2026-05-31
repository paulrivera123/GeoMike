import React, { useEffect, useState } from 'react';
import {
    Alert,
    Modal,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import { isValidIPv4 } from '../utils/validateIp';

interface IpFormModalProps {
  visible: boolean;
  mode: 'create' | 'edit';
  initialAlias?: string;
  initialIp?: string;
  onClose: () => void;
  onSubmit: (alias: string, ip: string) => void;
}

export default function IpFormModal({ 
  visible, 
  mode, 
  initialAlias = '', 
  initialIp = '', 
  onClose, 
  onSubmit 
}: IpFormModalProps) {
  // Estados locales para controlar lo que el usuario escribe en los inputs
  const [alias, setAlias] = useState('');
  const [ip, setIp] = useState('');

  // useEffect "escucha" cada vez que se abre el modal (visible pasa a true).
  // Si estamos editando, rellena los campos con los datos actuales.
  // Si es nuevo o se cierra, limpia los campos.
  useEffect(() => {
    if (visible) {
      setAlias(initialAlias);
      setIp(initialIp);
    } else {
      setAlias('');
      setIp('');
    }
  }, [visible, initialAlias, initialIp]);

  const handleSubmit = () => {
    const cleanAlias = alias.trim();
    const cleanIp = ip.trim();

    // 1. Validación Obligatoria del Alias (aplica para CREATE y UPDATE)
    if (!cleanAlias || cleanAlias.length < 3) {
      Alert.alert('Datos Inválidos', 'El alias es obligatorio y debe tener al menos 3 caracteres.');
      return;
    }

    // 2. Validación de IP (solo aplica para CREATE, ya que en UPDATE no se edita)
    if (mode === 'create') {
      if (!cleanIp || !isValidIPv4(cleanIp)) {
        Alert.alert('Datos Inválidos', 'Debes ingresar una dirección IPv4 válida (ej. 192.168.1.1).');
        return;
      }
    }

    // Si pasa las validaciones, ejecutamos la función que nos pasaron por "props"
    onSubmit(cleanAlias, cleanIp);
  };

  return (
    <Modal visible={visible} animationType="fade" transparent={true}>
      {/* Overlay oscuro de fondo */}
      <View style={styles.overlay}>
        {/* Contenedor blanco del formulario */}
        <View style={styles.modalContainer}>
          <Text style={styles.title}>
            {mode === 'create' ? 'Agregar Nueva IP' : 'Editar Alias'}
          </Text>

          <Text style={styles.label}>Alias:</Text>
          <TextInput
            style={styles.input}
            value={alias}
            onChangeText={setAlias}
            placeholder="Ej. Router Principal"
            placeholderTextColor="#999"
            autoCapitalize="words"
          />

          {/* Renderizado condicional: Solo mostramos el input de IP si estamos creando */}
          {mode === 'create' && (
            <>
              <Text style={styles.label}>Dirección IP:</Text>
              <TextInput
                style={styles.input}
                value={ip}
                onChangeText={setIp}
                placeholder="Ej. 8.8.8.8"
                placeholderTextColor="#999"
                keyboardType="numeric"
              />
            </>
          )}

          <View style={styles.buttonContainer}>
            <TouchableOpacity style={[styles.button, styles.cancelButton]} onPress={onClose}>
              <Text style={styles.buttonText}>Cancelar</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.button, styles.submitButton]} onPress={handleSubmit}>
              <Text style={styles.buttonText}>Guardar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Fondo semitransparente
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: '85%',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 24,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#333333',
  },
  label: {
    fontSize: 14,
    color: '#555555',
    marginBottom: 6,
    fontWeight: '600',
  },
  input: {
    borderWidth: 1,
    borderColor: '#DDDDDD',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 16,
    color: '#333333',
    backgroundColor: '#F9F9F9',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  button: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: '#999999',
    marginRight: 8,
  },
  submitButton: {
    backgroundColor: '#007AFF',
    marginLeft: 8,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});