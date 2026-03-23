/**
 * ChatBubble Component
 * Renders a message bubble with therapeutic styling
 */

import { StyleSheet, Text, View } from 'react-native';
import { TherapeuticBorderRadius, TherapeuticColors, TherapeuticShadows, TherapeuticSpacing } from '../constants/therapeuticTheme';

/**
 * ChatBubble - Beautiful, accessible message bubble
 * @param {Object} props
 * @param {string} props.text - Message text
 * @param {'user' | 'ai'} props.sender - Who sent the message
 */
export default function ChatBubble({ text, sender }) {
  const isUser = sender === 'user';
  const bubbleStyle = isUser ? styles.userBubble : styles.aiBubble;
  const textStyle = isUser ? styles.userText : styles.aiText;

  return (
    <View style={[styles.container, isUser && styles.userContainer]}>
      <View style={[styles.bubble, bubbleStyle]}>
        <Text style={[styles.messageText, textStyle]}>{text}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'flex-start',
    marginBottom: TherapeuticSpacing['4'],
    paddingHorizontal: TherapeuticSpacing['3'],
  },
  userContainer: {
    alignItems: 'flex-end',
  },
  bubble: {
    maxWidth: '85%',
    paddingHorizontal: TherapeuticSpacing['4'],
    paddingVertical: TherapeuticSpacing['3'],
    borderRadius: TherapeuticBorderRadius['3xl'],
  },
  // AI Bubble: Soft sage/lavender background
  aiBubble: {
    backgroundColor: TherapeuticColors.lavender200,
    borderBottomLeftRadius: TherapeuticBorderRadius.md,
    ...TherapeuticShadows.sm,
  },
  // User Bubble: Sage green background (calming primary color)
  userBubble: {
    backgroundColor: TherapeuticColors.sage500,
    borderBottomRightRadius: TherapeuticBorderRadius.md,
    ...TherapeuticShadows.md,
  },
  messageText: {
    fontSize: TherapeuticSpacing['4'],
    lineHeight: 24,
    letterSpacing: 0.3,
  },
  aiText: {
    color: TherapeuticColors.sage900,
    fontWeight: '500',
  },
  userText: {
    color: TherapeuticColors.white,
    fontWeight: '500',
  },
});
