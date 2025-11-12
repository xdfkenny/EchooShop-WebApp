import { defineStore } from 'pinia';

type Server = { id: number; ip: string; port: number; name?: string };

export const useServerStore = defineStore('server', {
  state: () => ({
    servers: [] as Server[],
    selectedServer: null as Server | null,
  }),
  actions: {
    scanServers() {
      // mock discovery; sustituir por implementación real si hace falta
      this.servers = [
        { id: 1, ip: '192.168.1.100', port: 8000, name: 'POS 服务 A' },
        { id: 2, ip: '192.168.1.101', port: 8000, name: 'POS 服务 B' },
      ];
    },
    selectServer(s: Server) {
      this.selectedServer = s;
      try { localStorage.setItem('selectedServer', JSON.stringify(s)); } catch (e) { /* noop */ }
    },
    removeServer(id: number) {
      this.servers = this.servers.filter(x => x.id !== id);
      if (this.selectedServer?.id === id) {
        this.selectedServer = null;
        try { localStorage.removeItem('selectedServer'); } catch (e) { /* noop */ }
      }
    },
    loadFromStorage() {
      try {
        const raw = localStorage.getItem('selectedServer');
        if (raw) this.selectedServer = JSON.parse(raw);
      } catch (e) { /* noop */ }
    }
  }
});
