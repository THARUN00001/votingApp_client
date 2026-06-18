import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { jwtDecode } from "jwt-decode";
import Navbar from "../components/navbar"
import { useNavigate } from 'react-router-dom';
import { io } from "socket.io-client";
	const socket = io("http://localhost:4000");

function DiscoverPolls({user}) {
	
	const navigate = useNavigate(); 

  const [polls, setPolls] = useState([]);
//   useEffect(() => {
// 	socket.on("connect", () => {
//   console.log("User connected : " + socket.id); 
		
// });
	

//   });


var UID = user.userId;


 
 	

  function handleThisQuestionClick(poll){
	
	console.log("clicked");
	// console.log(poll);
	 
	navigate('/voting', {state :poll}); 
	

//NO USE OF THIS COMMENTED PART because the pole details are sent throug frontend insted of req backend by poll-ID


	// 	axios.get(`http://localhost:4000/choosePoll/${poll.id}`, { withCredentials: true } )
	//   .then((res) => {
	
	// 	// If response is an object, wrap it in an array
	// 	// // const data =  res.data.result
	// 	// console.log(data);
		
	// 	// setPolls(data);
	//   })
	//   .catch((err) => {
	// 	console.error("Error fetching polls:", err);
	//   });




  }




  useEffect(() => {
	axios.post("http://localhost:4000/discoverPolls", UID, { withCredentials: true } )
	  .then((res) => {
	
		// If response is an object, wrap it in an array
		const data =  res.data.result
		// console.log(data);
		
		setPolls(data);
	  })
	  .catch((err) => {
		console.error("Error fetching polls:", err);
	  });

	  
  }, []);


  return (
	<div className='mainBox'>
				<Navbar name={"Discover Polls"}/>

	  <div>
		{polls.map((poll) => (
          <div className='quesAndOptDiv' key={poll.id}>
            <h2>{poll.question}</h2>
            <div >
              {poll.options && poll.options.map((opt, index) => (
                <div key={opt.id}>  <p style={{margin:"10px"}}> <span style={{ fontSize: "15px" }} >{index + 1}{`)`} </span>  <span style={{ fontSize: "20px" }}> {opt.text}</span> </p> </div>
              ))}
            </div>
			<button className='chooseButton' type='button' value={poll} onClick={(element)=> handleThisQuestionClick(poll) }>
				vote for this question
			</button>
		  </div>
		))}
	  </div>
	</div>
  );
}

export default DiscoverPolls;
