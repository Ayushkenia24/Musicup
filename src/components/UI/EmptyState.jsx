import { motion } from 'framer-motion';
import { FiMusic } from 'react-icons/fi';
import './EmptyState.scss';

export default function EmptyState({ title, description }) {
  return (
    <motion.div
      className="empty-state"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28 }}
    >
      <span className="empty-state__icon" aria-hidden="true">
        <FiMusic />
      </span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </motion.div>
  );
}
