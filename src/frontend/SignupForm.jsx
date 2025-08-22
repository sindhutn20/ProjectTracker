// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { FaEye, FaEyeSlash } from 'react-icons/fa';
// import './login.css';

// const SignupForm = () => {
//   const [name, setName] = useState('');
//   const [email, setEmail] = useState('');
//   const [phone, setPhone] = useState('');
//   const [password, setPassword] = useState('');
//   const [confirmPassword, setConfirmPassword] = useState('');
//   const [passwordError, setPasswordError] = useState('');
//   const [confirmError, setConfirmError] = useState('');
//   const [phoneError, setPhoneError] = useState('');
//   const [nameError, setNameError] = useState('');
//   const [successMessage, setSuccessMessage] = useState('');
//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);

//   const navigate = useNavigate();

//   const validateEmail = (email) =>
//     /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

//   const validatePhone = (phone) =>
//     /^[6-9]\d{9}$/.test(phone);

//   const isStrongPassword = (password) =>
//     /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(password);

//   const handleSignup = async (e) => {
//     e.preventDefault();

//     setPasswordError('');
//     setConfirmError('');
//     setPhoneError('');
//     setNameError('');
//     setSuccessMessage('');

//     if (name.trim().length < 2) {
//       setNameError('Name must be at least 2 characters.');
//       return;
//     }

//     if (!validateEmail(email)) {
//       setSuccessMessage('Please enter a valid email.');
//       return;
//     }

//     if (!validatePhone(phone)) {
//       setPhoneError('Enter a valid 10-digit phone number.');
//       return;
//     }

//     if (!isStrongPassword(password)) {
//       setPasswordError('Password must be at least 8 characters, include uppercase, lowercase, number, and special character.');
//       return;
//     }

//     if (password !== confirmPassword) {
//       setConfirmError('Passwords do not match.');
//       return;
//     }

//     const payload = { name, email, phone, password };

//     try {
//       const response = await fetch('http://localhost:5175/signup', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(payload),
//       });

//       const result = await response.json();

//       if (response.status === 201) {
//         setSuccessMessage('Successfully signed up!!!');
//         setTimeout(() => navigate('/'), 2000);
//       } else {
//         setSuccessMessage(result.message || 'Signup failed.');
//       }
//     } catch (error) {
//       setSuccessMessage('Server error: ' + error.message);
//     }
//   };

//   return (
//     <div className="login-container">
//       <h2>Sign Up</h2>
//       <form onSubmit={handleSignup} className="login-form">
//         <div className="login-field">
//           <label>Name:</label>
//           <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
//           {nameError && <small className="error-message">{nameError}</small>}
//         </div>

//         <div className="login-field">
//           <label>Email:</label>
//           <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
//         </div>

//         <div className="login-field">
//           <label>Phone Number:</label>
//           <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} required />
//           {phoneError && <small className="error-message">{phoneError}</small>}
//         </div>

//         <div className="login-field">
//           <label>Password:</label>
//           <div className="password-wrapper">
//             <input
//               type={showPassword ? 'text' : 'password'}
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               required
//             />
//             <span onClick={() => setShowPassword(!showPassword)} className="eye-icon">
//               {showPassword ? <FaEye /> : <FaEyeSlash />}
//             </span>
//           </div>
//           {passwordError && <small className="error-message">{passwordError}</small>}
//         </div>

//         <div className="login-field">
//           <label>Confirm Password:</label>
//           <div className="password-wrapper">
//             <input
//               type={showConfirmPassword ? 'text' : 'password'}
//               value={confirmPassword}
//               onChange={(e) => setConfirmPassword(e.target.value)}
//               required
//             />
//             <span onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="eye-icon">
//               {showConfirmPassword ? <FaEye /> : <FaEyeSlash />}
//             </span>
//           </div>
//           {confirmError && <small className="error-message">{confirmError}</small>}
//         </div>

//         <button type="submit" className="login-button">Create Account</button>

//         {successMessage && <p className="success-message">{successMessage}</p>}
//       </form>
//     </div>
//   );
// };

// export default SignupForm;






import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import './login.css';

const SignupForm = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState(''); 
  const [passwordError, setPasswordError] = useState('');
  const [confirmError, setConfirmError] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [nameError, setNameError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const navigate = useNavigate();

  const validateEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const validatePhone = (phone) =>
    /^[6-9]\d{9}$/.test(phone);

  const isStrongPassword = (password) =>
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(password);

  const handleSignup = async (e) => {
    e.preventDefault();

    setPasswordError('');
    setConfirmError('');
    setPhoneError('');
    setNameError('');
    setSuccessMessage('');

    if (name.trim().length < 2) {
      setNameError('Name must be at least 2 characters.');
      return;
    }

    if (!validateEmail(email)) {
      setSuccessMessage('Please enter a valid email.');
      return;
    }

    if (!validatePhone(phone)) {
      setPhoneError('Enter a valid 10-digit phone number.');
      return;
    }

    if (!isStrongPassword(password)) {
      setPasswordError('Password must be at least 8 characters, include uppercase, lowercase, number, and special character.');
      return;
    }

    if (password !== confirmPassword) {
      setConfirmError('Passwords do not match.');
      return;
    }

    if (!role) {
      setSuccessMessage('Please select a role.');
      return;
    }

    const payload = { name, email, phone, password, role }; 

    try {
      const response = await fetch('http://localhost:5175/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (response.status === 201) {
        setSuccessMessage('Successfully signed up!!!');
        setTimeout(() => navigate('/'), 2000);
      } else {
        setSuccessMessage(result.message || 'Signup failed.');
      }
    } catch (error) {
      setSuccessMessage('Server error: ' + error.message);
    }
  };

  return (
    <div className="login-container">
      <h2>Sign Up</h2>
      <form onSubmit={handleSignup} className="login-form">
        <div className="login-field">
          <label>Name:</label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
          {nameError && <small className="error-message">{nameError}</small>}
        </div>

        <div className="login-field">
          <label>Email:</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>

        <div className="login-field">
          <label>Phone Number:</label>
          <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} required />
          {phoneError && <small className="error-message">{phoneError}</small>}
        </div>

        <div className="login-field">
          <label>Role:</label>
          <select value={role} onChange={(e) => setRole(e.target.value)} required>
            <option value="">Select Role</option>
            <option value="Administrator">Administrator</option>
            <option value="Developer">Developer</option>
          </select>
        </div>

        <div className="login-field">
          <label>Password:</label>
          <div className="password-wrapper">
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <span onClick={() => setShowPassword(!showPassword)} className="eye-icon">
              {showPassword ? <FaEye /> : <FaEyeSlash />}
            </span>
          </div>
          {passwordError && <small className="error-message">{passwordError}</small>}
        </div>

        <div className="login-field">
          <label>Confirm Password:</label>
          <div className="password-wrapper">
            <input
              type={showConfirmPassword ? 'text' : 'password'}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
            <span onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="eye-icon">
              {showConfirmPassword ? <FaEye /> : <FaEyeSlash />}
            </span>
          </div>
          {confirmError && <small className="error-message">{confirmError}</small>}
        </div>

        <button type="submit" className="login-button">Create Account</button>

        {successMessage && <p className="success-message">{successMessage}</p>}
      </form>
    </div>
  );
};

export default SignupForm;

