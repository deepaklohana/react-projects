import React from 'react'
import styles from './header.module.css'
const Header = () => {
  return (
    <div className={styles.header}>
      <h3>This is header</h3>
      <button className={styles.btn} >This is btn</button>
    </div>
    
  )
}

export default Header
