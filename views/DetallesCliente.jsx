import React from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { Text, Button, FAB } from 'react-native-paper';
import globalStyle from '../styles/global';
import axios from 'axios';

const DetallesCliente = ({navigation, route }) => {

  const {setConsultarApi} = route.params
  const { nombre, telefono, correo, empresa, id } = route.params.item;

  const mostrarConfirmacion = () => {
    Alert.alert(
      '¿Deseas eliminar este cliente?',
      'Un contacto eliminado no se puede recuperar',
      [
        {text: 'Si eliminar', onPress: () =>  eliminarContacto()},
        {text: 'Cancelar', style: 'cancel'}
      ]
    )
  }

  const eliminarContacto = async () => {

    const url = `http://10.0.2.2:3000/clientes/${id}`

      try { 

        await axios.delete(url);
        
      } catch (error) {
        console.log(error)
      }

      //Redireccionar
      navigation.navigate('Inicio')

      //Volver a consultar api
      setConsultarApi(true)
  }

  return (
    <View style={globalStyle.contenedor}>
      <Text style={globalStyle.titulo} variant="headlineMedium">
        {nombre}
      </Text>
      <Text style={styles.texto}>
        Empresa: <Text variant="bodyLarge"> {empresa}</Text>{' '}
      </Text>
      <Text style={styles.texto}>
        Correo: <Text variant="bodyLarge">{correo}</Text>{' '}
      </Text>
      <Text style={styles.texto}>
        Teléfono: <Text variant="bodyLarge"> {telefono}</Text>{' '}
      </Text>

      <Button style={styles.boton} mode='contained' icon={"cancel"} onPress={() => mostrarConfirmacion()} >
        Eliminar Cliente
      </Button>


       <FAB
        icon="pencil"
        color="white"
        style={globalStyle.fab}
        onPress={() => navigation.navigate('NuevoCliente', { cliente: route.params.item, setConsultarApi })}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  texto: {
    marginBottom: 20,
    fontSize: 18,
  },
  boton:{
    marginTop:100,
    backgroundColor: 'red'
  }
});

export default DetallesCliente;
