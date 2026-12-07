import {createContext, useState} from 'react'

export const CartContext = createContext()

const CartContextProvider = props => {
  const [cartList, setCartList] = useState([])

  const addCartItem = dish => {
    setCartList(previousCartList => {
      const isDishAlreadyPresent = previousCartList.find(
        eachCartItem => eachCartItem.dish_id === dish.dish_id,
      )

      if (isDishAlreadyPresent) {
        return previousCartList
      }

      return [...previousCartList, {...dish, quantity: 1}]
    })
  }

  const incrementCartItemQuantity = dishId => {
    setCartList(previousCartList =>
      previousCartList.map(eachCartItem => {
        if (eachCartItem.dish_id === dishId) {
          return {
            ...eachCartItem,
            quantity: eachCartItem.quantity + 1,
          }
        }

        return eachCartItem
      }),
    )
  }

  const decrementCartItemQuantity = dishId => {
    setCartList(previousCartList =>
      previousCartList
        .map(eachCartItem => {
          if (eachCartItem.dish_id === dishId) {
            return {
              ...eachCartItem,
              quantity: eachCartItem.quantity - 1,
            }
          }

          return eachCartItem
        })
        .filter(eachCartItem => eachCartItem.quantity > 0),
    )
  }

  const removeCartItem = dishId => {
    setCartList(previousCartList =>
      previousCartList.filter(eachCartItem => eachCartItem.dish_id !== dishId),
    )
  }

  const removeAllCartItems = () => {
    setCartList([])
  }

  return (
    <CartContext.Provider
      value={{
        cartList,
        addCartItem,
        incrementCartItemQuantity,
        decrementCartItemQuantity,
        removeCartItem,
        removeAllCartItems,
      }}
    >
      {props.children}
    </CartContext.Provider>
  )
}

export default CartContextProvider
