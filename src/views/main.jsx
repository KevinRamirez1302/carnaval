import { motion } from 'framer-motion';
import { PartyPopper, Users, Palette, Music, Sparkles, Heart } from 'lucide-react';

export const Main = () => {
    const features = [
        {
            icon: Users,
            emoji: '👨‍👩‍👧‍👦',
            title: 'Para Toda la Familia',
            description: 'Actividades diseñadas para todas las edades y generaciones',
            color: 'from-pink-500 to-rose-500',
            bgColor: 'bg-pink-50',
            shadowColor: 'shadow-pink-500/30'
        },
        {
            icon: Palette,
            emoji: '🎨',
            title: 'Creatividad Sin Límites',
            description: 'Talleres de disfraces y expresión artística única',
            color: 'from-purple-500 to-violet-500',
            bgColor: 'bg-purple-50',
            shadowColor: 'shadow-purple-500/30'
        },
        {
            icon: Music,
            emoji: '🎵',
            title: 'Música en Vivo',
            description: 'Ritmos caribeños y tradición afrovenezolana',
            color: 'from-orange-500 to-yellow-500',
            bgColor: 'bg-orange-50',
            shadowColor: 'shadow-orange-500/30'
        },
        {
            icon: PartyPopper,
            emoji: '🎊',
            title: 'Diversión Garantizada',
            description: 'Desfiles, espectáculos y concursos culturales',
            color: 'from-emerald-500 to-teal-500',
            bgColor: 'bg-emerald-50',
            shadowColor: 'shadow-emerald-500/30'
        }
    ];

    // Floating confetti elements
    const confettiEmojis = ['🎊', '🎉', '🎭', '🎪', '🎨', '💃', '🎺', '🥁', '👑', '🌟'];

    return (
        <main className="relative min-h-screen pt-32 pb-20 bg-gradient-to-br from-purple-100 via-pink-50 to-orange-100 overflow-hidden">
            {/* Animated background blobs */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        rotate: [0, 180, 0],
                    }}
                    transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                    className="absolute -top-1/4 -left-1/4 w-1/2 h-1/2 bg-gradient-to-br from-purple-300/30 to-pink-300/30 rounded-full blur-3xl"
                />
                <motion.div
                    animate={{
                        scale: [1.2, 1, 1.2],
                        rotate: [180, 0, 180],
                    }}
                    transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                    className="absolute -bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-gradient-to-tl from-orange-300/30 to-yellow-300/30 rounded-full blur-3xl"
                />

                {/* Floating confetti emojis across the screen */}
                {confettiEmojis.map((emoji, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: -50 }}
                        animate={{
                            opacity: [0.2, 0.6, 0.2],
                            y: [0, -40, 0],
                            x: [0, Math.random() * 60 - 30, 0],
                            rotate: [0, 360, 720],
                            scale: [1, 1.3, 1]
                        }}
                        transition={{
                            duration: 4 + Math.random() * 3,
                            repeat: Infinity,
                            delay: index * 0.4,
                            ease: "easeInOut"
                        }}
                        className="absolute text-4xl md:text-5xl"
                        style={{
                            left: `${(index * 10) + 5}%`,
                            top: `${15 + (index % 4) * 20}%`
                        }}
                    >
                        {emoji}
                    </motion.div>
                ))}
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Hero Content - More Dynamic */}
                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
                    className="text-center mb-20 max-w-4xl mx-auto"
                >
                    {/* Festive Badge */}
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="inline-block mb-6 relative"
                    >
                        <motion.div
                            animate={{ rotate: [0, 360] }}
                            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                            className="absolute -inset-2 bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 rounded-full blur opacity-50"
                        />
                        <div className="relative px-6 py-3 bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 text-white rounded-full text-base font-bold shadow-2xl border-2 border-white/50 flex items-center gap-2">
                            <motion.div
                                animate={{ rotate: [0, 360] }}
                                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                            >
                                <Sparkles className="w-5 h-5" />
                            </motion.div>
                            ✨ Celebra la Tradición Venezolana ✨
                            <motion.div
                                animate={{ scale: [1, 1.3, 1] }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                            >
                                🎭
                            </motion.div>
                        </div>
                    </motion.div>
                    
                    {/* Main Title - Bigger and Bolder */}
                    <motion.h2 
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.4, duration: 0.8, type: "spring" }}
                        className="text-5xl sm:text-6xl lg:text-7xl font-black text-gray-900 mb-8 leading-tight"
                    >
                        <motion.span
                            animate={{
                                textShadow: [
                                    "0 0 20px rgba(168, 85, 247, 0.4)",
                                    "0 0 40px rgba(236, 72, 153, 0.6)",
                                    "0 0 20px rgba(168, 85, 247, 0.4)"
                                ]
                            }}
                            transition={{ duration: 3, repeat: Infinity }}
                        >
                            Familia, Creatividad y{' '}
                        </motion.span>
                        <br className="hidden sm:block" />
                        <motion.span 
                            className="bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 bg-clip-text text-transparent"
                            animate={{
                                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
                            }}
                            transition={{ duration: 5, repeat: Infinity }}
                            style={{ backgroundSize: "200% 200%" }}
                        >
                            ¡Alegría Total! 🎉
                        </motion.span>
                    </motion.h2>
                    
                    <motion.p 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6, duration: 0.8 }}
                        className="text-xl md:text-2xl text-gray-700 leading-relaxed font-medium"
                    >
                        Descubre la magia del carnaval venezolano, donde la tradición ancestral{' '}
                        <span className="text-pink-600 font-bold">se encuentra</span> con la alegría de nuestro pueblo 💖
                    </motion.p>
                </motion.div>

                {/* Features Grid - More Colorful */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
                    {features.map((feature, index) => {
                        const Icon = feature.icon;
                        return (
                            <motion.div
                                key={feature.title}
                                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                transition={{ 
                                    delay: 0.8 + (0.15 * index), 
                                    duration: 0.6,
                                    type: "spring",
                                    bounce: 0.3
                                }}
                                whileHover={{ 
                                    y: -12, 
                                    scale: 1.05,
                                    transition: { duration: 0.2 } 
                                }}
                                className="group relative"
                            >
                                {/* Glowing effect on hover */}
                                <motion.div
                                    className={`absolute -inset-1 bg-gradient-to-r ${feature.color} rounded-3xl blur opacity-0 group-hover:opacity-50 transition-opacity duration-300`}
                                />
                                
                                <div className="relative bg-white/80 backdrop-blur-xl rounded-3xl p-8 shadow-xl hover:shadow-2xl border-2 border-white/50 transition-all duration-300 h-full">
                                    {/* Icon with emoji */}
                                    <div className="relative mb-6">
                                        <motion.div 
                                            className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center shadow-lg ${feature.shadowColor} group-hover:shadow-2xl transition-shadow duration-300`}
                                            whileHover={{ rotate: 360 }}
                                            transition={{ duration: 0.6 }}
                                        >
                                            <Icon className="w-8 h-8 text-white" />
                                        </motion.div>
                                        <motion.div
                                            animate={{ 
                                                y: [0, -8, 0],
                                                rotate: [0, 10, -10, 0]
                                            }}
                                            transition={{ duration: 2, repeat: Infinity }}
                                            className="absolute -top-2 -right-2 text-3xl"
                                        >
                                            {feature.emoji}
                                        </motion.div>
                                    </div>
                                    
                                    <h3 className="text-xl font-black text-gray-900 mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-pink-600 group-hover:to-purple-600 transition-all duration-300">
                                        {feature.title}
                                    </h3>
                                    <p className="text-gray-600 text-base leading-relaxed font-medium">
                                        {feature.description}
                                    </p>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

                {/* CTA Section - More Festive */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1.4, duration: 0.6 }}
                    className="text-center"
                >
                    <motion.button
                        whileHover={{ scale: 1.08, boxShadow: "0 20px 60px rgba(236, 72, 153, 0.4)" }}
                        whileTap={{ scale: 0.95 }}
                        className="group relative px-10 py-5 bg-gradient-to-r from-pink-600 via-purple-600 to-orange-600 text-white font-black rounded-2xl text-xl shadow-2xl overflow-hidden"
                    >
                        <motion.div
                            animate={{
                                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
                            }}
                            transition={{ duration: 3, repeat: Infinity }}
                            className="absolute inset-0 bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                            style={{ backgroundSize: "200% 200%" }}
                        />
                        <span className="relative flex items-center gap-3">
                            <motion.span
                                animate={{ rotate: [0, 360] }}
                                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                            >
                                🎭
                            </motion.span>
                            ¡Explora Nuestras Tradiciones!
                            <motion.span
                                animate={{ scale: [1, 1.3, 1] }}
                                transition={{ duration: 1, repeat: Infinity }}
                            >
                                🎉
                            </motion.span>
                        </span>
                    </motion.button>

                    {/* Additional festive text */}
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.6, duration: 0.8 }}
                        className="mt-6 text-gray-600 font-semibold flex items-center justify-center gap-2"
                    >
                        <Heart className="w-5 h-5 text-pink-500" />
                        Vive la experiencia del carnaval más colorido de Venezuela
                        <Heart className="w-5 h-5 text-pink-500" />
                    </motion.p>
                </motion.div>
            </div>
        </main>
    );
};