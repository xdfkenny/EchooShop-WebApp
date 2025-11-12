import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', {
  state: () => ({
    user: {
      name: 'John Doe',
      email: 'john.doe@example.com',
      avatar: 'https://randomuser.me/api/portraits/men/75.jpg'
    },
    isLoggedIn: true
  }),
  getters: {
    getUser: (state) => state.user,
    getIsLoggedIn: (state) => state.isLoggedIn
  },
  actions: {
    logout() {
      this.user = {
        name: '',
        email: '',
        avatar: ''
      }
      this.isLoggedIn = false
    }
  }
})
