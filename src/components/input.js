import * as React from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';

function BasicTextFields(props) {
	return (
		<Box
		 	sx={{width: "70%"}}
		
			
			noValidate
			autoComplete="off"
		>


			<TextField
			 sx={{width: "100%"}}
			   className= {props.className}
				variant= {props.variant}
				name={props.name}
				label= {props.label}
				onChange={props.onChange}
				
			/>
		</Box>
	);
}

export default BasicTextFields;