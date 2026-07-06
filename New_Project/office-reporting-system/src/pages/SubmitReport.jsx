export default function SubmitReport(){
return <section>
<h2>Submit Daily Report</h2>

<div className="panel">
<label>Date</label>
<input type="date"/>

<label>Department</label>
<select>
<option>Web Development</option>
<option>Media</option>
<option>Digital Marketing</option>
<option>UI/UX</option>
<option>Customer Care</option>
</select>

<label>What did you work on?</label>
<textarea placeholder="Describe today's activities"/>

<label>Challenges</label>
<textarea placeholder="Challenges faced"/>

<button>Submit Report</button>
</div>
</section>
}