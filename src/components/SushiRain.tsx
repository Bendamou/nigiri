import { useState } from 'react';
import './SushiRain.css';

// 1. Importez vos deux images de sushi
import sushiImage1 from '../assets/images/sushi3.png';
import sushiImage2 from '../assets/images/sushi2.png';

interface SushiDrop {
    id: number;
    left: string;
    animationDuration: string;
    animationDelay: string;
    size: string;
    imageSrc: string; // Nouvelle propriété pour définir l'image spécifique
}

export default function SushiRain() {

    const [drops] = useState<SushiDrop[]>(() => {
        // 2. On place nos images dans un tableau pour pouvoir piocher dedans
        const availableImages = [sushiImage1, sushiImage2];

        return Array.from({ length: 4 }).map((_, i) => {
            // 3. On choisit une image au hasard (0 ou 1)
            const randomImage = availableImages[Math.floor(Math.random() * availableImages.length)];

            return {
                id: i,
                left: `${Math.random() * 100}vw`,
                animationDuration: `${Math.random() * 4 + 4}s`,
                animationDelay: `${Math.random() * 5}s`,
                size: `${Math.random() * 20 + 25}px`,
                imageSrc: randomImage // On assigne l'image choisie à cet élément
            };
        });
    });

    return (
        <div className="sushi-rain-container pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
            {drops.map(drop => (
                <img
                    key={drop.id}
                    src={drop.imageSrc} // 4. On utilise l'image stockée pour ce sushi
                    alt=""
                    className="sushi-drop"
                    style={{
                        left: drop.left,
                        animationDuration: drop.animationDuration,
                        animationDelay: drop.animationDelay,
                        width: drop.size,
                        height: drop.size
                    }}
                    aria-hidden="true"
                />
            ))}
        </div>
    );
}