import { Client } from '@stomp/stompjs';

let client = null;

export const connectChatWS = onMessage => {
  const token = localStorage.getItem('token');

  if (!token) {
    console.error(
      "Chat WS Connect: No token found in localStorage with key 'token'"
    );
    return;
  }

  // Tránh tạo nhiều kết nối trùng lặp
  if (client && client.active) return;

  client = new Client({
    // BE config: registry.addEndpoint("/ws-conversation")
    brokerURL: `ws://localhost:8087/ws-conversation`,

    connectHeaders: {
      Authorization: `Bearer ${token}`,
    },

    debug: msg => console.log('Chat STOMP Log:', msg),

    onConnect: () => {
      console.log('CHAT WS CONNECTED');

      /** * BE config: messagingTemplate.convertAndSendToUser(participantId, "/queue/messages", ...)
       * Trong STOMP JS, /user/queue/... sẽ tự động map với @SendToUser của Spring
       */
      client.subscribe('/user/queue/messages', msg => {
        if (msg.body) {
          const data = JSON.parse(msg.body);
          console.log('NEW CHAT MESSAGE RECEIVED:', data);
          onMessage(data);
        }
      });
    },

    onStompError: frame => {
      console.error('Chat Broker Error:', frame.headers['message']);
      console.error('Chat Details:', frame.body);
    },

    // Tự động kết nối lại nếu mất mạng
    reconnectDelay: 5000,
    heartbeatIncoming: 4000,
    heartbeatOutgoing: 4000,
  });

  client.activate();
};

export const disconnectChatWS = () => {
  if (client) {
    console.log('Disconnecting Chat WS...');
    client.deactivate();
    client = null;
  }
};
