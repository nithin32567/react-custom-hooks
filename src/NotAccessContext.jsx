import React, { useContext } from 'react'
import themeContext from './contexts/ThemeContext'

const NotAccessContext = () => {
    const { theme } = useContext(themeContext)
    console.log(theme)
    return (
        <div>NotAccessContext</div>
    )
}

export default NotAccessContext