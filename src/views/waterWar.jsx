import { motion } from 'framer-motion';
import { Droplets, Smile, Heart } from 'lucide-react';

export const WaterWar = () => {
    return (
        <section className="py-20 bg-gradient-to-b from-white via-blue-50/30 to-white relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="grid lg:grid-cols-2 gap-12 items-center"
                >
                    {/* Content Side */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                    >
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-blue-600 flex items-center justify-center shadow-md">
                                <Droplets className="w-6 h-6 text-white" />
                            </div>
                            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900">
                                The Water <span className="text-emerald-600">War</span>
                            </h2>
                        </div>

                        <div className="space-y-6">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.3 }}
                                className="bg-white rounded-2xl p-6 shadow-md border border-gray-100"
                            >
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-lg bg-yellow-100 flex items-center justify-center flex-shrink-0 mt-1">
                                        <Smile className="w-6 h-6 text-yellow-600" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-gray-900 mb-2">Neighborhood Tradition</h3>
                                        <p className="text-gray-600 leading-relaxed">
                                            "It's all about family! But watch out! In local neighborhoods, you'll find 
                                            the 'Water Balloon War.' It's a friendly battle between neighbors that has become a 
                                            staple of our street fun."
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
                                    <div className="w-10 h-10 rounded-lg bg-pink-100 flex items-center justify-center flex-shrink-0 mt-1">
                                        <Heart className="w-6 h-6 text-pink-600" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-gray-900 mb-2">Symbol of Unity and Joy</h3>
                                        <p className="text-gray-600 leading-relaxed">
                                            Carnival is the ultimate symbol of unity and joy. When the whole 
                                            country pauses for parades and music, it's a time of celebration 
                                            just before Lent.
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>

                    {/* Image Side */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                        className="relative group"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500 to-blue-600 rounded-3xl opacity-10 group-hover:opacity-20 transition-opacity duration-300"></div>
                        <img
                            src="/water-war.png"
                            alt="Water War"
                            className="relative rounded-3xl shadow-2xl shadow-gray-300/50 w-full h-auto object-cover border-4 border-white"
                        />
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};
