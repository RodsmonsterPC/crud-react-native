import React, { useEffect, useState } from 'react';
import { FlatList, View, StyleSheet } from 'react-native';

import axios from 'axios';
import { List, Text, Button, FAB } from 'react-native-paper';
import globalStyle from '../styles/global';

const Inicio = ({ navigation }) => {
  const [clientes, setClientes] = useState([]);
  const [consultarApi, setConsultarApi] = useState(true);

  useEffect(() => {
    const obtenerClientesApi = async () => {
      try {
        const resultado = await axios.get('http://10.0.2.2:3000/clientes');
        setClientes(resultado.data);
        setConsultarApi(false);
      } catch (error) {
        console.log(error);
      }
    };

    if (consultarApi) {
      obtenerClientesApi();
    }
  }, [consultarApi]);

  return (
    <View style={globalStyle.contenedor}>
      <Button
        icon={'plus-circle'}
        onPress={() => navigation.navigate('NuevoCliente', { setConsultarApi })}
      >
        Nuevo Cliente
      </Button>

      <Text style={globalStyle.titulo} variant="headlineMedium">
        {clientes.length > 0 ? 'Clientes' : 'Aún no hay clientes'}
      </Text>
      <FlatList
        data={clientes}
        renderItem={({ item }) => (
          <List.Item title={item.nombre} description={item.empresa} onPress={() => navigation.navigate('DetallesCliente', {item, setConsultarApi})} />
        )}
      />

      <FAB
        icon="plus"
        color="white"
        style={globalStyle.fab}
        onPress={() => navigation.navigate('NuevoCliente', { setConsultarApi })}
      />
    </View>
  );
};



export default Inicio;
