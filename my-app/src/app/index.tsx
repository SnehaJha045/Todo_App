import { Redirect } from 'expo-router';
import { ActivityIndicator, StatusBar, View } from 'react-native';
import { useAuth } from '../context/AuthContext';

export default function Index() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        {/* <StatusBar barStyle="dark-content" /> */}
        <ActivityIndicator />
      </View>
    );
  }

  return user
    ? <Redirect href="/(tabs)/home" />
    : <Redirect href="/login" />;
}