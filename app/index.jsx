import { useEffect } from 'react';
import { ActivityIndicator, SafeAreaView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { TherapeuticBorderRadius, TherapeuticColors, TherapeuticSpacing } from '../constants/therapeuticTheme';
import ChatScreen from '../screens/ChatScreen';
import useAppStore from '../store/useAppStore';

export default function App() {
  const { userId, initializeUser, isInitializing, initializationError } = useAppStore();

  useEffect(() => {
    initializeUser();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // initializeUser is stable from Zustand, safe to exclude

  if (isInitializing || !userId) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <StatusBar barStyle="dark-content" backgroundColor={TherapeuticColors.cream50} />
        
        {!initializationError ? (
          <>
            <ActivityIndicator size="large" color={TherapeuticColors.lavender500} />
            <Text style={styles.loadingText}>Taking a deep breath...</Text>
          </>
        ) : (
          <View style={styles.errorContainer}>
            <Text style={styles.errorTitle}>Oops, connection issue</Text>
            <Text style={styles.errorMessage}>{initializationError}</Text>
            <TouchableOpacity 
              style={styles.retryButton}
              onPress={() => initializeUser()}
            >
              <Text style={styles.retryButtonText}>Try Again</Text>
            </TouchableOpacity>
          </View>
        )}
      </SafeAreaView>
    );
  }

  return (
    <>
      <StatusBar barStyle="dark-content" backgroundColor={TherapeuticColors.cream50} />
      <ChatScreen />
    </>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: TherapeuticColors.cream50,
    paddingHorizontal: TherapeuticSpacing['4'],
  },
  loadingText: {
    marginTop: TherapeuticSpacing['4'],
    fontSize: 16,
    color: TherapeuticColors.neutral600,
    fontWeight: '500',
  },
  errorContainer: {
    alignItems: 'center',
    gap: TherapeuticSpacing['4'],
  },
  errorTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: TherapeuticColors.neutral800,
    textAlign: 'center',
  },
  errorText: {
    marginTop: TherapeuticSpacing['6'],
    fontSize: 14,
    color: TherapeuticColors.error,
    fontWeight: '500',
    textAlign: 'center',
  },
  errorMessage: {
    fontSize: 14,
    color: TherapeuticColors.neutral600,
    textAlign: 'center',
    marginHorizontal: TherapeuticSpacing['2'],
  },
  retryButton: {
    marginTop: TherapeuticSpacing['4'],
    paddingVertical: TherapeuticSpacing['3'],
    paddingHorizontal: TherapeuticSpacing['6'],
    backgroundColor: TherapeuticColors.sage500,
    borderRadius: TherapeuticBorderRadius['2xl'],
  },
  retryButtonText: {
    color: TherapeuticColors.white,
    fontSize: 16,
    fontWeight: '600',
  },
});