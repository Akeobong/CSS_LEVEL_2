export default function Dashboard(){
return <section>
<h2>Good morning, David 👋</h2>
<p>Web Development Department</p>

<div className="cards">
<div>Reports Submitted<h3>24</h3></div>
<div>Pending Review<h3>8</h3></div>
<div>Tasks Completed<h3>86%</h3></div>
<div>Attendance<h3>95%</h3></div>
</div>

<h2>Recent Reports</h2>
<div className="panel">
Web Development - Fixed authentication bug ✅<br/>
Digital Marketing - Campaign assets pending<br/>
UI/UX - Dashboard wireframes approved
</div>
</section>
}