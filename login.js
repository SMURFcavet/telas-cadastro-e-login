import {Pressable,Button, TextInput,Image, Text, View } from 'react-native';

export default function App() {
  return (
    
    <View style={{ flex:1, backgroundColor: '#27402D'}}>
    <View  style={{ flex:0.95, backgroundColor: '#27402D'}}> 
      <Image 
      source={{ uri: 'https://cdn.creativefabrica.com/2025/04/26/Elegant-VM-serif-monogram-logo-Graphics-120717010-1-580x387.jpg' }}
      
      style={{
        width:220,
        height: 120,
        alignSelf: 'center',
        marginTop:50,
      }}
      />
            <Text style={{ fontSize: 20, marginTop: 1, textAlign: 'center', color:'white'}}>Faça login</Text>
                
        <Text style={{color:'white', marginTop: 30}} > Insira seu email</Text>

      <TextInput
      placeholder = 'Seu email'
      style={{borderRadius: 5, borderWidth:1, margin:10 ,padding:5, backgroundColor:'white'}}
      />

    <Text style={{color:'white', marginTop: 15}} > Insira sua senha</Text>

      <TextInput
      placeholder = 'Sua senha'
      secureTextEntry = {true}
      style={{borderRadius: 5, borderWidth:1, margin:10 ,padding:5, backgroundColor:'white'}}
      />

      <Button 
      title='enviar'
      onPress={() => {alert("Login efetuado com sucesso")}}
      />
      <Pressable 
      onPress={() => {alert("carregando próxima tela aguarde")}}
      >
     <Text style={{color:'white',alignSelf: 'center',marginTop:20}}>Crie sua conta</Text>
      </Pressable>

      <Pressable 
      onPress={() => {alert("Lembre dela")}}
      >
     <Text style={{color:'white',alignSelf: 'center',marginTop:6}}>Esqueceu sua senha?</Text>
      </Pressable>

    </View>

      <View style={{ flex:0.05, backgroundColor: '#3a6324'}}>
      <Text style={{ fontSize: 15, marginTop: 10, textAlign: 'center', color:'white'}}>version 1.1.1 - by Fim de Semana</Text>
   
     </View>
    </View>
    );
}
