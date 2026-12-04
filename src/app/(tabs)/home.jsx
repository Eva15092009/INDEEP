
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  FlatList,
  useWindowDimensions,
  Image
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { filmes } from '../../dados/filmes';
import { obterUsuario } from '../../dados/usuario';

export default function Home() {

  const router = useRouter();
  const nomeUsuario = obterUsuario();

  // Filme em destaque

  const destaque = filmes.find(
    filme => filme.id === 12
  ) || filmes[0];

  // Separação de filmes e curtas

  const longas = filmes.filter(
    filme => filme.tipo === 'Filmes'
  );

  const curtas = filmes.filter(
    filme => filme.tipo === 'Curtas'
  );

  const top10 = longas.slice(0, 10);

  // Abrir página do filme

  function abrirFilme(filme) {
    router.navigate({
      pathname: '/(tabs)/filme',
      params: { id: filme.id }
    });
  }

  // Categorias da Home

  const categorias = [
    {
      titulo: 'Recomendados',
      filmes: longas.slice(0, 8)
    },
    {
      titulo: 'Curtas-metragens',
      filmes: curtas
    },
    {
      titulo: 'Continuar assistindo',
      filmes: longas.slice(5, 10)
    },
    {
      titulo: 'Todo mundo está assistindo',
      filmes: longas.slice(10, 18)
    },
    {
      titulo: 'Talvez você irá gostar disso',
      filmes: longas.slice(16, 24)
    },
    {
      titulo: 'Melhores filmes',
      filmes: longas.slice(8, 16)
    }
  ];

  // Responsividade

  const { width } = useWindowDimensions();

  const computador = width >= 1024;
  const tablet = width >= 600 && width < 1024;

  // Dimensões dos cartazes verticais

  const quantidadeCards = computador ? 8 : tablet ? 5 : 4;

  const larguraCard = Math.min(
    (width - 30 - (quantidadeCards - 1) * 8)
    / quantidadeCards,
    200
  );

  const alturaCard = larguraCard * 1.5;

  // Dimensões dos banners horizontais

  const larguraHorizontal = computador
    ? Math.min((width - 70) / 5, 320)
    : tablet
      ? (width - 50) / 3
      : 200;

  const alturaHorizontal = larguraHorizontal * 9 / 16;

  // Dimensões do destaque principal

  const margemDestaque = computador ? 80 : tablet ? 40 : 15;

  const larguraDestaque = width - margemDestaque * 2;

  const alturaDestaque = computador
    ? Math.min(larguraDestaque * 9 / 16, 450)
    : larguraDestaque * 9 / 16;

  return (
    <SafeAreaView style={styles.container}>

      {/* Cabeçalho */}

      <View style={styles.cabecalho}>

        <TouchableOpacity
          style={styles.perfil}
          onPress={() => router.navigate('/(tabs)/perfil')}
        >

          <Ionicons
            name="person-circle"
            size={40}
            color="#C084FC"
          />

          <View>
            <Text style={styles.ola}>Olá,</Text>
            <Text style={styles.nome}>{nomeUsuario}</Text>
          </View>

        </TouchableOpacity>

        <View style={styles.icones}>

          <TouchableOpacity>
            <Ionicons
              name="notifications-outline"
              size={24}
              color="white"
            />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => router.navigate('/(tabs)/menu')}
          >
            <Ionicons
              name="menu-outline"
              size={28}
              color="white"
            />
          </TouchableOpacity>

        </View>

      </View>

      <ScrollView
        style={{ flex: 1 }}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.catalogo}
      >

        {/* Destaque principal */}

        <TouchableOpacity
          activeOpacity={0.8}
          style={[
            styles.destaque,
            {
              width: larguraDestaque,
              height: alturaDestaque
            }
          ]}
          onPress={() => abrirFilme(destaque)}
        >

          {destaque.banner && (
            <Image
              source={destaque.banner}
              style={styles.imagemFilme}
              resizeMode="cover"
            />
          )}

        </TouchableOpacity>

        {/* Top 10 - Cartazes verticais */}

        <Text style={styles.tituloCategoria}>
          Top 10
        </Text>

        <FlatList
          horizontal
          data={top10}
          contentContainerStyle={{ paddingHorizontal: 15 }}
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => String(item.id)}

          ItemSeparatorComponent={() => (
            <View style={{ width: 8 }} />
          )}

          renderItem={({ item }) => (

            <TouchableOpacity
              activeOpacity={0.8}
              style={[
                styles.capaVertical,
                {
                  width: larguraCard,
                  height: alturaCard
                }
              ]}
              onPress={() => abrirFilme(item)}
            >

              {item.capa && (
                <Image
                  source={item.capa}
                  style={styles.imagemFilme}
                  resizeMode="cover"
                />
              )}

            </TouchableOpacity>

          )}
        />

        {/* Categorias - Banners horizontais */}

        {categorias.map((categoria) => (

          <View key={categoria.titulo}>

            <Text style={styles.tituloCategoria}>
              {categoria.titulo}
            </Text>

            <FlatList
              horizontal
              data={categoria.filmes}
              contentContainerStyle={{ paddingHorizontal: 15 }}
              showsHorizontalScrollIndicator={false}
              keyExtractor={(item) => String(item.id)}

              ItemSeparatorComponent={() => (
                <View style={{ width: 10 }} />
              )}

              renderItem={({ item }) => (

                <TouchableOpacity
                  activeOpacity={0.8}
                  style={[
                    styles.capaHorizontal,
                    {
                      width: larguraHorizontal,
                      height: alturaHorizontal
                    }
                  ]}
                  onPress={() => abrirFilme(item)}
                >

                  {item.banner && (
                    <Image
                      source={item.banner}
                      style={styles.imagemFilme}
                      resizeMode="cover"
                    />
                  )}

                </TouchableOpacity>

              )}
            />

          </View>

        ))}

      </ScrollView>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#080013',
  },

  cabecalho: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
  },

  perfil: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  ola: {
    color: '#AAAAAA',
    fontSize: 12,
  },

  nome: {
    color: 'white',
    fontSize: 15,
    fontWeight: 'bold',
  },

  icones: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
  },

  tituloCategoria: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 15,
    marginBottom: 10,
    marginLeft: 15,
  },

  capaVertical: {
    backgroundColor: '#180C29',
    borderWidth: 1,
    borderColor: '#8525F5',
    borderRadius: 6,
    overflow: 'hidden',
    flexShrink: 0,
  },

  capaHorizontal: {
    backgroundColor: '#180C29',
    borderWidth: 1,
    borderColor: '#8525F5',
    borderRadius: 6,
    overflow: 'hidden',
    flexShrink: 0,
  },

  catalogo: {
    paddingBottom: 110,
  },

  destaque: {
    backgroundColor: '#180C29',
    borderWidth: 1,
    borderColor: '#8525F5',
    borderRadius: 5,
    marginBottom: 25,
    marginTop: 55,
    alignSelf: 'center',
    shadowColor: '#8525F5',
    shadowOffset: { width: -4, height: 3 },
    shadowOpacity: 0.5,
    shadowRadius: 60,
    elevation: 1,
    overflow: 'hidden',
  },

  imagemFilme: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
  },

});
