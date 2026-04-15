'use client'
import { useState } from "react"

type Props = {
    name: string;
    lastName: string;
    displayName: string;
}

export default function Campo(Props: Props) {
    const [name, setName] = useState('');
    const [lastName, setLastName] = useState('');
    const [displayName, setDisplayName] = useState('');

    function handleNameChange(event: React.ChangeEvent<HTMLInputElement>) {
        setName(event.target.value);
    }

    function handleLastNameChange(event: React.ChangeEvent<HTMLInputElement>) {
        setLastName(event.target.value);
    }

    function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
        if (event.key === 'Enter') {
            setDisplayName(`${name} ${lastName}`);
        }
    }

    return (
        <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
            <input type="text" className="border border-gray-300 rounded-full p-2" onChange={handleNameChange} onKeyDown={handleKeyDown} placeholder="Digite seu nome"/>
            <br/>
            <input type="text" className="border border-gray-300 rounded-full p-2" onChange={handleLastNameChange} onKeyDown={handleKeyDown} placeholder="Digite seu sobrenome"/>
            <br/>
            <h1>Seu nome é:</h1>
            <p>{displayName}</p>
        </div>
    );
}
