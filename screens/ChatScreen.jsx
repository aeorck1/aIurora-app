import Voice from '@react-native-voice/voice';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import ChatBubble from '../components/ChatBubble';
import MessageInput from '../components/MessageInput';
import TypingIndicator from '../components/TypingIndicator';
import { TherapeuticColors, TherapeuticSpacing } from '../constants/therapeuticTheme';
import { fetchChatHistory, sendMessage } from '../services/api';
import useAppStore from '../store/useAppStore';

/**
 * ChatScreen - Main therapeutic chat interface
 * Beautiful, calming mental health conversation screen
 */
export default function ChatScreen() {
  const { userId } = useAppStore();
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [isAiTyping, setIsAiTyping] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const flatListRef = useRef(null);

  /**
   * Load previous messages from the backend
   */
  const loadChatHistory = useCallback(async () => {
    if (!userId) return;

    try {
      setIsLoading(true);
      const history = await fetchChatHistory(userId);

      const formattedMessages = history.map((msg, index) => ({
        id: index.toString(),
        text: msg.content,
        sender: msg.role === 'user' ? 'user' : 'ai',
      }));

      if (formattedMessages.length === 0) {
        // Welcome message on first conversation
        setMessages([
          {
            id: 'welcome',
            text: "Hi, I'm Aura. I'm here to listen. How are you feeling right now?",
            sender: 'ai',
          },
        ]);
      } else {
        setMessages(formattedMessages);
      }
    } catch (error) {
      console.error('Failed to load chat history:', error);
      // Show fallback welcome message on error
      setMessages([
        {
          id: 'welcome',
          text: "Hi, I'm Aura. I'm here to listen. How are you feeling right now?",
          sender: 'ai',
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }, [userId]);

  /**
   * Setup voice recognition listeners
   */
  const setupVoiceListeners = useCallback(() => {
    Voice.onSpeechStart = () => setIsRecording(true);
    Voice.onSpeechEnd = () => setIsRecording(false);
    Voice.onSpeechError = (e) => {
      console.error('Voice Error:', e);
      setIsRecording(false);
    };
    Voice.onSpeechResults = (e) => {
      if (e.value && e.value.length > 0) {
        setInputText(e.value[0]);
      }
    };
  }, []);

  /**
   * Initialize chat screen
   * Load conversation history and setup voice listeners
   */
  useEffect(() => {
    loadChatHistory();
    setupVoiceListeners();

    return () => {
      Voice.destroy().then(() => Voice.removeAllListeners());
    };
  }, [loadChatHistory, setupVoiceListeners]);

  /**
   * Toggle microphone recording
   */
  const toggleMicrophone = async () => {
    try {
      if (isRecording) {
        await Voice.stop();
      } else {
        setInputText('');
        await Voice.start('en-NG'); // Nigerian English
      }
    } catch (error) {
      console.error('Microphone error:', error);
    }
  };

  /**
   * Send message to AI
   */
  const handleSend = async () => {
    if (!inputText.trim() || !userId) return;

    const textToSend = inputText;
    setInputText('');

    // Add user message to UI immediately
    const userMessageId = Date.now().toString();
    setMessages((prev) => [
      ...prev,
      { id: userMessageId, text: textToSend, sender: 'user' },
    ]);

    setIsAiTyping(true);

    try {
      const response = await sendMessage(userId, textToSend);
      const aiMessageId = (Date.now() + 1).toString();
      setMessages((prev) => [
        ...prev,
        { id: aiMessageId, text: response.reply, sender: 'ai' },
      ]);
    } catch (error) {
      console.error('Failed to send message:', error);
      const errorMessageId = Date.now().toString();
      setMessages((prev) => [
        ...prev,
        {
          id: errorMessageId,
          text: 'I had trouble reaching the server. Please check your connection and try again.',
          sender: 'ai',
        },
      ]);
    } finally {
      setIsAiTyping(false);
    }
  };

  /**
   * Render individual message bubble
   */
  const renderMessage = ({ item }) => (
    <ChatBubble text={item.text} sender={item.sender} />
  );

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator
            size="large"
            color={TherapeuticColors.lavender500}
          />
          <Text style={styles.loadingText}>Starting Aura...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.keyboardView}
        // behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        {/* Chat Messages */}
        <FlatList
          ref={flatListRef}
          data={messages}
          keyExtractor={(item) => item.id}
          renderItem={renderMessage}
          contentContainerStyle={styles.messagesContainer}
          onContentSizeChange={() =>
            flatListRef.current?.scrollToEnd({ animated: true })
          }
          scrollEnabled={true}
        />

        {/* Typing Indicator */}
        {isAiTyping && <TypingIndicator />}

        {/* Message Input */}
        <MessageInput
          value={inputText}
          onChangeText={setInputText}
          isRecording={isRecording}
          onMicPress={toggleMicrophone}
          onSendPress={handleSend}
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: TherapeuticColors.cream50,
    marginTop: 50,
  },
  keyboardView: {
    flex: 1,
  },
  messagesContainer: {
    paddingTop: TherapeuticSpacing['3'],
    paddingBottom: TherapeuticSpacing['4'],
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: TherapeuticColors.cream50,
  },
  loadingText: {
    marginTop: TherapeuticSpacing['4'],
    fontSize: 16,
    color: TherapeuticColors.neutral600,
    fontWeight: '500',
  },
});