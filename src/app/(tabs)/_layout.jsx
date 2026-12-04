
import { Tabs } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';

export default function Layout() {
  return (

    <Tabs
      backBehavior="history"
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#C084FC',
        tabBarInactiveTintColor: '#FFFFFF',

        tabBarStyle: styles.barra,
        tabBarItemStyle: styles.itemBarra,
        tabBarLabelPosition: 'below-icon',

        tabBarBackground: () => (
          <View style={styles.blurContainer}>
            <BlurView
              intensity={80}
              tint="dark"
              style={StyleSheet.absoluteFill}
            />
          </View>
        ),

      }}
    >

      {/* Início */}

      <Tabs.Screen
        name="home"
        options={{
          title: 'Início',
          tabBarIcon: ({ color }) => (
            <Ionicons
              name="home-outline"
              size={24}
              color={color}
            />
          ),
        }}
      />

      {/* Categorias */}

      <Tabs.Screen
        name="categorias"
        options={{
          title: 'Categorias',
          tabBarIcon: ({ color }) => (
            <Ionicons
              name="grid-outline"
              size={24}
              color={color}
            />
          ),
        }}
      />

      {/* Buscar */}

      <Tabs.Screen
        name="buscar"
        options={{
          title: 'Buscar',
          tabBarIcon: () => (
            <View style={styles.containerBotaoBusca}>

              <View style={styles.botaoBusca}>

                <Ionicons
                  name="search"
                  size={26}
                  color="white"
                />

              </View>

            </View>
          ),
        }}
      />

      {/* Favoritos */}

      <Tabs.Screen
        name="favoritos"
        options={{
          title: 'Favoritos',
          tabBarIcon: ({ color }) => (
            <Ionicons
              name="bookmark-outline"
              size={24}
              color={color}
            />
          ),
        }}
      />

      {/* Avaliações */}

      <Tabs.Screen
        name="avaliacoes"
        options={{
          title: 'Avaliações',
          tabBarIcon: ({ color }) => (
            <Ionicons
              name="star-outline"
              size={24}
              color={color}
            />
          ),
        }}
      />

      {/* Páginas ocultas da barra */}

      <Tabs.Screen
        name="perfil"
        options={{
          tabBarButton: () => null,
          tabBarItemStyle: { display: 'none' },
        }}
      />

      <Tabs.Screen
        name="menu"
        options={{
          tabBarButton: () => null,
          tabBarItemStyle: { display: 'none' },
        }}
      />

      <Tabs.Screen
        name="sobre"
        options={{
          tabBarButton: () => null,
          tabBarItemStyle: { display: 'none' },
        }}
      />

      <Tabs.Screen
        name="filme"
        options={{
          tabBarButton: () => null,
          tabBarItemStyle: { display: 'none' },
        }}
      />

      <Tabs.Screen
        name="adicionar"
        options={{
          tabBarButton: () => null,
          tabBarItemStyle: { display: 'none' },
        }}
      />

      <Tabs.Screen
        name="comentarios"
        options={{
          tabBarButton: () => null,
          tabBarItemStyle: { display: 'none' },
        }}
      />

    </Tabs>
  );
}

const styles = StyleSheet.create({

  barra: {
    position: 'absolute',
    bottom: 20,
    left: 16,
    right: 16,
    height: 65,
    borderRadius: 30,
    borderTopWidth: 0,
    backgroundColor: 'transparent',
    borderColor: 'rgba(255, 255, 255, 0.1)',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 15,
    shadowColor: '#8525F5',
    shadowOffset: { width: -4, height: 3 },
    shadowOpacity: 0.5,
    shadowRadius: 80,
    elevation: 1,
    overflow: 'visible',
  },

  // Distribuição igual entre as cinco abas

  itemBarra: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'visible',
  },

  // Fundo desfocado da barra

  blurContainer: {
    flex: 1,
    borderRadius: 30,
    overflow: 'hidden',
    backgroundColor: 'rgba(127, 35, 255, 0.4)',
  },

  // Centralização e elevação do botão Buscar

  containerBotaoBusca: {
    width: 57,
    height: 57,
    justifyContent: 'center',
    alignItems: 'center',
    transform: [{ translateY: -30 }],
    zIndex: 10,
  },

  // Aparência do botão Buscar

  botaoBusca: {
    backgroundColor: '#8525F5',
    width: 57,
    height: 57,
    borderRadius: 29,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#8525F5',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.6,
    shadowRadius: 10,
    elevation: 15,
  },

});
