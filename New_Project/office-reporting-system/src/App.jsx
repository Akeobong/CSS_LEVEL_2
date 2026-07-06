import {BrowserRouter, Routes, Route} from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import SubmitReport from "./pages/SubmitReport";
import Reports from "./pages/Reports";
import Tasks from "./pages/Tasks";
import Analytics from "./pages/Analytics";

function Layout({children}){
return <div className="layout">
<Sidebar/>
<main>{children}</main>
</div>
}

export default function App(){
return <BrowserRouter>
<Layout>
<Routes>
<Route path="/" element={<Dashboard/>}/>
<Route path="/report" element={<SubmitReport/>}/>
<Route path="/reports" element={<Reports/>}/>
<Route path="/tasks" element={<Tasks/>}/>
<Route path="/analytics" element={<Analytics/>}/>
</Routes>
</Layout>
</BrowserRouter>
}