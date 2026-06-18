import React from "react";
import Navbar from "../components/navbar"
import DashboardTopButtons from "../components/dashboardTopButtons";

function Dashboard({user}){
	console.log(user);
	
	return(
	<div>
			<Navbar name="User Dashboard"/>
		<DashboardTopButtons  user={user} />
	</div>
	)
}

export default Dashboard;
