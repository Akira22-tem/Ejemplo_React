import React from 'react';
import './Card.css';

interface CardProps {
  title: string;
  description: string;
  imageUrl?: string;
  footer?: React.ReactNode;
  onCardClick?: () => void;
  price?: string;
  badge?: string;
}

export const Card: React.FC<CardProps> = ({
  title,
  description,
  imageUrl,
  footer,
  onCardClick,
  price,
  badge,
}) => {
  return (
    <div className="card" onClick={onCardClick}>
      {imageUrl && (
        <div className="card-image">
          <img src={imageUrl} alt={title} />
          {badge && <span className="card-badge">{badge}</span>}
        </div>
      )}
      <div className="card-content">
        <h3 className="card-title">{title}</h3>
        <p className="card-description">{description}</p>
        {price && <p className="card-price">{price}</p>}
      </div>
      {footer && <div className="card-footer">{footer}</div>}
    </div>
  );
};
