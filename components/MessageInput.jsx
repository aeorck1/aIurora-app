/**
 * MessageInput Component
 * Therapeutic message input field with send/mic buttons
 */

import { Ionicons } from '@expo/vector-icons';
import { Platform, StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import { TherapeuticBorderRadius, TherapeuticColors, TherapeuticShadows, TherapeuticSpacing } from '../constants/therapeuticTheme';

/**
 * MessageInput - Clean, calming input interface
 * @param {Object} props
 * @param {string} props.value - Current input text
 * @param {Function} props.onChangeText - Text change handler
 * @param {boolean} props.isRecording - Is microphone active
 * @param {Function} props.onMicPress - Microphone button handler
 * @param {Function} props.onSendPress - Send button handler
 */
export default function MessageInput({
  value,
  onChangeText,
  isRecording,
  onMicPress,
  onSendPress,
}) {
  const hasText = value.trim().length > 0;

  return (
    <View style={styles.container}>
      <View style={styles.inputWrapper}>
        <TextInput
          style={styles.textInput}
          placeholder={isRecording ? '🎤 Listening...' : 'Type or speak...'}
          placeholderTextColor={TherapeuticColors.neutral400}
          value={value}
          onChangeText={onChangeText}
          multiline
          maxLength={500}
        />
      </View>

      {hasText ? (
        <TouchableOpacity 
          style={[styles.actionButton, styles.sendButton]} 
          onPress={onSendPress}
          activeOpacity={0.7}
        >
          <Ionicons name="send" size={20} color={TherapeuticColors.white} />
        </TouchableOpacity>
      ) : (
        <TouchableOpacity
          style={[
            styles.actionButton,
            isRecording ? styles.recordingButton : styles.micButton,
          ]}
          onPress={onMicPress}
          activeOpacity={0.7}
        >
          <Ionicons
            name={isRecording ? 'stop-circle' : 'mic'}
            size={24}
            color={TherapeuticColors.white}
          />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingVertical: TherapeuticSpacing['3'],
    paddingHorizontal: TherapeuticSpacing['4'],
    paddingBottom: Platform.OS === 'ios' ? TherapeuticSpacing['6'] : TherapeuticSpacing['3'],
    backgroundColor: TherapeuticColors.white,
    borderTopWidth: 1,
    borderTopColor: TherapeuticColors.sage100,
    gap: TherapeuticSpacing['3'],
  },
  inputWrapper: {
    flex: 1,
  },
  textInput: {
    backgroundColor: TherapeuticColors.cream100,
    borderRadius: TherapeuticBorderRadius['3xl'],
    paddingHorizontal: TherapeuticSpacing['4'],
    paddingVertical: TherapeuticSpacing['3'],
    fontSize: 16,
    maxHeight: 120,
    minHeight: 48,
    color: TherapeuticColors.neutral800,
    borderWidth: 1,
    borderColor: TherapeuticColors.sage200,
  },
  actionButton: {
    width: 48,
    height: 48,
    borderRadius: TherapeuticBorderRadius.full,
    justifyContent: 'center',
    alignItems: 'center',
    ...TherapeuticShadows.md,
  },
  micButton: {
    backgroundColor: TherapeuticColors.sage500,
  },
  sendButton: {
    backgroundColor: TherapeuticColors.lavender500,
  },
  recordingButton: {
    backgroundColor: TherapeuticColors.error,
  },
});
