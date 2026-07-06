import {Link} from "react-router-dom";

export default function Sidebar(){
return <aside>
<h1>ORS</h1>
<p>Office Reporting System</p>

<nav>
<Link to="/">Dashboard</Link>
<Link to="/report">Submit Report</Link>
<Link to="/reports">My Reports</Link>
<Link to="/tasks">Tasks</Link>
<Link to="/analytics">Analytics</Link>
</nav>

<footer>
David John<br/>
Web Developer
</footer>
</aside>
}