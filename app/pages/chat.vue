<template>
  <div class="chat-page">
    <div class="chat-container">
      <!-- Header -->
      <header class="chat-header">
        <div class="header-content">
          <div class="header-left">
            <BaseButton variant="ghost" @click="$router.go(-1)">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M15 18l-6-6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              </svg>
              Back
            </BaseButton>
            <div class="chat-info">
              <h1 class="page-title">Customer Support</h1>
              <div class="agent-status">
                <div class="status-indicator online"></div>
                <span>{{ agentStatus }}</span>
              </div>
            </div>
          </div>
          <div class="header-actions">
            <BaseButton variant="outline" @click="clearChat">
              Clear Chat
            </BaseButton>
          </div>
        </div>
      </header>

      <!-- Chat Messages -->
      <div class="chat-messages" ref="messagesContainer">
        <div v-if="messages.length === 0" class="empty-chat">
          <div class="empty-icon">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none">
              <path d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </div>
          <h3>Start a conversation</h3>
          <p>Our support team is here to help you with any questions or issues.</p>
          <div class="quick-questions">
            <h4>Common questions:</h4>
            <div class="question-chips">
              <button 
                v-for="question in quickQuestions" 
                :key="question"
                class="question-chip"
                @click="sendQuickMessage(question)"
              >
                {{ question }}
              </button>
            </div>
          </div>
        </div>

        <div v-else class="messages-list">
          <div 
            v-for="message in messages" 
            :key="message.id"
            :class="['message', message.type]"
          >
            <div class="message-avatar">
              <img 
                v-if="message.type === 'agent'" 
                src="/placeholder.png" 
                alt="Agent"
                class="avatar-img"
              />
              <div v-else class="user-avatar">
                {{ userInitials }}
              </div>
            </div>
            <div class="message-content">
              <div class="message-header">
                <span class="sender-name">{{ message.sender }}</span>
                <span class="message-time">{{ formatTime(message.timestamp) }}</span>
              </div>
              <div class="message-text">{{ message.text || '' }}</div>
              <div v-if="message.attachments" class="message-attachments">
                <div 
                  v-for="attachment in message.attachments" 
                  :key="attachment.id"
                  class="attachment"
                >
                  <div class="attachment-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <path d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                    </svg>
                  </div>
                  <div class="attachment-info">
                    <p class="attachment-name">{{ attachment.name }}</p>
                    <p class="attachment-size">{{ attachment.size }}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Typing Indicator -->
        <div v-if="isAgentTyping" class="typing-indicator">
          <div class="typing-avatar">
            <img src="/placeholder.png" alt="Agent" class="avatar-img" />
          </div>
          <div class="typing-content">
            <div class="typing-dots">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        </div>
      </div>

      <!-- Message Input -->
      <div class="chat-input">
        <div class="input-container">
          <div class="input-actions">
            <button class="action-button" @click="showEmojiPicker = !showEmojiPicker">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/>
                <path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              </svg>
            </button>
            <button class="action-button" @click="triggerFileInput">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              </svg>
            </button>
            <input 
              ref="fileInput"
              type="file" 
              multiple 
              accept="image/*,.pdf,.doc,.docx"
              @change="handleFileSelect"
              style="display: none"
            />
          </div>
          
          <div class="input-wrapper">
            <textarea
              v-model="messageInput"
              placeholder="Type your message..."
              class="message-textarea"
              rows="1"
              @keydown="handleKeyDown"
              @input="adjustTextareaHeight"
            ></textarea>
          </div>
          
          <BaseButton 
            :disabled="!messageInput.trim() && selectedFiles.length === 0"
            @click="sendMessage"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </BaseButton>
        </div>
        
        <!-- File Attachments Preview -->
        <div v-if="selectedFiles.length > 0" class="file-preview">
          <div class="preview-header">
            <span>Attachments ({{ selectedFiles.length }})</span>
            <button class="clear-files" @click="clearFiles">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              </svg>
            </button>
          </div>
          <div class="preview-files">
            <div 
              v-for="(file, index) in selectedFiles" 
              :key="index"
              class="preview-file"
            >
              <div class="file-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" stroke="currentColor" stroke-width="2"/>
                  <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                </svg>
              </div>
              <span class="file-name">{{ file.name }}</span>
              <button class="remove-file" @click="removeFile(index)">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, nextTick, watch } from 'vue'
