import React from 'react';
import { View, Text } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { useTracking } from '../../services/tracking';

const TrackingMap = () => {
  const { busLocation } = useTracking();

  return (
    <View style={{ flex: 1 }}>
      <MapView
        style={{ flex: 1 }}
        initialRegion={{
          latitude: busLocation.latitude,
          longitude: busLocation.longitude,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        }}
      >
        <Marker
          coordinate={{
            latitude: busLocation.latitude,
            longitude: busLocation.longitude,
          }}
          title="Bus Location"
          description="Current location of the bus"
        />
      </MapView>
      <View style={{ position: 'absolute', bottom: 10, left: 10, right: 10 }}>
        <Text style={{ backgroundColor: 'white', padding: 10, borderRadius: 5 }}>
          Bus is currently at: {busLocation.latitude}, {busLocation.longitude}
        </Text>
      </View>
    </View>
  );
};

export default TrackingMap;