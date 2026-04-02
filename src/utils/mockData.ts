import { Contact, Message, Conversation } from '../types';

export const mockContacts: Contact[] = [
  {
    id: '1',
    name: 'Keerthika',
    avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150',
    status: 'online',
    lastSeen: 'Active now'
  },
  {
    id: '2',
    name: 'Magila',
    avatar: 'https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=150',
    status: 'away',
    lastSeen: '5 minutes ago'
  },
  {
    id: '3',
    name: 'Technova',
    avatar: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=150',
    status: 'offline',
    lastSeen: '2 hours ago'
  },
  {
    id: '4',
    name: 'DJSK',
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150',
    status: 'online',
    lastSeen: 'Active now'
  },
  {
    id: '5',
    name: 'Check',
    avatar: 'https://images.pexels.com/photos/712513/pexels-photo-712513.jpeg?auto=compress&cs=tinysrgb&w=150',
    status: 'away',
    lastSeen: '1 hour ago'
  },
  {
    id: '6',
    name: 'Check',
    avatar: 'https://images.pexels.com/photos/712513/pexels-photo-712513.jpeg?auto=compress&cs=tinysrgb&w=150',
    status: 'away',
    lastSeen: '1 hour ago'
  },
  {
    id: '7',
    name: 'Check',
    avatar: 'https://images.pexels.com/photos/712513/pexels-photo-712513.jpeg?auto=compress&cs=tinysrgb&w=150',
    status: 'away',
    lastSeen: '1 hour ago'
  },
  {
    id: '8',
    name: 'Check',
    avatar: 'https://images.pexels.com/photos/712513/pexels-photo-712513.jpeg?auto=compress&cs=tinysrgb&w=150',
    status: 'away',
    lastSeen: '1 hour ago'
  },
  {
    id: '9',
    name: 'Check',
    avatar: 'https://images.pexels.com/photos/712513/pexels-photo-712513.jpeg?auto=compress&cs=tinysrgb&w=150',
    status: 'away',
    lastSeen: '1 hour ago'
  },
  {
    id: '10',
    name: 'Check',
    avatar: 'https://images.pexels.com/photos/712513/pexels-photo-712513.jpeg?auto=compress&cs=tinysrgb&w=150',
    status: 'away',
    lastSeen: '1 hour ago'
  }
];

export const currentUserId = 'current-user';

export const generateMockMessages = (contactId: string): Message[] => [
  {
    id: `${contactId}-1`,
    senderId: contactId,
    receiverId: currentUserId,
    content: 'Hey there! How are you doing?',
    timestamp: new Date(Date.now() - 3600000),
    isRead: true
  },
  {
    id: `${contactId}-2`,
    senderId: currentUserId,
    receiverId: contactId,
    content: 'Hi! I\'m doing great, thanks for asking!',
    timestamp: new Date(Date.now() - 3500000),
    isRead: true
  }
];

export const mockConversations: Conversation[] = mockContacts.map(contact => ({
  id: `conv-${contact.id}`,
  contactId: contact.id,
  messages: generateMockMessages(contact.id),
  lastMessage: generateMockMessages(contact.id)[1]
}));