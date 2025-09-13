import React, { createContext, useContext, useEffect, useState } from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage'

const CART_KEY = 'CART_V1'

type CartItem = {
  id: string
  name: string
  price: number
  qty: number
}

type CartContextType = {
  items: CartItem[]
  addToCart: (item: CartItem) => void
  removeFromCart: (id: string) => void
  updateQuantity: (id: string, qty: number) => void
  setNoteForItem: (id: string, note: string) => void
  notes: Record<string, string>
  time: string | null
  setTime: (t: string) => void
  clearCart: () => void
  getTotal: () => number
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export const CartProvider = ({ children }: any) => {
  const [items, setItems] = useState<CartItem[]>([])
  const [notes, setNotes] = useState<Record<string, string>>({})
  const [time, setTimeState] = useState<string | null>(null)

  useEffect(() => {
    ;(async () => {
      const raw = await AsyncStorage.getItem(CART_KEY)
      if (raw) {
        const parsed = JSON.parse(raw)
        setItems(parsed.items || [])
        setNotes(parsed.notes || {})
        setTimeState(parsed.time || null)
      }
    })()
  }, [])

  useEffect(() => {
    AsyncStorage.setItem(CART_KEY, JSON.stringify({ items, notes, time }))
  }, [items, notes, time])

  const addToCart = (item: CartItem) => {
    setItems(prev => {
      const idx = prev.findIndex(p => p.id === item.id)
      if (idx !== -1) {
        const copy = [...prev]
        copy[idx].qty += item.qty
        return copy
      }
      return [...prev, item]
    })
  }

  const removeFromCart = (id: string) => setItems(prev => prev.filter(p => p.id !== id))
  const updateQuantity = (id: string, qty: number) => setItems(prev => prev.map(p => p.id === id ? { ...p, qty } : p))
  const setNoteForItem = (id: string, note: string) => setNotes(prev => ({ ...prev, [id]: note }))
  const setTime = (t: string) => setTimeState(t)
  const clearCart = () => { setItems([]); setNotes({}); setTimeState(null); AsyncStorage.removeItem(CART_KEY) }
  const getTotal = () => items.reduce((s, it) => s + it.price * it.qty, 0)

  return (
    <CartContext.Provider value={{ items, addToCart, removeFromCart, updateQuantity, setNoteForItem, notes, time, setTime, clearCart, getTotal }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}