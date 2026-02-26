import React, { useContext } from 'react'
import ThemeContext from './contexts/ThemeContext'
import useFetch from './hooks/useFetch'


export default function Home() {

    const { theme, setTheme } = useContext(ThemeContext)
    const { data, loading, error } = useFetch('https://dummyjson.com/products')

    if (loading) return <h1>loading...</h1>
    if (error) return <h1>error...</h1>


    console.log("data", data)

    console.log("theme inside the home container", theme)
    return (
        <div style={{
            color: theme === "light" ? "#000" : "#fff"
        }}>
            <h1>home</h1>
            <button onClick={() => setTheme(theme === "light" ? "dark" : "light")} >Change theme</button>
            <div>
                {
                    data?.products?.map((product) => {
                        return (
                            <div key={product.id}>
                                <p>{product.title}</p>
                                <p>{product.price}</p>
                            </div>
                        )
                    })
                }
            </div>
        </div>

    )
}
