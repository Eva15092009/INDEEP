
import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  useWindowDimensions,
  TouchableOpacity,
  Image
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useFocusEffect } from 'expo-router';

import { filmes } from '../../dados/filmes';
import { obterAvaliacoes } from '../../dados/avaliacoes';

export default function Avaliacoes() {

  const router = useRouter();

  // Aba selecionada

  const [aba, setAba] = useState('avaliados');

  // Avaliações realizadas pelo usuário

  const [notas, setNotas] = useState(
    obterAvaliacoes()
  );

  // Atualizar as avaliações ao abrir a página

  useFocusEffect(
    useCallback(() => {
      setNotas(obterAvaliacoes());
    }, [])
  );

  // Encontrar os filmes avaliados

  const filmesAvaliados = filmes.filter(
    filme => notas[filme.id] > 0
  );

  // Responsividade

  const { width } = useWindowDimensions();

  const computador = width >= 1024;
  const tablet = width >= 600 && width < 1024;

  const colunas = computador ? 6 : tablet ? 4 : 2;

  const larguraCard = Math.min(
    (width - 40 - (colunas - 1) * 15) / colunas,
    200
  );

  const alturaCard = larguraCard * 1.5;

  const tamanhoEstrela = larguraCard < 160 ? 19 : 24;

  // Abrir os detalhes do filme

  function abrirFilme(filme) {
    router.navigate({
      pathname: '/(tabs)/filme',
      params: { id: filme.id }
    });
  }

  return (
    <SafeAreaView style={styles.container}>

      {/* Título da página */}

      <Text style={styles.titulo}>
        Avaliações
      </Text>

      {/* Abas de navegação */}

      <View style={styles.abas}>

        <TouchableOpacity
          style={[
            styles.aba,
            aba === 'avaliados' && styles.abaAtiva
          ]}
          onPress={() => setAba('avaliados')}
        >

          <Text style={[
            styles.textoAba,
            aba === 'avaliados' && styles.textoAbaAtiva
          ]}>
            Filmes que avaliei
          </Text>

        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.aba,
            aba === 'meus' && styles.abaAtiva
          ]}
          onPress={() => setAba('meus')}
        >

          <Text style={[
            styles.textoAba,
            aba === 'meus' && styles.textoAbaAtiva
          ]}>
            Meus filmes
          </Text>

        </TouchableOpacity>

      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.conteudo}
      >

        {aba === 'avaliados' ? (

          <>

            {/* Filmes avaliados pelo usuário */}

            <Text style={styles.subtitulo}>
              Suas avaliações
            </Text>

            <Text style={styles.quantidade}>
              {filmesAvaliados.length} {
                filmesAvaliados.length === 1
                  ? 'produção avaliada'
                  : 'produções avaliadas'
              }
            </Text>

            {filmesAvaliados.length > 0 ? (

              <View style={styles.listaFilmes}>

                {filmesAvaliados.map((filme) => (

                  <TouchableOpacity
                    key={filme.id}
                    activeOpacity={0.8}
                    style={[
                      styles.filme,
                      { width: larguraCard }
                    ]}
                    onPress={() => abrirFilme(filme)}
                  >

                    {/* Cartaz do filme */}

                    <View style={[
                      styles.capa,
                      {
                        width: larguraCard,
                        height: alturaCard
                      }
                    ]}>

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

                    {/* Estrelas selecionadas */}

                    <View style={styles.estrelas}>

                      {[1, 2, 3, 4, 5].map((numero) => (

                        <Ionicons
                          key={numero}
                          name={
                            notas[filme.id] >= numero
                              ? 'star'
                              : 'star-outline'
                          }
                          size={tamanhoEstrela}
                          color="#C084FC"
                        />

                      ))}

                    </View>

                    {/* Nota do usuário */}

                    <Text style={styles.media}>
                      {notas[filme.id]} de 5
                    </Text>

                  </TouchableOpacity>

                ))}

              </View>

            ) : (

              /* Nenhum filme avaliado */

              <View style={styles.estadoVazio}>

                <View style={styles.circuloIcone}>

                  <Ionicons
                    name="star-outline"
                    size={48}
                    color="#C084FC"
                  />

                </View>

                <Text style={styles.tituloVazio}>
                  Nenhuma avaliação ainda
                </Text>

                <Text style={styles.textoVazio}>
                  Explore o catálogo e avalie seus
                  filmes favoritos. Suas avaliações
                  aparecerão aqui.
                </Text>

                <TouchableOpacity
                  style={styles.botaoExplorar}
                  onPress={() =>
                    router.navigate('/(tabs)/home')
                  }
                >

                  <Ionicons
                    name="film-outline"
                    size={20}
                    color="white"
                  />

                  <Text style={styles.textoBotao}>
                    Explorar filmes
                  </Text>

                </TouchableOpacity>

              </View>

            )}

          </>

        ) : (

          /* Avaliações dos filmes publicados */

          <View style={styles.estadoVazio}>

            <View style={styles.circuloIcone}>

              <Ionicons
                name="star-half-outline"
                size={48}
                color="#C084FC"
              />

            </View>

            <Text style={styles.tituloVazio}>
              Em breve!
            </Text>

            <Text style={styles.textoVazio}>
              Futuramente, você poderá publicar
              seus próprios filmes e acompanhar
              as avaliações recebidas de outros
              usuários.
            </Text>

            <View style={styles.emDesenvolvimento}>

              <Ionicons
                name="time-outline"
                size={18}
                color="#C084FC"
              />

              <Text style={styles.textoDesenvolvimento}>
                Em desenvolvimento
              </Text>

            </View>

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
    fontSize: 25,
    fontWeight: 'bold',
    marginHorizontal: 20,
    marginVertical: 20,
  },

  abas: {
    flexDirection: 'row',
    marginHorizontal: 20,
    marginBottom: 25,
    borderBottomWidth: 1,
    borderBottomColor: '#292039',
  },

  aba: {
    flex: 1,
    paddingVertical: 15,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 3,
    borderBottomColor: 'transparent',
  },

  abaAtiva: {
    borderBottomColor: '#8525F5',
  },

  textoAba: {
    color: '#AAAAAA',
    fontSize: 15,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  textoAbaAtiva: {
    color: '#C084FC',
  },

  conteudo: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingBottom: 110,
  },

  subtitulo: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },

  quantidade: {
    color: '#AAAAAA',
    fontSize: 13,
    marginBottom: 25,
  },

  listaFilmes: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'flex-start',
    gap: 15,
  },

  filme: {
    alignItems: 'center',
    marginBottom: 20,
    flexShrink: 0,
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
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 8,
    lineHeight: 20,
    height: 40,
  },

  estrelas: {
    flexDirection: 'row',
    backgroundColor: '#292039',
    padding: 6,
    borderRadius: 6,
    gap: 2,
  },

  media: {
    color: '#C7A0FF',
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 8,
  },

  estadoVazio: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 50,
    paddingHorizontal: 15,
    gap: 18,
  },

  circuloIcone: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#292039',
    justifyContent: 'center',
    alignItems: 'center',
  },

  tituloVazio: {
    color: '#C084FC',
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  textoVazio: {
    color: '#D8C3FF',
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 23,
    maxWidth: 380,
  },

  botaoExplorar: {
    flexDirection: 'row',
    backgroundColor: '#8525F5',
    paddingVertical: 13,
    paddingHorizontal: 25,
    borderRadius: 8,
    alignItems: 'center',
    gap: 10,
    marginTop: 10,
  },

  textoBotao: {
    color: 'white',
    fontSize: 15,
    fontWeight: 'bold',
  },

  emDesenvolvimento: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#292039',
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 20,
    marginTop: 10,
  },

  textoDesenvolvimento: {
    color: '#C084FC',
    fontSize: 13,
  },

});
