'use client'
import { useState } from "react"

export default function Campo() {
    const [name, setName] = useState('');
    const [displayName, setDisplayName] = useState('');

    function handleNameChange(event: React.ChangeEvent<HTMLInputElement>) {
        setName(event.target.value);
    }

    function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
        if (event.key === 'Enter') {
            setDisplayName(name);
        }
    }

    return (
        <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
            <input type="text" className="border border-gray-300 rounded-full p-2" onChange={handleNameChange} onKeyDown={handleKeyDown} placeholder="Digite seu nome"/>
            <br/>
            <h1>Seu nome é:</h1>
            <p>{displayName}</p>
        </div>
    );
}
