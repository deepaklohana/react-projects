import React, { PureComponent } from 'react'
import Button from './components/button/Button'
import Header from './components/header/Header'

export class App extends PureComponent {
  render() {
    return (
      <div>
        <Header/>
        <Button/>
      </div>
    )
  }
}

export default App
