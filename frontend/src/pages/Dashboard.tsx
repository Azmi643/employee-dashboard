import React, { useState } from 'react';
import { 
  Building2, LayoutDashboard, Users, CreditCard, CalendarDays, Menu, 
  Search, Plus, Bell, User, Settings, LogOut, Wallet, Calendar, 
  ShieldCheck, X, Edit2, Check 
} from 'lucide-react';
import { 
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, 
  PieChart, Pie, Cell, Tooltip, Legend, BarChart, Bar 
} from 'recharts';

// --- Mini Components ---
const KPICard = ({ title, value, icon: Icon, trend, trendColor, subtext }) => (
  <div className="bg-white p-4 sm:p-6 rounded-xl border border-slate-200 shadow-sm flex items-start justify-between">
    <div>
      <p className="text-slate-500 text-sm font-medium mb-1">{title}</p>
      <h4 className="text-2xl sm:text-3xl font-bold text-slate-800">{value}</h4>
      {trend && <p className={`text-xs font-semibold mt-2 ${trendColor}`}>{trend}</p>}
      {subtext && <p className="text-xs text-slate-500 mt-2">{subtext}</p>}
    </div>
    <div className="bg-blue-50 p-3 rounded-lg text-blue-600">
      <Icon size={24} />
    </div>
  </div>
);

