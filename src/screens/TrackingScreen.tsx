import React from 'react';
import { View, Text } from 'react-native';
import { BusDetails } from '../components/Dashboard/BusDetails';
import { TrackingMap } from '../components/Dashboard/TrackingMap';
import { Loading } from '../components/common/Loading';

const TrackingScreen = () => {
  // Simulate loading state
  const isLoading = false; // Replace with actual loading logic

  return (
    <View style={{ flex: 1 }}>
      {isLoading ? (
        <Loading />
      ) : (
        <>
          <Text style={{ fontSize: 24, fontWeight: 'bold', margin: 16 }}>Tracking Information</Text>
          <BusDetails />
          <TrackingMap />
        </>
      )}
    </View>
  );
};

export default TrackingScreen;