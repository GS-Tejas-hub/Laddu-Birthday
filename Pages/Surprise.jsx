import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Home } from 'lucide-react';
import { giftData } from '../Components/data/giftData';
import GiftBox3D from '../Components/gift/GiftBox3D';
import Constellation from '../Components/effects/Constellation';
import ProgressTracker, { trackPageVisit } from '../Components/navigation/ProgressTracker';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '../utils';

export default function Surprise() {
    const navigate = useNavigate();
    const [config, setConfig] = useState(null);
    const [boxOpened, setBoxOpened] = useState(false);
    const [showContent, setShowContent] = useState(false);

    useEffect(() => {
        setConfig(giftData.config);
        trackPageVisit('Surprise');
    }, []);

    const handleBoxOpen = () => {
        setBoxOpened(true);
        setTimeout(() => {
            setShowContent(true);
        }, 500); // Faster transition - constellation clickable sooner
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-purple-950 via-pink-950 to-rose-950 relative overflow-hidden">
            <ProgressTracker currentPage="Surprise" />

            <div className="relative z-10 min-h-screen flex items-center justify-center px-6 py-20">
                <AnimatePresence mode="wait">
                    {!boxOpened ? (
                        <motion.div
                            key="box"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="text-center"
                        >
                            <h2 className="text-3xl md:text-4xl font-serif text-white text-center mb-12">
                                Your Final Surprise Awaits
                            </h2>
                            <GiftBox3D onOpen={handleBoxOpen} />
                        </motion.div>
                    ) : showContent ? (
                        <motion.div
                            key="content"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="max-w-2xl w-full"
                        >
                            {/* Main Birthday Card */}
                            <div className="bg-purple-800/40 backdrop-blur-lg rounded-3xl shadow-2xl p-8 md:p-12 mb-8 border border-purple-600/30">
                                {/* Heart Icon */}
                                <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ delay: 0.2, type: "spring" }}
                                    className="flex justify-center mb-6"
                                >
                                    <Heart className="w-16 h-16 text-pink-400 fill-pink-400" />
                                </motion.div>

                                {/* Happy Birthday Title */}
                                <motion.h1
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.4 }}
                                    className="text-4xl md:text-5xl font-serif text-white text-center mb-4"
                                >
                                    Happy Birthday! 🎉
                                </motion.h1>

                                {/* Subtitle with name */}
                                <motion.p
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.6 }}
                                    className="text-xl text-white text-center mb-8"
                                >
                                    Happy Birthday, {config?.recipient_name || "Beautiful Soul"}! 🎊
                                </motion.p>

                                {/* Birthday Message */}
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.8 }}
                                    className="text-center mb-6"
                                >
                                    <p className="text-white text-lg leading-relaxed whitespace-pre-wrap">
                                        {config?.final_message || "You deserve all the happiness in the world. May this year bring you endless joy, beautiful memories, and all your dreams coming true. Thank you for being the amazing person you are."}
                                    </p>
                                </motion.div>

                                {/* With all my love */}
                                <motion.p
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 1 }}
                                    className="text-white text-center text-lg"
                                >
                                    Thank you for being the amazing person you are and coming into my life and making my life better ❤️
                                </motion.p>
                            </div>

                            {/* Constellation Section - No delay for instant clickability */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5 }}
                                className="bg-purple-800/40 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-purple-600/30 mb-8"
                            >
                                <h2 className="text-3xl md:text-4xl font-serif text-white text-center mb-3">
                                    Your Unique Constellation
                                </h2>
                                <p className="text-pink-200 text-center text-lg mb-4">
                                    Created from your birthday: December 15, 2002
                                </p>
                                <p className="text-purple-200 text-center mb-6 text-sm">
                                    Click on the stars to reveal special messages ✨
                                </p>

                                {/* Constellation Canvas */}
                                <div className="h-80 relative rounded-2xl bg-purple-900/40 backdrop-blur-sm overflow-hidden border border-purple-600/20">
                                    <Constellation birthday={config?.birthday || "2002-12-15"} />
                                </div>
                            </motion.div>

                            {/* Special Video Section */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.2 }}
                                className="bg-purple-800/40 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-purple-600/30 mb-8"
                            >
                                <h2 className="text-2xl md:text-3xl font-serif text-white text-center mb-4">
                                    A Special Song For You 🎵
                                </h2>
                                <div className="relative w-full aspect-video rounded-2xl overflow-hidden border border-purple-600/20">
                                    <iframe
                                        className="w-full h-full"
                                        src="https://www.youtube.com/embed/lnxgYOAZfuA?start=19&autoplay=1&loop=1&playlist=lnxgYOAZfuA"
                                        title="Special Birthday Song"
                                        frameBorder="0"
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                        referrerPolicy="strict-origin-when-cross-origin"
                                        allowFullScreen
                                    />
                                </div>
                                <p className="text-purple-200 text-center mt-4 text-sm">
                                    ee song nee fav ani naaku ela telisindo cheppuko choodhamm!! 💜
                                </p>
                            </motion.div>

                            {/* Birthday Message Video Section */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.3 }}
                                className="bg-purple-800/40 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-purple-600/30 mb-8"
                            >
                                <h2 className="text-2xl md:text-3xl font-serif text-white text-center mb-4">
                                    A Special Message For You 🎬
                                </h2>
                                <div className="relative w-full max-w-md mx-auto rounded-2xl overflow-hidden border border-purple-600/20" style={{ aspectRatio: '9/16' }}>
                                    <video
                                        className="w-full h-full object-contain bg-black"
                                        controls
                                        loop
                                        playsInline
                                    >
                                        <source src="/video/birthday-compressed.mp4" type="video/mp4" />
                                        Your browser does not support the video tag.
                                    </video>
                                </div>
                            </motion.div>

                            {/* Apology Message Section */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.4 }}
                                className="bg-rose-800/40 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-rose-600/30 mb-8"
                            >
                                <p className="text-rose-100 text-center text-lg leading-relaxed">
                                    Suriya exact voice clone cheyyaleka poya I faced too many difficulties... sorry for ruining ur moment with other's voice... 😔
                                </p>
                            </motion.div>

                            {/* ChatGPT Conversation Section */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.5 }}
                                className="bg-purple-800/40 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-purple-600/30 mb-8"
                            >
                                <p className="text-yellow-200 text-center text-xl mb-6">
                                    Arey veedu edo kaadhal geedhal antunnadu naaku telidu ra rei 😂😂😂
                                </p>

                                <div className="bg-purple-900/50 rounded-2xl p-6 border border-purple-500/20">
                                    <h3 className="text-pink-300 font-semibold mb-4 text-center">
                                        📝 Nenu oka English script ChatGPT ki iicha
                                    </h3>
                                    <p className="text-gray-200 text-sm leading-relaxed italic">
                                        "This is what I wanted Suriya to say:
                                        <br /><br />
                                        Hello Ladduuu.... Happy Birthday... how r u ? Doing good ? I'm doing great, I always loved ur positive energy.... Let god bless you, Live happily... Please don't hurt Tejas he's such a good person... He always shower so much love and care for U... U told him you'll bring him to my retro movie later... u didn't take him only, He felt bad, but I was happy to see you, You came with your family, for my next movie please bring Tejas along with you... I'll be excited to see u watching my movie in Theatre.... Don't leave him alone... take a good care of him and take him along with you to whatever new place you go... Poor soul he feels happy, u r his happiness... Thank you so much for supporting me and Loving me I feel good as a succ... once again Happy Birthday Laddu... Tejas is a good boy don't forget that"
                                    </p>
                                </div>
                            </motion.div>

                            {/* Tamil Translation Section */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.6 }}
                                className="bg-gradient-to-br from-purple-800/40 to-pink-800/40 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-purple-600/30 mb-8"
                            >
                                <h3 className="text-pink-300 font-semibold mb-4 text-center text-xl">
                                    🤖 This is what ChatGPT translated
                                </h3>
                                <p className="text-purple-200 text-center text-sm mb-4">
                                    Aww, that's sweet 🥹
                                </p>

                                <div className="bg-purple-900/50 rounded-2xl p-6 border border-purple-500/20">
                                    <p className="text-yellow-100 text-base leading-relaxed whitespace-pre-wrap">
                                        "ஹலோ லட்டுuu… பிறந்தநாள் வாழ்த்துகள் 🎉
                                        எப்படி இருக்க? எல்லாம் நல்லா இருக்கா?
                                        நான் ரொம்ப நல்லா இருக்கேன். உன்னோட positive energy-யை நான் எப்போதுமே விரும்புவேன்.

                                        கடவுள் உன்னை ஆசீர்வதிக்கட்டும். சந்தோஷமா வாழு 🤍
                                        ஒரு சின்ன விஷயம்… தயவுசெய்து தேஜஸை கஷ்டப்படுத்தாதே. அவன் ரொம்ப நல்ல பையன்.
                                        அவன் உன்னை மனசார காதலிக்கிறான், ரொம்ப கவனமா பார்த்துக்குறான்.

                                        நீ அவனை என் ரெட்ரோ படம் பார்க்க கூட்டிட்டு வருவேன்னு சொன்னே… ஆனா கூட்டிட்டு வரல.
                                        அவன் கொஞ்சம் வருத்தப்பட்டான். ஆனாலும் நீ உன் குடும்பத்தோட வந்ததைப் பார்த்து எனக்கு சந்தோஷமா இருந்தது.

                                        அடுத்த படம் பார்க்க வரும்போது தேஜஸையும் கூட்டிட்டு வா.
                                        நீ theatre-ல என் படம் பார்க்கறதைப் பார்க்க நான் ரொம்ப excited-ஆ இருப்பேன் 😄

                                        அவனை தனியாக விடாதே. அவனை நல்லா கவனிச்சுக்கோ.
                                        நீ எங்கெங்க போனாலும் அவனை கூடவே கூட்டிட்டு போ.
                                        பாவம்… அவன் சந்தோஷமா இருக்குறதே நீ தான். நீ அவனோட happiness.

                                        என்னை support பண்ணி, என்மேல் அன்பு காட்டினதுக்கு ரொம்ப நன்றி 🤍
                                        மீண்டும் ஒருமுறை… Happy Birthday லட்டு 🎂
                                        தேஜஸ் ரொம்ப நல்ல பையன் – அதை மறக்காதே."
                                    </p>
                                </div>
                            </motion.div>

                            {/* Back to Beginning Button */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.7 }}
                                className="text-center"
                            >
                                <button
                                    onClick={() => navigate(createPageUrl('Landing'))}
                                    className="inline-flex items-center gap-2 px-8 py-4 bg-purple-700/50 backdrop-blur-sm text-white rounded-full hover:bg-purple-600/50 transition-all duration-300 border border-purple-500/30"
                                >
                                    <Home className="w-5 h-5" />
                                    Back to Beginning
                                </button>
                            </motion.div>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="burst"
                            initial={{ scale: 0 }}
                            animate={{ scale: 2, opacity: 0 }}
                            className="w-32 h-32 rounded-full bg-gradient-to-r from-yellow-300 to-pink-300"
                        />
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}