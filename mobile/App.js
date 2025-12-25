import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  NativeModules,
  ActivityIndicator
} from 'react-native';
import axios from 'axios';
import { API_URL } from '@env'; // Ensure react-native-dotenv is setup

// If NativeModule bridge isn't set up yet, mock it or use a placeholder
const InputMethodModule = NativeModules.InputMethodModule || {
  commitText: (text) => console.log('Committing text:', text)
};

const KeyboardKey = ({ label, onPress }) => (
  <TouchableOpacity style={styles.key} onPress={() => onPress(label)}>
    <Text style={styles.keyText}>{label}</Text>
  </TouchableOpacity>
);

const App = () => {
  const [inputText, setInputText] = useState('');
  const [showTools, setShowTools] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleKeyPress = (key) => {
    // Basic input handling - in a real app, this would update the
    // attached input connection, but for this UI demo we update local state
    setInputText(prev => prev + key);
    InputMethodModule.commitText(key);
  };

  const handleTranslate = async () => {
    if (!inputText) return;
    setLoading(true);
    try {
      // Replace with your actual backend URL
      const response = await axios.post(`${API_URL}/api/translate`, {
        text: inputText,
        targetLanguage: 'Spanish' // Default or selectable
      });
      const result = response.data.result;
      InputMethodModule.commitText(result);
      setInputText(''); // Clear after commit
      setShowTools(false);
    } catch (error) {
      console.error('Translation failed', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEnhance = async (tone) => {
    if (!inputText) return;
    setLoading(true);
    try {
      const response = await axios.post(`${API_URL}/api/enhance`, {
        text: inputText,
        tone: tone
      });
      const result = response.data.result;
      InputMethodModule.commitText(result);
      setInputText('');
      setShowTools(false);
    } catch (error) {
      console.error('Enhance failed', error);
    } finally {
      setLoading(false);
    }
  };

  const keys = [
    ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
    ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
    ['Z', 'X', 'C', 'V', 'B', 'N', 'M']
  ];

  return (
    <View style={styles.container}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity 
          style={styles.featureButton}
          onPress={() => setShowTools(!showTools)}
        >
          <Text style={styles.featureButtonText}>✨ AI</Text>
        </TouchableOpacity>
      </View>

      {/* AI Tools Overlay */}
      {showTools && (
        <View style={styles.toolsPanel}>
          <TextInput
            style={styles.previewInput}
            value={inputText}
            onChangeText={setInputText}
            placeholder="Type or select text..."
            placeholderTextColor="#999"
          />
          
          {loading ? (
            <ActivityIndicator color="#007AFF" />
          ) : (
            <View style={styles.toolButtons}>
              <TouchableOpacity 
                style={[styles.actionButton, styles.translateBtn]}
                onPress={handleTranslate}
              >
                <Text style={styles.actionText}>Translate</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.actionButton, styles.enhanceBtn]}
                onPress={() => handleEnhance('professional')}
              >
                <Text style={styles.actionText}>Make Professional</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      )}

      {/* Keyboard Layout */}
      <View style={styles.keyboard}>
        {keys.map((row, rowIndex) => (
          <View key={rowIndex} style={styles.row}>
            {row.map((key) => (
              <KeyboardKey 
                key={key} 
                label={key} 
                onPress={handleKeyPress} 
              />
            ))}
          </View>
        ))}
        <View style={styles.row}>
           <TouchableOpacity style={[styles.key, styles.spaceKey]} onPress={() => handleKeyPress(' ')}>
             <Text style={styles.keyText}>SPACE</Text>
           </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#d1d5db',
    justifyContent: 'flex-end',
  },
  topBar: {
    height: 40,
    backgroundColor: '#f3f4f6',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  featureButton: {
    backgroundColor: '#3b82f6',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 15,
  },
  featureButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },
  toolsPanel: {
    backgroundColor: 'white',
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  previewInput: {
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 8,
    padding: 8,
    marginBottom: 10,
    fontSize: 16,
    color: '#333',
  },
  toolButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  actionButton: {
    padding: 10,
    borderRadius: 8,
    minWidth: 100,
    alignItems: 'center',
  },
  translateBtn: {
    backgroundColor: '#10b981',
  },
  enhanceBtn: {
    backgroundColor: '#8b5cf6',
  },
  actionText: {
    color: 'white',
    fontWeight: '600',
  },
  keyboard: {
    paddingBottom: 20,
    paddingTop: 10,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 8,
  },
  key: {
    backgroundColor: 'white',
    borderRadius: 5,
    marginHorizontal: 3,
    height: 45,
    width: 32,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1,
    elevation: 2,
  },
  spaceKey: {
    width: 150,
  },
  keyText: {
    fontSize: 18,
    fontWeight: '500',
    color: '#1f2937',
  },
});

export default App;
