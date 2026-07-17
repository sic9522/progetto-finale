import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useMediaQuery } from '../hooks'
function IconaCerca () {
    return (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <circle cx="7" cy="7" r="5" />
            <line x1="11" y1="11" x2="15" y2="15" />
        </svg>
    )
}
function Search () {
    const [query, setQuery] = useState('')
    const [aperto, setAperto] = useState(false)
    const compatto = useMediaQuery('(max-width: 575.98px)')
    const input = useRef(null)
    const navigate = useNavigate()
    const location = useLocation()
    useEffect(() => {
        setQuery('')
        setAperto(false)
    }, [location.key])
    useEffect(() => {
        if (compatto && aperto) input.current?.focus()
    }, [compatto, aperto])
    function handleSubmit (e) {
        e.preventDefault()
        const testo = query.trim()
        if (testo === '') return
        navigate('/risultati?q=' + encodeURIComponent(testo))
    }
    if (compatto && !aperto) {
        return (
            <div className="search">
                <button
                    className="btn btn-outline-secondary mt-2"
                    type="button"
                    aria-label="Cerca"
                    aria-expanded="false"
                    onClick={() => setAperto(true)}
                >
                    <IconaCerca />
                </button>
            </div>
        )
    }
    return (
        <div className="search">
            <form className="input-group mt-2" onSubmit={handleSubmit} role="search">
                <input
                    ref={input}
                    type="search"
                    className="form-control"
                    placeholder="Brani, artisti..."
                    aria-label="Cerca brani o artisti"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />
                <button className="btn btn-outline-secondary" type="submit" aria-label="Cerca">
                    <IconaCerca />
                </button>
            </form>
        </div>
    )
}
export default Search
