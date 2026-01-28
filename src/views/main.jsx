import { motion } from 'framer-motion';
import { PartyPopper, Users, Palette, Music, Sparkles, Heart } from 'lucide-react';

export const Main = () => {
    const features = [
        {
            icon: Users,
            emoji: '👨‍👩‍👧‍👦',
            title: 'For the Whole Family',
            description: 'Activities designed for all ages and generations',
            color: 'from-pink-500 to-rose-500',
            shadowColor: 'shadow-pink-500/30'
        },
        {
            icon: Palette,
            emoji: '🎨',
            title: 'Unlimited Creativity',
            description: 'Costume workshops and unique artistic expression',
            color: 'from-purple-500 to-violet-500',
            shadowColor: 'shadow-purple-500/30'
        },
        {
            icon: Music,
            emoji: '🎵',
            title: 'Live Music',
            description: 'Caribbean rhythms and Afro-Venezuelan tradition',
            color: 'from-orange-500 to-yellow-500',
            shadowColor: 'shadow-orange-500/30'
        },
        {
            icon: PartyPopper,
            emoji: '🎊',
            title: 'Guaranteed Fun',
            description: 'Parades, shows and cultural contests',
            color: 'from-emerald-500 to-teal-500',
            shadowColor: 'shadow-emerald-500/30'
        }
    ];

    // Reduced confetti for better performance
    const confettiEmojis = ['🎊', '🎉', '🎭', '🎪', '🎨'];

    return (
        <main className="relative min-h-screen pt-32 pb-20 bg-gradient-to-br from-purple-100 via-pink-50 to-orange-100 overflow-hidden">
            {/* Simplified animated background */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <motion.div
                    animate={{ scale: [1, 1.2, 1], rotate: [0, 180, 0] }}
                    transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                    className="absolute -top-1/4 -left-1/4 w-1/2 h-1/2 bg-gradient-to-br from-purple-300/30 to-pink-300/30 rounded-full blur-3xl"
                />
                <motion.div
                    animate={{ scale: [1.2, 1, 1.2], rotate: [180, 0, 180] }}
                    transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                    className="absolute -bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-gradient-to-tl from-orange-300/30 to-yellow-300/30 rounded-full blur-3xl"
                />

                {/* Optimized floating confetti */}
                {confettiEmojis.map((emoji, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0 }}
                        animate={{
                            opacity: [0.3, 0.6, 0.3],
                            y: [0, -30, 0],
                            rotate: [0, 180, 360],
                        }}
                        transition={{
                            duration: 5 + index,
                            repeat: Infinity,
                            delay: index * 0.5,
                            ease: "easeInOut"
                        }}
                        className="absolute text-4xl"
                        style={{
                            left: `${(index * 18) + 10}%`,
                            top: `${20 + (index % 3) * 25}%`
                        }}
                    >
                        {emoji}
                    </motion.div>
                ))}
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Hero Content */}
                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-20 max-w-4xl mx-auto"
                >
                    {/* Festive Badge */}
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="inline-block mb-6"
                    >
                        <div className="px-6 py-3 bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 text-white rounded-full text-base font-bold shadow-2xl border-2 border-white/50 flex items-center gap-2">
                            <Sparkles className="w-5 h-5" />
                            ✨ Celebrate Venezuelan Tradition ✨
                            <span>🎭</span>
                        </div>
                    </motion.div>
                    
                    {/* Main Title */}
                    <motion.h2 
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.4, duration: 0.8 }}
                        className="text-5xl sm:text-6xl lg:text-7xl font-black text-gray-900 mb-8 leading-tight"
                    >
                        Family, Creativity and{' '}
                        <br className="hidden sm:block" />
                        <span className="bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 bg-clip-text text-transparent">
                            Pure Joy! 🎉
                        </span>
                    </motion.h2>
                    
                    <motion.p 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6, duration: 0.8 }}
                        className="text-xl md:text-2xl text-gray-700 leading-relaxed font-medium"
                    >
                        Discover the magic of Venezuelan carnival, where ancestral tradition{' '}
                        <span className="text-pink-600 font-bold">meets</span> the joy of our people 💖
                    </motion.p>
                </motion.div>

                {/* Features Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
                    {features.map((feature, index) => {
                        const Icon = feature.icon;
                        return (
                            <motion.div
                                key={feature.title}
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.8 + (0.15 * index), duration: 0.6 }}
                                whileHover={{ y: -12, scale: 1.05 }}
                                className="group relative"
                            >
                                {/* Glowing effect on hover */}
                                <div className={`absolute -inset-1 bg-gradient-to-r ${feature.color} rounded-3xl blur opacity-0 group-hover:opacity-50 transition-opacity duration-300`} />
                                
                                <div className="relative bg-white/80 backdrop-blur-xl rounded-3xl p-8 shadow-xl hover:shadow-2xl border-2 border-white/50 transition-all duration-300 h-full">
                                    {/* Icon with emoji */}
                                    <div className="relative mb-6">
                                        <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center shadow-lg ${feature.shadowColor} group-hover:shadow-2xl transition-shadow duration-300`}>
                                            <Icon className="w-8 h-8 text-white" />
                                        </div>
                                        <motion.div
                                            animate={{ y: [0, -8, 0] }}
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

                {/* CTA Section */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1.4, duration: 0.6 }}
                    className="text-center"
                >
                    <motion.button
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-10 py-5 bg-gradient-to-r from-pink-600 via-purple-600 to-orange-600 text-white font-black rounded-2xl text-xl shadow-2xl hover:shadow-pink-500/50 transition-shadow duration-300"
                    >
                        🎭 Explore Our Traditions! 🎉
                    </motion.button>

                    {/* Additional text */}
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.6, duration: 0.8 }}
                        className="mt-6 text-gray-600 font-semibold flex items-center justify-center gap-2"
                    >
                        <Heart className="w-5 h-5 text-pink-500" />
                        Experience Venezuela's most colorful carnival
                        <Heart className="w-5 h-5 text-pink-500" />
                    </motion.p>
                </motion.div>
            </div>
        </main>
    );
};