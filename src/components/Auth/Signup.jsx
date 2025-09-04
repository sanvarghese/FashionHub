import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '../../services/firebase';
import { signupSchema } from '../../utils/validationSchemas';
// import '../../styles/Auth.css';
import '../../styles/Signup.css';


export default function Signup({ toggleAuthMode }) {
    const { register, handleSubmit, formState: { errors }, setError } = useForm({
        resolver: yupResolver(signupSchema)
    });

    const onSubmit = async (data) => {
        try {
            const userCredential = await createUserWithEmailAndPassword(
                auth,
                data.email,
                data.password
            );

            // Save additional user data to Firestore
            await setDoc(doc(db, 'users', userCredential.user.uid), {
                fullName: data.fullName,
                email: data.email,
                mobile: data.mobile,
                dob: data.dob
            });
        } catch (error) {
            setError('root', {
                type: 'manual',
                message: error.message
            });
        }
    };

    return (
        <div className="signup-container">
            <div className="signup-left"
            //  style={{
            //     backgroundImage: "url('https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=800&q=80')",
            //     display: 'flex',
            //     flexDirection: 'column',
            //     justifyContent: 'flex-end',
            //     padding: '30px',
            //     position: 'relative',
            //     color: 'white'
            // }}
            >
                <div className='quote-icon'
                // style={{
                //     position: 'absolute',
                //     top: '30px',
                //     left: '30px',
                //     fontWeight: '900',
                //     fontSize: '18px'
                // }}
                ><img src='../assets/quote.png'></img></div>

                <div 
                // style={{
                //     fontWeight: '700',
                //     fontSize: '14px',
                //     maxWidth: '320px',
                //     lineHeight: '1.3',
                //     marginBottom: '12px'
                // }}
                    className='quote-text'
                >
                    Figma ipsum component variant main layer. Create flatten create effect move strikethrough. Union export plugin bullet effect hand arrange align. Project project boolean arrow scale. Rectangle device clip hand figma content frame underline content.
                </div>

                <div 
                // style={{
                //     fontWeight: '600',
                //     fontSize: '13px',
                //     marginBottom: '4px'
                // }} 
                className="author-email">Pam Hand</div>

                <div 
                // style={{
                //     fontWeight: '400',
                //     fontSize: '11px',
                //     opacity: '0.8'
                // }}
                 className="author-email">pam.hand@gmail.com</div>

                <div 
                // style={{
                //     position: 'absolute',
                //     bottom: '30px',
                //     left: '30px',
                //     fontSize: '18px',
                //     cursor: 'pointer'
                // }}
                    className="signup-arrows"
                >
                    &#x276E;<span 
                    // style={{ marginLeft: '12px' }}
                    >&#x276F;</span>
                </div>
            </div>

            <div className="signup-right">
                <form onSubmit={handleSubmit(onSubmit)} style={{ maxWidth: '380px', width: '100%' }}>
                    <h1 className="signup-title">Create an Account</h1>


                    <div style={{
                        fontSize: '12px',
                        color: '#777',
                        marginBottom: '30px'
                    }}>Are you ready to join us! Let's create Account</div>

                    <label htmlFor="fullName" style={{
                        fontSize: '12px',
                        fontWeight: '600',
                        display: 'block',
                        marginBottom: '5px',
                        textAlign: 'left'
                    }}>Full name</label>
                    <input
                        type="text"
                        id="fullName"
                        placeholder="John Doe"
                        {...register('fullName')}
                        style={{
                            width: '100%',
                            padding: '10px 12px',
                            marginBottom: '20px',
                            border: '1px solid #ccc',
                            borderRadius: '8px',
                            fontSize: '13px'
                        }}
                    />
                    {errors.fullName && <span className="error">{errors.fullName.message}</span>}

                    <label htmlFor="email" style={{
                        fontSize: '12px',
                        fontWeight: '600',
                        display: 'block',
                        marginBottom: '5px',
                        textAlign: 'left'
                    }}>Email</label>
                    <input
                        type="email"
                        id="email"
                        placeholder="admin@gmail.com"
                        {...register('email')}
                        style={{
                            width: '100%',
                            padding: '10px 12px',
                            marginBottom: '20px',
                            border: '1px solid #ccc',
                            borderRadius: '8px',
                            fontSize: '13px'
                        }}
                    />
                    {errors.email && <span className="error">{errors.email.message}</span>}

                    <label htmlFor="dob" style={{
                        fontSize: '12px',
                        fontWeight: '600',
                        display: 'block',
                        marginBottom: '5px',
                        textAlign: 'left'
                    }}>Date of Birth</label>
                    <input
                        type="date"
                        id="dob"
                        {...register('dob')}
                        style={{
                            width: '100%',
                            padding: '10px 12px',
                            marginBottom: '20px',
                            border: '1px solid #ccc',
                            borderRadius: '8px',
                            fontSize: '13px'
                        }}
                    />
                    {errors.dob && <span className="error">{errors.dob.message}</span>}

                    <label htmlFor="mobile" style={{
                        fontSize: '12px',
                        fontWeight: '600',
                        display: 'block',
                        marginBottom: '5px',
                        textAlign: 'left'
                    }}>Mobile</label>
                    <input
                        type="tel"
                        id="mobile"
                        placeholder="1234567891"
                        {...register('mobile')}
                        style={{
                            width: '100%',
                            padding: '10px 12px',
                            marginBottom: '20px',
                            border: '1px solid #ccc',
                            borderRadius: '8px',
                            fontSize: '13px'
                        }}
                    />
                    {errors.mobile && <span className="error">{errors.mobile.message}</span>}

                    <label htmlFor="password" style={{
                        fontSize: '12px',
                        fontWeight: '600',
                        display: 'block',
                        marginBottom: '5px',
                        textAlign: 'left'
                    }}>Password</label>
                    <input
                        type="password"
                        id="password"
                        placeholder="••••••••••"
                        {...register('password')}
                        style={{
                            width: '100%',
                            padding: '10px 12px',
                            marginBottom: '20px',
                            border: '1px solid #ccc',
                            borderRadius: '8px',
                            fontSize: '13px'
                        }}
                    />
                    {errors.password && <span className="error">{errors.password.message}</span>}

                    <label htmlFor="confirmPassword" style={{
                        fontSize: '12px',
                        fontWeight: '600',
                        display: 'block',
                        marginBottom: '5px',
                        textAlign: 'left'
                    }}>Confirm Password</label>
                    <input
                        type="password"
                        id="confirmPassword"
                        placeholder="••••••••••"
                        {...register('confirmPassword')}
                        style={{
                            width: '100%',
                            padding: '10px 12px',
                            marginBottom: '20px',
                            border: '1px solid #ccc',
                            borderRadius: '8px',
                            fontSize: '13px'
                        }}
                    />
                    {errors.confirmPassword && <span className="error">{errors.confirmPassword.message}</span>}

                    {errors.root && <span className="error">{errors.root.message}</span>}

                    <button type="submit" style={{
                        width: '100%',
                        padding: '12px',
                        backgroundColor: '#1c1c1c',
                        color: 'white',
                        fontWeight: '700',
                        border: 'none',
                        borderRadius: '15px',
                        fontSize: '14px',
                        cursor: 'pointer',
                        marginTop: '10px'
                    }}>Create Account</button>
                    <div style={{
                        fontSize: '11px',
                        color: '#aaa',
                        marginTop: '20px',
                        textAlign: 'center'
                    }}>
                        Already have an account! <strong
                            onClick={toggleAuthMode}
                            style={{ color: 'black', cursor: 'pointer' }}
                        >Sign-In</strong>
                    </div>
                </form>

                
            </div>
        </div>
    );
}