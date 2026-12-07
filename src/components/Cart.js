import {useContext} from 'react'

import Header from './Header'
import CartItem from './CartItem'
import {CartContext} from '../context/CartContext'

import './Cart.css'

const Cart = () => {
  const {
    cartList,
    incrementCartItemQuantity,
    decrementCartItemQuantity,
    removeCartItem,
    removeAllCartItems,
  } = useContext(CartContext)

  const onClickRemoveAll = () => {
    removeAllCartItems()
  }

  return (
    <div className='cart-container' data-testid='cart'>
      <Header restaurantName='UNI Resto Cafe' cartCount={cartList.length} />

      {cartList.length === 0 ? (
        <div className='cart-empty-view-container'>
          <img
            src='https://assets.ccbp.in/frontend/react-js/nxt-trendz-empty-cart-img.png'
            alt='cart empty'
            className='cart-empty-img'
          />

          <h1 className='cart-empty-heading'>Your cart is empty</h1>

          <p className='cart-empty-description'>
            You have not added any products to your cart.
          </p>
        </div>
      ) : (
        <div className='cart-content-container'>
          <h1 className='cart-heading'>My Cart</h1>

          <button
            type='button'
            className='remove-all-button'
            onClick={onClickRemoveAll}
          >
            Remove All
          </button>

          <ul className='cart-list'>
            {cartList.map(eachCartItem => (
              <CartItem
                key={eachCartItem.dish_id}
                cartItemDetails={eachCartItem}
                incrementCartItemQuantity={incrementCartItemQuantity}
                decrementCartItemQuantity={decrementCartItemQuantity}
                removeCartItem={removeCartItem}
              />
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

export default Cart
