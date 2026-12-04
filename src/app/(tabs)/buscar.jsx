
import React, { useState } from 'react';
import { filmes } from '../../dados/filmes';

import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  useWindowDimensions,
  Image,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Buscar() {

  const router = useRouter();

  const [busca, setBusca] = useState('');

  // Responsividade

  const { width } = useWindowDimensions();

  const computador = width >= 1024;
  const tablet = width >= 600 && width < 1024;

  const colunas = computador ? 7 : tablet ? 5 : 3;

  // Dimensões dos cartazes

  const larguraCard = (
    width - 40 - (colunas - 1) * 12
  ) / colunas;

  const alturaCard = larguraCard * 1.5;

  // Ignorar letras maiúsculas e acentos

  function normalizar(texto) {
    return texto
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();
  }

  // Filtrar os filmes

  const filmesFiltrados = filmes.filter((filme) =>
    normalizar(filme.titulo).includes(
      normalizar(busca.trim())
    )
  );

  // Abrir página do filme

  function abrirFilme(filme) {
    router.navigate({
      pathname: '/(tabs)/filme',
      params: { id: filme.id }
    });
  }

  return (
    <SafeAreaView style={styles.container}>

      <Text style={styles.titulo}>
        Buscar
      </Text>

      {/* Barra de pesquisa */}

      <View style={styles.barraBusca}>

        <Ionicons
          name="search-outline"
          size={24}
          color="#C084FC"
        />

        <TextInput
          style={styles.input}
          placeholder="Qual filme você procura?"
          placeholderTextColor="#AAAAAA"
          value={busca}
          onChangeText={setBusca}
        />

        {busca !== '' && (

          <TouchableOpacity
            onPress={() => setBusca('')}
          >

            <Ionicons
              name="close-outline"
              size={25}
              color="#C084FC"
            />

          </TouchableOpacity>

        )}

      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.conteudo}
        keyboardShouldPersistTaps="handled"
      >

        <Text style={styles.subtitulo}>
          {busca.trim() === ''
            ? 'Explore os filmes'
            : 'Resultados da busca'}
        </Text>

        {busca.trim() !== '' && (

          <Text style={styles.quantidade}>
            {filmesFiltrados.length} {
              filmesFiltrados.length === 1
                ? 'produção encontrada'
                : 'produções encontradas'
            }
          </Text>

        )}

        {/* Resultados */}

        {filmesFiltrados.length > 0 ? (

          <View style={styles.grade}>

            {filmesFiltrados.map((filme) => (

              <TouchableOpacity
                key={filme.id}
                activeOpacity={0.8}
                style={[
                  styles.cardFilme,
                  { width: larguraCard }
                ]}
                onPress={() => abrirFilme(filme)}
              >

                {/* Espaço reservado para o cartaz */}

                <View
                  style={[
                    styles.capa,
                    {
                      width: larguraCard,
                      height: alturaCard
                    }
                  ]}
                >

                  {filme.capa ? (

                    <Image
                      source={filme.capa}
                      style={styles.imagemFilme}
                      resizeMode="cover"
                    />

                  ) : (

                    <Ionicons
                      name="film-outline"
                      size={40}
                      color="#C084FC"
                    />

                  )}

                </View>

                {/* Nome do filme */}

                <Text
                  style={styles.nomeFilme}
                  numberOfLines={2}
                >
                  {filme.titulo}
                </Text>

              </TouchableOpacity>

            ))}

          </View>

        ) : (

          <View style={styles.semResultados}>

            <Ionicons
              name="search-outline"
              size={65}
              color="#C084FC"
            />

            <Text style={styles.textoSemResultados}>
              Nenhum filme encontrado
            </Text>

            <Text style={styles.mensagem}>
              Tente pesquisar outro título.
            </Text>

          </View>

        )}

      </ScrollView>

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
    fontSize: 26,
    fontWeight: 'bold',
    marginHorizontal: 20,
    marginVertical: 20,
  },

  barraBusca: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#292039',
    borderWidth: 1,
    borderColor: '#8525F5',
    borderRadius: 15,
    marginHorizontal: 20,
    marginBottom: 25,
    paddingHorizontal: 15,
    height: 50,
    gap: 10,
  },

  input: {
    flex: 1,
    minWidth: 0,
    color: 'white',
    fontSize: 15,
    height: '100%',
  },

  conteudo: {
    paddingHorizontal: 20,
    paddingBottom: 110,
  },

  subtitulo: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },

  quantidade: {
    color: '#AAAAAA',
    fontSize: 13,
    marginBottom: 20,
  },

  grade: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'flex-start',
    gap: 12,
  },

  cardFilme: {
    flexShrink: 0,
    marginBottom: 10,
  },

  capa: {
    backgroundColor: '#180C29',
    borderWidth: 1,
    borderColor: '#8525F5',
    borderRadius: 6,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },

  imagemFilme: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
  },

  nomeFilme: {
    color: 'white',
    fontSize: 13,
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 20,
    height: 40,
  },

  semResultados: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
    gap: 15,
  },

  textoSemResultados: {
    color: '#C084FC',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  mensagem: {
    color: '#AAAAAA',
    fontSize: 14,
    textAlign: 'center',
  },

});
