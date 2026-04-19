import { motion } from 'framer-motion';

export default function FadeUp({ children, className = '', delay = 0, yOffset = 30 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ 
        duration: 0.8, 
        delay: delay, 
        type: "spring", 
        bounce: 0.35 
      }}
    >
      {children}
    </motion.div>
  );
}
