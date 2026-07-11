import { motion } from "framer-motion";

export default function Card({ title, children, className = "" }) {
  return (
    <motion.div 
      className={`bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-2xl shadow-xl hover:border-[#EF6C33]/50 transition-all duration-300 ${className}`}
    >
      {title && <h3 className="text-xl font-bold mb-4 text-[#ABDFF1]">{title}</h3>}
      {children}
    </motion.div>
  );
}