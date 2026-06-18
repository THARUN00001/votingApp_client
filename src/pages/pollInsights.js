import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

import { io } from "socket.io-client";
import { socket } from "../socket";
import Navbar from "../components/navbar"
import axios from "axios";

function PollInsights() {

	const [voteData, setVoteData] = useState([])




	const location = useLocation();
	const { state } = location;

	const pollOptionsIDs = [location.state.pollOptionsIDs][0]
	const pollDetails = [location.state.poll][0]
	// const data = [JSON.stringify(location.state)]

	console.log(voteData);

	console.log("LLLLLLLLLLLLLLLL");
	console.log(pollDetails);



	var pollID = pollDetails.id;
	var numberOfVotes = 0;





	function getTotalVoteCount() {
		console.log("XXXXXXXXXXXXXXXXXX");
		console.log(voteData);



		voteData.forEach(element => {
			numberOfVotes = element._count?.votes + numberOfVotes
			console.log(numberOfVotes);
		});
	}
	getTotalVoteCount()


	useEffect(() => {
		axios.post(
			"http://localhost:4000/getPollInsights",
			pollOptionsIDs,
			{ withCredentials: true }
		)
			.then((res) => {
				console.log(res.data.pollInsights);

				setVoteData(res.data.pollInsights);
			})
			.catch((err) => {
				console.log(err);
			});

	}, []);



	useEffect(() => {
		if (!socket.connected) {
			socket.connect(); // ✅ only connects once
		}
		console.log("0");

		socket.emit("joinPoll", pollID);
		console.log("1");


		socket.on("voteUpdate", (updatedVotes) => {
			console.log(voteData);

			setVoteData(updatedVotes.updatedVotes)
			console.log(voteData);
		
		});

		return () => {
			console.log("3");
			 // ✅ cleanup listener only
		};
	}, [socket]);

	return (
		<div className="mainBox">
			{/* <p key={1} id="1" value={pollDetails}>
			{pollDetails.id}
		</p> */}
			<Navbar name={"Poll Insights"} />
			<div className="heading">
				<h1>
					{pollDetails.question}
				</h1>
				<p>{numberOfVotes} users have voted on this poll.</p>


				<div className="insightsDiv">

					{voteData.map((vote, index) => {


						return (


							<div className="individualOptDiv">
								<p>
									opt {index + 1}:
								</p>
								<div className="individualOptDivRight" >

									<h2 >
										{vote.text}
									</h2>

									{/* 					
							{console.log("RRR")}
							{console.log(numberOfVotes) }
							{console.log("RRR")} */}
									<progress className="progressBar" value={vote._count?.votes} max={numberOfVotes} />
									<p>
										{vote._count?.votes} /  {numberOfVotes} voted for this option
									</p>
								</div>

							</div>


						)
					})}




				</div>

			</div>

		</div>
	)




}

export default PollInsights;