import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { jwtDecode } from "jwt-decode";
import Navbar from "../components/navbar"

import { useNavigate } from 'react-router-dom';




function ViewAllPolls({ user }) {
  const navigate = useNavigate();
  var UID = user.userId;
  console.log(UID);



  const [polls, setPolls] = useState([]);





  function handleViewInsights(poll) {

console.log("DEAASDSADASDDDDDDDDDDDDDDDDDDDD");
console.log(poll);
console.log("DEAASDSADASDDDDDDDDDDDDDDDDDDDD");


    const pollOptions = poll.options;

    const pollOptionsIDs = []


    pollOptions.forEach(element => {
      pollOptionsIDs.push(element.id);
    });






navigate('/pollInsights', { state: { poll, pollOptionsIDs } });

  }




  useEffect(() => {
    axios.post("http://localhost:4000/getAllPolls", UID, { withCredentials: true })
      .then((res) => {


        // If response is an object, wrap it in an array
        const data = res.data.result
        setPolls(data);
      })
      .catch((err) => {
        console.error("Error fetching polls:", err);
      });


  }, []);
  console.log(polls);


  return (
    <div className='mainBox'>
      <Navbar name={"My Polls"} />

      <div >
        {polls.map((poll) => (
          <div className='quesAndOptDiv' key={poll.id}>
            <h2>{poll.question}</h2>
            <div >
              {poll.options && poll.options.map((opt, index) => (
                <div key={opt.id}>  <p style={{margin:"10px"}}> <span style={{ fontSize: "15px" }} >{index + 1}{`)`} </span>  <span style={{ fontSize: "20px" }}> {opt.text}</span> </p> </div>
              ))}
            </div>
            <button className='chooseButton' type='button' value={poll} onClick={(element) => handleViewInsights(poll)}>
              View Poll insights
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ViewAllPolls;
