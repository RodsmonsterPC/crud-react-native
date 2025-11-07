import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { TextInput, Text, Button, Dialog, Portal } from 'react-native-paper';
import globalStyles from '../styles/global';
import axios from 'axios';

const NuevoCliente = ({ navigation, route }) => {
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [telefono, setTelefono] = useState('');
  const [empresa, setEmpresa] = useState('');

  const [visible, setVisible] = useState(false);

  const { setConsultarApi } = route.params;

  //detecta si editamos o no

  useEffect(() => {
    if (route.params.cliente) {
      const { nombre, telefono, correo, empresa } = route.params.cliente;

      setNombre(nombre);
      setCorreo(correo);
      setTelefono(telefono);
      setEmpresa(empresa);
    }
  }, []);

  const guardarCliente = async () => {
    //validar

    if (nombre === '' || telefono === '' || correo === '' || empresa === '') {
      setVisible(true);
      return;
    }

    //generar el cliente

    const cliente = { nombre, telefono, correo, empresa };

    //Si estamos editando o creando un nuevo cliente

    if (route.params.cliente) {
      const { id } = route.params.cliente;
      cliente.id = id;

      const url = `http://10.0.2.2:3000/clientes/${id}`;

      try {
        await axios.patch(url, cliente);
      } catch (error) {
        console.log(error);
      }
    } else {
      //Guardar cliente en la api

      try {
        if (Platform.OS === 'ios') {
          await axios.post('http://localhost:3000/clientes', cliente);
        } else {
          await axios.post('http://10.0.2.2:3000/clientes', cliente);
        }
      } catch (error) {
        console.log(error);
      }
    }

    //redireccionar

    navigation.navigate('Inicio');

    //Limpiar el form (opcional)
    setNombre('');
    setTelefono('');
    setCorreo('');
    setEmpresa('');

    //Cambiar a true para traernos el neuvo cliente
    setConsultarApi(true);
  };

  return (
    <View style={globalStyles.contenedor}>
      <Text style={globalStyles.titulo} variant="headlineMedium">
        Nuevo Cliente
      </Text>

      <TextInput
        style={styles.input}
        label={'Nombre'}
        onChangeText={texto => setNombre(texto)}
        value={nombre}
      />

      <TextInput
        style={styles.input}
        label={'Teléfono'}
        onChangeText={texto => setTelefono(texto)}
        value={telefono}
      />

      <TextInput
        style={styles.input}
        label={'Correo'}
        onChangeText={texto => setCorreo(texto)}
        value={correo}
      />
      <TextInput
        style={styles.input}
        label={'Empresa'}
        onChangeText={texto => setEmpresa(texto)}
        value={empresa}
      />

      <Button
        icon="pencil-circle"
        mode="contained"
        onPress={() => guardarCliente()}
      >
        Guardar Cliente
      </Button>

      <View>
        <Portal>
          <Dialog visible={visible} onDismiss={() => setVisible(false)}>
            <Dialog.Title>Error</Dialog.Title>
            <Dialog.Content>
              <Text variant="bodyMedium">
                Todos los campos son obligatorios
              </Text>
            </Dialog.Content>
            <Dialog.Actions>
              <Button onPress={() => setVisible(false)}>Ok</Button>
            </Dialog.Actions>
          </Dialog>
        </Portal>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  input: {
    marginBottom: 20,
    backgroundColor: 'transparent',
  },
});

export default NuevoCliente;
