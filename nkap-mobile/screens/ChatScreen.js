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
import { ChevronLeft, Send, Image as ImageIcon } from 'lucide-react-native';
import { COLORS, FONTS, ROUNDED, SPACING } from '../constants/theme';

export default function ChatScreen({ route, navigation }) {
  const { title } = route.params || { title: 'Chat' };

  const [messages, setMessages] = useState([
    { id: '1', sender: 'Alice Ngo', content: "Bonjour à tous ! N'oubliez pas la cotisation ce mois-ci, le tirage approche.", time: '09:12', isMe: false },
    { id: '2', sender: 'Paul Kamga', content: 'C’est bon pour moi, virement effectué via MTN MoMo.', time: '09:30', isMe: false },
    { id: '3', sender: 'Vous', content: 'Parfait, je viens de faire le mien aussi.', time: '09:45', isMe: true },
    { id: '4', sender: 'Marie Sona', content: 'Je fais le mien ce soir après le travail !', time: '10:05', isMe: false },
    { id: '5', sender: 'Jean-Pierre', content: 'Désolé pour le retard, j’attends ma paie demain matin pour cotiser.', time: '10:15', isMe: false },
  ]);
  const [inputText, setInputText] = useState('');

  const handleSend = () => {
    if (inputText.trim() === '') return;

    const newMessage = {
      id: String(messages.length + 1),
      sender: 'Vous',
      content: inputText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isMe: true,
    };

    setMessages([...messages, newMessage]);
    setInputText('');
  };

  const renderItem = ({ item }) => {
    return (
      <View style={[styles.messageRow, item.isMe ? styles.messageRowMe : styles.messageRowOther]}>
        {!item.isMe && (
          <View style={styles.chatAvatar}>
            <Text style={styles.chatAvatarText}>{item.sender.substring(0, 2)}</Text>
          </View>
        )}
        <View style={[styles.bubble, item.isMe ? styles.bubbleMe : styles.bubbleOther]}>
          {!item.isMe && <Text style={[styles.senderName, FONTS.labelMd]}>{item.sender}</Text>}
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
          <Text style={[styles.headerTitle, FONTS.headlineSm]}>{title}</Text>
          <Text style={[styles.headerSubtitle, FONTS.labelMd]}>Discussion de groupe</Text>
        </View>
        <View style={{ width: 40 }} />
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
          <TouchableOpacity style={styles.iconBtn} onPress={() => alert('Ajouter un document')}>
            <ImageIcon size={22} color={COLORS.outline} />
          </TouchableOpacity>
          
          <View style={styles.textInputWrapper}>
            <TextInput
              style={[styles.textInput, FONTS.bodySm]}
              placeholder="Écrivez votre message..."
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
    color: COLORS.outline,
  },
  listContent: {
    paddingHorizontal: SPACING.containerPaddingMobile,
    paddingVertical: SPACING.stackLg,
  },
  messageRow: {
    flexDirection: 'row',
    marginBottom: 16,
    alignItems: 'flex-end',
    maxWidth: '80%',
  },
  messageRowOther: {
    alignSelf: 'flex-start',
    gap: 8,
  },
  messageRowMe: {
    alignSelf: 'flex-end',
  },
  chatAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.surfaceContainer,
    justifyContent: 'center',
    alignItems: 'center',
  },
  chatAvatarText: {
    color: COLORS.primary,
    fontWeight: '700',
    fontSize: 10,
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
  senderName: {
    color: COLORS.primary,
    marginBottom: 4,
    fontWeight: '700',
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
  iconBtn: {
    padding: 8,
    marginRight: 8,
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
