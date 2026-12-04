
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function EmBreve({ titulo, icone, mensagem }) {

  return (
    <SafeAreaView style={styles.container}>

      <Text style={styles.titulo}>
        {titulo}
      </Text>

      <View style={styles.conteudo}>

        <View style={styles.circulo}>
          <Ionicons
            name={icone}
            size={55}
            color="#C084FC"
          />
        </View>

        <Text style={styles.emBreve}>
          Em breve!
        </Text>

        <Text style={styles.mensagem}>
          {mensagem}
        </Text>

        <View style={styles.aviso}>

          <Ionicons
            name="time-outline"
            size={18}
            color="#C084FC"
          />

          <Text style={styles.textoAviso}>
            Em desenvolvimento
          </Text>

        </View>

      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#080013',
  },

  titulo: {
    color: '#C084FC',
    fontSize: 25,
    fontWeight: 'bold',
    marginHorizontal: 20,
    marginVertical: 20,
  },

  conteudo: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
    paddingBottom: 110,
  },

  circulo: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#260055',
    borderWidth: 1,
    borderColor: '#8525F5',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#8525F5',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.7,
    shadowRadius: 40,
    elevation: 5,
    marginBottom: 30,
  },

  emBreve: {
    color: '#C084FC',
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 15,
  },

  mensagem: {
    color: '#D8C3FF',
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 23,
    maxWidth: 350,
  },

  aviso: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: '#8525F5',
    borderRadius: 25,
    paddingHorizontal: 15,
    paddingVertical: 10,
    marginTop: 25,
  },

  textoAviso: {
    color: '#C084FC',
    fontSize: 12,
  },

});
