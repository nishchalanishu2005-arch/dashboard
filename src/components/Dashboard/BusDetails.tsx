import React from 'react';
import { View, Text } from 'react-native';

interface BusDetailsProps {
  route: string;
  estimatedArrival: string;
}

const BusDetails: React.FC<BusDetailsProps> = ({ route, estimatedArrival }) => {
  return (
    <View className="p-4 bg-white rounded shadow">
      <Text className="text-lg font-bold">Bus Route: {route}</Text>
      <Text className="text-gray-600">Estimated Arrival: {estimatedArrival}</Text>
    </View>
  );
};

export default BusDetails;