import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';
import './Register.css';

const NepalFlag = () => (
  <svg className="nepal-flag" viewBox="0 0 320 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Nepal flag">
    <defs>
      <clipPath id="np-clip"><path d="M0 0 L240 0 L0 160 Z M0 160 L240 160 L0 320 Z"/></clipPath>
    </defs>
    <rect width="100%" height="100%" fill="#DC143C"/>
    <path d="M0 0 L240 0 L0 160 Z M0 160 L240 160 L0 320 Z" fill="none" stroke="#003893" strokeWidth="16"/>
    <circle cx="70" cy="70" r="35" fill="#fff"/>
    <path d="M60 45 L70 25 L80 45" stroke="#DC143C" strokeWidth="8" fill="none"/>
    <circle cx="70" cy="190" r="28" fill="#fff"/>
    <path d="M70 175 L70 205" stroke="#DC143C" strokeWidth="8"/>
  </svg>
);

const CANLogo = () => (
  <div className="can-logo" aria-label="Cricket Association of Nepal logo">
    <div className="can-mark" />
    <div className="can-text">Cricket Association of Nepal</div>
  </div>
);

export default function Register() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
    });

    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const validateForm = () => {
        const newErrors = {};
        if (!formData.name) newErrors.name = 'Name is required';
        if (!formData.email) newErrors.email = 'Email is required';
        if (!formData.password) newErrors.password = 'Password is required';
        if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
        return newErrors;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const validationErrors = validateForm();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }
        setErrors({});
        setLoading(true);
        try {
            const { data } = await API.post('/auth/register', {
                name: formData.name,
                email: formData.email,
                password: formData.password,
            });
            login(data);
            navigate('/');
        } catch (err) {
            setErrors({ general: err.response?.data?.message || 'Registration failed' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="register-page">
            <div className="logo-strip">
                <NepalFlag />
                <CANLogo />
            </div>

            <div className="register-card">
                <div className="register-card-header">
                    <NepalFlag />
                    <h1>Create Account</h1>
                    <CANLogo />
                </div>
                <p className="subtitle">Join Cricket Nepal Community</p>
                
                {errors.general && <p className="register-error">{errors.general}</p>}

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <input
                            type="text"
                            name="name"
                            placeholder="Full Name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                        {errors.name && <span className="error">{errors.name}</span>}
                    </div>

                    <div className="form-group">
                        <input
                            type="email"
                            name="email"
                            placeholder="Email Address"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                        {errors.email && <span className="error">{errors.email}</span>}
                    </div>

                    <div className="form-group">
                        <input
                            type="password"
                            name="password"
                            placeholder="Password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />
                        {errors.password && <span className="error">{errors.password}</span>}
                    </div>

                    <div className="form-group">
                        <input
                            type="password"
                            name="confirmPassword"
                            placeholder="Confirm Password"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            required
                        />
                        {errors.confirmPassword && <span className="error">{errors.confirmPassword}</span>}
                    </div>

                    <button type="submit" className="submit-btn" disabled={loading}>
                        {loading ? 'Registering...' : 'Register'}
                    </button>
                </form>

                <p className="login-link">
                    Already have an account? <a href="/login">Login here</a>
                </p>
            </div>
        </div>
    );
}