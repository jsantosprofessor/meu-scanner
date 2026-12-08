import { useState } from 'react';
import { StyleSheet, Text, View, Button, Alert } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';

export default function Index() {
  // 1. Permissões em tempo de execução
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);

  // Aguardando o carregamento da API de permissão
  if (!permission) {
    return <View />;
  }

  // Se o usuário ainda não deu permissão, mostramos um botão solicitando
  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={{ textAlign: 'center', marginBottom: 20 }}>
          Precisamos da sua permissão para usar a câmera
        </Text>
        <Button onPress={requestPermission} title="Conceder Permissão" />
      </View>
    );
  }

  // 3. Função chamada quando um QR Code ou Código de Barras é lido
  // Aqui adicionamos a tipagem do TypeScript
  const handleBarCodeScanned = ({ type, data }: { type: string; data: string }) => {
    setScanned(true);
    Alert.alert('Código lido com sucesso!', `Conteúdo: ${data}\nTipo: ${type}`);
  };

  return (
    <View style={styles.container}>
      {/* 2. Manipulação da API da câmera */}
      <CameraView
        style={styles.camera}
        facing="back"
        onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
      />

      {/* Botão para permitir uma nova leitura após escanear algo */}
      {scanned && (
        <View style={styles.buttonContainer}>
          <Button title={'Escanear Novamente'} onPress={() => setScanned(false)} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center' },
  camera: { flex: 1 },
  buttonContainer: { padding: 20, backgroundColor: 'white' }
});