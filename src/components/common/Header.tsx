import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { tw } from 'tailwind-rn';

const Header: React.FC = () => {
  const navigation = useNavigation();

  return (
    <View style={tw('flex-row justify-between items-center p-4 bg-blue-500')}>
      <Text style={tw('text-white text-lg font-bold')}>Bus Tracker</Text>
      <TouchableOpacity onPress={() => navigation.navigate('TrackingScreen')}>
        <Text style={tw('text-white')}>Track My Bus</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Header;