
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  ScrollView,
  Image
} from 'react-native';

import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { salvarUsuario } from '../dados/usuario';

export default function Login() {

  const router = useRouter();

  const [cadastro, setCadastro] = useState(false);
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [usuario, setUsuario] = useState('');

  function entrar() {

    // Verificar os campos obrigatórios

    if (!email.trim() || !senha.trim()) {
      alert('Preencha todos os campos!');
      return;
    }

    if (cadastro && !usuario.trim()) {
      alert('Digite seu nome de usuário!');
      return;
    }

    // Definir o nome que aparecerá no aplicativo

    let nome;

    if (cadastro) {
      nome = usuario.trim();
    } else {
      nome = email.trim().split('@')[0];
    }

    // Deixar a primeira letra maiúscula

    nome = nome.charAt(0).toUpperCase() + nome.slice(1);

    // Guardar o nome do usuário

    salvarUsuario(nome);

    // Entrar na Home

    router.replace('/(tabs)/home');
  }

  return (

    <LinearGradient
      colors={['#000000', '#000000', '#080013', '#260055']}
      start={{ x: 0, y: 1 }}
      end={{ x: 0, y: 0 }}
      style={styles.container}
    >

      <ScrollView contentContainerStyle={styles.container}>

        <StatusBar barStyle="light-content" />

        <View style={styles.logoArea}>

          <Text style={styles.bemVindo}>
            BEM VINDO AO
          </Text>

          <Image
            source={require('../../assets/images/indeep-logo.png.png')}
            style={styles.logoImage}
            resizeMode="contain"
          />

        </View>

        <View style={styles.formulario}>

          <Text style={styles.titulo}>
            {cadastro ? 'Criar conta' : 'Login'}
          </Text>

          {cadastro && (
            <TextInput
              style={styles.input}
              placeholder="Nome de usuário"
              placeholderTextColor="#777"
              value={usuario}
              onChangeText={setUsuario}
            />
          )}

          <TextInput
            style={styles.input}
            placeholder="Usuário ou Email"
            placeholderTextColor="#777"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
          />

          <TextInput
            style={styles.input}
            placeholder="Senha"
            placeholderTextColor="#777"
            secureTextEntry
            value={senha}
            onChangeText={setSenha}
          />

          <LinearGradient
            colors={['#C084FC', '#8525F5', '#4C0B9B']}
            start={{ x: 0, y: 9 }}
            end={{ x: 0, y: 0 }}
            style={styles.gradiente}
          >

            <TouchableOpacity
              style={styles.botao}
              onPress={entrar}
            >

              <Text style={styles.textoBotao}>
                {cadastro ? 'Cadastrar' : 'Entrar'}
              </Text>

            </TouchableOpacity>

          </LinearGradient>

          <TouchableOpacity
            onPress={() => setCadastro(!cadastro)}
          >

            <Text style={styles.alternativa}>
              {cadastro
                ? 'Já possui conta? Fazer login'
                : 'Não possui conta? Criar conta'}
            </Text>

          </TouchableOpacity>

        </View>

      </ScrollView>

    </LinearGradient>
  );
}

const styles = StyleSheet.create({

  container: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 30,
  },

  logoArea: {
    alignItems: 'center',
    marginBottom: 40,
  },

  bemVindo: {
    color: 'white',
    fontSize: 34,
    fontWeight: 'bold',
  },

  logoImage: {
    width: 340,
    height: 160,
  },

  formulario: {
    width: '100%',
  },

  titulo: {
    color: '#C7A0FF',
    fontSize: 22,
    marginBottom: 20,
  },

  input: {
    backgroundColor: '#D8C3FF',
    borderRadius: 5,
    padding: 13,
    marginBottom: 15,
    color: '#180C29',
  },

  botao: {
    padding: 14,
    borderRadius: 5,
    alignItems: 'center',
  },

  gradiente: {
    borderRadius: 5,
  },

  textoBotao: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },

  alternativa: {
    color: '#C7A0FF',
    textAlign: 'center',
    marginTop: 25,
  },

});
