import { io } from 'socket.io-client'

let socket = null

export const connectSocket = (userId) => {
  socket = io({
    withCredentials: true,
    reconnection: true,
  })

  socket.on('connect', () => {
    console.log('Socket connected')
    // Join user-specific room
    socket.emit('join_user_room', userId)
  })

  socket.on('disconnect', () => {
    console.log('Socket disconnected')
  })

  return socket
}

export const getSocket = () => socket

export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect()
    socket = null
  }
}

export const onHiredNotification = (callback) => {
  if (socket) {
    socket.on('hired_notification', callback)
  }
}

export const removeHiredNotification = () => {
  if (socket) {
    socket.off('hired_notification')
  }
}
