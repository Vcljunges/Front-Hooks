'use client'
import { useState } from "react"

type Tarefa = {
    texto: string;
    concluida: boolean;
}

export default function Tarefas() {
    const [tarefas, setTarefas] = useState<Tarefa[]>([]);
    const [tarefa, setTarefa] = useState('');

    function handleTarefaChange(event: React.ChangeEvent<HTMLInputElement>) {
        setTarefa(event.target.value);
    }

    function handleAddTarefa() {
        if (tarefa.trim() !== '') {
            setTarefas([...tarefas, { texto: tarefa, concluida: false }]);
            setTarefa('');
        }
    }

    function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
        if (event.key === 'Enter') {
            handleAddTarefa();
        }
    }

    function handleToggleConcluida(index: number) {
        const novasTarefas = [...tarefas];
        novasTarefas[index].concluida = !novasTarefas[index].concluida;
        setTarefas(novasTarefas);
    }

    function handleRemoverTarefa(index: number) {
        const novasTarefas = tarefas.filter((_, i) => i !== index);
        setTarefas(novasTarefas);
    }

    return (
        <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
            <h1 className="text-2xl font-bold">Lista de Tarefas</h1>
            <div className="flex flex-col dark:bg-zinc-800 p-5 gap-2 w-1/5 rounded-2xl border border-gray-300">
                <input type="text" className="border border-gray-300 rounded-2xl p-2" value={tarefa} onChange={handleTarefaChange} onKeyDown={handleKeyDown} placeholder="Digite uma tarefa"/>
                <button className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-full" onClick={handleAddTarefa}>Adicionar</button>
            </div>
            <br/>
            <div className="flex flex-col dark:bg-zinc-800 p-5 gap-2 w-1/5 rounded-2xl border border-gray-300">
                <div className="flex flex-row items-center justify-center">
                    <h1 className="text-xl font-bold">Tarefas:</h1>
                </div>
                <ul>
                    {tarefas.map((t, index) => (
                        <div key={index} className="flex flex-row items-center justify-between gap-2 py-1">
                            <div className="flex flex-row items-center gap-2">
                                <input type="checkbox" checked={t.concluida} onChange={() => handleToggleConcluida(index)}/>
                                <li style={{ textDecoration: t.concluida ? 'line-through' : 'none', listStyle: 'none' }}>{t.texto}</li>
                            </div>
                            <button className="bg-red-500 hover:bg-red-600 text-white font-bold py-1 px-2 rounded-full" onClick={() => handleRemoverTarefa(index)}>x</button>
                        </div>
                    ))}
                </ul>
            </div>
        </div>
    );
}
