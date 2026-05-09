import { motion } from 'framer-motion';
import { OverlayTrigger, Tooltip } from 'react-bootstrap';
import './IconButton.scss';

export default function IconButton({ children, className = '', label, onClick, type = 'button', ...props }) {
  const button = (
    <motion.button
      aria-label={label}
      className={`icon-button ${className}`}
      type={type}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.94 }}
      onClick={onClick}
      {...props}
    >
      {children}
    </motion.button>
  );

  if (!label) {
    return button;
  }

  return (
    <OverlayTrigger placement="top" overlay={<Tooltip id={`${label.replace(/\s+/g, '-').toLowerCase()}-tooltip`}>{label}</Tooltip>}>
      {button}
    </OverlayTrigger>
  );
}
