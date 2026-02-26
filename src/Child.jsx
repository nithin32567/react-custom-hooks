import React from 'react'

const Child = React.memo(({ handlechange }) => {
    console.log("child rendered")
    // handlechange()
    return (
        <div>{name}</div>
    )
})

export default Child