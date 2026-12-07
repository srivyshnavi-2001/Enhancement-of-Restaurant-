import './CartItem.css'

const CartItem = props => {
  const {
    cartItemDetails,
    incrementCartItemQuantity,
    decrementCartItemQuantity,
    removeCartItem,
  } = props

  const {dish_id, dish_name, dish_image, dish_currency, dish_price, quantity} =
    cartItemDetails

  const onClickIncrement = () => {
    incrementCartItemQuantity(dish_id)
  }

  const onClickDecrement = () => {
    decrementCartItemQuantity(dish_id)
  }

  const onClickRemove = () => {
    removeCartItem(dish_id)
  }

  return (
    <li className='cart-item'>
      <img
        src={dish_image}
        alt={dish_name}
        className='cart-item-image'
        data-testid='cartItem'
      />

      <div className='cart-item-details'>
        <h1 className='cart-item-name'>{dish_name}</h1>

        <p className='cart-item-price'>
          {dish_currency} {dish_price * quantity}
        </p>

        <div className='quantity-controller'>
          <button
            type='button'
            className='quantity-button'
            onClick={onClickDecrement}
          >
            -
          </button>

          <p className='cart-item-quantity'>{quantity}</p>

          <button
            type='button'
            className='quantity-button'
            onClick={onClickIncrement}
          >
            +
          </button>
        </div>
      </div>

      <button type='button' className='remove-button' onClick={onClickRemove}>
        Remove
      </button>
    </li>
  )
}

export default CartItem