const Toggle = ({ isEnabled, onToggle }) => (
  <div 
    onClick={onToggle} 
    className={`w-10 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors ${isEnabled ? 'bg-blue-600' : 'bg-slate-300'}`}
  >
    <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${isEnabled ? 'translate-x-4' : 'translate-x-0'}`}></div>
  </div>
);

// --- Mock Data ---
const initialEmployees = [
  {id: 1, name: "Meera Mehta", email: "meera.mehta@northwind.co", dept: "Engineering", role: "Backend Engineer", joined: "Aug 12, 2024", salary: "₹77,70,000", city: "Delhi" },
  
  {id: 2, name: "Ananya Verma", email: "ananya.verma@northwind.co", dept: "HR", role: "People Ops", joined: "Jun 1, 2024", salary: "₹1,03,50,000", city: "Jaipur" },
  {id: 3, name: "Priya Malhotra", email: "priya.malhotra@northwind.co", dept: "Sales", role: "BDR", joined: "Apr 1, 2024", salary: "₹1,08,50,000", city: "Mumbai" },
  {id: 4, name: "Sara Bose", email: "sara.bose@northwind.co", dept: "Marketing", role: "Content Strategist", joined: "Jan 27, 2023", salary: "₹1,13,50,000", city: "Pune" },
  {id: 5, name: "Sara Joshi", email: "sara.joshi@northwind.co", dept: "Design", role: "UX Researcher", joined: "Nov 27, 2022", salary: "₹39,50,000", city: "Bangalore" },
  {id:6, name: "Vikram Singh", email: "vikram@northwind.co", dept: "Sales", role: "Lead", joined: "Mar 20, 2025", salary: "₹1,20,00,000", city: "Delhi" },
  {id:7, name: "Kavita Joshi", email: "kavita@northwind.co", dept: "Design", role: "UI/UX", joined: "Apr 5, 2025", salary: "₹88,00,000", city: "Jaipur" },
  {id:8,name: "Amit Verma", email: "amit@northwind.co", dept: "Engineering", role: "Backend", joined: "May 12, 2025", salary: "₹99,00,000", city: "Mumbai" },
  {id:9,name: "Neha Gupta", email: "neha@northwind.co", dept: "HR", role: "Admin", joined: "Jun 1, 2025", salary: "₹75,00,000", city: "Pune" },
  {id:10, name: "Sanjay Kumar", email: "sanjay@northwind.co", dept: "Sales", role: "Executive", joined: "Jul 8, 2025", salary: "₹60,00,000", city: "Bangalore" },
  {id:11, name: "Isha Desai", email: "isha@northwind.co", dept: "Marketing", role: "SEO", joined: "Aug 15, 2025", salary: "₹85,00,000", city: "Delhi" },
  {id:12, name: "Arjun Reddy", email: "arjun@northwind.co", dept: "Engineering", role: "Frontend", joined: "Sep 22, 2025", salary: "₹1,05,00,000", city: "Jaipur" },
  {id:13, name: "Kiran Patel", email: "kiran@northwind.co", dept: "Design", role: "Graphic", joined: "Oct 30, 2025", salary: "₹70,00,000", city: "Mumbai" },
  {id:14, name: "Rahul Mishra", email: "rahul@northwind.co", dept: "HR", role: "Recruiter", joined: "Nov 5, 2025", salary: "₹80,00,000", city: "Pune" },
  {id:15, name: "Sunita Nair", email: "sunita@northwind.co", dept: "Sales", role: "Manager", joined: "Dec 12, 2025", salary: "₹1,40,00,000", city: "Bangalore" },
  {id:16, name: "Deepak Sharma", email: "deepak@northwind.co", dept: "Engineering", role: "DevOps", joined: "Jan 5, 2026", salary: "₹1,25,00,000", city: "Delhi" },
  {id:17, name: "Anita Bose", email: "anita@northwind.co", dept: "Marketing", role: "Content", joined: "Feb 10, 2026", salary: "₹90,00,000", city: "Jaipur" },
  {id:18, name: "Manish Tyagi", email: "manish@northwind.co", dept: "Engineering", role: "QA", joined: "Mar 15, 2026", salary: "₹85,00,000", city: "Mumbai" },
  {id:19, name: "Pooja Hegde", email: "pooja@northwind.co", dept: "Design", role: "Animator", joined: "Apr 2, 2026", salary: "₹92,00,000", city: "Pune" },
  {id:20, name: "Vijay Malya", email: "vijay@northwind.co", dept: "Sales", role: "Lead", joined: "Apr 10, 2026", salary: "₹1,50,00,000", city: "Bangalore" },
  {id:21, name: "Richa Chaddha", email: "richa@northwind.co", dept: "HR", role: "L&D", joined: "Apr 25, 2026", salary: "₹95,00,000", city: "Delhi" },
  {id:22,name: "Tushar Kapoor", email: "tushar@northwind.co", dept: "Engineering", role: "Cloud", joined: "May 5, 2026", salary: "₹1,15,00,000", city: "Pune" },
  {id:23, name: "Megha Gulzar", email: "megha@northwind.co", dept: "Marketing", role: "PR", joined: "May 15, 2026", salary: "₹1,00,00,000", city: "Jaipur" },
  {id:24, name: "Kabir Singh", email: "kabir@northwind.co", dept: "Design", role: "Director", joined: "May 20, 2026", salary: "₹1,60,00,000", city: "Mumbai" },
  {id:25, name: "Zoya Khan", email: "zoya@northwind.co", dept: "Engineering", role: "Tech Lead", joined: "May 25, 2026", salary: "₹1,45,00,000", city: "Bangalore" },
  {id:26, name: "Rahul Dravid", email: "rahuld@northwind.co", dept: "Sales", role: "Manager", joined: "Jun 1, 2026", salary: "₹1,30,00,000", city: "Delhi" },
  {id:27, name: "Sana Khan", email: "sana@northwind.co", dept: "HR", role: "Manager", joined: "Jun 5, 2026", salary: "₹1,10,00,000", city: "Pune" },
  {id:28, name: "Vicky Kaushal", email: "vicky@northwind.co", dept: "Engineering", role: "SDE", joined: "Jun 8, 2026", salary: "₹1,35,00,000", city: "Jaipur" },
  {id:29, name: "Riya Sharma", email: "riya@northwind.co", dept: "Design", role: "UI Designer", joined: "Jun 9, 2026", salary: "₹95,00,000", city: "Mumbai" },
  {id:30, name: "Azmi", email: "azminew@12gmail.com", dept: "Design", role: "Frontend Engineer", joined: "Jun 10, 2026", salary: "₹15,000", city: "Delhi" }


];

const trendData = [
  { name: 'Jan', count: 120 }, { name: 'Feb', count: 125 }, { name: 'Mar', count: 132 },
  { name: 'Apr', count: 140 }, { name: 'May', count: 145 }, { name: 'Jun', count: 156 },
];

const departmentData = [
  { name: 'Engineering', value: 65, color: '#3b82f6' },
  { name: 'Design', value: 20, color: '#8b5cf6' },
  { name: 'Sales', value: 35, color: '#10b981' },
  { name: 'HR', value: 15, color: '#f59e0b' },
];

const leaveData = [
  { name: 'Jan', Sick: 12, Earned: 20, Unpaid: 5 },
  { name: 'Feb', Sick: 15, Earned: 15, Unpaid: 2 },
  { name: 'Mar', Sick: 8, Earned: 25, Unpaid: 0 },
  { name: 'Apr', Sick: 20, Earned: 10, Unpaid: 8 },
];

const pendingRequests = [
  { id: 'REQ-802', name: 'Rohan Das', type: 'Sick Leave', days: '2 days' },
  { id: 'REQ-803', name: 'Sneha Roy', type: 'Earned Leave', days: '5 days' },
  { id: 'REQ-804', name: 'Amit Kumar', type: 'Work from Home', days: '1 day' },
];

// --- Main Component ---
const Dashboard = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [activePage, setActivePage] = useState('dashboard');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Data States
  const [employees, setEmployees] = useState(initialEmployees);
  const [settings, setSettings] = useState({ leaveRequests: true, payrollRun: true, newJoiners: false, weeklyDigest: true });

  // Filters State
  const [filterCity, setFilterCity] = useState('All');
  const [filterDept, setFilterDept] = useState('All');

  // Salary Edit State
  const [editingSalaryId, setEditingSalaryId] = useState(null);
  const [editSalaryValue, setEditSalaryValue] = useState("");

  const totalCount = employees.length;
  
  const handleToggle = (key) => setSettings({ ...settings, [key]: !settings[key] });

  const handleAddEmployee = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const numericSal = Number(formData.get('salary'));
    
    const newEmp = {
      id: `EMP00${employees.length + 1}`,
      name: formData.get('name'),
      email: formData.get('email'),
      dept: formData.get('dept'),
      role: formData.get('role'),
      status: formData.get('status'),
      joined: formData.get('date'),
      salary: numericSal.toLocaleString('en-IN'),
      numericSalary: numericSal,
      city: formData.get('city') || "Unassigned"
    };
    
    setEmployees([newEmp, ...employees]);
    setIsAddModalOpen(false);
  };

  const handleSaveSalary = (id) => {
    const numericSal = Number(editSalaryValue.replace(/,/g, ''));
    if(!isNaN(numericSal) && numericSal > 0) {
      setEmployees(employees.map(emp => 
        emp.id === id ? { ...emp, numericSalary: numericSal, salary: numericSal.toLocaleString('en-IN') } : emp
      ));
    }
    setEditingSalaryId(null);
  };
  

  // Unique lists for filters
  const uniqueCities = ["All", ...new Set(employees.map(e => e.city))];
  const uniqueDepts = ["All", ...new Set(employees.map(e => e.dept))];

  // Filter logic
  // Combined Filter logic (Search + City + Dept)
  const filteredEmployees = employees.filter(emp => {
    // 1. Search bar ka logic (Naam se search karne ke liye)
    const matchSearch = searchTerm.trim() === "" || emp.name.toLowerCase().includes(searchTerm.toLowerCase());
    
    // 2. Dropdown filters ka logic (City aur Dept)
    const matchCity = filterCity === 'All' || emp.city === filterCity;
    const matchDept = filterDept === 'All' || emp.dept === filterDept;
    
    // Teeno conditions match honi chahiye
    return matchSearch && matchCity && matchDept;
  });
  const totalAnnualSalary = employees.reduce((acc, emp) => {
  // 1. emp.salary se ₹ aur comma (,) hata do
  // 2. Phir usse Number mein badlo
  const cleanSalary = String(emp.salary).replace(/[₹,]/g, ''); 
  return acc + (Number(cleanSalary) || 0);
}, 0);

const payrollAmount = totalAnnualSalary / 12;


console.log({editingSalaryId, editSalaryValue, totalAnnualSalary, payrollAmount});
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md text-center">
          <div className="bg-blue-600 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4 text-white">
            <Building2 size={24} />
          </div>
          <h1 className="text-2xl font-bold text-slate-900 mb-2">Northwind HR</h1>
          <p className="text-slate-500 text-sm mb-8">Sign in to admin console</p>
          <button 
            onClick={() => setIsLoggedIn(true)} 
            className="w-full bg-[#0b172a] text-white py-3 rounded-lg font-semibold hover:bg-slate-800 transition"
          >
            Sign In
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900 relative overflow-hidden">
      {/* Sidebar */}
      <aside className={`bg-[#0b172a] text-white p-4 sm:p-6 flex-shrink-0 flex flex-col justify-between transition-all duration-300 absolute md:static z-20 h-full ${isSidebarOpen ? 'w-64 translate-x-0' : '-translate-x-full md:translate-x-0 md:w-20'}`}>
        <div>
          <div className="flex items-center gap-3 mb-10">
            <div className="bg-blue-600 p-2 rounded-lg flex-shrink-0"><Building2 size={20} /></div>
            {isSidebarOpen && (<div><h1 className="font-bold text-sm truncate">Northwind HR</h1><p className="text-[10px] text-slate-400">Admin Console · v2.4</p></div>)}
          </div>
          <nav className="space-y-8">
            <div onClick={() => { setActivePage('dashboard'); if(window.innerWidth < 768) setIsSidebarOpen(false); }} className="cursor-pointer">
              {isSidebarOpen && <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3">Overview</p>}
              <div className={`flex items-center gap-4 py-1 ${activePage === 'dashboard' ? 'text-blue-400' : 'hover:text-blue-400'}`}><LayoutDashboard size={20} /> {isSidebarOpen && <span className="font-medium text-sm">Dashboard</span>}</div>
            </div>
            <div>
              {isSidebarOpen && <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3">Manage</p>}
              
              <div onClick={() => { setActivePage('employees'); if(window.innerWidth < 768) setIsSidebarOpen(false); }} className={`flex items-center gap-4 py-1 cursor-pointer ${activePage === 'employees' ? 'text-blue-400' : 'hover:text-blue-400'}`}>
                <Users size={20} /> {isSidebarOpen && <span className="font-medium text-sm">Employees</span>}
              </div>
              
              <div onClick={() => { setActivePage('salaries'); if(window.innerWidth < 768) setIsSidebarOpen(false); }} className={`flex items-center gap-4 py-1 mt-2 cursor-pointer ${activePage === 'salaries' ? 'text-blue-400' : 'hover:text-blue-400'}`}>
                <CreditCard size={20} /> {isSidebarOpen && <span className="font-medium text-sm">Salaries</span>}
              </div>
              
            
            </div>
          </nav>
        </div>
        <div className="space-y-4 pt-6 border-t border-slate-700">
           {isSidebarOpen && <div className="bg-blue-950 p-4 rounded-lg"><p className="text-xs font-bold mb-1">Need help?</p><p className="text-[10px] text-slate-400 mb-3">Reach out for assistance.</p><button className="w-full bg-blue-600 text-xs py-2 rounded font-bold">Contact support</button></div>}
           <div className="flex items-center gap-3"><div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center font-bold text-xs flex-shrink-0">AK</div>{isSidebarOpen && <div className="truncate"><p className="text-xs font-bold truncate">Ankit Kapoor</p><p className="text-[10px] text-slate-400 truncate">admin@northwind.co</p></div>}</div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-auto w-full">
        {/* Header */}
        <header className="h-20 bg-white border-b flex items-center justify-between px-4 sm:px-8 sticky top-0 z-30">
          
          <div className="flex items-center gap-3 sm:gap-4">
  <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 hover:bg-slate-100 rounded-lg text-slate-600 flex-shrink-0">
    <Menu size={20} />
  </button>
  <div className="hidden sm:block">
    <h2 className="text-xl font-bold">
      {activePage === 'dashboard' ? 'Dashboard' : 
       activePage === 'settings' ? 'Settings' : 
       activePage === 'salaries' ? 'Employee Salaries' : 'Employees'}
    </h2>
    <p className="text-slate-500 text-sm truncate max-w-xs">
      {activePage === 'settings' ? 'Company profile, policies and notifications' : 
       activePage === 'salaries' ? 'Manage and update employee compensation' : 
       activePage === 'employees' ? 'View and filter employee directory' : "Welcome back — here's what's happening today."}
    </p>
  </div>
</div>

<div className="flex items-center gap-3 sm:gap-4">
  
  {/* YAHAN KARENGE ADD: Bas is search wale div ko condition ke andar daal diya */}
  {activePage === 'employees' && (
    <div className="relative hidden md:block">
      <Search className="absolute left-3 top-2.5 text-slate-400" size={16} />
      <input 
        type="text"
        className="border rounded-lg pl-9 pr-4 py-1.5 text-sm w-48 sm:w-64 focus:outline-none focus:border-blue-500 bg-slate-50" 
        placeholder="Search employee by name..." 
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
    </div>
  )}
  {/* Condition yahan band ho gayi */}

  {/* Iske niche tumhare baaki ke button honge (jaise Add Employee, Bell icon, Profile etc.) */}
  
            <button onClick={() => setIsAddModalOpen(true)} className="flex items-center gap-1 sm:gap-2 bg-slate-900 text-white px-3 sm:px-5 py-2 rounded-lg text-xs sm:text-sm font-semibold hover:bg-slate-800 transition whitespace-nowrap">
              <Plus size={18} /> <span className="hidden sm:inline">Add employee</span>
            </button>
            
            <Bell size={22} className="text-slate-500 cursor-pointer hidden sm:block" />
            
            {/* User Profile Menu */}
            <div className="relative">
              <div onClick={() => setIsDropdownOpen(!isDropdownOpen)} className="w-8 h-8 sm:w-10 sm:h-10 bg-[#0b172a] rounded-full flex items-center justify-center text-xs sm:text-sm font-bold text-white cursor-pointer hover:bg-slate-800 transition flex-shrink-0">AK</div>
              {isDropdownOpen && (
                <div className="absolute right-0 mt-3 w-48 bg-white border border-slate-200 rounded-xl shadow-lg py-2 z-50">
                    <div className="px-4 py-2 border-b">
                        <p className="text-sm font-bold">Ankit Kapoor</p>
                        <p className="text-[10px] text-slate-500">Administrator</p>
                    </div>
                    <button 
  onClick={() => { setActivePage('settings'); setIsDropdownOpen(false); }} 
  className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 w-full"
>
  <User size={16}/> Profile
</button>

<button 
  onClick={() => { setActivePage('settings'); setIsDropdownOpen(false); }} 
  className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 w-full"
>
  <Settings size={16}/> Settings
</button>
                    <button onClick={() => setIsLoggedIn(false)} className="flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 w-full">
                        <LogOut size={16}/> Sign out
                    </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <div className="p-4 sm:p-8 space-y-6 sm:space-y-8">
          {activePage === 'dashboard' ? (
            <>
              {/* Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                <KPICard title="Total Employees" value={totalCount} icon={Users} trend="+3 this quarter" trendColor="text-emerald-600" />
                <KPICard title="Monthly Payroll" value={`₹${payrollAmount.toLocaleString('en-IN', {maximumFractionDigits: 0})}`} icon={Wallet} trend="+2.4% MoM" trendColor="text-emerald-600" />
                <KPICard title="On Leave Today" value="3" icon={Calendar} subtext="2 returning tomorrow" trendColor="text-slate-500" />
                <KPICard title="Pending Approvals" value="4" icon={ShieldCheck} trend="Needs review" trendColor="text-rose-500" />
              </div>
              
              {/* Charts Area */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
                <div className="col-span-1 lg:col-span-2 bg-white p-4 sm:p-6 rounded-xl border overflow-hidden">
                  <h3 className="font-bold text-lg">Headcount growth</h3>
                  <p className="text-slate-400 text-sm mb-4">Active employees over the last 6 months</p>
                  <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={trendData}>
                        <Area type="monotone" dataKey="count" stroke="#3b82f6" fill="#dbeafe" />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} />
                        <YAxis axisLine={false} tickLine={false} width={30} />
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>
                <div className="bg-white p-4 sm:p-6 rounded-xl border">
                  <h3 className="font-bold text-lg">Department mix</h3>
                  <p className="text-slate-400 text-sm mb-4">Headcount distribution</p>
                  <div className="h-48 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={departmentData} innerRadius={60} outerRadius={80} dataKey="value" paddingAngle={5}>
                          {departmentData.map((entry, index) => <Cell key={index} fill={entry.color} />)}
                        </Pie>
                        <Tooltip />
                        <Legend verticalAlign="bottom" height={36}/>
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
                <div className="col-span-1 lg:col-span-2 bg-white p-4 sm:p-6 rounded-xl border overflow-hidden">
                  <h3 className="font-bold text-lg">Leave activity</h3>
                  <p className="text-slate-400 text-sm mb-4">Type breakdown over the last 6 months</p>
                  <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={leaveData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} />
                        <YAxis axisLine={false} tickLine={false} width={30} />
                        <Tooltip />
                        <Bar dataKey="Sick" stackId="a" fill="#f87171" />
                        <Bar dataKey="Earned" stackId="a" fill="#fbbf24" />
                        <Bar dataKey="Unpaid" stackId="a" fill="#3b82f6" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
                <div className="bg-white p-4 sm:p-6 rounded-xl border">
                  <h3 className="font-bold text-lg mb-6">Pending approvals</h3>
                  <div className="space-y-6">
                    {pendingRequests.map((req, i) => (
                      <div key={i} className="flex justify-between items-center border-b pb-4">
                        <div className="text-sm">
                          <p className="font-bold text-base">{req.name}</p>
                          <p className="text-xs text-slate-500">{req.type} · {req.days}</p>
                        </div>
                        <span className="text-xs font-mono bg-slate-100 px-2 sm:px-3 py-1 rounded">{req.id}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          ) : activePage === 'settings' ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 items-start">
              <div className="bg-white p-4 sm:p-6 rounded-xl border border-slate-200 shadow-sm">
                <h3 className="font-bold text-[15px] mb-1">Company profile</h3>
                <p className="text-slate-500 text-[13px] mb-6">Shown across payslips and reports</p>
                <div className="space-y-5">
                  <div><label className="block text-[13px] font-semibold text-slate-800 mb-1.5">Company name</label><input type="text" defaultValue="Northwind Traders Pvt. Ltd." className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500" /></div>
                  <div><label className="block text-[13px] font-semibold text-slate-800 mb-1.5">Admin email</label><input type="email" defaultValue="admin@northwind.co" className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500" /></div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                    <div><label className="block text-[13px] font-semibold text-slate-800 mb-1.5">Annual leave quota (days)</label><input type="number" defaultValue="24" className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500" /></div>
                    <div><label className="block text-[13px] font-semibold text-slate-800 mb-1.5">Payroll day of month</label><input type="number" defaultValue="30" className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500" /></div>
                  </div>
                  <button onClick={() => alert("Settings Saved!")} className="mt-4 bg-[#0b172a] text-white px-5 py-2.5 rounded-lg text-[13px] font-semibold hover:bg-slate-800 transition w-full sm:w-auto">Save changes</button>
                </div>
              </div>

              <div className="bg-white p-4 sm:p-6 rounded-xl border border-slate-200 shadow-sm">
                <h3 className="font-bold text-[15px] mb-1">Notifications</h3>
                <p className="text-slate-500 text-[13px] mb-6">Choose what you get alerted about</p>
                <div className="space-y-6">
                  <div className="flex justify-between items-center gap-4 border-b border-slate-100 pb-5">
                    <div><p className="font-semibold text-[14px] text-slate-800">Leave requests</p><p className="text-[13px] text-slate-500 mt-0.5">Get notified when an employee applies for leave</p></div>
                    <Toggle isEnabled={settings.leaveRequests} onToggle={() => handleToggle('leaveRequests')} />
                  </div>
                  <div className="flex justify-between items-center gap-4 border-b border-slate-100 pb-5">
                    <div><p className="font-semibold text-[14px] text-slate-800">Payroll run</p><p className="text-[13px] text-slate-500 mt-0.5">Reminders before each monthly payroll cycle</p></div>
                    <Toggle isEnabled={settings.payrollRun} onToggle={() => handleToggle('payrollRun')} />
                  </div>
                  <div className="flex justify-between items-center gap-4 border-b border-slate-100 pb-5">
                    <div><p className="font-semibold text-[14px] text-slate-800">New joiners</p><p className="text-[13px] text-slate-500 mt-0.5">Alerts when a new employee is onboarded</p></div>
                    <Toggle isEnabled={settings.newJoiners} onToggle={() => handleToggle('newJoiners')} />
                  </div>
                  <div className="flex justify-between items-center gap-4">
                    <div><p className="font-semibold text-[14px] text-slate-800">Weekly digest</p><p className="text-[13px] text-slate-500 mt-0.5">Summary of headcount, leaves and approvals</p></div>
                    <Toggle isEnabled={settings.weeklyDigest} onToggle={() => handleToggle('weeklyDigest')} />
                  </div>
                </div>
              </div>
            </div>
          ) : activePage === 'salaries' ? (
            <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-6 shadow-sm">
              <h3 className="font-bold text-lg mb-4">Employee Salaries</h3>
              <div className="overflow-x-auto w-full">
                <table className="w-full text-sm text-left min-w-[600px]">
                  <thead className="text-slate-400 border-b">
                    <tr>
                      <th className="pb-3 font-medium">EMPLOYEE</th>
                      <th className="pb-3 font-medium">DEPARTMENT</th>
                      <th className="pb-3 font-medium">ROLE</th>
                      <th className="pb-3 font-medium">ANNUAL SALARY (₹)</th>
                      <th className="pb-3 font-medium text-right">ACTION</th>
                    </tr>
                  </thead>
                 <tbody>
  {filteredEmployees.map((emp) => (
    <tr key={emp.id} className="border-b last:border-none hover:bg-slate-50">
      
      {/* Name aur ID */}
      <td className="py-4">
        <p className="font-bold">{emp.name}</p>
        <p className="text-slate-500 text-xs">{emp.id}</p>
      </td>
      
      {/* Department */}
      <td className="py-4">
        <span className="bg-slate-100 px-2 py-1 rounded text-xs">{emp.dept}</span>
      </td>
      
      {/* Role */}
      <td className="py-4 text-slate-600">{emp.role}</td>
      
      {/* Salary Column */}
      <td className="py-4 font-bold">
        {editingSalaryId === emp.id ? (
          <div className="flex items-center gap-2">
            <span className="text-slate-500">₹</span>
            <input 
              type="number" 
              autoFocus
              value={editSalaryValue} 
              onChange={(e) => setEditSalaryValue(e.target.value)} 
              className="border border-blue-400 rounded px-2 py-1 w-32 focus:outline-none"
            />
          </div>
        ) : (
          `${emp.salary}`
        )}
      </td>
      
      {/* Action Column (Edit / Save / Cancel) */}
      <td className="py-4 text-right">
        {editingSalaryId === emp.id ? (
           <div className="flex justify-end gap-2">
             <button 
               onClick={() => handleSaveSalary(emp.id)} 
               className="px-3 py-1.5 bg-blue-600 text-white hover:bg-blue-700 rounded text-xs font-semibold"
             >
               Save
             </button>
             <button 
               onClick={() => setEditingSalaryId(null)} 
               className="px-3 py-1.5 bg-slate-200 text-slate-700 hover:bg-slate-300 rounded text-xs font-semibold"
             >
               Cancel
             </button>
           </div>
        ) : (
          <button 
            onClick={() => { setEditingSalaryId(emp.id); setEditSalaryValue(emp.numericSalary.toString()); }} 
            className="text-blue-600 hover:text-blue-800 p-1 flex items-center gap-1 justify-end w-full"
          >
            <Edit2 size={16} /> <span className="text-xs font-semibold">Edit</span>
          </button>
        )}
      </td>
    </tr>
  ))}
</tbody>
                </table>
              </div>
            </div>
          ) : (
            // Employees List with Filters
            <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-6 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
                <h3 className="font-bold text-lg">Employee Database</h3>
                {/* Filters */}
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2">
                    <label className="text-xs font-semibold text-slate-500">City:</label>
                    <select 
                      value={filterCity} 
                      onChange={(e) => setFilterCity(e.target.value)}
                      className="border border-slate-200 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:border-blue-500 bg-slate-50"
                    >
                      {uniqueCities.map(city => <option key={city} value={city}>{city}</option>)}
                    </select>
                  </div>
                  <div className="flex items-center gap-2">
                    <label className="text-xs font-semibold text-slate-500">Dept:</label>
                    <select 
                      value={filterDept} 
                      onChange={(e) => setFilterDept(e.target.value)}
                      className="border border-slate-200 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:border-blue-500 bg-slate-50"
                    >
                      {uniqueDepts.map(dept => <option key={dept} value={dept}>{dept}</option>)}
                    </select>
                  </div>
                </div>
              </div>
              
              <div className="overflow-x-auto w-full">
                <table className="w-full text-sm text-left min-w-[700px]">
                  <thead className="text-slate-400 border-b">
                    <tr>
                      <th className="pb-3 font-medium">EMPLOYEE</th>
                      <th className="pb-3 font-medium">DEPARTMENT</th>
                      <th className="pb-3 font-medium">ROLE</th>
                      <th className="pb-3 font-medium">CITY</th>
                      <th className="pb-3 font-medium">JOINED</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredEmployees.length > 0 ? filteredEmployees.map((emp, i) => (
                      <tr key={emp.id} className="border-b last:border-none hover:bg-slate-50">
                        <td className="py-4">
                          <p className="font-bold">{emp.name}</p>
                          <p className="text-slate-500 text-xs">{emp.email}</p>
                        </td>
                        <td className="py-4"><span className="bg-slate-100 px-2 py-1 rounded text-xs">{emp.dept}</span></td>
                        <td className="py-4 text-slate-600">{emp.role}</td>
                        <td className="py-4 text-slate-600">{emp.city}</td>
                        <td className="py-4 text-slate-600">{emp.joined}</td>
                      </tr>
                    )) : (
                      <tr>
                        <td colSpan="5" className="py-8 text-center text-slate-500">No employees match the selected filters.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* ADD EMPLOYEE MODAL */}
      {isAddModalOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-5 sm:p-7 relative animate-in fade-in zoom-in duration-200 max-h-[90vh] overflow-y-auto">
            <button onClick={() => setIsAddModalOpen(false)} className="absolute right-4 top-4 sm:right-5 sm:top-5 text-slate-400 hover:text-slate-700 transition">
              <X size={20} />
            </button>
            <h2 className="text-lg sm:text-xl font-bold text-[#0b172a] mb-1">Add new employee</h2>
            <p className="text-slate-500 text-[13px] mb-6 pr-6">Fill in the details below to onboard a new team member.</p>
            
            <form onSubmit={handleAddEmployee}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 mb-8">
                <div>
                  <label className="block text-[13px] font-semibold text-slate-800 mb-1.5">Full name</label>
                  <input required name="name" type="text" placeholder="e.g. Riya Sharma" className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500" />
                </div>
                <div>
                  <label className="block text-[13px] font-semibold text-slate-800 mb-1.5">Work email</label>
                  <input required name="email" type="email" placeholder="riya@northwind.co" className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500" />
                </div>
                <div>
                  <label className="block text-[13px] font-semibold text-slate-800 mb-1.5">Department</label>
                  <select name="dept" defaultValue="Engineering" className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500 bg-white">
                    <option value="Engineering">Engineering</option>
                    <option value="Design">Design</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Sales">Sales</option>
                    <option value="HR">HR</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[13px] font-semibold text-slate-800 mb-1.5">Role / Designation</label>
                  <input required name="role" type="text" placeholder="e.g. Frontend Engineer" className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500" />
                </div>
                <div>
                  <label className="block text-[13px] font-semibold text-slate-800 mb-1.5">City</label>
                  <input required name="city" type="text" placeholder="e.g. Mumbai" className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500" />
                </div>
                <div>
                  <label className="block text-[13px] font-semibold text-slate-800 mb-1.5">Status</label>
                  <select name="status" defaultValue="Active" className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500 bg-white">
                    <option value="Active">Active</option>
                    <option value="On Leave">On Leave</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[13px] font-semibold text-slate-800 mb-1.5">Joining date</label>
                  <input required name="date" type="date" defaultValue="2026-06-10" className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500 text-slate-700" />
                </div>
                <div>
                  <label className="block text-[13px] font-semibold text-slate-800 mb-1.5">Annual Salary (₹)</label>
                  <input required name="salary" type="number" placeholder="e.g. 9500000" className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500" />
                </div>
              </div>

              {/* Modal Buttons */}
              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                <button type="button" onClick={() => setIsAddModalOpen(false)} className="px-4 py-2 border rounded-lg text-sm font-semibold text-slate-600 hover:bg-slate-50 transition">
                  Cancel
                </button>
                <button type="submit" className="bg-[#0b172a] text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-slate-800 transition">
                  Add employee
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;