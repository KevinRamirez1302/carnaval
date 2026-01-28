import { motion } from 'framer-motion';
import { Play, Music, Sparkles, PartyPopper } from 'lucide-react';

export const VideoSection = () => {
    // Puedes cambiar este ID del video de YouTube por el que desees
    const youtubeVideoId = 'Eq0smJRR4lE'; // Cambia esto por tu video ID
    
    // Confetti decorations floating around
    const confettiElements = ['🎊', '🎉', '🎭', '🎪', '🎨', '💃', '🎵', '🎺'];
    
    return (
        <section className="min-h-screen bg-gradient-to-br from-purple-900 via-pink-800 to-orange-700 flex items-center justify-center relative overflow-hidden">
            {/* Animated background elements */}
            <div className="absolute inset-0 overflow-hidden">
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        rotate: [0, 90, 0],
                    }}
                    transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: "linear"
                    }}
                    className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-yellow-500/20 to-pink-500/20 rounded-full blur-3xl"
                />
                <motion.div
                    animate={{
                        scale: [1.2, 1, 1.2],
                        rotate: [90, 0, 90],
                    }}
                    transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: "linear"
                    }}
                    className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-tl from-orange-500/20 to-purple-500/20 rounded-full blur-3xl"
                />
                
                {/* Floating confetti emojis */}
                {confettiElements.map((emoji, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: -100 }}
                        animate={{
                            opacity: [0.4, 0.8, 0.4],
                            y: [0, -30, 0],
                            x: [0, Math.random() * 40 - 20, 0],
                            rotate: [0, 360, 0]
                        }}
                        transition={{
                            duration: 3 + Math.random() * 2,
                            repeat: Infinity,
                            delay: index * 0.3,
                            ease: "easeInOut"
                        }}
                        className="absolute text-4xl"
                        style={{
                            left: `${(index * 12) + 5}%`,
                            top: `${20 + (index % 3) * 20}%`
                        }}
                    >
                        {emoji}
                    </motion.div>
                ))}
            </div>

            <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Title Section - More Dynamic and Cheerful */}
                <motion.div
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-12 relative"
                >
                    {/* Musical notes floating around the badge */}
                    <motion.div
                        animate={{ y: [0, -15, 0], x: [-10, 10, -10] }}
                        transition={{ duration: 3, repeat: Infinity }}
                        className="absolute left-1/2 -translate-x-32 top-0 text-yellow-400 text-3xl"
                    >
                        🎵
                    </motion.div>
                    <motion.div
                        animate={{ y: [0, -20, 0], x: [10, -10, 10] }}
                        transition={{ duration: 2.5, repeat: Infinity }}
                        className="absolute right-1/2 translate-x-32 top-0 text-pink-400 text-3xl"
                    >
                        🎶
                    </motion.div>
                    
                    {/* Vibrant badge with gradient and icons */}
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        whileHover={{ scale: 1.1 }}
                        transition={{ delay: 0.2, duration: 0.6 }}
                        className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 rounded-full mb-8 shadow-2xl border-4 border-white/30"
                    >
                        <motion.div
                            animate={{ rotate: [0, 360] }}
                            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                        >
                            <Sparkles className="w-6 h-6 text-white" />
                        </motion.div>
                        <span className="text-white font-bold text-lg">¡Presentación Especial!</span>
                        <motion.div
                            animate={{ scale: [1, 1.3, 1] }}
                            transition={{ duration: 1, repeat: Infinity }}
                        >
                            <PartyPopper className="w-6 h-6 text-white" />
                        </motion.div>
                    </motion.div>
                    
                    {/* Animated Title with bounce effect */}
                    <motion.h1
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.4, duration: 0.8, type: "spring", bounce: 0.4 }}
                        className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-6 leading-tight drop-shadow-2xl"
                    >
                        <motion.span
                            animate={{ 
                                textShadow: [
                                    "0 0 20px rgba(255,255,255,0.5)",
                                    "0 0 40px rgba(255,200,0,0.8)",
                                    "0 0 20px rgba(255,255,255,0.5)"
                                ]
                            }}
                            transition={{ duration: 2, repeat: Infinity }}
                        >
                            Carnaval de
                        </motion.span>
                        <br />
                        <motion.span 
                            className="bg-gradient-to-r from-yellow-300 via-orange-400 to-pink-500 text-transparent bg-clip-text"
                            animate={{ 
                                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
                            }}
                            transition={{ duration: 3, repeat: Infinity }}
                            style={{ backgroundSize: "200% 200%" }}
                        >
                            Venezuela 🎭
                        </motion.span>
                    </motion.h1>
                    
                    {/* Subtitle with music icon */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6, duration: 0.8 }}
                        className="flex items-center justify-center gap-3 text-xl md:text-2xl text-yellow-200 max-w-3xl mx-auto"
                    >
                        <motion.div
                            animate={{ rotate: [0, 10, -10, 0] }}
                            transition={{ duration: 2, repeat: Infinity }}
                        >
                            <Music className="w-7 h-7" />
                        </motion.div>
                        <p className="font-semibold">
                            Una explosión de <span className="text-yellow-300 font-black">color</span>, 
                            <span className="text-pink-300 font-black"> música</span> y 
                            <span className="text-orange-300 font-black"> tradición</span>
                        </p>
                        <motion.div
                            animate={{ rotate: [0, -10, 10, 0] }}
                            transition={{ duration: 2, repeat: Infinity }}
                        >
                            <Music className="w-7 h-7" />
                        </motion.div>
                    </motion.div>
                </motion.div>

                {/* Video Container - Full width presentation style */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.8, duration: 0.8 }}
                    className="relative"
                >
                    {/* Glowing effect */}
                    <div className="absolute -inset-4 bg-gradient-to-r from-yellow-500 via-red-500 to-pink-500 rounded-3xl opacity-30 blur-2xl animate-pulse"></div>
                    
                    {/* Video wrapper */}
                    <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white/10 backdrop-blur-sm">
                        <div className="relative aspect-video bg-black">
                            <iframe
                                className="w-full h-full"
                                src={`https://www.youtube.com/embed/${youtubeVideoId}?autoplay=0&rel=0&modestbranding=1`}
                                title="Carnaval Venezuela - Presentación"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                allowFullScreen
                            ></iframe>
                        </div>
                    </div>

                    {/* Bottom CTA */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.2, duration: 0.6 }}
                        className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4"
                    >
                        <motion.a
                            href={`https://www.youtube.com/watch?v=${youtubeVideoId}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(0,0,0,0.3)" }}
                            whileTap={{ scale: 0.98 }}
                            className="group px-8 py-4 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white rounded-xl font-bold shadow-2xl transition-all flex items-center gap-3 text-lg"
                        >
                            <Play className="w-6 h-6 group-hover:scale-110 transition-transform" />
                            Ver en YouTube
                        </motion.a>
                        
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.98 }}
                            className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white rounded-xl font-semibold border border-white/20 transition-all text-lg"
                        >
                            Compartir 🎊
                        </motion.button>
                    </motion.div>
                </motion.div>

                {/* Scroll indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5, duration: 1 }}
                    className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
                >
                    <motion.div
                        animate={{ y: [0, 10, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="text-white/50 text-sm"
                    >
                        ↓ Desliza para más
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};
