import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, TextField, Button, Typography, Container } from '@mui/material';
import { jwtDecode } from "jwt-decode";




const RegisterFormMUI = () => {
 const navigate = useNavigate(); 
 	const [formData, setFormData] = useState({
		Name: '',
		email: '',
		password: '',
		confirmPassword: '',
	});

	const [errors, setErrors] = useState({});
	const [isSubmitted, setIsSubmitted] = useState(false);

	const handleChange = (e) => {
		const { name, value } = e.target;
		setFormData({
			...formData,
			[name]: value,
		});
	};

	const validate = () => {
		let tempErrors = {};
		tempErrors.Name = formData.Name ? "" : "Name is required.";
		tempErrors.email = (/\S+@\S+\.\S+/).test(formData.email) ? "" : "Email is not valid.";
		tempErrors.password = formData.password.length >= 6 ? "" : "Password must be at least 6 characters.";
		tempErrors.confirmPassword = formData.confirmPassword === formData.password ? "" : "Passwords do not match.";
		setErrors(tempErrors);
		return Object.values(tempErrors).every(x => x === "");
	};
// const receivedError = false;
	const  handleSubmit = async (e) => {
		e.preventDefault();
		if (validate()) {
			try {
				const response = await fetch('http://localhost:4000/registerRoute', {
					method: 'POST',
					headers: {
						'Content-Type': 'application/json',
					},
					 body: JSON.stringify({
                        name: formData.Name, // Pass 'Name' from state to 'name' in JSON
                        email: formData.email,
                        password: formData.password
                    }),
					credentials: 'include'
					   
				});
				const data = await response.json();
				console.log(data);
				
      if (response.ok) {
       
    //     localStorage.setItem('user', data.user);
		

	// 		// console.log(data.isRegisteredAndLoggedIn);
	// const userdecoded = localStorage.getItem('token');
	// const decoded = jwtDecode(userdecoded);

	// console.log(decoded);
	
	// console.log("LLL");
	
	// console.log(token);
	
    //    if (token) {
		 navigate('/dashboard'); 
	//    }else{
	// 	navigate("/register");
	//    }
      } else {
        alert(data.error || 'Registration failed.');
      }
			}catch(e){

			}



			setIsSubmitted(true);
			setFormData({
				Name: '',
				email: '',
				password: '', 
				confirmPassword: ''
			});
		}
	};

	return (
		<Container component="main" maxWidth="xs">
			<Box
				sx={{
					display: 'flex',
					flexDirection: 'column',
					alignItems: 'center',
					mt: 8,
				}}
			>
				<Typography component="h1" variant="h5">
					Register
				</Typography>
		
				<Box component="form" onSubmit={handleSubmit}  sx={{ mt: 1 }}>
					<TextField
						margin="normal"
						required
						fullWidth
						label="Name"
						name="Name"
						value={formData.Name}
						onChange={handleChange}
						error={!!errors.Name}
						helperText={errors.Name}
					/>
					<TextField
						margin="normal"
						required
						fullWidth
						label="Email Address"
						name="email"
						value={formData.email}
						onChange={handleChange}
						error={!!errors.email}
						helperText={errors.email}
					/>
					<TextField
						margin="normal"
						required
						fullWidth
						name="password"
						label="Password"
						type="password"
						value={formData.password}
						onChange={handleChange}
						error={!!errors.password}
						helperText={errors.password}
					/>
					<TextField
						margin="normal"
						required
						fullWidth
						name="confirmPassword"
						label="Confirm Password"
						type="password"
						value={formData.confirmPassword}
						onChange={handleChange}
						error={!!errors.confirmPassword}
						helperText={errors.confirmPassword}
					/>
					<Button
						type="submit"
						fullWidth
						variant="contained"
						sx={{ mt: 3, mb: 2 }}
					>
						Register
					</Button>
				</Box>
			</Box>
		</Container>
	);
};

export default RegisterFormMUI;