import { StyleSheet, TextInput, View, Text, Alert, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import ScanbotBarcodeSDK, { BarcodeScannerScreenConfiguration } from 'react-native-scanbot-barcode-scanner-sdk';

export default function App() {
  const [codigo, setCodigo] = useState("");
  const [producto, setProducto] = useState(null);

  ScanbotBarcodeSDK.initializeSdk({
    licenseKey:
      "S4cHpKmy2zc6zMazpv1MaIY0n0AE1H" +
      "wRThWUgIMeMCoVESCLz/W44rwRQwUg" +
      "bCgzf4felZK7ZW0uX81duj5IcBiybi" +
      "TxN7Xt0NRPYGUAkgfw1WLN26dEdc44" +
      "sFZa7693AIGlWEAQnbUINJGOCKuqOm" +
      "UrpSJbEwzd7vzKidk/HbYByZXsCiTq" +
      "Xm1F+wr0usYNDIWBOaTHJ+UDEc/BnW" +
      "htPu41Bxu4/bTYiCzfuZbZsvPDbYgT" +
      "aj/nvqRoNn74yOQ363V11rNLH1GTqW" +
      "KrjAoljysBLkYf3+Fhs/FdBJCcr8xN" +
      "hg51uavbMKPFRapk76fpDRZeWBQB+F" +
      "uAHiraKzOKbA==\nU2NhbmJvdFNESw" +
      "pjb20uYWxleGFuZGVnYXJjaWEyN3Vu" +
      "aXZlcnNpZGFkLkFwcFNjYW5lcgoxNz" +
      "Y0ODkyNzk5CjgzODg2MDcKMTk=\n"
  })
    .then(r => console.log("SDK OK"))
    .catch(err => console.log("SDK ERROR", err));

  const startBarcodeScanner = async () => {
    try {
      const config = new BarcodeScannerScreenConfiguration();
      const response = await ScanbotBarcodeSDK.startBarcodeScanner(config);
      const items = response?.data?.items;
      if (response.status === "OK" && items && items.length > 0) {
        const scannedCode = items[0].barcode.text;
        setCodigo(scannedCode);
        buscarProducto(scannedCode);
      }
    } catch (error) {
      Alert.alert("Error", "No se pudo iniciar el escáner.");
    }
  };

  const buscarProducto = async (value) => {
    setCodigo(value);
    if (value.trim() == "") {
      setProducto(null);
      return;
    }
    try {
      const res = await fetch(`https://productos-backend-yt6g.onrender.com/productos/codigo/${value}`);
      if (!res.ok) {
        setProducto(null);
        return;
      }
      const data = await res.json();
      setProducto(data);
    } catch (error) {
      Alert.alert("Error", "No se pudo conectar con el servidor");
    }
  }

  return (
    <View style={styles.container}>

      <View style={styles.inputIconContainer}>
        <TextInput style={styles.inputWithIcon} placeholder="Buscar código de barras" editable={false} placeholderTextColor="#999" value={codigo} onChangeText={buscarProducto} />
        <TouchableOpacity onPress={startBarcodeScanner} style={styles.iconInside}>
          <Ionicons name="search" size={30} color="#999" />
        </TouchableOpacity>
      </View>
      {producto && (
        <View style={styles.card}>
          <Text style={styles.textcardD}>Datos del producto</Text>
          <Text style={styles.textcard}>Nombre: {producto.nombre}</Text>
          <Text style={styles.textcard}>Marca: {producto.marca}</Text>
          <Text style={styles.textcard}>Proveedor: {producto.proveedor}</Text>
          <Text style={styles.textcard}>Precio Compra: ${producto.precioCompra}</Text>
          <Text style={styles.textcard}>Precio Venta: ${producto.precioVenta}</Text>
          <Text style={styles.textcard}>Fecha Compra: {producto.fechaCompra}</Text>
          <Text style={styles.textcard}>Fecha Caducidad: {producto.fechaVencimiento}</Text>
          <Text style={styles.textcard}>Código: {producto.codigoBarra}</Text>
          <Text style={styles.textcard}>Stock: {producto.cantidadStock}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  inputIconContainer: {
    position: 'relative',
    width: 300,
    marginBottom: 10,
  },
  input: {
    height: 40,
    borderColor: '#999',
    borderWidth: 1,
    borderRadius: 5,
    paddingLeft: 35,
    backgroundColor: '#c61616ff',
    color: '#000000ff',
  },
  inputWithIcon: {
    borderColor: '#999',
    borderRadius: 5,
    borderWidth: 1,
    padding: 10,
    paddingRight: 40,
    backgroundColor: '#ffffffff',
    marginTop: 5,
  },

  iconInside: {
    position: 'absolute',
    right: 10,
    top: '50%',
    transform: [{ translateY: -11 }],
  },
  card: {
    width: 350,
    padding: 20,
    backgroundColor: '#d4fbffff',
    shadowRadius: 2,
  },
  textcard: {
    fontWeight: '500',
  },
  textcardD: {
    fontWeight: '900',
  }
});