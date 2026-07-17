import { useState } from "react"
function User () {
    const [seme] = useState(() => Math.random().toString(36).slice(2))
    return (
        <div className="mt-2">
            <img
                src={"https://i.pravatar.cc/80?u=" + seme}
                alt="Avatar utente"
                width="40"
                height="40"
                className="rounded-circle user"
            />
        </div>
    )
}
export default User
