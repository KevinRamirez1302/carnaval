import { motion } from 'framer-motion';
import { MapPin, Calendar, Award, Star, Music } from 'lucide-react';

export const CallaoWorldSite = () => {
    const highlights = [
        { icon: Calendar, text: 'February - March', bg: 'bg-blue-50', color: 'text-blue-600' },
        { icon: MapPin, text: 'El Callao, Bolívar', bg: 'bg-green-50', color: 'text-green-600' },
        { icon: Award, text: 'UNESCO Heritage', bg: 'bg-amber-50', color: 'text-amber-600' },
        { icon: Music, text: 'Traditional Calypso', bg: 'bg-purple-50', color: 'text-purple-600' }
    ];

    return (
        <section className="py-20 bg-gradient-to-b from-white via-amber-50/20 to-white relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    {/* Title */}
                    <div className="text-center mb-12">
                        <div className="inline-block mb-4 px-4 py-2 bg-amber-100 text-amber-700 rounded-full text-sm font-semibold">
                            🌍 UNESCO World Heritage
                        </div>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                            Carnival of <span className="text-amber-500">El Callao</span>
                        </h2>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            Declared Intangible Cultural Heritage of Humanity by UNESCO
                        </p>
                    </div>

                    {/* Content Grid */}
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        {/* Image Side */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="relative group"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-orange-500 to-red-600 rounded-3xl opacity-10 group-hover:opacity-20 transition-opacity duration-300"></div>
                            <img
                                src="/callao.png"
                                alt="Carnival of El Callao"
                                className="relative rounded-3xl shadow-2xl shadow-gray-300/50 w-full h-auto object-cover border-4 border-white"
                            />
                        </motion.div>

                        {/* Text Side */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 }}
                            className="space-y-6"
                        >
                            <div className="space-y-4">
                                <p className="text-lg text-gray-600 leading-relaxed">
                                    "If we travel south, we find the soul of our tradition: The Carnival of 
                                    El Callao, declared a UNESCO World Heritage site."
                                </p>

                                <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100">
                                    <h3 className="text-xl font-bold text-gray-900 mb-3">The Cultural Icons</h3>
                                    <p className="text-gray-600 leading-relaxed mb-3">
                                        "This isn't just a party; it's history. We dance to Calypso and 
                                        honor characters like the <strong className="text-orange-600">Madamas</strong>, 
                                        with their luxurious colonial dresses, and the <strong className="text-red-600">Mediopintos</strong>, 
                                        who paint themselves black."
                                    </p>
                                    <p className="text-gray-600 italic">
                                        "This is our oldest and richest cultural legacy where every movement 
                                        has meaning."
                                    </p>
                                </div>
                            </div>

                            {/* Highlights */}
                            <div className="grid sm:grid-cols-2 gap-4">
                                {highlights.map((item, index) => {
                                    const Icon = item.icon;
                                    return (
                                        <motion.div
                                            key={item.text}
                                            initial={{ opacity: 0, y: 20 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: 0.4 + index * 0.1 }}
                                            whileHover={{ y: -4 }}
                                            className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-md border border-gray-100 hover:shadow-lg transition-all duration-300"
                                        >
                                            <div className={`w-10 h-10 rounded-lg ${item.bg} flex items-center justify-center flex-shrink-0`}>
                                                <Icon className={`w-5 h-5 ${item.color}`} />
                                            </div>
                                            <span className="text-gray-900 font-semibold text-sm">{item.text}</span>
                                        </motion.div>
                                    );
                                })}
                            </div>

                            {/* Learn More Button */}
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="w-full sm:w-auto px-8 py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold rounded-full shadow-lg shadow-amber-500/30 hover:shadow-xl hover:shadow-amber-500/40 transition-all duration-300"
                            >
                                Discover More
                            </motion.button>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};