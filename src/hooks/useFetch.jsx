import { useState, useEffect } from "react";


function useFetch(url) {
    const [data, setData] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)


    useEffect(() => {
        if (!url) return


        setLoading(true)
        fetch(url).then((res) => res.json()).then((result) => setData(result))
            .catch((err) => setError(err))
            .finally(() => setLoading(false))
    }, [url])

    return { data, loading, error }
}


export default useFetch