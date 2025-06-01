import React, { useState } from 'react';
import { StyleSheet, View, TouchableOpacity, ImageBackground, Image, Text } from 'react-native';
import { useFonts, PermanentMarker_400Regular } from '@expo-google-fonts/permanent-marker';

const images = [
  require('../../assets/tijera.jpg'),
  require('../../assets/piedra.jpg'),
  require('../../assets/papel.jpg'),
];

const opciones = ['tijera', 'piedra', 'papel'];

function getResultado(usuario: string, maquina: string) {
  if (!usuario || !maquina) return '';
  if (
    (usuario === 'tijera' && maquina === 'tijera') ||
    (usuario === 'piedra' && maquina === 'piedra') ||
    (usuario === 'papel' && maquina === 'papel')
  ) {
    return 'Empate';
  }
  if (
    (usuario === 'tijera' && maquina === 'papel') ||
    (usuario === 'piedra' && maquina === 'tijera') ||
    (usuario === 'papel' && maquina === 'piedra')
  ) {
    return '¡Ganaste!';
  }
  return 'Perdiste';
}

export default function HomeScreen() {
  const [selected, setSelected] = useState('');
  const [showRandom, setShowRandom] = useState(false);
  const [randomIndex, setRandomIndex] = useState(0);
  const [intervalId, setIntervalId] = useState<NodeJS.Timeout | null>(null);
  const [resultado, setResultado] = useState('');
  const [p1, setP1] = useState(0);
  const [cpu, setCpu] = useState(0);

  let [fontsLoaded] = useFonts({
    PermanentMarker_400Regular,
  });

  if (!fontsLoaded) {
    return null;
  }

  const handlePress = (index: number) => {
    setSelected(opciones[index]);
    setShowRandom(false);
    setResultado('');
    if (intervalId) {
      clearInterval(intervalId);
      setIntervalId(null);
    }
  };

  const handleRandom = () => {
    setShowRandom(true);
    setResultado('');
    let finalIndex = 0;
    const id = setInterval(() => {
      const idx = Math.floor(Math.random() * 3);
      setRandomIndex(idx);
      finalIndex = idx;
    }, 100);
    setIntervalId(id);

    setTimeout(() => {
      clearInterval(id);
      setIntervalId(null);
      setShowRandom(true);
      const maquina = opciones[finalIndex];
      const res = getResultado(selected, maquina);
      setResultado(res);
      if (res === '¡Ganaste!') setP1((prev) => prev + 1);
      if (res === 'Perdiste') setCpu((prev) => prev + 1);
      setSelected(''); // Limpia la selección para quitar el rojo
    }, 1000);
  };

  return (
    <ImageBackground
      source={require('../../assets/gatos.jpg')}
      style={styles.background}
      resizeMode="cover"
    >
      {/* Texto arriba de todo */}
      <View
        style={{
          position: 'absolute',
          top: 10,
          left: 0,
          right: 0,
          alignItems: 'center',
          backgroundColor: 'white',
          borderWidth: 2,
          borderColor: 'black',
          borderRadius: 8,
          paddingHorizontal: 16,
          paddingVertical: 8,
          zIndex: 10,
        }}
      >
        <Text style={[styles.texto, { fontSize: 22 }]}>
          Elije: Piedra, Papel o Tijera!
        </Text>
      </View>
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <View style={{ alignItems: 'center', gap: 12 }}>
          <TouchableOpacity
            onPress={() => handlePress(0)}
            style={[
              styles.roundedButton,
              selected === 'tijera' && { backgroundColor: 'red' }
            ]}
          >
            <Image
              source={require('../../assets/tijera.jpg')}
              style={{ width: 150, height: 100 }}
            />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => handlePress(1)}
            style={[
              styles.roundedButton,
              selected === 'piedra' && { backgroundColor: 'red' }
            ]}
          >
            <Image
              source={require('../../assets/piedra.jpg')}
              style={{ width: 150, height: 100 }}
            />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => handlePress(2)}
            style={[
              styles.roundedButton,
              selected === 'papel' && { backgroundColor: 'red' }
            ]}
          >
            <Image
              source={require('../../assets/papel.jpg')}
              style={{ width: 150, height: 100 }}
            />
          </TouchableOpacity>
          {/* Texto pegado al botón de papel */}
          <View
            style={{
              marginTop: 8,
              alignItems: 'center',
              backgroundColor: 'white',
              borderWidth: 2,
              borderColor: 'black',
              borderRadius: 8,
              paddingHorizontal: 16,
              paddingVertical: 6,
            }}
          >
            <Text style={[styles.texto, { fontSize: 24 }]}>
              Elejiste: {selected}
            </Text>
          </View>
          {/* View con el botón y la imagen aleatoria SIEMPRE visible */}
          <View style={{ marginTop: 16, alignItems: 'center' }}>
            <TouchableOpacity
              onPress={handleRandom}
              disabled={!selected}
              style={{
                borderWidth: 3,
                borderColor: 'black',
                borderRadius: 10,
                paddingHorizontal: 16,
                paddingVertical: 8,
                backgroundColor: !selected ? '#ccc' : '#fff',
                marginBottom: 8,
              }}
            >
              <Text style={[styles.texto, { fontSize: 16 }]}>
                Jugar contra la máquina
              </Text>
            </TouchableOpacity>
            <View style={{ marginTop: 12 }}>
              <Image
                source={images[randomIndex]}
                style={{
                  width: 100,
                  height: 70,
                  borderWidth: 4,
                  borderColor: 'black',
                  borderRadius: 12,
                }}
              />
            </View>
            {/* Mensaje de resultado o "¿Quién ganará?" */}
            <View style={{ marginTop: 0 }}>
              <Text style={[
                styles.texto,
                {
                  fontSize: 25,
                  color:
                    resultado === '¡Ganaste!' ? 'red'
                    : resultado === 'Empate' ? 'orange'
                    : resultado === 'Perdiste' ? 'red'
                    : '#222'
                }
              ]}>
                {resultado !== ''
                  ? resultado
                  : '¿Quién ganará?'}
              </Text>
            </View>
          </View>
        </View>
      </View>
      {/* Contador abajo de todo */}
      <View
        style={{
          position: 'absolute',
          bottom: 24,
          left: 0,
          right: 0,
          flexDirection: 'row',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 32,
        }}
      >
        <Text style={[styles.texto, { fontSize: 22, backgroundColor: 'white', borderWidth: 2, borderColor: 'black', borderRadius: 8, paddingHorizontal: 16, paddingVertical: 4 }]}>
          P1: {p1}
        </Text>
        <Text style={[styles.texto, { fontSize: 22, backgroundColor: 'white', borderWidth: 2, borderColor: 'black', borderRadius: 8, paddingHorizontal: 16, paddingVertical: 4 }]}>
          CPU: {cpu}
        </Text>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  roundedButton: {
    width: 200,
    alignItems: 'center',
    borderRadius: 20,
    borderWidth: 10,
    borderColor: 'black',
    backgroundColor: 'rgb(10, 10, 10)',
  },
  texto: {
    fontFamily: 'PermanentMarker_400Regular',
    color: 'black',
  },
});