import React, { useState } from 'react';
import { StyleSheet, View, TouchableOpacity, ImageBackground, Image, Text } from 'react-native';

export default function HomeScreen() {
  // Estado para saber cuál botón fue presionado
  const [selected, setSelected] = useState('');

  // Cambia el texto según el botón presionado
  const handlePress = (index: number) => {
    if (index === 0) setSelected('tijera');
    else if (index === 1) setSelected('piedra');
    else if (index === 2) setSelected('papel');
  };

  return (
    <ImageBackground
      source={require('../../assets/gatos.jpg')}
      style={styles.background}
      resizeMode="cover"
    >
      {/* Agrupa los botones y el texto en un solo View para que estén más juntos */}
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <View style={{ alignItems: 'center', gap: 12 }}>
          <TouchableOpacity
            onPress={() => handlePress(0)}
            style={styles.roundedButton}
          >
            <Image
              source={require('../../assets/tijera.jpg')}
              style={{ width: 150, height: 100 }}
            />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => handlePress(1)}
            style={styles.roundedButton}
          >
            <Image
              source={require('../../assets/piedra.jpg')}
              style={{ width: 150, height: 100 }}
            />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => handlePress(2)}
            style={styles.roundedButton}
          >
            <Image
              source={require('../../assets/papel.jpg')}
              style={{ width: 150, height: 100 }}
            />
          </TouchableOpacity>
          {/* Texto pegado al botón de papel */}
          <View style={{ marginTop: 8, alignItems: 'center' }}>
            <Text style={{ fontSize: 24, color: 'black', fontWeight: 'bold' }}>
              Elejiste: {selected}
            </Text>
          </View>
        </View>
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
});