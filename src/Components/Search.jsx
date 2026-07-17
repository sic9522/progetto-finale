import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
function Search () {
    const [query, setQuery] = useState('')
    const navigate = useNavigate()
    const location = useLocation()
    useEffect(() => {
        setQuery('')
    }, [location.key])
    function handleSubmit (e) {
        e.preventDefault()
        const testo = query.trim()
        if (testo === '') return
        navigate('/risultati?q=' + encodeURIComponent(testo))
    }
    return (
        <div className="search w-100">
            <form className="input-group mt-2" onSubmit={handleSubmit} role="search">
                <input
                    type="search"
                    className="form-control"
                    placeholder="Brani, artisti..."
                    aria-label="Cerca brani o artisti"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />
                <button className="btn btn-outline-secondary" type="submit" aria-label="Cerca">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                        <circle cx="7" cy="7" r="5" />
                        <line x1="11" y1="11" x2="15" y2="15" />
                    </svg>
                </button>
            </form>
        </div>
    )
}
export default Search
