import React from 'react';
import PropTypes from 'prop-types';

/**
 * Composant Img
 * 
 * @param {Object} props - Les propriétés du composant
 * @param {string|Object} props.src - La source de l'image (URL ou objet)
 * @param {string} props.alt - Le texte alternatif de l'image (obligatoire pour l'accessibilité)
 * @param {string} [props.className] - Les classes CSS supplémentaires pour l'image
 * @returns {JSX.Element} - Un élément <img> avec les propriétés fournies
 */
function Img({ src, alt, className }) {
  return (
    <img
      className={className} // Applique les classes CSS supplémentaires
      src={typeof src === 'object' ? src.default : src} // Gère les imports d'images en tant qu'objets
      alt={alt} // Texte alternatif obligatoire pour l'accessibilité
    />
  );
}

// Validation des propriétés (PropTypes)
Img.propTypes = {
  src: PropTypes.oneOfType([PropTypes.string, PropTypes.object]).isRequired, // src peut être une chaîne ou un objet
  alt: PropTypes.string.isRequired, // alt est obligatoire
  className: PropTypes.string, // className est optionnel
};

// Valeurs par défaut des propriétés (optionnel)
Img.defaultProps = {
  className: '', // Par défaut, aucune classe CSS supplémentaire
};

export default Img;