import React, { useState, useEffect } from 'react';
import { View, Text, ActivityIndicator, Alert, Platform } from 'react-native';
import MapView from 'react-native-maps';
import * as Location from 'expo-location';

import { VARGINHA_REGION } from '../constants';
import { GlobalStyles, COLORS } from '../styles/GlobalStyles';
import { MapScreenStyles as styles } from '../styles/MapScreenStyles';
import MapMarkers from '../components/MapMarkers';

// Tipagem para o estado de permissão
type PermissionStatus = 'granted' | 'denied' | 'prompt' | 'loading';

const MapScreen: React.FC = () => {
  const [locationPermissionStatus, setLocationPermissionStatus] = useState<PermissionStatus>('loading');
  const [currentLocation, setCurrentLocation] = useState<Location.LocationObject | null>(null);

  // Lógica de Solicitação de Permissão e Obtenção da Localização
  useEffect(() => {
    const requestLocation = async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      
      if (status !== 'granted') {
        setLocationPermissionStatus('denied');
        Alert.alert(
          "Permissão Negada",
          "A permissão de acesso à localização é necessária para mostrar sua posição no mapa.",
          [{ text: "OK" }]
        );
        return;
      }
      
      setLocationPermissionStatus('granted');
      
      // Obtém a localização inicial
      let location = await Location.getCurrentPositionAsync({});
      setCurrentLocation(location);
    };

    requestLocation();
  }, []);

  // Exibe tela de carregamento enquanto solicita a permissão
  if (locationPermissionStatus === 'loading') {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.PRIMARY} />
        <Text style={styles.loadingText}>
          Carregando Rota do ET...
        </Text>
      </View>
    );
  }

  return (
    <View style={GlobalStyles.container}>
      {/* Cabeçalho Estilizado */}
      <View style={GlobalStyles.header}>
        <Text style={GlobalStyles.headerText}>
          🛸 ROTA DO ET - VARGINHA 🗺️
        </Text>
      </View>
      
      {/* Mensagem de Permissão Negada */}
      {locationPermissionStatus === 'denied' && (
        <View style={styles.permissionDeniedTextContainer}>
          <Text style={styles.permissionDeniedText}>
            Permissão de localização negada. O mapa não exibirá sua posição atual.
          </Text>
        </View>
      )}

      {/* Mapa */}
      <MapView 
        style={styles.map}
        initialRegion={VARGINHA_REGION}
        // Exibe o círculo azul da localização se a permissão foi concedida
        showsUserLocation={locationPermissionStatus === 'granted'} 
        loadingEnabled={true}
      >
        {/* Marcadores de Pontos de Interesse */}
        <MapMarkers />
      </MapView>
      
      {/* Rodapé com Status da Localização */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          {locationPermissionStatus === 'granted' && currentLocation 
            ? `Sua Localização: Lat ${currentLocation.coords.latitude.toFixed(4)}, Lon ${currentLocation.coords.longitude.toFixed(4)}`
            : "Status: Localização indisponível."
          }
        </Text>
      </View>
    </View>
  );
};

export default MapScreen;