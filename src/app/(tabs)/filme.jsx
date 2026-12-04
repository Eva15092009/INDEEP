
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  useWindowDimensions,
  Linking,
  Image
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { filmes } from '../../dados/filmes';
import { salvarAvaliacao, obterAvaliacao} from '../../dados/avaliacoes';

export default function Filme() {

  const router = useRouter();

  const { id } = useLocalSearchParams();

  const filme = filmes.find(
    item => item.id === Number(id)
  ) || filmes[0];

  const linkFilme = filme.link;

  const [nota, setNota] = useState(
  obterAvaliacao(filme.id)
    );

    useEffect(() => {
      setNota(obterAvaliacao(filme.id));
    }, [filme.id]);

    function avaliarFilme(estrela) {

      const novaNota = estrela === 1 && nota === 1
        ? 0
        : estrela;

      setNota(novaNota);
      salvarAvaliacao(filme.id, novaNota);

    }

  // Responsividade

  const { width } = useWindowDimensions();

  const computador = width >= 1024;

  const alturaBanner = computador
    ? Math.min(width * 9 / 16, 550)
    : width * 9 / 16;

  // Função para voltar à página anterior

  function voltar() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.navigate('/(tabs)/home');
    }
  }

  // Função para assistir ao filme

  function assistirFilme() {
    if (!linkFilme) {
      alert('Filme ainda não disponível.');
      return;
    }

    Linking.openURL(linkFilme).catch(() => {
      alert('Não foi possível abrir o vídeo.');
    });
  }

  return (
    <SafeAreaView style={styles.container}>

      <ScrollView
        showsVerticalScrollIndicator={false}
      >

        <View style={styles.conteudo}>

          {/* Seta para voltar */}

          <TouchableOpacity
            style={styles.botaoVoltar}
            onPress={voltar}
            accessibilityLabel="Voltar à página anterior"
            accessibilityRole="button"
          >

            <Ionicons
              name="arrow-back"
              size={26}
              color="#C084FC"
            />

          </TouchableOpacity>

          {/* Banner do filme */}

          <TouchableOpacity
            activeOpacity={0.9}
            onPress={assistirFilme}
            style={[
              styles.capa,
              { height: alturaBanner }
            ]}
          >

            {filme.banner ? (

              <>

                {/* Imagem desfocada de fundo */}

                <Image
                  source={filme.banner}
                  style={styles.fundoBanner}
                  resizeMode="cover"
                  blurRadius={25}
                />

                {/* Camada escura sobre o fundo */}

                <View style={styles.escurecerFundo} />

                {/* Imagem principal */}

                <Image
                  source={filme.banner}
                  style={styles.imagemBanner}
                  resizeMode="contain"
                />

              </>

            ) : (

              <LinearGradient
                colors={['#51336F', '#080013']}
                style={StyleSheet.absoluteFill}
              />

            )}

            {/* Botão de reprodução */}

            <View style={styles.botaoPlay}>

              <Ionicons
                name="play"
                size={45}
                color="white"
              />

            </View>

          </TouchableOpacity>

          {/* Informações do filme */}

          <View style={styles.informacoes}>

            <Text style={styles.titulo}>
              {filme.titulo}
            </Text>

            <View style={styles.detalhes}>

              <Text style={styles.texto}>
                {filme.ano}
              </Text>

              <Text style={styles.texto}>
                {filme.duracao}
              </Text>

              <Ionicons
                name="person-circle"
                size={24}
                color="#8525F5"
              />

              <Text style={styles.texto}>
                {filme.diretor}
              </Text>

              {/* Estrelas de avaliação */}

              <View style={styles.estrelas}>

                {[1, 2, 3, 4, 5].map((estrela) => (

                  <TouchableOpacity
                    key={estrela}
                    onPress={() => avaliarFilme(estrela)}
                  >

                    <Ionicons
                      name={estrela <= nota ? 'star' : 'star-outline'}
                      size={24}
                      color="#8525F5"
                    />

                  </TouchableOpacity>

                ))}

              </View>

            </View>

            {/* Botão assistir */}

            <TouchableOpacity
              style={styles.assistir}
              onPress={assistirFilme}
            >

              <Text style={styles.textoBotao}>
                Assistir
              </Text>

            </TouchableOpacity>

            {/* Sinopse */}

            <Text style={styles.sinopse}>
              {filme.sinopse}
            </Text>

            {/* Comentários */}

            <View style={styles.comentarios}>

              <Text style={styles.tituloComentarios}>
                Comentários
              </Text>

              <View style={styles.comentario}>

                <Ionicons
                  name="person-circle"
                  size={25}
                  color="#C084FC"
                />

                <Text style={styles.texto}>
                  Que filme incrível!
                </Text>

              </View>

              <View style={styles.comentario}>

                <Ionicons
                  name="person-circle"
                  size={25}
                  color="#C084FC"
                />

                <Text style={styles.texto}>
                  Muito engraçado, recomendo.
                </Text>

              </View>

              <TouchableOpacity
                onPress={() => router.navigate('/(tabs)/comentarios')}
              >

                <Text style={styles.verComentarios}>
                  Ver todos os comentários
                </Text>

              </TouchableOpacity>

            </View>

          </View>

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
    width: '100%',
    paddingBottom: 110,
  },

  botaoVoltar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#292039',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 15,
    marginLeft: 15,
  },

  capa: {
    width: '100%',
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#080013',
    position: 'relative',
  },

  fundoBanner: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    transform: [{ scale: 1.1 }],
  },

  escurecerFundo: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(8, 0, 19, 0.45)',
  },

  imagemBanner: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
  },

  botaoPlay: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2,
  },

  informacoes: {
    padding: 15,
  },

  titulo: {
    color: '#C7A0FF',
    fontSize: 23,
    fontWeight: 'bold',
    marginBottom: 30,
    marginTop: 30,
  },

  detalhes: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 25,
  },

  texto: {
    color: '#D8C3FF',
    fontSize: 13,
  },

  estrelas: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#D8C3FF',
    padding: 8,
    borderRadius: 8,
    gap: 5,
    marginLeft: 'auto',
  },

  assistir: {
    backgroundColor: '#C7A0FF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    borderRadius: 5,
    gap: 8,
    marginTop: 10,
  },

  textoBotao: {
    color: '#260055',
    fontSize: 16,
    fontWeight: 'bold',
  },

  sinopse: {
    color: 'white',
    fontSize: 14,
    lineHeight: 21,
    marginVertical: 25,
  },

  comentarios: {
    backgroundColor: '#29252F',
    padding: 12,
    borderRadius: 5,
  },

  tituloComentarios: {
    color: 'white',
    fontWeight: 'bold',
    marginBottom: 10,
  },

  comentario: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },

  verComentarios: {
    color: '#C084FC',
    textAlign: 'center',
    marginTop: 15,
  },

});
