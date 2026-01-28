import { motion } from 'framer-motion';
import { Crown, Sparkles, Heart } from 'lucide-react';

export const CarnivalQueens = () => {
    return (
        <section className="py-20 bg-gradient-to-b from-white via-pink-50/20 to-white relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12"
                >
                    <div className="inline-flex items-center justify-center gap-2 mb-4 px-4 py-2 bg-amber-100 text-amber-700 rounded-full text-sm font-semibold">
                        <Crown className="w-4 h-4" />
                        <span>Tradition since 1950</span>
                    </div>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                        The Carnival <span className="text-purple-600">Queens</span>
                    </h2>
                    <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
                        "You can't have Carnival without a Queen! Since the 1950s, the coronation 
                        has been the most anticipated moment in cities like Maturín and Mérida."
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Content Side */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="space-y-6"
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 }}
                            className="bg-white rounded-2xl p-6 shadow-md border border-gray-100"
                        >
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center flex-shrink-0 shadow-md">
                                    <Crown className="w-6 h-6 text-white" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">The Ambassador of Joy</h3>
                                    <p className="text-gray-600 leading-relaxed">
                                        "The Queen is the ambassador of our joy. From school pageants 
                                        to grand city floats, she represents the beauty of 
                                        our festivities."
                                    </p>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4 }}
                            className="bg-white rounded-2xl p-6 shadow-md border border-gray-100"
                        >
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-xl bg-pink-100 flex items-center justify-center flex-shrink-0">
                                    <Heart className="w-6 h-6 text-pink-600" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-gray-900 mb-2">A Rooted Tradition</h3>
                                    <p className="text-gray-600 leading-relaxed">
                                        The coronation of the Carnival Queen has become a deep-rooted tradition 
                                        in Venezuela's main cities. Every year, young women from across 
                                        the country compete for the honor of representing the carnival's joy and spirit.
                                    </p>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.5 }}
                            className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-2xl p-6 border border-pink-200"
                        >
                            <p className="text-lg text-gray-800 italic font-medium text-center">
                                "Whether it's water fights, ancestral Calypso or the sparkle of the crowns, 
                                Venezuela celebrates its identity through its people"
                            </p>
                        </motion.div>
                    </motion.div>

                    {/* Image Side */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                        className="relative group"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-pink-600 to-purple-600 rounded-3xl opacity-10 group-hover:opacity-20 transition-opacity duration-300"></div>
                        <img
                            src="/queen.png"
                            alt="Carnival Queen"
                            className="relative rounded-3xl shadow-2xl shadow-gray-300/50 w-full h-auto object-cover border-4 border-white"
                        />
                        
                        {/* Decorative crown badge */}
                        <motion.div
                            whileHover={{ scale: 1.1 }}
                            className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg"
                        >
                            <Crown className="w-8 h-8 text-white" />
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};
