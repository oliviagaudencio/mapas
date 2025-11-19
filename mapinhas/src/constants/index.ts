import { Region } from 'react-native-maps';
import { POI } from '../types';

// 2.1. Configuração da Região Inicial do Mapa em Varginha
export const VARGINHA_REGION: Region = {
  latitude: -21.5600, 
  longitude: -45.9750,
  latitudeDelta: 0.035, 
  longitudeDelta: 0.035,
};

// 2.2. Dados dos Pontos de Interesse (POIs) da Rota do ET
export const ET_ROUTE_POIS: POI[] = [
  {
    id: 1,
    name: "🛸 Nave do ET (Praça)",
    description: "Monumento icônico em formato de nave espacial no centro de Varginha.",
    latitude: -21.5599,
    longitude: -45.9760,
  },
  {
    id: 2,
    name: "💧 Caixa D'Água (Aparição)",
    description: "Próximo ao local onde as meninas teriam visto a criatura em 1996.",
    latitude: -21.5570,
    longitude: -45.9860,
  },
  {
    id: 3,
    name: "👽 Memorial do ET",
    description: "Espaço para exposição sobre o caso Varginha.",
    latitude: -21.5605,
    longitude: -45.9890,
  },
  {
    id: 4,
    name: "🚌 Terminal Rodoviário",
    description: "A Rodoviária fica ao lado do principal monumento do ET.",
    latitude: -21.5604,
    longitude: -45.9768,
  },
  {
    id: 5,
    name: "🗿 Busto do ET (Antiga localização)",
    description: "Local que já abrigou um dos bustos do ET na cidade.",
    latitude: -21.5580,
    longitude: -45.9785,
  },
  {
    id: 6,
    name: "🛣️ Avenida Portugal",
    description: "Uma das principais avenidas da cidade, muitas vezes usada como ponto de referência.",
    latitude: -21.5450,
    longitude: -45.9700,
  },
  {
    id: 7,
    name: "🐒 Zooparque de Varginha",
    description: "Outro ponto turístico da cidade.",
    latitude: -21.5640,
    longitude: -45.9730,
  },
  {
    id: 8,
    name: "🛍️ Centro de Varginha",
    description: "Região central e comercial da cidade.",
    latitude: -21.5560,
    longitude: -45.9700,
  },
];