'use client'
import { useState } from "react"

export default function Area() {
    const [show, setShow] = useState(true);

    function handleShow() {
        setShow(!show);
    }

    return (
        <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
            <div className="flex flex-col items-center justify-center bg-zinc-50 dark:bg-blue-500 rounded-full p-70" style={{ display: show ? 'flex' : 'none' }}>
                <h1 className="text-2xl">Área</h1>
            </div>
            <br/>
            <div className="flex gap-2">
                <button className="bg-blue-700 rounded-full p-2" onClick={handleShow}>{show ? 'Esconder' : 'Mostrar'}</button>
            </div>
        </div>
    );
}
