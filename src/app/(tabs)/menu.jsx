
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Menu() {

  const router = useRouter();

  const secoes = [
    {
      titulo: 'Explorar',
      opcoes: [
        {
          nome: 'Início',
          icone: 'home-outline',
          rota: '/(tabs)/home'
        },
        {
          nome: 'Categorias',
          icone: 'grid-outline',
          rota: '/(tabs)/categorias'
        },
        {
          nome: 'Favoritos',
          icone: 'bookmark-outline',
          rota: '/(tabs)/favoritos'
        }
      ]
    },
    {
      titulo: 'Meus filmes',
      opcoes: [
        {
          nome: 'Avaliações',
          icone: 'star-outline',
          rota: '/(tabs)/avaliacoes'
        },
        {
          nome: 'Adicionar filme',
          icone: 'add-circle-outline',
          rota: '/(tabs)/adicionar'
        }
      ]
    },
    {
      titulo: 'Conta',
      opcoes: [
        {
          nome: 'Meu perfil',
          icone: 'person-outline',
          rota: '/(tabs)/perfil'
        },
        {
          nome: 'Sobre o INDEEP',
          icone: 'information-circle-outline',
          rota: '/(tabs)/sobre'
        }
      ]
    }
  ];

  return (
    <SafeAreaView style={styles.container}>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.conteudo}
      >

        <View style={styles.menu}>

          <Text style={styles.titulo}>
            Menu
          </Text>

          {/* Perfil do usuário */}

          <TouchableOpacity
            style={styles.perfil}
            onPress={() => router.navigate('/(tabs)/perfil')}
          >

            <Ionicons
              name="person-circle"
              size={65}
              color="#C084FC"
            />

            <View>
              <Text style={styles.nome}>Pedro</Text>
              <Text style={styles.conta}>Minha conta</Text>
            </View>

          </TouchableOpacity>

          {/* Seções do menu */}

          {secoes.map((secao) => (

            <View
              key={secao.titulo}
              style={styles.secao}
            >

              <Text style={styles.tituloSecao}>
                {secao.titulo}
              </Text>

              {secao.opcoes.map((opcao) => (

                <TouchableOpacity
                  key={opcao.nome}
                  style={styles.opcao}
                  onPress={() => router.navigate(opcao.rota)}
                >

                  <Ionicons
                    name={opcao.icone}
                    size={24}
                    color="#D8C3FF"
                  />

                  <Text style={styles.textoOpcao}>
                    {opcao.nome}
                  </Text>

                  <Ionicons
                    name="chevron-forward"
                    size={18}
                    color="#C084FC"
                  />

                </TouchableOpacity>

              ))}

            </View>

          ))}

          {/* Botão sair */}

          <TouchableOpacity
            style={styles.sair}
            onPress={() => router.replace('/')}
          >

            <Ionicons
              name="log-out-outline"
              size={25}
              color="#C084FC"
            />

            <Text style={styles.textoSair}>
              Sair
            </Text>

          </TouchableOpacity>

        </View>

      </ScrollView>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#080013',
  },

  conteudo: {
    paddingHorizontal: 20,
    paddingBottom: 110,
  },

  menu: {
    width: '100%',
    maxWidth: 650,
    alignSelf: 'center',
  },

  titulo: {
    color: '#C084FC',
    fontSize: 26,
    fontWeight: 'bold',
    marginVertical: 20,
  },

  perfil: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 25,
  },

  nome: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },

  conta: {
    color: '#AAAAAA',
    fontSize: 13,
    marginTop: 4,
  },

  secao: {
    borderTopWidth: 1,
    borderTopColor: '#39264D',
    paddingTop: 15,
    marginBottom: 15,
  },

  tituloSecao: {
    color: '#C084FC',
    fontSize: 13,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    marginBottom: 10,
  },

  opcao: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
    paddingVertical: 15,
    paddingHorizontal: 8,
  },

  textoOpcao: {
    flex: 1,
    color: 'white',
    fontSize: 16,
  },

  sair: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
    borderTopWidth: 1,
    borderTopColor: '#39264D',
    paddingVertical: 20,
    paddingHorizontal: 8,
  },

  textoSair: {
    color: '#C084FC',
    fontSize: 16,
    fontWeight: 'bold',
  },

});
