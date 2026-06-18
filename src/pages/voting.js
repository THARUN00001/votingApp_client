import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../components/navbar"
import { jwtDecode } from "jwt-decode";
import axios from "axios";
import { io } from "socket.io-client";
import { socket } from "../socket";
import { useNavigate } from 'react-router-dom';


function Voting({ user }) {
	const location = useLocation();
	const { state } = location;
	// console.log(location.state);
	const navigate = useNavigate();
	const pollDetails = [location.state]
	const pollID = pollDetails[0].id
	var allOptsIDs = [];
	// console.log(pollID);

	var UID = user.userId;

	console.log("voting");

	function handleSubmit() {
		document.querySelector(".voteCastBtn").style.display = "none";

	}

	// action={"http://localhost:4000/castMyVote"}

	const handeVoteCast = async (e) => {
		e.preventDefault(); // Stop page reload




		// Extract data from the form
		const formData = new FormData(e.currentTarget);
		var votedOptionID =  formData.get("option");
		const payload = {
			pollId: formData.get("pollID"), // Matches your input 'name'
			optionId: formData.get("option"), // Matches your radio 'name'
			allOptsIDs: allOptsIDs
		};
		var voteData =  payload;
		console.log("PPPPPPPPPPP");
		console.log(voteData);
		console.log(voteData);
		




		// Validation: ensure an option was selected
		if (!payload.optionId) {
			alert("Please select an option!");
			return;
		}

		try {
			const response = await axios.post('http://localhost:4000/castMyVote', payload, {
				withCredentials: true // Send your JWT cookie
			});

			if (response.status === 200 || response.status === 201) {
				console.log(voteData);
				


				alert("Vote casted!");
				navigate('/discoverPolls');
			}
		} catch (error) {
			console.error("Error casting vote:", error);
			alert(error.response?.data?.message || "Something went wrong");
		}
	};




	useEffect(() => {
		if (!socket.connected) {
			socket.connect(); // ✅ only connects once
		}
		console.log("0");

		socket.emit("joinPoll", pollID);
		console.log("1");

		

		return () => {
			console.log("3");
			socket.off("voteUpdate"); // ✅ cleanup listener only
		};
	}, [pollID]);










	return (
		<div className="mainBox">
			<Navbar name={"Voting"} />
			<ul>
				{pollDetails.map((poll) => (

					<div>
						<div>
							<h2>{poll.question}</h2>

						</div>



						<form method="post" onSubmit={handeVoteCast}>
							<input style={{ display: "none" }} readOnly name="pollID" value={pollDetails[0].id} />

							{poll.options && poll.options.map((opt) => {
								{ allOptsIDs.push(opt.id) }
								return (
									<div className="optionsDiv" key={opt.id}>
										<input
											value={opt.id}
											className="optionsInput"
											type="radio"
											id={opt.id}
											name="option"
										/>
										<label className="optionsLabel" htmlFor={opt.id}>{opt.text}</label>
									</div>
								)
							})}
							<center>
								<button onClick={handleSubmit} className="voteCastBtn" type='submit'>
									Cast Vote
								</button>
							</center>
						</form>


					</div>

				))}
			</ul>
		</div>
	)

}

export default Voting;