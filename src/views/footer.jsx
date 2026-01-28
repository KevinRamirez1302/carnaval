import { motion } from 'framer-motion';
import { Facebook, Instagram, Twitter, Mail, MapPin, Phone } from 'lucide-react';

export const Footer = () => {
    const socialLinks = [
        { icon: Facebook, href: '#', label: 'Facebook', color: 'hover:bg-blue-600' },
        { icon: Instagram, href: '#', label: 'Instagram', color: 'hover:bg-pink-600' },
        { icon: Twitter, href: '#', label: 'Twitter', color: 'hover:bg-sky-500' },
        { icon: Mail, href: '#', label: 'Email', color: 'hover:bg-gray-700' }
    ];

    return (
        <footer className="bg-gradient-to-b from-gray-50 to-gray-100 text-gray-700 pt-16 pb-8 border-t border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Main Footer Content */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
                    {/* About Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h3 className="text-2xl font-bold mb-4 text-gray-900">
                            Carnival <span className="text-blue-600">Venezuela</span>
                        </h3>
                        <p className="text-gray-600 leading-relaxed">
                            Celebrating the joy, culture and traditions of Venezuelan carnival. 
                            A unique experience full of color, music and fun.
                        </p>
                    </motion.div>

                    {/* Contact Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                    >
                        <h3 className="text-xl font-bold mb-4 text-gray-900">Group</h3>
                        <div className="space-y-3">
                            <div className="flex items-center gap-3 text-gray-600 hover:text-coral-500 transition-colors cursor-pointer">
                              
                                <span className="text-sm">Braulio </span>
                            </div>
                            <div className="flex items-center gap-3 text-gray-600 hover:text-coral-500 transition-colors cursor-pointer">
                                
                                <span className="text-sm">Kevin</span>
                            </div>
                            <div className="flex items-center gap-3 text-gray-600 hover:text-coral-500 transition-colors cursor-pointer">
                                
                                <span className="text-sm">Diego</span>
                            </div>
                            <div className="flex items-center gap-3 text-gray-600 hover:text-coral-500 transition-colors cursor-pointer">
                              
                                <span className="text-sm">Israel</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Social Media Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                    >
                        <h3 className="text-xl font-bold mb-4 text-gray-900">Follow Us</h3>
                        <p className="text-gray-600 mb-4">
                            Stay up to date with the latest carnival news and events.
                        </p>
                        <div className="flex gap-3">
                            {socialLinks.map((social) => {
                                const Icon = social.icon;
                                return (
                                    <motion.a
                                        key={social.label}
                                        href={social.href}
                                        whileHover={{ scale: 1.1, y: -2 }}
                                        whileTap={{ scale: 0.95 }}
                                        className={`w-10 h-10 rounded-lg bg-gray-800 ${social.color} flex items-center justify-center shadow-md hover:shadow-lg transition-all duration-300`}
                                        aria-label={social.label}
                                    >
                                        <Icon className="w-5 h-5 text-white" />
                                    </motion.a>
                                );
                            })}
                        </div>
                    </motion.div>
                </div>

                {/* Bottom Bar */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="pt-8 border-t border-gray-300 text-center text-gray-600"
                >
                    <p>© 2026 Carnival Venezuela. All rights reserved.</p>
                    <p className="mt-2 text-sm">
                        Made with <span className="text-blue-600">❤️</span> to celebrate our culture
                    </p>
                </motion.div>
            </div>
        </footer>
    );
};
