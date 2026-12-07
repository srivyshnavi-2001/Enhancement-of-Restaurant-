import {Link, withRouter} from 'react-router-dom'
import Cookies from 'js-cookie'

import './Header.css'

const Header = props => {
  const {restaurantName, cartCount} = props

  const onClickLogout = () => {
    Cookies.remove('jwt_token')
    const {history} = props
    history.replace('/login')
  }

  return (
    <header className='header'>
      <Link to='/' className='restaurant-name-link'>
        <h1 className='restaurant-name'>{restaurantName}</h1>
      </Link>

      <div className='cart-container'>
        <p className='orders-label'>My Orders</p>

        <Link to='/cart' className='cart-icon-link'>
          <div
            className='cart-icon-container'
            aria-label={`Shopping cart with ${cartCount} items`}
          >
            <svg
              xmlns='http://www.w3.org/2000/svg'
              width='30'
              height='30'
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth='1.8'
              strokeLinecap='round'
              strokeLinejoin='round'
              aria-hidden='true'
            >
              <path d='M3 3h2l2.4 12h11.2l2-8H6' />
              <circle cx='9' cy='20' r='1' />
              <circle cx='18' cy='20' r='1' />
            </svg>

            <span className='cart-count'>{cartCount}</span>
          </div>
        </Link>

        <button type='button' className='logout-button' onClick={onClickLogout}>
          Logout
        </button>
      </div>
    </header>
  )
}

export default withRouter(Header)
