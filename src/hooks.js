import { useEffect, useState } from "react"
export function useMediaQuery (query) {
    const [matches, setMatches] = useState(() => window.matchMedia(query).matches)
    useEffect(() => {
        const mql = window.matchMedia(query)
        const onChange = (e) => setMatches(e.matches)
        setMatches(mql.matches)
        mql.addEventListener("change", onChange)
        return () => mql.removeEventListener("change", onChange)
    }, [query])
    return matches
}
export function useDeezer (url) {
    const [dati, setDati] = useState([])
    const [errore, setErrore] = useState(null)
    const [caricamento, setCaricamento] = useState(Boolean(url))
    useEffect(() => {
        if (!url) {
            setDati([])
            setCaricamento(false)
            return
        }
        const controller = new AbortController()
        setCaricamento(true)
        async function carica () {
            try {
                const resp = await fetch(url, { signal: controller.signal })
                if (!resp.ok) throw new Error("Errore " + resp.status)
                const json = await resp.json()
                setDati(json.data)
                setErrore(null)
            } catch (err) {
                if (err.name !== "AbortError") setErrore(err.message)
            } finally {
                if (!controller.signal.aborted) setCaricamento(false)
            }
        }
        carica()
        return () => controller.abort()
    }, [url])
    return { dati, errore, caricamento }
}
