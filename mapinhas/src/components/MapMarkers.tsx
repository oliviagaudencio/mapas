import React from 'react';
import { Marker } from 'react-native-maps';
import { ET_ROUTE_POIS } from '../constants';
import { POI } from '../types';
import { COLORS } from '../styles/GlobalStyles';

// Componente reponsável por renderizar todos os marcadores de POI
const MapMarkers: React.FC = () => {
  return (
    <>
      {ET_ROUTE_POIS.map((poi: POI) => (
        <Marker
          key={poi.id}
          coordinate={{ latitude: poi.latitude, longitude: poi.longitude }}
          title={poi.name}
          description={poi.description}
          // Utiliza a cor de destaque (ACCENT) para o pin
          pinColor={COLORS.ACCENT} 
        />
      ))}
    </>
  );
};

export default MapMarkers;