import React, { useState } from "react";
import Navbar from "../components/navbar"
import Input from "../components/input";
import { useNavigate } from 'react-router-dom';
import { Box, Button, Typography, IconButton } from "@mui/material";
import AddCircleRoundedIcon from '@mui/icons-material/AddCircleRounded';
import { jwtDecode } from "jwt-decode";

function CreatePoll({ user }) {
 const navigate = useNavigate(); 


 




	var UID = user.userId;


	const [options, setOptions] = useState([{ optionCount: 1, value: "" }]);


	//   const [formData, setFormData] = useState({
	// 	userID: UID,
	// 	Question: "",
	// 	options: [],
	//   });



	const [Question, setQuestion] = useState({
		Question: "",
	});

	const [opts, setOpts] = useState({

	});



	const handleQuestionChange = (e) => {
		const { name, value } = e.target;
		setQuestion({
			...Question,
			[name]: value
		});



	};

	const handleOptionChange = (e) => {
		const { name, value } = e.target;
		setOpts({
			...opts,
			[name]: value
		});

	};



	function addOption() {
		setOptions([...options,
		{ optionCount: options.length + 1, value: "" }
		]);


	}




	const handleSubmit = async (e) => {

		var formData = [
			{ "UserID": UID }, Question, opts
		]



		e.preventDefault()



		try {
			const response = await fetch("http://localhost:4000/createPoll", {
				method: "POST",
				headers: {
					'Content-Type': 'application/json',
				}, body: JSON.stringify(formData),
				     credentials: 'include',
			})
			console.log(response.status);
			if (response.status === 200) {
					 navigate('/dashboard'); 
			}
		} catch (err) {
			console.log(err);

			alert('An error occurred. Please try again.');
		}
	}



	return (
		<Box>
			<Navbar name={"Create New Poll"} />
			<Box sx={{ justifyItems: "center", marginTop: "10%" }}>
				<Typography variant="h6">
					Create New Poll
				</Typography>
			</Box>
			<Box sx={{ display: "flex" }} className="pollBox" >
				<Input

					className="UID"
					name="UID"
					value={UID}

				/>
				<Input
					className="pollQuestion"
					margin="normal"
					required
					fullWidth
					variant="outlined"
					name="Question"
					label="Question"
					onChange={handleQuestionChange}

				/>


				{
					options.map((option, index) => (
						<Input

							key={option.optionCount}
							className="pollOption"
							variant="standard"
							name={`option${option.optionCount}`}
							label={`option ${option.optionCount}`}
							onChange={handleOptionChange}
						/>
					))
				}


			</Box>
			<Box sx={{ display: "flex", flexDirection: "column", flexWrap: "wrap", alignContent: "center" }}>
				<Box onClick={addOption} sx={{ alignSelf: "anchor-center" }} >
					<IconButton aria-label="delete" size="large">
						<AddCircleRoundedIcon />
					</IconButton>
				</Box>
				<Button onClick={handleSubmit} sx={{ display: "flex", width: "40%", backgroundColor: "black", color: "white" }}>
					submit
				</Button>
			</Box>


		</Box>
	)
}

export default CreatePoll;