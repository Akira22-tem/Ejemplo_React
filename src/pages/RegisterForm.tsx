import { useState } from 'react';
import { Input } from '../components/Input/Input';
import { Button } from '../components/Button/Button';

export const RegisterForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [submitted, setSubmitted] = useState(false);

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};

    if (!formData.name.trim()) {
      newErrors.name = 'El nombre es requerido';
    } else if (formData.name.length < 3) {
      newErrors.name = 'El nombre debe tener al menos 3 caracteres';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'El email es requerido';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Email inválido';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'El teléfono es requerido';
    } else if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))) {
      newErrors.phone = 'El teléfono debe tener 10 dígitos';
    }

    if (!formData.password) {
      newErrors.password = 'La contraseña es requerida';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Mínimo 6 caracteres';
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Las contraseñas no coinciden';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validateForm()) {
      setSubmitted(true);
      console.log('✅ Formulario válido:', formData);

      // Simular envío exitoso
      setTimeout(() => {
        alert('¡Registro exitoso! 🎉');
        // Resetear formulario
        setFormData({
          name: '',
          email: '',
          phone: '',
          password: '',
          confirmPassword: '',
        });
        setSubmitted(false);
      }, 1000);
    } else {
      alert('❌ Por favor corrige los errores del formulario');
    }
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      password: '',
      confirmPassword: '',
    });
    setErrors({});
    setSubmitted(false);
  };

  return (
    <div>
      <div style={{ marginBottom: '30px', textAlign: 'center' }}>
        <h1
          style={{
            fontSize: '36px',
            fontWeight: '700',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            marginBottom: '10px',
          }}
        >
          📝 Formulario de Registro
        </h1>
        <p style={{ color: '#718096', fontSize: '18px' }}>
          Componente Input reutilizable con validación
        </p>
      </div>

      <div
        style={{
          maxWidth: '500px',
          margin: '0 auto',
          background: 'white',
          padding: '40px',
          borderRadius: '12px',
          boxShadow: '0 4px 16px rgba(0, 0, 0, 0.1)',
        }}
      >
        <Input
          label="Nombre completo"
          value={formData.name}
          onChange={(value) => setFormData({ ...formData, name: value })}
          placeholder="Ej: Juan Pérez"
          error={errors.name}
          required
          icon="👤"
        />

        <Input
          label="Email"
          type="email"
          value={formData.email}
          onChange={(value) => setFormData({ ...formData, email: value })}
          placeholder="tu@email.com"
          error={errors.email}
          required
          icon="📧"
        />

        <Input
          label="Teléfono"
          type="tel"
          value={formData.phone}
          onChange={(value) => setFormData({ ...formData, phone: value })}
          placeholder="0999999999"
          error={errors.phone}
          required
          icon="📱"
        />

        <Input
          label="Contraseña"
          type="password"
          value={formData.password}
          onChange={(value) => setFormData({ ...formData, password: value })}
          placeholder="Mínimo 6 caracteres"
          error={errors.password}
          required
          icon="🔒"
        />

        <Input
          label="Confirmar contraseña"
          type="password"
          value={formData.confirmPassword}
          onChange={(value) =>
            setFormData({ ...formData, confirmPassword: value })
          }
          placeholder="Repite tu contraseña"
          error={errors.confirmPassword}
          required
          icon="🔒"
        />

        <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
          <Button
            label={submitted ? 'Registrando...' : 'Registrarse'}
            onClick={handleSubmit}
            variant="primary"
            fullWidth
            disabled={submitted}
            icon="✅"
          />
          <Button
            label="Limpiar"
            onClick={handleReset}
            variant="secondary"
            icon="🔄"
          />
        </div>

        <p
          style={{
            marginTop: '20px',
            textAlign: 'center',
            color: '#718096',
            fontSize: '14px',
          }}
        >
          ¿Ya tienes cuenta?{' '}
          <a href="#" style={{ color: '#667eea', fontWeight: '600' }}>
            Inicia sesión
          </a>
        </p>
      </div>
    </div>
  );
};
