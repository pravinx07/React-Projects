import React from 'react';
import { motion } from 'framer-motion';

const Card = ({ title }) => (
  <motion.div
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    transition={{ type: "spring", stiffness: 300 }}
    style={{
      padding: '20px',
      background: '#f0f0f0',
      borderRadius: '16px',
      margin: '20px',
      width: '200px',
      boxShadow: '0 10px 15px rgba(0,0,0,0.1)'
    }}
  >
    <h3>{title}</h3>
  </motion.div>
);

export default Card;
