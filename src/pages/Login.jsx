import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Login.module.css';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');

        try {
            const response = await fetch('http://localhost:8000/api/token/', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ username: email, password }),
            });
            const data = await response.json();

            if (response.ok) {
                localStorage.setItem('accessToken', data.access);
                localStorage.setItem('refreshToken', data.refresh);
                navigate('/');

            } else {
                setError(data.detail || 'Login failed');
            }
        
        } catch (err) {
            console.error(err);
            setError('Something went wrong. Please try again.');
        }
        
    };
    return (
        <div className={styles.loginContainer}>
            <h2>🔐 Welcome Back</h2>
            <form onSubmit={handleLogin}>
                <input 
                    type='email'
                    placeholder='Email Address' 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required 
                />
                <input 
                    type="password" 
                    placeholder='Password'
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
                <button type='submit'>Sign In</button>
                {error && <p className={styles.error}>{error}</p>}
            </form>
        </div>
    );
}