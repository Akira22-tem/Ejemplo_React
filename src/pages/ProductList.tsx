import { Button } from '../components/Button/Button';
import { Card } from '../components/Card/Card';

export const ProductList = () => {
  const products = [
    {
      id: 1,
      title: 'Laptop Dell XPS 15',
      description:
        'Potente laptop para desarrollo con procesador Intel i7, 16GB RAM y 512GB SSD',
      price: '$1,299.99',
      imageUrl:
        'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=500',
      badge: 'Nuevo',
    },
    {
      id: 2,
      title: 'Mouse Logitech MX Master 3',
      description: 'Mouse ergonómico inalámbrico con precisión profesional',
      price: '$99.99',
      imageUrl:
        'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500',
      badge: 'Popular',
    },
    {
      id: 3,
      title: 'Teclado Mecánico Keychron',
      description:
        'Teclado mecánico RGB con switches Blue, perfecto para programadores',
      price: '$89.99',
      imageUrl:
        'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500',
    },
    {
      id: 4,
      title: 'Monitor LG UltraWide 34"',
      description: 'Monitor ultrawide 21:9 con resolución QHD y 144Hz',
      price: '$499.99',
      imageUrl:
        'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500',
      badge: 'Oferta',
    },
  ];

  const handleBuy = (productName: string) => {
    alert(`¡Agregaste "${productName}" al carrito! 🛒`);
  };

  const handleViewDetails = (productName: string) => {
    alert(`Viendo detalles de: ${productName} 👀`);
  };

  return (
    <div>
      <div style={{ marginBottom: '30px', textAlign: 'center' }}>
        <h1
          style={{
            fontSize: '42px',
            fontWeight: '700',
            color: 'white',
            textShadow: '2px 2px 8px rgba(0, 0, 0, 0.3)',
            marginBottom: '10px',
          }}
        >
          Catálogo de Productos
        </h1>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '24px',
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 20px',
        }}
      >
        {products.map((product) => (
          <Card
            key={product.id}
            title={product.title}
            description={product.description}
            imageUrl={product.imageUrl}
            price={product.price}
            badge={product.badge}
            footer={
              <div style={{ display: 'flex', gap: '10px' }}>
                <Button
                  label="Comprar"
                  onClick={() => handleBuy(product.title)}
                  variant="primary"
                  icon="🛒"
                />
                <Button
                  label="Detalles"
                  onClick={() => handleViewDetails(product.title)}
                  variant="secondary"
                  icon="👁️"
                />
              </div>
            }
          />
        ))}
      </div>
    </div>
  );
};
