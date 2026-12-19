import React, { useState } from "react";
import { motion } from "framer-motion";
import TiltCard from "./TiltCard";
import { Send, Phone, Mail, MapPin } from "lucide-react";
import emailjs from "@emailjs/browser";

// Simplified inline background component to replace StarsCanvas if desired, or just use CSS
const CyberGrid = () => (
    <div className="absolute inset-0 z-[-1] overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#22c55e10_1px,transparent_1px),linear-gradient(to_bottom,#22c55e10_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
    </div>
);

const Contact = ({ theme }) => {
    const [loading, setLoading] = useState(false);
    const [form, setForm] = useState({ name: "", email: "", message: "" });

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);

        emailjs
            .send(
                "service_svsy9om", // Ram's Service ID
                "template_pqn29sn", // Ram's Template ID
                {
                    from_name: form.name,
                    to_name: "Ram",
                    from_email: form.email,
                    message: form.message,
                },
                {
                    publicKey: "0ecYQ_q0nUbzzkF_p", // Ram's Public Key Options style
                }
            )
            .then(
                () => {
                    setLoading(false);
                    alert("Thank you. I will get back to you as soon as possible.");
                    setForm({ name: "", email: "", message: "" });
                },
                (error) => {
                    setLoading(false);
                    console.error("FAILED...", error);
                    alert(`Something went wrong: ${error.text || error.message || 'Unknown error'}. Please try again.`);
                }
            );
    };

    return (
        <section id="contact" className="py-16 md:py-20 px-4 sm:px-6 relative overflow-hidden bg-l-bg dark:bg-black flex items-center justify-center md:min-h-screen transition-colors duration-500">
            {theme === 'dark' && <CyberGrid />}

            {/* Optional: Blurry Glow Orbs - Theme Aware */}
            <div className="absolute top-1/4 -left-20 w-72 h-72 bg-brown/20 dark:bg-primary-cyan/20 rounded-full blur-[100px]" />
            <div className="absolute bottom-1/4 -right-20 w-72 h-72 bg-brown/10 dark:bg-primary-cyan/10 rounded-full blur-[100px]" />

            <TiltCard className="w-full max-w-4xl p-[2px] md:p-2 rounded-3xl bg-gradient-to-br from-l-accent/30 via-transparent to-l-accent/10 dark:from-primary-cyan/50 dark:via-transparent dark:to-primary-cyan/10">
                <div className="bg-l-bg/90 dark:bg-black/90 backdrop-blur-xl rounded-[22px] p-5 sm:p-8 md:p-12 border border-l-border dark:border-primary-cyan/20 shadow-[0_0_30px_rgba(74,59,50,0.05)] dark:shadow-[0_0_30px_rgba(34,197,94,0.15)] h-full transition-colors">

                    {/* Header Content with Depth */}
                    <div className="text-center mb-8 md:mb-12" style={{ transform: "translateZ(30px)" }}>
                        <p className="text-l-accent dark:text-primary-cyan font-mono tracking-widest text-xs sm:text-sm mb-2">&lt;CONTACT /&gt;</p>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-l-text-primary dark:text-white mb-3 md:mb-4">Get In Touch</h2>
                        <div className="w-20 h-1 bg-l-accent dark:bg-primary-cyan mx-auto rounded-full shadow-[0_0_10px_rgba(0,240,255,0.3)]" />
                    </div>

                    <div className="flex flex-col md:flex-row gap-7 md:gap-12">

                        {/* Contact Info (Floating) */}
                        <div className="flex-1 space-y-3 sm:space-y-4 md:space-y-8" style={{ transform: "translateZ(20px)" }}>
                            <a href="https://wa.me/917207674897" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3.5 sm:gap-4 p-3 md:p-0 rounded-xl md:rounded-none bg-brown/5 dark:bg-white/[0.04] md:bg-transparent md:dark:bg-transparent border border-brown/10 dark:border-white/10 md:border-0 text-gray-600 dark:text-gray-300 transition-colors cursor-pointer">
                                <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-brown/10 dark:bg-primary-cyan/10 flex items-center justify-center text-brown dark:text-primary-cyan group-hover:scale-110 group-hover:shadow-lg transition-all shrink-0">
                                    <Phone size={18} />
                                </div>
                                <span className="text-sm sm:text-base font-medium tracking-wide">+91 7207674897</span>
                            </a>
                            <a href="mailto:ramuparasa02@gmail.com" className="group flex items-center gap-3.5 sm:gap-4 p-3 md:p-0 rounded-xl md:rounded-none bg-brown/5 dark:bg-white/[0.04] md:bg-transparent md:dark:bg-transparent border border-brown/10 dark:border-white/10 md:border-0 text-gray-600 dark:text-gray-300 transition-colors cursor-pointer">
                                <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-brown/10 dark:bg-primary-cyan/10 flex items-center justify-center text-brown dark:text-primary-cyan group-hover:scale-110 group-hover:shadow-lg transition-all shrink-0">
                                    <Mail size={18} />
                                </div>
                                <span className="text-sm sm:text-base font-medium tracking-wide break-all">ramuparasa02@gmail.com</span>
                            </a>
                            <a href="https://maps.app.goo.gl/wkKWd26P33Eu432e9" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3.5 sm:gap-4 p-3 md:p-0 rounded-xl md:rounded-none bg-brown/5 dark:bg-white/[0.04] md:bg-transparent md:dark:bg-transparent border border-brown/10 dark:border-white/10 md:border-0 text-gray-600 dark:text-gray-300 transition-colors cursor-pointer">
                                <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-brown/10 dark:bg-primary-cyan/10 flex items-center justify-center text-brown dark:text-primary-cyan group-hover:scale-110 group-hover:shadow-lg transition-all shrink-0">
                                    <MapPin size={18} />
                                </div>
                                <span className="text-sm sm:text-base font-medium tracking-wide">Narsapur, Andhra Pradesh, India</span>
                            </a>
                        </div>

                        {/* Form (Floating Higher) */}
                        <form onSubmit={handleSubmit} className="flex-[1.5] space-y-4 sm:space-y-6" style={{ transform: "translateZ(50px)" }}>
                            <div className="relative group">
                                <input
                                    type="text"
                                    name="name"
                                    value={form.name}
                                    onChange={handleChange}
                                    required
                                    className="w-full bg-l-bg dark:bg-white/5 border border-l-border dark:border-white/10 rounded-lg px-6 py-4 text-l-text-primary dark:text-white outline-none focus:border-l-accent dark:focus:border-primary-cyan focus:bg-white dark:focus:bg-white/10 transition-all font-medium peer"
                                    placeholder=" "
                                />
                                <label className="absolute left-6 top-4 text-gray-500 pointer-events-none transition-all peer-focus:-top-2.5 peer-focus:text-xs peer-focus:text-l-accent dark:peer-focus:text-primary-cyan peer-focus:bg-l-bg dark:peer-focus:bg-black peer-focus:px-2 peer-[:not(:placeholder-shown)]:-top-2.5 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-l-accent dark:peer-[:not(:placeholder-shown)]:text-primary-cyan peer-[:not(:placeholder-shown)]:bg-l-bg dark:peer-[:not(:placeholder-shown)]:bg-black peer-[:not(:placeholder-shown)]:px-2">Your Name</label>
                            </div>

                            <div className="relative group">
                                <input
                                    type="email"
                                    name="email"
                                    value={form.email}
                                    onChange={handleChange}
                                    required
                                    className="w-full bg-l-bg dark:bg-white/5 border border-l-border dark:border-white/10 rounded-lg px-6 py-4 text-l-text-primary dark:text-white outline-none focus:border-l-accent dark:focus:border-primary-cyan focus:bg-white dark:focus:bg-white/10 transition-all font-medium peer"
                                    placeholder=" "
                                />
                                <label className="absolute left-6 top-4 text-gray-500 pointer-events-none transition-all peer-focus:-top-2.5 peer-focus:text-xs peer-focus:text-l-accent dark:peer-focus:text-primary-cyan peer-focus:bg-l-bg dark:peer-focus:bg-black peer-focus:px-2 peer-[:not(:placeholder-shown)]:-top-2.5 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-l-accent dark:peer-[:not(:placeholder-shown)]:text-primary-cyan peer-[:not(:placeholder-shown)]:bg-l-bg dark:peer-[:not(:placeholder-shown)]:bg-black peer-[:not(:placeholder-shown)]:px-2">Your Email</label>
                            </div>

                            <div className="relative group">
                                <textarea
                                    name="message"
                                    rows="4"
                                    value={form.message}
                                    onChange={handleChange}
                                    required
                                    className="w-full bg-l-bg dark:bg-white/5 border border-l-border dark:border-white/10 rounded-lg px-6 py-4 text-l-text-primary dark:text-white outline-none focus:border-l-accent dark:focus:border-primary-cyan focus:bg-white dark:focus:bg-white/10 transition-all font-medium peer resize-none"
                                    placeholder=" "
                                ></textarea>
                                <label className="absolute left-6 top-4 text-gray-500 pointer-events-none transition-all peer-focus:-top-2.5 peer-focus:text-xs peer-focus:text-l-accent dark:peer-focus:text-primary-cyan peer-focus:bg-l-bg dark:peer-focus:bg-black peer-focus:px-2 peer-[:not(:placeholder-shown)]:-top-2.5 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-l-accent dark:peer-[:not(:placeholder-shown)]:text-primary-cyan peer-[:not(:placeholder-shown)]:bg-l-bg dark:peer-[:not(:placeholder-shown)]:bg-black peer-[:not(:placeholder-shown)]:px-2">Your Message</label>
                            </div>

                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="w-full bg-brown dark:bg-primary-cyan text-white dark:text-black font-bold py-4 rounded-lg flex items-center justify-center gap-2 hover:bg-light-brown dark:hover:bg-cyan-400 hover:shadow-lg transition-all"
                            >
                                Send Message <Send size={20} />
                            </motion.button>
                        </form>
                    </div>
                </div>
            </TiltCard>
        </section>
    );
};

export default Contact;