import { useUser } from '~/composables/useUser'

definePageMeta({ 
  layout: 'main'
})

const { user, userInitials } = useUser()

// State
const messageInput = ref('')
const messages = ref<Message[]>([])
const isAgentTyping = ref(false)
const agentStatus = ref('Online - Typically replies instantly')
const selectedFiles = ref<File[]>([])
const showEmojiPicker = ref(false)
const messagesContainer = ref<HTMLElement | null>(null)
const fileInput = ref<HTMLInputElement | null>(null)

// Quick questions for users
const quickQuestions = ref([
  'How can I track my order?',
  'What is your return policy?',
  'How do I change my password?',
  'Where can I find my invoices?',
  'How do I contact support?'
])

// Message interface
interface Message {
  id: string
  type: 'user' | 'agent'
  sender: string
  text: string
  timestamp: Date
  attachments?: Array<{
    id: string
    name: string
    size: string
    url: string
  }>
}

// Computed properties
const hasMessages = computed(() => messages.value.length > 0)

// Methods
function formatTime(timestamp: Date) {
  return new Date(timestamp).toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit'
  })
}

function generateMessageId() {
  return `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
}

function sendQuickMessage(question: string) {
  messageInput.value = question
  sendMessage()
}

async function sendMessage() {
  if (!messageInput.value.trim() && selectedFiles.value.length === 0) return

  const userMessage: Message = {
    id: generateMessageId(),
    type: 'user',
    sender: user.value?.firstName || 'You',
    text: messageInput.value,
    timestamp: new Date(),
    attachments: selectedFiles.value.map(file => ({
      id: generateMessageId(),
      name: file.name,
      size: formatFileSize(file.size),
      url: URL.createObjectURL(file)
    }))
  }

  messages.value.push(userMessage)
  
  // Clear input
  const messageText = messageInput.value
  messageInput.value = ''
  selectedFiles.value = []
  
  // Scroll to bottom
  await scrollToBottom()
  
  // Simulate agent typing
  simulateAgentResponse(messageText)
}

function simulateAgentResponse(userMessage: string) {
  isAgentTyping.value = true
  
  setTimeout(() => {
    isAgentTyping.value = false
    
    const responses = [
      "Thank you for reaching out! I'll be happy to help you with that.",
      "I understand your concern. Let me look into this for you.",
      "That's a great question! Here's what I can tell you...",
      "I appreciate your patience. Let me assist you with this matter.",
      "Thanks for providing that information. I can definitely help you with this."
    ]
    
    const agentMessage: Message = {
      id: generateMessageId(),
      type: 'agent',
      sender: 'Support Agent',
      text: responses[Math.floor(Math.random() * responses.length)] || '',
      timestamp: new Date()
    }
    
    messages.value.push(agentMessage)
    scrollToBottom()
  }, 2000 + Math.random() * 2000)
}

function handleKeyDown(event: KeyboardEvent) {
  if (event.key === 'Enter' && !event.shiftKey) {
    event.preventDefault()
    sendMessage()
  }
}

function adjustTextareaHeight(event: Event) {
  const textarea = event.target as HTMLTextAreaElement
  if (textarea) {
    textarea.style.height = 'auto'
    textarea.style.height = Math.min(textarea.scrollHeight, 120) + 'px'
  }
}

function triggerFileInput() {
  fileInput.value?.click()
}

function handleFileSelect(event: Event) {
  const files = Array.from((event.target as HTMLInputElement).files || [])
  selectedFiles.value = [...selectedFiles.value, ...files]
}

function removeFile(index: number) {
  selectedFiles.value.splice(index, 1)
}

function clearFiles() {
  selectedFiles.value = []
}

function formatFileSize(bytes: number) {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

function clearChat() {
  if (confirm('Are you sure you want to clear the chat history?')) {
    messages.value = []
  }
}

async function scrollToBottom() {
  await nextTick()
  if (messagesContainer.value) {
    messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
  }
}

// Watch for new messages and scroll to bottom
watch(messages, () => {
  scrollToBottom()
}, { deep: true })

onMounted(() => {
  // Initialize chat with welcome message
  const welcomeMessage: Message = {
    id: generateMessageId(),
    type: 'agent',
    sender: 'Support Agent',
    text: "Hello! Welcome to Echoo Customer Support. How can I assist you today? Feel free to ask me anything about your orders, account, or our services.",
    timestamp: new Date()
  }
  
  messages.value.push(welcomeMessage)
  
  // Set initial agent status
  const statuses = [
    'Online - Typically replies instantly',
    'Online - Usually replies in a few minutes',
    'Online - Active now'
  ]
  agentStatus.value = statuses[Math.floor(Math.random() * statuses.length)]
})
</script>

<style scoped>
.chat-page {
  height: 100vh;
  background: #fafafa;
  display: flex;
  flex-direction: column;
}

.chat-container {
  flex: 1;
  display: flex;
  flex-direction: column;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
}

/* Header */
.chat-header {
  background: #fff;
  border-bottom: 1px solid #e0e0e0;
  padding: 16px 20px;
  flex-shrink: 0;
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 16px;
}

.chat-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.page-title {
  font-size: 18px;
  font-weight: 600;
  color: #000;
  margin: 0;
}

.agent-status {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: #666;
}

.status-indicator {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #10b981;
}

.status-indicator.online {
  background: #10b981;
}

.status-indicator.away {
  background: #f59e0b;
}

.status-indicator.offline {
  background: #ef4444;
}

/* Messages */
.chat-messages {
  flex: 1;
  overflow-y: auto;
  padding: 20px;
  display: flex;
  flex-direction: column;
}

.empty-chat {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 40px 20px;
}

.empty-icon {
  margin-bottom: 24px;
  color: #ccc;
}

.empty-chat h3 {
  font-size: 24px;
  font-weight: 600;
  color: #000;
  margin: 0 0 8px 0;
}

.empty-chat p {
  font-size: 16px;
  color: #666;
  margin: 0 0 32px 0;
  max-width: 400px;
}

.quick-questions {
  width: 100%;
  max-width: 500px;
}

.quick-questions h4 {
  font-size: 14px;
  font-weight: 500;
  color: #666;
  margin: 0 0 12px 0;
}

.question-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.question-chip {
  padding: 8px 16px;
  background: #f0f0f0;
  border: 1px solid #e0e0e0;
  border-radius: 20px;
  font-size: 14px;
  color: #333;
  cursor: pointer;
  transition: all 0.2s ease;
}

.question-chip:hover {
  background: #000;
  color: #fff;
  border-color: #000;
}

.messages-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.message {
  display: flex;
  gap: 12px;
  max-width: 80%;
}

.message.user {
  align-self: flex-end;
  flex-direction: row-reverse;
}

.message.agent {
  align-self: flex-start;
}

.message-avatar {
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  overflow: hidden;
}

.avatar-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.user-avatar {
  width: 100%;
  height: 100%;
  background: #000;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 600;
}

.message-content {
  flex: 1;
}

.message-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 4px;
}

.message.user .message-header {
  justify-content: flex-end;
}

.sender-name {
  font-size: 12px;
  font-weight: 600;
  color: #666;
}

.message-time {
  font-size: 12px;
  color: #999;
}

.message-text {
  background: #fff;
  padding: 12px 16px;
  border-radius: 12px;
  font-size: 14px;
  line-height: 1.4;
  color: #333;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
}

.message.user .message-text {
  background: #000;
  color: #fff;
}

.message-attachments {
  margin-top: 8px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.attachment {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 12px;
  background: #f9f9f9;
  border-radius: 8px;
  border: 1px solid #e0e0e0;
}

.attachment-icon {
  color: #666;
}

.attachment-info {
  flex: 1;
}

.attachment-name {
  font-size: 12px;
  font-weight: 500;
  color: #333;
  margin: 0 0 2px 0;
}

.attachment-size {
  font-size: 11px;
  color: #666;
  margin: 0;
}

/* Typing Indicator */
.typing-indicator {
  display: flex;
  gap: 12px;
  align-items: flex-end;
  margin-bottom: 16px;
}

.typing-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  overflow: hidden;
}

.typing-content {
  background: #fff;
  padding: 12px 16px;
  border-radius: 12px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
}

.typing-dots {
  display: flex;
  gap: 4px;
}

.typing-dots span {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #ccc;
  animation: typing 1.4s infinite ease-in-out;
}

.typing-dots span:nth-child(1) {
  animation-delay: -0.32s;
}

.typing-dots span:nth-child(2) {
  animation-delay: -0.16s;
}

@keyframes typing {
  0%, 80%, 100% {
    transform: scale(0.8);
    opacity: 0.5;
  }
  40% {
    transform: scale(1);
    opacity: 1;
  }
}

/* Input */
.chat-input {
  background: #fff;
  border-top: 1px solid #e0e0e0;
  padding: 16px 20px;
  flex-shrink: 0;
}

.input-container {
  display: flex;
  align-items: flex-end;
  gap: 12px;
}

.input-actions {
  display: flex;
  gap: 8px;
}

.action-button {
  width: 40px;
  height: 40px;
  border: none;
  background: #f5f5f5;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #666;
  cursor: pointer;
  transition: all 0.2s ease;
}

.action-button:hover {
  background: #e0e0e0;
  color: #000;
}

.input-wrapper {
  flex: 1;
  position: relative;
}

.message-textarea {
  width: 100%;
  min-height: 40px;
  max-height: 120px;
  padding: 10px 16px;
  border: 1px solid #e0e0e0;
  border-radius: 20px;
  font-size: 14px;
  line-height: 1.4;
  resize: none;
  outline: none;
  transition: border-color 0.2s ease;
}

.message-textarea:focus {
  border-color: #000;
}

/* File Preview */
.file-preview {
  margin-top: 12px;
  padding: 12px;
  background: #f9f9f9;
  border-radius: 8px;
  border: 1px solid #e0e0e0;
}

.preview-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
  font-size: 12px;
  font-weight: 500;
  color: #666;
}

.clear-files {
  background: none;
  border: none;
  color: #666;
  cursor: pointer;
  padding: 4px;
}

.clear-files:hover {
  color: #000;
}

.preview-files {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.preview-file {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px;
  background: #fff;
  border-radius: 6px;
  border: 1px solid #e0e0e0;
}

.file-icon {
  color: #666;
  flex-shrink: 0;
}

.file-name {
  flex: 1;
  font-size: 12px;
  color: #333;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.remove-file {
  background: none;
  border: none;
  color: #666;
  cursor: pointer;
  padding: 4px;
}

.remove-file:hover {
  color: #ef4444;
}

/* Responsive */
@media (max-width: 768px) {
  .chat-header {
    padding: 12px 16px;
  }
  
  .header-content {
    gap: 12px;
  }
  
  .header-left {
    gap: 12px;
  }
  
  .page-title {
    font-size: 16px;
  }
  
  .chat-messages {
    padding: 16px;
  }
  
  .message {
    max-width: 90%;
  }
  
  .chat-input {
    padding: 12px 16px;
  }
  
  .input-container {
    gap: 8px;
  }
  
  .action-button {
    width: 36px;
    height: 36px;
  }
  
  .message-textarea {
    padding: 8px 12px;
  }
}

/* Dark mode */
@media (prefers-color-scheme: dark) {
  .dark .chat-page {
    background: #121212;
  }
  
  .dark .chat-header,
  .dark .chat-input {
    background: #1e1e1e;
    border-color: #333;
  }
  
  .dark .page-title {
    color: #fff;
  }
  
  .dark .agent-status {
    color: #ccc;
  }
  
  .dark .message-text {
    background: #2a2a2a;
    color: #fff;
  }
  
  .dark .message.user .message-text {
    background: #fff;
    color: #000;
  }
  
  .dark .typing-content {
    background: #2a2a2a;
  }
  
  .dark .message-textarea {
    background: #2a2a2a;
    border-color: #444;
    color: #fff;
  }
  
  .dark .message-textarea:focus {
    border-color: #fff;
  }
  
  .dark .action-button {
    background: #2a2a2a;
    color: #ccc;
  }
  
  .dark .action-button:hover {
    background: #333;
    color: #fff;
  }
  
  .dark .file-preview {
    background: #2a2a2a;
    border-color: #444;
  }
  
  .dark .preview-file {
    background: #1e1e1e;
    border-color: #444;
  }
  
  .dark .question-chip {
    background: #2a2a2a;
    border-color: #444;
    color: #ccc;
  }
  
  .dark .question-chip:hover {
    background: #fff;
    color: #000;
    border-color: #fff;
  }
}
</style>
