class ActivityNotifier {
  handlers = [];

  constructor() {
    const port = window.location.port;
    const protocol = window.location.protocol === 'http:' ? 'ws' : 'wss';
    this.socket = new WebSocket(`${protocol}://${window.location.hostname}:${port}/ws`);

    this.socket.onmessage = async (msg) => {
      try {
        const text = typeof msg.data === 'string' ? msg.data : await msg.data.text();
        const event = JSON.parse(text);
        this.handlers.forEach((handler) => handler(event));
      } catch (err) {
        console.error('Error parsing WebSocket message:', err);
      }
    };
  }

  broadcastEvent(from, type, value) {
    const event = { from, type, value };
    if (this.socket.readyState === WebSocket.OPEN) {
      this.socket.send(JSON.stringify(event));
    }
  }

  addHandler(handler) {
    this.handlers.push(handler);
  }

  removeHandler(handler) {
    this.handlers = this.handlers.filter((h) => h !== handler);
  }
}

export const Notifier = new ActivityNotifier();