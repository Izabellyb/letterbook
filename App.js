import React, { useState, createContext, useContext } from 'react';
import { FlatList, StyleSheet, Text, View, TextInput, Button, Image, TouchableOpacity, ScrollView } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { Picker } from '@react-native-picker/picker';

const LivroContexto = createContext();
const Tab = createMaterialTopTabNavigator();

export default function App() {
  const [livros, setLivros] = useState([]);

  return (
    <LivroContexto.Provider value={{ livros, setLivros }}>
      <NavigationContainer>
        <View style={estilos.cabecalho}>
          <Text style={estilos.tituloCabecalho}>Cadastro de Livros</Text>
        </View>

        <Tab.Navigator
          screenOptions={{
            tabBarActiveTintColor: '#fff',
            tabBarLabelStyle: { fontSize: 18, fontWeight: 'bold', marginTop: 30 },
            tabBarStyle: { backgroundColor: '#022167ff' },
            tabBarIndicatorStyle: { backgroundColor: '#c9ea0bff' },
          }}
        >
          <Tab.Screen name="Livros" component={LivrosTela} />
          <Tab.Screen name="Adicionar" component={PostagemTela} />
          <Tab.Screen name="Opções" component={OpcoesTela} />
        </Tab.Navigator>
      </NavigationContainer>
    </LivroContexto.Provider>
  );
}

function LivrosTela() {
  const { livros } = useContext(LivroContexto);
  return (
    <View style={{ flex: 1, backgroundColor: '#022167ff', padding: 10 }}>
      <FlatList
        data={livros}
        keyExtractor={(item, index) => index.toString()}
        ListEmptyComponent={
          <Text style={{ color: 'white', textAlign: 'center', marginTop: 50 }}>
            Nenhum livro cadastrado ainda.
          </Text>
        }
        renderItem={({ item }) => (
          <View style={estilos.cartao}>
            <View style={estilos.containerImagem}>
              {item.foto ? (
                <Image source={{ uri: item.foto }} style={estilos.fotoLista} />
              ) : (
                <View style={estilos.semFoto}>
                  <Text style={{ color: '#fff' }}>Sem capa</Text>
                </View>
              )}
            </View>
            <View style={estilos.infoContainer}>
              <Text style={estilos.texto}>📖 {item.titulo}</Text>
              <Text style={estilos.texto}>✍️ {item.autor}</Text>
              <Text style={estilos.texto}>⭐ {item.resenha}</Text>
              <TouchableOpacity style={estilos.botao}>
                <Text style={{ color: '#022167ff', fontWeight: 'bold' }}>Ver Detalhes</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}

function PostagemTela() {
  const { setLivros } = useContext(LivroContexto);
  const [titulo, setTitulo] = useState('');
  const [autor, setAutor] = useState('');
  const [resenha, setResenha] = useState('');
  const [foto, setFoto] = useState(null);
  const [genero, setGenero] = useState('');
  const API_URL = "http://192.168.0.10/Trabalhp/inserir.php"; // troque pelo seu IP local

  const escolherFoto = async () => {
    const resultado = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });
    if (!resultado.canceled) {
      setFoto(resultado.assets[0].uri);
    }
  };

  const salvarLivro = async () => {
    if (!titulo || !autor || !resenha || !genero) {
      alert('Preencha todos os campos.');
      return;
    }

    const novoLivro = { titulo, autor, resenha, genero, foto };
    setLivros(prev => [...prev, novoLivro]);

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(novoLivro),
      });

      const data = await response.json();
      if (data.sucesso) {
        alert('Livro cadastrado com sucesso!');
      } else {
        alert('Erro ao cadastrar no servidor.');
      }
    } catch (error) {
      console.error('Erro ao conectar com o servidor:', error);
      alert('Erro ao conectar com o servidor.');
    }

    setTitulo('');
    setAutor('');
    setResenha('');
    setGenero('');
    setFoto(null);
  };

  return (
    <View style={estilos.containerCadastro}>
      <TouchableOpacity onPress={escolherFoto} style={estilos.containerFoto}>
        {foto ? (
          <Image source={{ uri: foto }} style={estilos.fotoPerfil} />
        ) : (
          <Text style={{ color: 'white' }}>Adicionar Capa</Text>
        )}
      </TouchableOpacity>

      <TextInput
        style={estilos.input}
        placeholder="Título do Livro"
        placeholderTextColor="#999"
        value={titulo}
        onChangeText={setTitulo}
      />
      <TextInput
        style={estilos.input}
        placeholder="Autor"
        placeholderTextColor="#999"
        value={autor}
        onChangeText={setAutor}
      />
      <TextInput
        style={[estilos.input, { height: 100 }]}
        placeholder="Resenha"
        placeholderTextColor="#999"
        value={resenha}
        onChangeText={setResenha}
        multiline
      />

      <View style={estilos.pickerContainer}>
        <Picker
          selectedValue={genero}
          onValueChange={(itemValue) => setGenero(itemValue)}
          style={estilos.picker}
        >
          <Picker.Item label="Gênero" value="" />
          <Picker.Item label="Ficção" value="Ficção" />
          <Picker.Item label="Romance" value="Romance" />
          <Picker.Item label="Fantasia" value="Fantasia" />
          <Picker.Item label="Terror" value="Terror" />
        </Picker>
      </View>

      <Button title="Salvar" color="#0bc1eaff" onPress={salvarLivro} />
    </View>
  );
}

function OpcoesTela() {
  const generos = [
    { nome: 'Romance' },
    { nome: 'Ficção' },
    { nome: 'Terror' },
    { nome: 'Fantasia' },
    { nome: 'Biografia' },
  ];

  const renderCard = ({ item }) => (
    <View style={estilos.cartao}>
      <Text style={estilos.texto}>{item.nome}</Text>
    </View>
  );

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#022167ff', padding: 10 }}>
      <Text style={estilos.tituloSecao}>Gêneros Literários</Text>
      <FlatList data={generos} renderItem={renderCard} keyExtractor={(i, idx) => idx.toString()} />
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  cabecalho: {
    backgroundColor: '#123898ff',
    paddingTop: 50,
    paddingBottom: 15,
    alignItems: 'center',
  },
  tituloCabecalho: { color: '#fff', fontSize: 22, fontWeight: 'bold' },
  cartao: {
    flexDirection: 'row',
    backgroundColor: '#0ecddfff',
    padding: 15,
    borderRadius: 12,
    marginVertical: 6,
    alignItems: 'center',
  },
  containerImagem: { marginRight: 15 },
  fotoLista: { width: 120, height: 120, borderRadius: 10 },
  semFoto: {
    width: 80,
    height: 80,
    borderRadius: 10,
    backgroundColor: '#088ca4',
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoContainer: { flex: 1 },
  texto: { color: '#fff', fontSize: 16, marginVertical: 2 },
  botao: {
    backgroundColor: '#c9ea0bff',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    marginTop: 8,
    alignSelf: 'flex-start',
  },
  tituloSecao: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 15,
    marginBottom: 5,
  },
  containerCadastro: {
    flex: 1,
    backgroundColor: '#022167ff',
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  containerFoto: {
    backgroundColor: '#0bc1eaff',
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  fotoPerfil: { width: 120, height: 120, borderRadius: 60 },
  input: {
    backgroundColor: '#ffffff',
    width: '90%',
    padding: 10,
    marginVertical: 8,
    borderRadius: 8,
    fontSize: 16,
  },
  pickerContainer: {
    backgroundColor: '#fff',
    width: '90%',
    borderRadius: 8,
    marginVertical: 8,
  },
  picker: { width: '100%', height: 50 },
});