import { Client } from '@stomp/stompjs';

let client = null;

export const connectNotificationWS = onMessage => {
  const token = localStorage.getItem('token');

  if (!token) {
    console.error(
      "WS Connect: No token found in localStorage with key 'token'"
    );
    return;
  }

  if (client && client.active) return;

  client = new Client({
    brokerURL: `ws://localhost:8083/ws-notification`,

    connectHeaders: {
      Authorization: `Bearer ${token}`,
    },

    debug: msg => console.log('STOMP Log:', msg),

    onConnect: () => {
      console.log('WS CONNECTED');
      client.subscribe('/user/queue/notifications', msg => {
        onMessage(JSON.parse(msg.body));
      });
    },
    onStompError: frame => {
      console.error('Broker Error:', frame.headers['message']);
      console.error('Body:', frame.body);
    },
  });

  client.activate();
};

export const disconnectNotificationWS = () => {
  if (client) client.deactivate();
};
