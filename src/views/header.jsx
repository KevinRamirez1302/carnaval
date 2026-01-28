import { motion } from 'framer-motion';
import { Menu, X, Sparkles, Music2, Drum } from 'lucide-react';
import { useState } from 'react';

export const Header = () => {
    const [isOpen, setIsOpen] = useState(false);

    // Floating confetti emojis for decoration
    const confetti = ['🎊', '🎉', '🎭'];

    return (
        <motion.header 
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-gradient-to-r from-purple-600/95 via-pink-600/95 to-orange-500/95 shadow-2xl border-b-4 border-yellow-400/50"
        >
            {/* Floating confetti decorations */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {confetti.map((emoji, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ 
                            opacity: [0.3, 0.7, 0.3],
                            scale: [1, 1.2, 1],
                            rotate: [0, 360, 0],
                            y: [0, -10, 0]
                        }}
                        transition={{
                            duration: 3 + index,
                            repeat: Infinity,
                            delay: index * 0.5,
                            ease: "easeInOut"
                        }}
                        className="absolute text-2xl"
                        style={{
                            left: `${15 + index * 30}%`,
                            top: '50%',
                            transform: 'translateY(-50%)'
                        }}
                    >
                        {emoji}
                    </motion.div>
                ))}
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                <div className="flex justify-between items-center py-3">
                    {/* Logo - More festive */}
                    <motion.div 
                        className="flex items-center gap-3"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        <motion.div 
                            animate={{ rotate: [0, 360] }}
                            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                            className="relative"
                        >
                            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-yellow-400 via-orange-500 to-pink-600 flex items-center justify-center shadow-xl">
                                <Sparkles className="w-6 h-6 text-white" />
                            </div>
                            <motion.div
                                animate={{ scale: [1, 1.3, 1] }}
                                transition={{ duration: 2, repeat: Infinity }}
                                className="absolute -top-1 -right-1 text-lg"
                            >
                                🎭
                            </motion.div>
                        </motion.div>
                        
                        <div>
                            <motion.h1 
                                className="text-xl sm:text-2xl font-black text-white drop-shadow-lg"
                                animate={{ 
                                    textShadow: [
                                        "0 0 10px rgba(255,255,255,0.5)",
                                        "0 0 20px rgba(255,255,255,0.8)",
                                        "0 0 10px rgba(255,255,255,0.5)"
                                    ]
                                }}
                                transition={{ duration: 2, repeat: Infinity }}
                            >
                                Carnaval <span className="text-yellow-300">Venezuela</span>
                            </motion.h1>
                            <p className="text-xs text-yellow-200 font-semibold hidden sm:block">¡Pura alegría y tradición! 🎉</p>
                        </div>
                    </motion.div>

                    {/* Desktop Navigation - Colorful */}
                    <nav className="hidden md:flex gap-2">
                        {[
                            { name: 'Inicio', icon: '🏠', color: 'from-yellow-400 to-orange-500' },
                            { name: 'Tradiciones', icon: '🎭', color: 'from-pink-400 to-red-500' },
                            { name: 'El Callao', icon: '🎪', color: 'from-purple-400 to-pink-500' },
                            { name: 'Reinas', icon: '👑', color: 'from-orange-400 to-yellow-500' },
                            { name: 'Contacto', icon: '💌', color: 'from-red-400 to-pink-500' }
                        ].map((item) => (
                            <motion.a
                                key={item.name}
                                href={`#${item.name.toLowerCase()}`}
                                className="group relative px-4 py-2 rounded-xl text-white font-bold overflow-hidden"
                                whileHover={{ scale: 1.08, y: -2 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                {/* Background gradient on hover */}
                                <motion.div
                                    className={`absolute inset-0 bg-gradient-to-r ${item.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                                    initial={{ opacity: 0 }}
                                />
                                
                                {/* Glass effect background */}
                                <div className="absolute inset-0 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20" />
                                
                                <span className="relative flex items-center gap-2 text-sm">
                                    <span className="text-lg">{item.icon}</span>
                                    {item.name}
                                </span>
                            </motion.a>
                        ))}
                    </nav>

                    {/* Mobile Menu Button - Festive */}
                    <motion.button
                        onClick={() => setIsOpen(!isOpen)}
                        className="md:hidden p-3 rounded-xl bg-white/20 backdrop-blur-md hover:bg-white/30 transition-all border-2 border-white/30"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                    >
                        {isOpen ? 
                            <X className="w-6 h-6 text-white" /> : 
                            <Menu className="w-6 h-6 text-white" />
                        }
                    </motion.button>
                </div>

                {/* Mobile Navigation - Colorful dropdown */}
                {isOpen && (
                    <motion.nav
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden pb-4 space-y-2 border-t-2 border-white/30 pt-4"
                    >
                        {[
                            { name: 'Inicio', icon: '🏠' },
                            { name: 'Tradiciones', icon: '🎭' },
                            { name: 'El Callao', icon: '🎪' },
                            { name: 'Reinas', icon: '👑' },
                            { name: 'Contacto', icon: '💌' }
                        ].map((item, index) => (
                            <motion.a
                                key={item.name}
                                href={`#${item.name.toLowerCase()}`}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="flex items-center gap-3 px-4 py-3 rounded-xl text-white font-bold bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 transition-all"
                                onClick={() => setIsOpen(false)}
                                whileHover={{ scale: 1.02, x: 5 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                <span className="text-2xl">{item.icon}</span>
                                {item.name}
                            </motion.a>
                        ))}
                    </motion.nav>
                )}
            </div>

            {/* Bottom decorative line with animation */}
            <motion.div
                className="h-1 bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600"
                animate={{
                    backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
                }}
                transition={{ duration: 3, repeat: Infinity }}
                style={{ backgroundSize: "200% 200%" }}
            />
        </motion.header>
    );
};