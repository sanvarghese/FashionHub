import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../services/firebase';
import { loginSchema } from '../../utils/validationSchemas';
import '../../styles/Auth.css';

export default function Login({ toggleAuthMode }) {
    const { register, handleSubmit, formState: { errors }, setError } = useForm({
        resolver: yupResolver(loginSchema),
        defaultValues: {
            email: "admin@gmail.com",
            password: "password"
        }
    });

    const onSubmit = async (data) => {
        try {
            await signInWithEmailAndPassword(auth, data.email, data.password);
        } catch (error) {
            setError('root', {
                type: 'manual',
                message: error.message
            });
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-left"></div>

            <div className="auth-right">
                <form onSubmit={handleSubmit(onSubmit)}>
                    <h1>Welcome Back!!</h1>
                    <div className="auth-subtitle">Please Login your Account</div>

                    <label htmlFor="email">Email</label>
                    <input
                        type="email"
                        id="email"
                        {...register('email')}
                    />
                    {errors.email && <span className="error">{errors.email.message}</span>}

                    <label htmlFor="password">Password</label>
                    <input
                        type="password"
                        id="password"
                        {...register('password')}
                    />
                    {errors.password && <span className="error">{errors.password.message}</span>}

                    <div className="forgot-password">Forgot Password</div>

                    {errors.root && <span className="error">{errors.root.message}</span>}

                    <button type="submit" className="auth-btn">Sign in</button>

                    <div className="auth-divider">OR</div>

                    <div className="auth-switch">
                        Didn't have an Account!? <span onClick={toggleAuthMode}>Sign-up</span>
                    </div>
                </form>
            </div>
        </div>
    );
}