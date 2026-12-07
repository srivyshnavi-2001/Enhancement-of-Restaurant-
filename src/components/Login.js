import {useState} from 'react'
import {Redirect} from 'react-router-dom'
import Cookies from 'js-cookie'

import './Login.css'

const Login = props => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [errorMsg, setErrorMsg] = useState('')
  const [showError, setShowError] = useState(false)

  const onChangeUsername = event => {
    setUsername(event.target.value)
  }

  const onChangePassword = event => {
    setPassword(event.target.value)
  }

  const onSubmitSuccess = jwtToken => {
    Cookies.set('jwt_token', jwtToken, {
      expires: 30,
      path: '/',
    })

    const {history} = props
    history.replace('/')
  }

  const onSubmitFailure = errorMsg => {
    setShowError(true)
    setErrorMsg(errorMsg)
  }

  const submitForm = async event => {
    event.preventDefault()

    const userDetails = {username, password}

    const url = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }

    const response = await fetch(url, options)
    const data = await response.json()

    if (response.ok === true) {
      onSubmitSuccess(data.jwt_token)
    } else {
      onSubmitFailure(data.error_msg)
    }
  }

  const jwtToken = Cookies.get('jwt_token')

  if (jwtToken !== undefined) {
    return <Redirect to='/' />
  }

  return (
    <div className='login-form-container'>
      <img
        src='https://assets.ccbp.in/frontend/react-js/restaurant-app-login-img.png'
        alt='website login'
        className='login-image'
      />

      <form className='form-container' onSubmit={submitForm}>
        <div className='input-container'>
          <label className='input-label' htmlFor='username'>
            USERNAME
          </label>
          <input
            type='text'
            id='username'
            className='username-input-filed'
            value={username}
            onChange={onChangeUsername}
            placeholder='Enter your username'
          />
        </div>

        <div className='input-container'>
          <label className='input-label' htmlFor='password'>
            PASSWORD
          </label>
          <input
            type='password'
            id='password'
            className='password-input-filed'
            value={password}
            onChange={onChangePassword}
            placeholder='Enter your password'
          />
        </div>

        <button type='submit' className='login-button'>
          Login
        </button>

        {showError && <p className='error-message'>*{errorMsg}</p>}
      </form>
    </div>
  )
}

export default Login
