import React, { useState } from 'react';
import { View, Text, Switch, FlatList } from 'react-native';
import { Notification } from '../../types';

const notificationsData: Notification[] = [
  { id: '1', message: 'Bus 101 is arriving in 5 minutes', enabled: true },
  { id: '2', message: 'Bus 202 is delayed by 10 minutes', enabled: false },
  { id: '3', message: 'Bus 303 has arrived at your stop', enabled: true },
];

const NotificationList: React.FC = () => {
  const [notifications, setNotifications] = useState(notificationsData);

  const toggleNotification = (id: string) => {
    setNotifications((prevNotifications) =>
      prevNotifications.map((notification) =>
        notification.id === id
          ? { ...notification, enabled: !notification.enabled }
          : notification
      )
    );
  };

  return (
    <View>
      <Text className="text-lg font-bold mb-4">Notifications</Text>
      <FlatList
        data={notifications}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View className="flex-row justify-between items-center mb-2">
            <Text className={`flex-1 ${item.enabled ? 'text-black' : 'text-gray-400'}`}>
              {item.message}
            </Text>
            <Switch
              value={item.enabled}
              onValueChange={() => toggleNotification(item.id)}
            />
          </View>
        )}
      />
    </View>
  );
};

export default NotificationList;