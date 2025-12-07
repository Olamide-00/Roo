import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import { useDataStore } from '../store/useData.store';
import { getVideoClient, initializeVideoClient, setupIncomingCallListener } from '../services/callServices';
import { useStreamToken } from '../api/hook/useStreamToken';

interface CallTestUtilityProps {
  visible?: boolean;
}

const CallTestUtility: React.FC<CallTestUtilityProps> = ({ visible = __DEV__ }) => {
  const [status, setStatus] = useState<string>('Initializing...');
  const [videoClientStatus, setVideoClientStatus] = useState<string>('Unknown');
  const [listenerStatus, setListenerStatus] = useState<string>('Not Setup');
  const [lastTest, setLastTest] = useState<string>('No tests run');
  
  const user = useDataStore((state) => state.userData);
  const { getValidToken, isTokenValid, currentStreamToken } = useStreamToken();

  if (!visible) return null;

  const updateStatus = (message: string) => {
    const timestamp = new Date().toLocaleTimeString();
    setStatus(`[${timestamp}] ${message}`);
    console.log('CallTestUtility:', message);
  };

  const checkVideoClient = () => {
    const client = getVideoClient();
    if (client) {
      setVideoClientStatus('✅ Connected');
      updateStatus('Video client is available');
      return true;
    } else {
      setVideoClientStatus('❌ Not Available');
      updateStatus('Video client not found');
      return false;
    }
  };

  const initializeVideoClientManually = async () => {
    try {
      updateStatus('Attempting to initialize video client...');
      
      if (!user?.id) {
        throw new Error('No user ID available');
      }

      let token = currentStreamToken;
      if (!isTokenValid(token)) {
        updateStatus('Getting fresh token...');
        token = await getValidToken();
      }

      if (!token) {
        throw new Error('No valid token obtained');
      }

      updateStatus(`Initializing for user: ${user.id}`);
      const client = await initializeVideoClient(user.id, token);
      
      if (client) {
        setVideoClientStatus('✅ Connected');
        updateStatus('Video client initialized successfully');
        return true;
      }
    } catch (error: any) {
      setVideoClientStatus('❌ Failed');
      updateStatus(`Failed to initialize: ${error.message}`);
      return false;
    }
  };

  const testIncomingCallListener = () => {
    try {
      updateStatus('Setting up test incoming call listener...');
      
      const client = getVideoClient();
      if (!client) {
        updateStatus('❌ Cannot test listener - video client not available');
        setListenerStatus('❌ No Video Client');
        return;
      }

      const unsubscribe = setupIncomingCallListener((call, isVideoCall, callerInfo) => {
        updateStatus('🎉 TEST SUCCESS - Incoming call listener triggered!');
        setListenerStatus('✅ Working');
        setLastTest(`Received call: ${call.id} from ${callerInfo.callerName}`);
        
        Alert.alert(
          'Call Listener Test Success!',
          `Received ${isVideoCall ? 'video' : 'voice'} call from ${callerInfo.callerName}`,
          [{ text: 'OK' }]
        );
      });

      setListenerStatus('✅ Setup');
      updateStatus('Incoming call listener setup for testing');
      
      // Clean up after 30 seconds
      setTimeout(() => {
        unsubscribe();
        updateStatus('Test listener cleaned up');
      }, 30000);
      
    } catch (error: any) {
      setListenerStatus('❌ Failed');
      updateStatus(`Listener setup failed: ${error.message}`);
    }
  };

  const runFullDiagnostic = async () => {
    updateStatus('🔍 Running full diagnostic...');
    setLastTest('Running diagnostic...');
    
    // Step 1: Check user
    if (!user?.id) {
      updateStatus('❌ No user authenticated');
      return;
    }
    updateStatus(`✅ User authenticated: ${user.id}`);
    
    // Step 2: Check token
    const hasValidToken = isTokenValid(currentStreamToken);
    updateStatus(`Token status: ${hasValidToken ? '✅ Valid' : '⚠️ Invalid/Expired'}`);
    
    // Step 3: Check video client
    const hasVideoClient = checkVideoClient();
    
    // Step 4: Try to initialize if needed
    if (!hasVideoClient) {
      updateStatus('Attempting to initialize video client...');
      const initialized = await initializeVideoClientManually();
      if (!initialized) {
        updateStatus('❌ Diagnostic failed - cannot initialize video client');
        return;
      }
    }
    
    // Step 5: Test listener
    testIncomingCallListener();
    
    updateStatus('✅ Diagnostic complete - check results above');
    setLastTest('Full diagnostic completed');
  };

  const resetEverything = async () => {
    updateStatus('🔄 Resetting all connections...');
    
    // This would ideally dispose and recreate everything
    setVideoClientStatus('🔄 Resetting...');
    setListenerStatus('🔄 Resetting...');
    
    setTimeout(async () => {
      await initializeVideoClientManually();
      updateStatus('Reset complete - ready for testing');
    }, 2000);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Call System Diagnostics</Text>
      
      <ScrollView style={styles.statusContainer} showsVerticalScrollIndicator={false}>
        <Text style={styles.statusLabel}>Current Status:</Text>
        <Text style={styles.statusText}>{status}</Text>
        
        <View style={styles.statusRow}>
          <Text style={styles.label}>User:</Text>
          <Text style={styles.value}>{user?.id ? '✅ ' + user.id.substring(0, 8) + '...' : '❌ None'}</Text>
        </View>
        
        <View style={styles.statusRow}>
          <Text style={styles.label}>Video Client:</Text>
          <Text style={styles.value}>{videoClientStatus}</Text>
        </View>
        
        <View style={styles.statusRow}>
          <Text style={styles.label}>Call Listener:</Text>
          <Text style={styles.value}>{listenerStatus}</Text>
        </View>
        
        <View style={styles.statusRow}>
          <Text style={styles.label}>Last Test:</Text>
          <Text style={styles.value}>{lastTest}</Text>
        </View>
      </ScrollView>
      
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button} onPress={checkVideoClient}>
          <Text style={styles.buttonText}>Check Client</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.button} onPress={initializeVideoClientManually}>
          <Text style={styles.buttonText}>Init Client</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.button} onPress={testIncomingCallListener}>
          <Text style={styles.buttonText}>Test Listener</Text>
        </TouchableOpacity>
      </View>
      
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={[styles.button, styles.primaryButton]} onPress={runFullDiagnostic}>
          <Text style={[styles.buttonText, styles.primaryButtonText]}>Run Full Diagnostic</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={[styles.button, styles.resetButton]} onPress={resetEverything}>
          <Text style={styles.buttonText}>Reset All</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 100,
    right: 10,
    width: 280,
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
    borderRadius: 10,
    padding: 15,
    zIndex: 1000,
  },
  title: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  statusContainer: {
    maxHeight: 200,
    marginBottom: 15,
  },
  statusLabel: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  statusText: {
    color: '#00ff00',
    fontSize: 10,
    fontFamily: 'monospace',
    marginBottom: 10,
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5,
  },
  label: {
    color: 'white',
    fontSize: 11,
    flex: 1,
  },
  value: {
    color: '#00ff00',
    fontSize: 11,
    flex: 1,
    textAlign: 'right',
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 5,
    marginBottom: 10,
  },
  button: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingVertical: 8,
    borderRadius: 5,
    alignItems: 'center',
  },
  primaryButton: {
    backgroundColor: '#007AFF',
  },
  resetButton: {
    backgroundColor: '#FF3B30',
  },
  buttonText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  primaryButtonText: {
    color: 'white',
  },
});

export default CallTestUtility;