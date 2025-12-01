import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, Button, Alert, TouchableOpacity, Platform } from 'react-native';
import { useState } from 'react';
import DateTimePicker from '@react-native-community/datetimepicker';
import moment from 'moment';
import ScanbotBarcodeSDK, { BarcodeScannerScreenConfiguration } from 'react-native-scanbot-barcode-scanner-sdk';
import { Ionicons } from '@expo/vector-icons';
import {useForm} from 'react-hook-form';
import { text } from 'stream/consumers';

export default function Crear() {
  const [nombre, setNombre] = useState("");
  const [marca, setMarca] = useState("");
  const [proveedor, setProveedor] = useState("");
  const [precioCompra, setPrecioCompra] = useState("");
  const [precioVenta, setPrecioVenta] = useState("");
  const [fechaCompra, setFechaCompra] = useState("");
  const [fechaVencimiento, setFechaVencimiento] = useState("");
  const [codigoBarra, setCodigoBarra] = useState("");
  const [cantidadStock, setCantidadStock] = useState("");
  const [purchaseDate, setPurchaseDate] = useState(new Date());
  const [expiryDate, setExpiryDate] = useState(new Date());
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const [botonActivado, setBotonActivado] = useState(false);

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
    .then(result => console.log(result))
    .catch(err => console.log(err));

  const startBarcodeScanner = async () => {
    try {
      const config = new BarcodeScannerScreenConfiguration();
      const response = await ScanbotBarcodeSDK.startBarcodeScanner(config);
      const items = response?.data?.items;
      if (response.status === 'OK' && items && items.length > 0) {
        const scannedBarcode = items[0].barcode.text;
        setCodigoBarra(scannedBarcode);
      }
    } catch (error) {
      Alert.alert("Error", "No se pudo iniciar el escáner.");
    }
  };
  const [currentPicker, setCurrentPicker] = useState<'purchase' | 'expiry'>('purchase');
  const showDatePicker = (picker: 'purchase' | 'expiry') => {
    setCurrentPicker(picker);
    setDatePickerVisibility(true);
  };

  const EliminarEspacios = (text:string) => {
        setNombre(text.trimStart());
        
    };

  const handleDateChange = (event: any, selectedDate?: Date,) => {
    if (Platform.OS === 'android') setDatePickerVisibility(false);
    if (!selectedDate) return;
    if (currentPicker === 'purchase') {
      setPurchaseDate(selectedDate);
      setFechaCompra(moment(selectedDate).format('YYYY-MM-DD'));
    } else {
      setExpiryDate(selectedDate);
      setFechaVencimiento(moment(selectedDate).format('YYYY-MM-DD'));
    }
  };

  const guardarProducto = async () => {
    try {
      const body = {
        cantidadStock: Number(cantidadStock),
        codigoBarra,
        fechaCompra,
        marca,
        nombre,
        precioCompra: Number(precioCompra),
        precioVenta: Number(precioVenta),
        proveedor,
        fechaVencimiento
      };

      const resp = await fetch("https://productos-backend-yt6g.onrender.com/productos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      });

      const data = await resp.json();
      if (!resp.ok) {
        Alert.alert("Error", data.mensaje || "No se pudo guardar");
        return;
      }
      Alert.alert("Éxito", "Producto guardado");

      setNombre("");
      setMarca("");
      setProveedor("");
      setPrecioCompra("");
      setPrecioVenta("");
      setFechaCompra("");
      setFechaVencimiento("");
      setCodigoBarra("");
      setCantidadStock("");
      setPurchaseDate(new Date());
      setExpiryDate(new Date());

    } catch (error) {
      Alert.alert("Error", "No se pudo conectar con el servidor");
    }
  };

  return (
    <View style={styles.container}>

      <Text style={styles.texto}>Nombre</Text>
      <TextInput style={styles.input} placeholder='Nombre del producto' placeholderTextColor="#999" value={nombre} onChangeText={EliminarEspacios}/>

      <Text style={styles.texto}>Marca</Text>
      <TextInput style={styles.input} placeholder='Marca del producto' placeholderTextColor="#999" value={marca} onChangeText={(text) => setMarca(text.trimStart())}/>

      <Text style={styles.texto}>Proveedor</Text>
      <TextInput style={styles.input} placeholder='Proveedor del producto' placeholderTextColor="#999" value={proveedor} onChangeText={(text)=>setProveedor(text.trimStart())} />

      <Text style={styles.texto}>Precio de compra</Text>
      <TextInput style={styles.input} placeholder='Precio de compra' placeholderTextColor="#999" keyboardType='numeric' value={precioCompra} onChangeText={(text)=>setPrecioCompra(text.trimStart())} />

      <Text style={styles.texto}>Precio de venta</Text>
      <TextInput style={styles.input} placeholder='Precio de venta' placeholderTextColor="#999" keyboardType='numeric' value={precioVenta} onChangeText={(text)=>setPrecioVenta(text.trimStart())} />

      <Text style={styles.texto}>Fecha de compra</Text>
      <TouchableOpacity onPress={() => showDatePicker('purchase')} style={styles.dateButton}>
        <Text style={{ color: '#999' }}>{moment(purchaseDate).format('DD/MM/YYYY')}</Text>
      </TouchableOpacity>

      <Text style={styles.texto}>Fecha de caducidad</Text>
      <TouchableOpacity onPress={() => showDatePicker('expiry')} style={styles.dateButton}>
        <Text style={{ color: '#999' }}>{moment(expiryDate).format('DD/MM/YYYY')}</Text>
      </TouchableOpacity>

      {isDatePickerVisible && (
        <DateTimePicker
          value={currentPicker === 'purchase' ? purchaseDate : expiryDate}
          mode="date"
          minimumDate={new Date()}
          onChange={handleDateChange}
        />
      )}

      <Text style={styles.texto}>Código de barras</Text>
      <View style={styles.inputIconContainer}>
        <TextInput style={styles.inputWithIcon} placeholder="Escanear código de barras" editable={false} placeholderTextColor="#999" value={codigoBarra} onChangeText={setCodigoBarra} />
        <TouchableOpacity onPress={startBarcodeScanner} style={styles.iconInside}>
          <Ionicons name="camera-outline" size={30} color="#999" />
        </TouchableOpacity>
      </View>

      <Text style={styles.texto}>Stock</Text>
      <TextInput style={styles.input} placeholder='Stock del producto' placeholderTextColor="#999" keyboardType='numeric' value={cantidadStock} onChangeText={(text)=>setCantidadStock(text.trimStart())} />

      <Button title='Guardar' onPress={guardarProducto} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    borderColor: '#999',
    marginBottom: 10,
    borderRadius: 5,
    borderWidth: 1,
    padding: 10,
    width: 300,
    marginTop: 5,
    color: '#000000ff',
  },
  texto: {
    textAlign: 'left',
    fontWeight: 'bold',
    marginBottom: 5,
    width: 300,
  },
  icon: {
    marginLeft: 10,
  },
  inputIconContainer: {
    position: 'relative',
    width: 300,
    marginBottom: 10,
  },

  inputWithIcon: {
    borderColor: '#999',
    borderRadius: 5,
    borderWidth: 1,
    padding: 10,
    paddingRight: 40,
    marginTop: 5,
    color: '#000000ff',
  },

  iconInside: {
    position: 'absolute',
    right: 10,
    top: '50%',
    transform: [{ translateY: -11 }],
  },
  dateButton: {
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffffff',
    borderWidth: 1,
    borderColor: '#999',
  },
});