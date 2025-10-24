import React from 'react';
import { View, ScrollView } from 'react-native';
import BusDetails from '../components/Dashboard/BusDetails';
import NotificationList from '../components/Dashboard/NotificationList';
import TrackingMap from '../components/Dashboard/TrackingMap';
import Header from '../components/common/Header';
import Loading from '../components/common/Loading';

const DashboardScreen = () => {
  // State and logic for loading data can be added here

  return (
    <View style={{ flex: 1 }}>
      <Header />
      <ScrollView>
        <TrackingMap />
        <BusDetails />
        <NotificationList />
      </ScrollView>
      {/* Loading component can be conditionally rendered based on state */}
    </View>
  );
};

export default DashboardScreen;