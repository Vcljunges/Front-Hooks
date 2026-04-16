'use client'
import { useState } from "react";
import { photosList } from "../data/photosList";

export default function Galeria() {
    const [photo, setPhoto] = useState(photosList);
    const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);

    function handlePhotoClick(url: string) {
        setSelectedPhoto(url);
    }

    function handleClose() {
        setSelectedPhoto(null);
    }

    return (
        <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
            <div className="flex flex-col items-center justify-center m-5">
                <h1 className="text-9xl font-bold">Galeria de Fotos</h1>
            </div>
            <div className="grid grid-cols-3 gap-2">
                {photosList.map((photo) => (
                    <img src={`/fotos/${photo.url}`} alt={photo.url} key={`/fotos/${photo.id}`} className="w-70 h-70 object-cover hover:scale-105 transition-transform duration-300 cursor-pointer rounded-lg" onClick={() => handlePhotoClick(`/fotos/${photo.url}`)} />
                ))}
            </div>

            {selectedPhoto && (
                <div
                    className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
                    onClick={handleClose}
                >
                    <button
                        className="absolute top-6 right-6 text-white text-4xl font-bold cursor-pointer hover:text-red-400 transition-colors duration-200"
                        onClick={handleClose}
                    >
                        ✕
                    </button>
                    <img
                        src={selectedPhoto}
                        alt="Foto em tela cheia"
                        className="max-w-[90vw] max-h-[90vh] object-contain rounded-lg shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    />
                </div>
            )}
        </div>
    );
}

