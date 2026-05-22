import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  StatusBar
} from 'react-native';
import { ChevronLeft, Send, PhoneCall } from 'lucide-react-native';
import { COLORS, FONTS, ROUNDED, SPACING } from '../constants/theme';

export default function SupportScreen({ navigation }) {
  const [messages, setMessages] = useState([
    { id: '1', sender: 'Support Nkap', content: 'Bonjour ! Comment pouvons-nous vous aider aujourd’hui ? Nous répondons généralement en moins de 10 minutes.', time: '14:20', isMe: false },
  ]);
  const [inputText, setInputText] = useState('');

  const handleSend = () => {
    if (inputText.trim() === '') return;

    const userMsg = {
      id: String(messages.length + 1),
      sender: 'Vous',
      content: inputText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isMe: true,
    };

    setMessages([...messages, userMsg]);
    setInputText('');

    // Simulate automatic support reply
    setTimeout(() => {
      const supportReply = {
        id: String(messages.length + 2),
        sender: 'Support Nkap',
        content: 'Merci pour votre message. Un agent du support client de Nkap a été notifié et va vous assister dans un instant.',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isMe: false,
      };
      setMessages((prev) => [...prev, supportReply]);
    }, 1500);
  };

  const renderItem = ({ item }) => {
    return (
      <View style={[styles.messageRow, item.isMe ? styles.messageRowMe : styles.messageRowOther]}>
        <View style={[styles.bubble, item.isMe ? styles.bubbleMe : styles.bubbleOther]}>
          <Text style={[styles.messageText, FONTS.bodySm, item.isMe ? styles.textMe : styles.textOther]}>
            {item.content}
          </Text>
          <Text style={[styles.messageTime, item.isMe ? styles.timeMe : styles.timeOther]}>
            {item.time}
          </Text>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.surfaceBright} />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <ChevronLeft size={24} color={COLORS.onSurface} />
        </TouchableOpacity>
        <View style={styles.headerInfo}>
          <Text style={[styles.headerTitle, FONTS.headlineSm]}>Support Client</Text>
          <Text style={[styles.headerSubtitle, FONTS.labelMd]}>En ligne</Text>
        </View>
        <TouchableOpacity style={styles.callBtn} onPress={() => alert('Appel du support (numéro vert)...')}>
          <PhoneCall size={20} color={COLORS.primary} />
        </TouchableOpacity>
      </View>

      <FlatList
        data={messages}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />

      {/* Input bar */}
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
      >
        <View style={styles.inputContainer}>
          <View style={styles.textInputWrapper}>
            <TextInput
              style={[styles.textInput, FONTS.bodySm]}
              placeholder="Décrivez votre problème..."
              placeholderTextColor={COLORS.outlineVariant}
              value={inputText}
              onChangeText={setInputText}
              multiline
            />
          </View>

          <TouchableOpacity style={styles.sendBtn} onPress={handleSend}>
            <Send size={18} color="#ffffff" />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.surfaceBright,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.containerPaddingMobile,
    paddingVertical: SPACING.base,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.surfaceContainer,
    backgroundColor: COLORS.surfaceBright,
  },
  backBtn: {
    padding: 8,
  },
  headerInfo: {
    flex: 1,
    marginLeft: 8,
  },
  headerTitle: {
    color: COLORS.onSurface,
    fontWeight: '700',
  },
  headerSubtitle: {
    color: COLORS.secondary,
  },
  callBtn: {
    padding: 8,
    backgroundColor: COLORS.surfaceContainerLow,
    borderRadius: 20,
  },
  listContent: {
    paddingHorizontal: SPACING.containerPaddingMobile,
    paddingVertical: SPACING.stackLg,
  },
  messageRow: {
    flexDirection: 'row',
    marginBottom: 16,
    alignItems: 'flex-end',
    maxWidth: '85%',
  },
  messageRowOther: {
    alignSelf: 'flex-start',
  },
  messageRowMe: {
    alignSelf: 'flex-end',
  },
  bubble: {
    borderRadius: ROUNDED.xl,
    paddingHorizontal: 16,
    paddingVertical: 10,
    position: 'relative',
  },
  bubbleOther: {
    backgroundColor: COLORS.surfaceContainerLow,
    borderBottomLeftRadius: 4,
  },
  bubbleMe: {
    backgroundColor: COLORS.primary,
    borderBottomRightRadius: 4,
  },
  messageText: {
    lineHeight: 18,
  },
  textMe: {
    color: '#ffffff',
  },
  textOther: {
    color: COLORS.onSurface,
  },
  messageTime: {
    fontSize: 9,
    alignSelf: 'flex-end',
    marginTop: 4,
  },
  timeMe: {
    color: 'rgba(255, 255, 255, 0.7)',
  },
  timeOther: {
    color: COLORS.outline,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.containerPaddingMobile,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.surfaceContainer,
    backgroundColor: COLORS.surfaceContainerLowest,
  },
  textInputWrapper: {
    flex: 1,
    backgroundColor: COLORS.lightGrey,
    borderRadius: ROUNDED.xl,
    paddingHorizontal: 16,
    maxHeight: 100,
    justifyContent: 'center',
  },
  textInput: {
    color: COLORS.onSurface,
    paddingVertical: Platform.OS === 'ios' ? 8 : 4,
  },
  sendBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
});
