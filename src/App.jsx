import * as ImagePicker from "expo-image-picker";
import { StatusBar } from "expo-status-bar";
import {
  StyleSheet,
  Text,
  View,
  Image,
  TextInput,
  TouchableOpacity,
} from "react-native";

import { Entypo } from "@expo/vector-icons";
import { useState, useEffect } from "react";

import img01 from "../assets/img01.png";
import img02 from "../assets/img02.png";
import img03 from "../assets/img03.png";
import img04 from "../assets/img04.png";
import img05 from "../assets/img05.png";
import img06 from "../assets/img06.png";
import img07 from "../assets/img07.png";
import img08 from "../assets/img08.png";
import img09 from "../assets/img09.png";
import img10 from "../assets/img10.png";

const App = () => {

  const [contador, setContador] = useState(0);
  const [reproduciendo, setReproduciendo] = useState(false);
  const [nuevaImagen, setNuevaImagen] = useState(null);

  const [imagenes, setImagenes] = useState([
    {
      img: img01,
      titulo: "USA",
      color: "#940505",
      colorIcono: "#ffffff",
    },
    {
      img: img02,
      titulo: "España",
      color: "#e7ff5f",
      colorIcono: "#ffffff",
    },
    {
      img: img03,
      titulo: "Francia",
      color: "#0a5dd8",
      colorIcono: "#ffffff",
    },
    {
      img: img04,
      titulo: "Inglaterra",
      color: "#5a65fc",
      colorIcono: "#ffffff",
    },
    {
      img: img05,
      titulo: "Nueva España",
      color: "#ff50d9",
      colorIcono: "#ffffff",
    },
    {
      img: img06,
      titulo: "Colombia",
      color: "#ddf905",
      colorIcono: "#000000",
    },
    {
      img: img07,
      titulo: "México",
      color: "#20b206",
      colorIcono: "#ffffff",
    },
    {
      img: img08,
      titulo: "Ecuador",
      color: "#f1fe09",
      colorIcono: "#000000",
    },
    {
      img: img09,
      titulo: "Perú",
      color: "#fe0707",
      colorIcono: "#ffffff",
    },
    {
      img: img10,
      titulo: "Italia",
      color: "#26ff00",
      colorIcono: "#000000",
    },
  ]);

  const [nuevoTitulo, setNuevoTitulo] = useState("");
  const [nuevoColor, setNuevoColor] = useState("");
  const [nuevoColorIcono, setNuevoColorIcono] = useState("");

  const cambio = () => {
    if (contador >= imagenes.length - 1) {
      setContador(0);
    } else {
      setContador(contador + 1);
    }
  };

  const regresar = () => {
    if (contador <= 0) {
      setContador(imagenes.length - 1);
    } else {
      setContador(contador - 1);
    }
  };

  const actualizar = () => {

    const copia = [...imagenes];

    if (nuevoTitulo.trim() !== "") {
      copia[contador].titulo = nuevoTitulo;
    }

    if (nuevoColor.trim() !== "") {
      copia[contador].color = nuevoColor;
    }

    if (nuevoColorIcono.trim() !== "") {
      copia[contador].colorIcono = nuevoColorIcono;
    }

    setImagenes(copia);

    setNuevoTitulo("");
    setNuevoColor("");
    setNuevoColorIcono("");

  };

  const seleccionarImagen = async () => {

    const permiso = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permiso.granted) {
      alert("Se necesita permiso para acceder a la galería.");
      return;
    }

    const resultado = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!resultado.canceled) {
      setNuevaImagen(resultado.assets[0].uri);
    }

  };

  const agregarImagen = () => {

      if (!nuevaImagen) {
        alert("Selecciona una imagen.");
        return;
      }

      const copia = [...imagenes];

      copia.push({
        img: { uri: nuevaImagen },
        titulo: nuevoTitulo === "" ? "Nueva imagen" : nuevoTitulo,
        color: nuevoColor === "" ? "#000000" : nuevoColor,
        colorIcono: nuevoColorIcono === "" ? "#FFFFFF" : nuevoColorIcono,
      });

      setImagenes(copia);

      setNuevoTitulo("");
      setNuevoColor("");
      setNuevoColorIcono("");
      setNuevaImagen(null);

      alert("Imagen agregada correctamente.");
 };

  const eliminarImagen = () => {

    if (imagenes.length === 1) {
      alert("No puedes eliminar la última imagen.");
      return;
    }

    const copia = [...imagenes];

    copia.splice(contador, 1);

    setImagenes(copia);

    if (contador >= copia.length) {
      setContador(copia.length - 1);
    }

  };


  useEffect(() => {

    let intervalo;

    if (reproduciendo) {

      intervalo = setInterval(() => {

        cambio();

      },1000);

    }

    return () => clearInterval(intervalo);

  },[reproduciendo,contador]);

  return (

    <View
      style={[
        styles.container,
        { backgroundColor: imagenes[contador].color },
      ]}
    >

      <StatusBar style="auto" />

      <Text style={styles.titulo}>
        {imagenes[contador].titulo}
      </Text>

      <View style={styles.contenedorImg}>

        <Image
          style={styles.img}
          source={imagenes[contador].img}
        />

      </View>

      <Text style={styles.contadorImagen}>
        {contador + 1} / {imagenes.length}
      </Text>

      <View style={styles.botones}>

        <TouchableOpacity
          style={styles.icono}
          onPress={regresar}
        >

          <Entypo
            name="controller-fast-backward"
            size={40}
            color={imagenes[contador].colorIcono}
          />

        </TouchableOpacity>

        <TouchableOpacity
          style={styles.icono}
          onPress={() => setReproduciendo(!reproduciendo)}
        >

          <Entypo
            name={
              reproduciendo
                ? "controller-paus"
                : "controller-play"
            }
            size={55}
            color={imagenes[contador].colorIcono}
          />

        </TouchableOpacity>

        <TouchableOpacity
          style={styles.icono}
          onPress={cambio}
        >

          <Entypo
            name="controller-fast-forward"
            size={40}
            color={imagenes[contador].colorIcono}
          />

        </TouchableOpacity>

      </View>

      <Text style={styles.label}>
        Cambiar título
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Nuevo título"
        value={nuevoTitulo}
        onChangeText={setNuevoTitulo}
      />

      <Text style={styles.label}>
        Color del fondo
      </Text>

      <TextInput
        style={styles.input}
        placeholder="#FF0000 o red"
        value={nuevoColor}
        onChangeText={setNuevoColor}
      />

      <Text style={styles.label}>
        Color de los iconos
      </Text>

      <TextInput
        style={styles.input}
        placeholder="#FFFFFF o blue"
        value={nuevoColorIcono}
        onChangeText={setNuevoColorIcono}
      />

    <TouchableOpacity
        style={styles.botonSeleccionar}
        onPress={seleccionarImagen}
      >
        <Text style={styles.textoBoton}>
          Seleccionar imagen
        </Text>
      </TouchableOpacity>

      {nuevaImagen && (
        <Image
          source={{ uri: nuevaImagen }}
          style={styles.preview}
        />
      )}

    <TouchableOpacity
        style={styles.botonAgregar}
        onPress={agregarImagen}
      >
        <Text style={styles.textoBoton}>
          Agregar imagen
        </Text> 
    </TouchableOpacity>
    
    <TouchableOpacity
      style={styles.botonEliminar}
      onPress={eliminarImagen}
    >
      <Text style={styles.textoBoton}>
        Eliminar imagen
      </Text>
    </TouchableOpacity>

    <TouchableOpacity
        style={styles.botonGuardar}
        onPress={actualizar}
      >

        <Text style={styles.textoBoton}>
          Actualizar
        </Text>

    </TouchableOpacity>

      

    </View>

  );

};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },

  titulo: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#ffffff",
    marginBottom: 15,
    textAlign: "center",
  },

  contenedorImg: {
    width: 300,
    height: 300,
    backgroundColor: "#ffffff",
    borderRadius: 15,
    overflow: "hidden",
    borderWidth: 3,
    borderColor: "#ffffff",
    elevation: 8,
    marginBottom: 15,
  },

  img: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },

  contadorImagen: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#ffffff",
    marginBottom: 20,
  },

  botones: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "center",
    width: "80%",
    marginBottom: 20,
  },

  icono: {
    backgroundColor: "#00000055",
    padding: 15,
    borderRadius: 50,
  },

  label: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "bold",
    alignSelf: "flex-start",
    width: "90%",
    marginBottom: 5,
    marginTop: 10,
  },

  input: {
    width: "90%",
    backgroundColor: "#ffffff",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    marginBottom: 10,
  },

  botonGuardar: {
    marginTop: 15,
    backgroundColor: "#28a745",
    width: "70%",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    elevation: 5,
  },

  textoBoton: {
    color: "#ffffff",
    fontSize: 20,
    fontWeight: "bold",
  },

  botonSeleccionar: {
    marginTop: 15,
    backgroundColor: "#007bff",
    width: "70%",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    elevation: 5,
  },

  botonSeleccionar: {
  marginTop: 10,
  backgroundColor: "#007bff",
  width: "70%",
  paddingVertical: 14,
  borderRadius: 10,
  alignItems: "center",
  elevation: 5,
},

botonAgregar: {
  marginTop: 10,
  backgroundColor: "#ff9800",
  width: "70%",
  paddingVertical: 14,
  borderRadius: 10,
  alignItems: "center",
  elevation: 5,
},

preview: {
  width: 150,
  height: 150,
  borderRadius: 10,
  marginTop: 15,
  marginBottom: 10,
  borderWidth: 2,
  borderColor: "#ffffff",
},
botonEliminar: {
  marginTop: 10,
  backgroundColor: "#dc3545",
  width: "70%",
  paddingVertical: 14,
  borderRadius: 10,
  alignItems: "center",
  elevation: 5,
},
});

export default App;