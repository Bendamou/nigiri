import { useState } from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

import ClientView from '../../components/ClientView';
import { useMenu } from '../../hooks/useMenu';

import heroPoster from '../../assets/images/poster.jpg';
import SushiRain from '../../components/SushiRain';
import { useTranslation } from "react-i18next";

interface HomePageProps {
    isDark: boolean;
    toggleTheme: () => void;
}

export default function HomePage({ isDark, toggleTheme }: HomePageProps) {
    const { t } = useTranslation();
    const { dishes, categories, loading } = useMenu();

    // 1. Détection du type d'écran (Mobile ou PC)
    const isMobile = typeof window !== 'undefined' ? window.innerWidth < 768 : false;

    // 2. État pour contrôler l'affichage (On vérifie si la vidéo a déjà été vue)
    const [showSplash, setShowSplash] = useState(() => {
        if (typeof window !== 'undefined') {
            const hasSeenSplash = sessionStorage.getItem('hasSeenSplash');
            // Si l'intro a déjà été vue dans cette session, on ne l'affiche plus
            if (hasSeenSplash === 'true') {
                return true;
            }
            // Sinon, on l'affiche (que ce soit sur mobile ou PC)
            return true;
        }
        return false;
    });

    // 3. Fonction pour fermer l'intro définitivement pour cette session
    const handleCloseSplash = () => {
        sessionStorage.setItem('hasSeenSplash', 'true');
        setShowSplash(false);
    };

    return (
        <>
            {/* === SPLASH SCREEN === */}
            {showSplash && (
                <div className="fixed inset-0 z-[9999] bg-black flex items-center justify-center overflow-hidden">

                    {/* === VIDÉO DYNAMIQUE === */}
                    <video
                        autoPlay
                        muted
                        playsInline
                        onEnded={handleCloseSplash}
                        /* Utilisation de object-cover pour un vrai "Full Width" sur mobile et PC */
                        className="w-full h-full  object-cover relative z-10"
                    >
                        {/* 💡 C'est ici que la magie opère : on choisit le fichier selon l'écran */}
                        <source
                            src={isMobile ? "/videos/splach_mobile.mp4" : "/videos/splach.mp4"}
                            type="video/mp4"
                        />
                    </video>

                    {/* === BOUTON === */}
                    <button
                        onClick={handleCloseSplash}
                        className="absolute bottom-10 right-10 text-white/50 hover:text-white tracking-[0.2em] uppercase text-xs transition-colors z-20"
                    >
                        Passer l'intro
                    </button>
                </div>
            )}

            {/* === SITE PRINCIPAL === */}
            <div className={`min-h-screen flex flex-col transition-opacity duration-1000 ${showSplash ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
                <SushiRain />
                <Navbar isDark={isDark} toggleTheme={toggleTheme} />
                <main className="flex-grow pt-18 fade-in block">

                    {/* === Hero Section === */}
                    <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
                        {/* === FOND VIDÉO === */}
                        <div className="absolute inset-0 z-0 bg-black">
                            <video
                                autoPlay loop muted playsInline preload="auto" poster={heroPoster}
                                /* L'ajout de sfy-slow-zoom crée un effet de mouvement luxueux */
                                className="w-full h-full object-cover sfy-slow-zoom opacity-70"
                            >
                                <source src="/videos/nigiri.webm" type="video/webm" />
                                <source src="/videos/nigiri.mp4" type="video/mp4" />
                            </video>

                            {/* Dégradé assombri en haut pour le contraste, et fondu vers la couleur du site en bas */}
                            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-light dark:to-dark"></div>
                        </div>

                        {/* === CONTENU CENTRAL === */}
                        <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-4xl mx-auto mt-12">

                            {/* Ligne + Sur-titre */}
                            <div className="flex items-center gap-4 mb-6 opacity-90">
                                <span className="w-12 h-[1px] bg-[#ef805a]"></span>
                                <p className="font-sans text-[#ef805a] text-xs md:text-sm uppercase tracking-[0.4em] font-medium">
                                    {t('art_japonais')}
                                </p>
                                <span className="w-12 h-[1px] bg-[#ef805a]"></span>
                            </div>

                            {/* Titre Principal avec la nouvelle police Luxe */}
                            <h1 className="sfy-hero-title text-6xl md:text-7xl lg:text-8xl text-white mb-6 drop-shadow-xl whitespace-pre-line">
                                {t('essence_gout')}
                            </h1>

                            {/* Description */}
                            <p className="max-w-xl mx-auto text-gray-200 font-light mb-10 text-md md:text-lg tracking-wide opacity-90">
                                {t('desc_hero')}
                            </p>

                            {/* Bouton Haut de Gamme (Effet de remplissage au survol) */}
                            <a href="#menu-section" className="group relative px-8 py-4 overflow-hidden border border-[#ef805a]/50 bg-transparent text-[#ef805a] uppercase tracking-[0.2em] text-xs transition-all duration-300 hover:border-[#ef805a]">
                                <span className="absolute inset-0 bg-[#ef805a] translate-y-[100%] group-hover:translate-y-0 transition-transform duration-500 ease-in-out"></span>
                                <span className="relative z-10 group-hover:text-black transition-colors duration-500 font-medium">
                {t('discover')}
            </span>
                            </a>
                        </div>

                        {/* === INDICATEUR DE SCROLL (Optionnel mais très élégant) === */}
                        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce opacity-70">
                            <span className="dark:text-white text-black text-[9px] uppercase tracking-[0.3em] mb-2">Scroll</span>
                            <div className="w-[1px] h-8 bg-gradient-to-b from-white to-transparent"></div>
                        </div>
                    </section>

                    {loading ? (
                        <div
                            className="flex-grow flex items-center justify-center min-h-[60vh]"
                            role="status"
                            aria-label="Chargement du menu"
                        >
                            <div className="w-10 h-10 border-4 border-gold border-t-transparent rounded-full animate-spin"></div>
                        </div>
                    ) : (
                        <ClientView dishes={dishes} categories={categories} />
                    )}

                </main>

                <Footer/>
            </div>
        </>
    );
}