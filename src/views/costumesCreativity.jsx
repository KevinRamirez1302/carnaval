import { motion } from 'framer-motion';
import { Sparkles, Scissors, Shirt, Wand2 } from 'lucide-react';

export const CostumesCreativity = () => {
    const costumes = [
        { icon: Sparkles, text: 'Superheroes and characters', color: 'from-red-500 to-orange-500', bg: 'bg-red-50' },
        { icon: Shirt, text: 'Vinotinto jerseys', color: 'from-red-600 to-red-800', bg: 'bg-red-50' },
        { icon: Wand2, text: 'TV show characters', color: 'from-purple-500 to-pink-500', bg: 'bg-purple-50' },
        { icon: Scissors, text: 'Homemade creativity', color: 'from-emerald-500 to-teal-500', bg: 'bg-emerald-50' }
    ];

    return (
        <section className="py-20 bg-gradient-to-b from-white via-purple-50/20 to-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12"
                >
                    <div className="inline-block mb-4 px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-semibold">
                        🎨 Cultural Expression
                    </div>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                        Creativity and <span className="text-purple-500">Ingenuity</span>
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                        "Venezuelan Carnival is a masterclass in creativity and ingenuity, 
                        especially when being mindful of the economy"
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Image Side */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="relative group order-2 lg:order-1"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-pink-600 rounded-3xl opacity-10 group-hover:opacity-20 transition-opacity duration-300"></div>
                        <img
                            src="/costumes.png"
                            alt="Creative Costumes"
                            className="relative rounded-3xl shadow-2xl shadow-gray-300/50 w-full h-auto object-cover border-4 border-white"
                        />
                    </motion.div>

                    {/* Content Side */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                        className="space-y-6 order-1 lg:order-2"
                    >
                        <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100">
                            <h3 className="text-xl font-bold text-gray-900 mb-3">The Unique Style</h3>
                            <p className="text-gray-600 leading-relaxed">
                                "You'll see everything! Kids dressed as superheroes or TV characters 
                                like Wednesday Addams, and adults rocking 'Vinotinto' jerseys or costumes 
                                that poke fun at current events."
                            </p>
                        </div>

                        {/* Costume Types Grid */}
                        <div className="grid sm:grid-cols-2 gap-4">
                            {costumes.map((item, index) => {
                                const Icon = item.icon;
                                return (
                                    <motion.div
                                        key={item.text}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.4 + index * 0.1 }}
                                        whileHover={{ y: -4 }}
                                        className="bg-white rounded-xl p-4 shadow-md border border-gray-100 hover:shadow-lg transition-all duration-300"
                                    >
                                        <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${item.color} flex items-center justify-center mb-3 shadow-sm`}>
                                            <Icon className="w-6 h-6 text-white" />
                                        </div>
                                        <p className="text-gray-900 font-semibold text-sm">{item.text}</p>
                                    </motion.div>
                                );
                            })}
                        </div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.8 }}
                            className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-200"
                        >
                            <p className="text-lg text-gray-800 italic font-medium text-center">
                                "It's about making magic out of whatever you have at home"
                            </p>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};
