import { useEffect, useMemo, useState } from 'react'
import { db } from '../data/db'
import type { GuitarType, CartItem } from '../types'

export const useCart = () => {
  const initialCart = (): CartItem[] => {
    const localStorageCart = localStorage.getItem('cart')
    return localStorageCart ? JSON.parse(localStorageCart) : []
  }

  const [data] = useState(db)
  const [cart, setCart] = useState<CartItem[]>(initialCart)

  const MAX_ITEMS = 5
  const MIN_ITEMS = 1

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart))
  }, [cart])

  const addToCart = (item: GuitarType): void => {
    const itemExist = cart.findIndex(guitar => guitar.id === item.id)
    if (itemExist >= 0) {
      if (cart[itemExist].quantity >= MAX_ITEMS) return
      const updateCart = [...cart]
      updateCart[itemExist].quantity++
      setCart(updateCart)
    } else {
      const newItem: CartItem = { ...item, quantity: 1 }
      setCart([...cart, newItem])
    }
  }

  const removeFromCart = (id: GuitarType ['id']) => {
  setCart(prevCart => prevCart.filter(item => item.id !== id))
}

const clearCart = ()=> {
    setCart([])
}

const increaseQuantity = (id: GuitarType['id'])=> {
const updateCart= cart.map (item => {
    if(item.id === id && item.quantity < MAX_ITEMS){
        return{
            ...item,
            quantity: item.quantity +1
        }}
        return item 
    }
)
setCart(updateCart)
}

const decreaseQuantity = (id: GuitarType['id'])=> {
    const updateCart= cart.map(
        item=> {
            if(item.id === id && item.quantity >= MIN_ITEMS ){
                return{
                    ...item,
                    quantity: item.quantity -1
                }
            }
            return item
        }
    )
    setCart(updateCart)
}


  const cartTotal = useMemo<number>(() => {
    return cart.reduce((total, item) => total + item.quantity * item.price, 0)
  }, [cart])
  const isEmpty = useMemo(() => cart.length === 0, [cart])

  return {
    data,
    cart,
    addToCart,
    cartTotal, 
    removeFromCart,
    clearCart,
    increaseQuantity,
    decreaseQuantity,
    isEmpty
  }
}
