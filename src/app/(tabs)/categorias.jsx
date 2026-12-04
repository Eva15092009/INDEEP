
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  useWindowDimensions,
  Image
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { filmes } from '../../dados/filmes';

export default function Categorias() {

  const router = useRouter();

  const [filtro, setFiltro] = useState('Todos');
  const [genero, setGenero] = useState('');

  // Responsividade

  const { width } = useWindowDimensions();

  const computador = width >= 1024;
  const tablet = width >= 600 && width < 1024;

  // Dimensões dos cards de categorias

  const colunasCategorias = computador ? 5 : tablet ? 3 : 2;

  const larguraCard = (
    width - 40 - (colunasCategorias - 1) * 12
  ) / colunasCategorias;

  // Dimensões dos cartazes dos filmes

  const colunasFilmes = computador ? 7 : tablet ? 4 : 2;

  const larguraFilme = (
    width - 40 - (colunasFilmes - 1) * 12
  ) / colunasFilmes;

  const alturaFilme = larguraFilme * 1.5;

  // Categorias disponíveis

  const categorias = [
    {
      nome: 'Romance',
      icone: 'heart-outline',
      cor: '#56264E'
    },
    {
      nome: 'Comédia',
      icone: 'happy-outline',
      cor: '#5C3B26'
    },
    {
      nome: 'Drama',
      icone: 'sad-outline',
      cor: '#283B60'
    },
    {
      nome: 'Suspense',
      icone: 'eye-outline',
      cor: '#35225E'
    },
    {
      nome: 'Terror',
      icone: 'moon-outline',
      cor: '#4D202D'
    },
    {
      nome: 'Ação',
      icone: 'flash-outline',
      cor: '#60392D'
    },
    {
      nome: 'Documentário',
      icone: 'videocam-outline',
      cor: '#254A43'
    },
    {
      nome: 'Animação',
      icone: 'color-palette-outline',
      cor: '#59346F'
    },
    {
      nome: 'Aventura',
      icone: 'compass-outline',
      cor: '#364A31'
    },
    {
      nome: 'Ficção científica',
      icone: 'planet-outline',
      cor: '#253B63'
    }
  ];

  // Normalização dos textos

  function normalizar(texto) {
    return texto
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim();
  }

  // Filtragem dos filmes

  const filmesFiltrados = filmes.filter((filme) => {

    const tipoCorreto =
      filtro === 'Todos' || filme.tipo === filtro;

    const generoCorreto =
      genero === '' ||
      filme.genero.some(
        item => normalizar(item) === normalizar(genero)
      );

    return tipoCorreto && generoCorreto;

  });

  // Abrir página do filme

  function abrirFilme(filme) {
    router.navigate({
      pathname: '/(tabs)/filme',
      params: { id: filme.id }
    });
  }

  return (
    <SafeAreaView style={styles.container}>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.conteudo}
      >

        {/* Cabeçalho */}

        <View style={styles.cabecalho}>

          <Text style={styles.titulo}>
            {genero || 'Categorias'}
          </Text>

          {genero !== '' && (
            <TouchableOpacity
              onPress={() => setGenero('')}
            >
              <Ionicons
                name="close-outline"
                size={28}
                color="#C084FC"
              />
            </TouchableOpacity>
          )}

        </View>

        <Text style={styles.subtitulo}>
          Explore o cinema brasileiro
        </Text>

        {/* Filtros */}

        <View style={styles.filtros}>

          {['Todos', 'Filmes', 'Curtas'].map((item) => (

            <TouchableOpacity
              key={item}
              style={[
                styles.filtro,
                filtro === item && styles.filtroAtivo
              ]}
              onPress={() => setFiltro(item)}
            >

              <Text style={styles.textoFiltro}>
                {item}
              </Text>

            </TouchableOpacity>

          ))}

        </View>

        {/* Exibição das categorias */}

        {genero === '' ? (

          <>

            <Text style={styles.tituloSecao}>
              Explore por gênero
            </Text>

            <View style={styles.grade}>

              {categorias.map((categoria) => (

                <TouchableOpacity
                  key={categoria.nome}
                  style={[
                    styles.cardCategoria,
                    {
                      width: larguraCard,
                      backgroundColor: categoria.cor
                    }
                  ]}
                  onPress={() => setGenero(categoria.nome)}
                >

                  <Ionicons
                    name={categoria.icone}
                    size={32}
                    color="white"
                  />

                  <Text style={styles.nomeCategoria}>
                    {categoria.nome}
                  </Text>

                </TouchableOpacity>

              ))}

            </View>

          </>

        ) : (

          <>

            <Text style={styles.tituloSecao}>
              {filtro === 'Todos' ? 'Filmes e curtas' : filtro}
              {' • '}{genero}
            </Text>

            <Text style={styles.quantidade}>
              {filmesFiltrados.length} produções encontradas
            </Text>

            {filmesFiltrados.length > 0 ? (

              <View style={styles.grade}>

                {filmesFiltrados.map((filme) => (

                  <TouchableOpacity
                    key={filme.id}
                    activeOpacity={0.8}
                    style={[
                      styles.cardFilme,
                      { width: larguraFilme }
                    ]}
                    onPress={() => abrirFilme(filme)}
                  >

                    {/* Espaço reservado para o cartaz */}

                    <View
                      style={[
                        styles.capaFilme,
                        {
                          width: larguraFilme,
                          height: alturaFilme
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
                  name="film-outline"
                  size={55}
                  color="#C084FC"
                />

                <Text style={styles.tituloVazio}>
                  Nenhuma produção encontrada
                </Text>

                <Text style={styles.textoVazio}>
                  Ainda não temos produções disponíveis
                  nesta categoria com o filtro selecionado.
                </Text>

              </View>

            )}

            <TouchableOpacity
              style={styles.botaoVoltar}
              onPress={() => setGenero('')}
            >

              <Text style={styles.textoVoltar}>
                Ver outras categorias
              </Text>

            </TouchableOpacity>

          </>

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

  conteudo: {
    paddingHorizontal: 20,
    paddingBottom: 110,
  },

  cabecalho: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
  },

  titulo: {
    color: '#C084FC',
    fontSize: 26,
    fontWeight: 'bold',
  },

  subtitulo: {
    color: '#AAAAAA',
    fontSize: 14,
    marginTop: 8,
    marginBottom: 25,
  },

  filtros: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 30,
  },

  filtro: {
    backgroundColor: '#292039',
    paddingVertical: 10,
    paddingHorizontal: 22,
    borderRadius: 25,
  },

  filtroAtivo: {
    backgroundColor: '#8525F5',
  },

  textoFiltro: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },

  tituloSecao: {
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

  cardCategoria: {
    aspectRatio: 1.8,
    borderRadius: 12,
    padding: 15,
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
  },

  nomeCategoria: {
    color: 'white',
    fontSize: 15,
    fontWeight: 'bold',
  },

  cardFilme: {
    flexShrink: 0,
    marginBottom: 10,
  },

  capaFilme: {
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
    marginTop: 8,
    textAlign: 'center',
    lineHeight: 20,
    height: 40,
  },

  semResultados: {
    alignItems: 'center',
    paddingVertical: 50,
    paddingHorizontal: 20,
    gap: 12,
  },

  tituloVazio: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  textoVazio: {
    color: '#AAAAAA',
    fontSize: 14,
    textAlign: 'center',
    maxWidth: 350,
    lineHeight: 22,
  },

  botaoVoltar: {
    borderWidth: 1,
    borderColor: '#8525F5',
    borderRadius: 8,
    padding: 15,
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: 30,
  },

  textoVoltar: {
    color: '#C084FC',
    fontSize: 14,
    fontWeight: 'bold',
  },

});
