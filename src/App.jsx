import {Toaster} from 'react-hot-toast'
import { Navigate, Route, Routes } from 'react-router-dom'
import LoginLanding from './pages/Loginlanding'
import Employee from './pages/Employee'
import Attendance from './pages/Attendance'
import Leave from './pages/Leave'
import Payslips from './pages/Payslips'
import Settings from './pages/settings'
import Printpayslips from './pages/Printpayslips'
import Layouts from './pages/Layouts'
import Dashboard from './pages/Dashboard'
import Loginform from './componenets/Loginform'

const App = () => {
  return (
    <>
      <Toaster />
      <Routes> 
        <Route path='/login' element={<LoginLanding/>}/>
        <Route path='/login/admin' element={<Loginform role="admin" title="Admin portal" subtitle="Sign to the management portal"/>}/>
        <Route path='/login/employee' element={<Loginform role="employee" title="Employee portal" subtitle="Sign to access your employee portal"/>}/>


        <Route element={<Layouts/>}>
          <Route path='/dashboard' element={<Dashboard/>}/>
          <Route path='/employees' element={<Employee/>}/>
          <Route path='/attendence' element={<Attendance/>}/>
          <Route path='/leave' element={<Leave/>}/>
          <Route path='/payslips' element={<Payslips/>}/>
          <Route path='/settings' element={<Settings/>}/>
        </Route>


        <Route path='/print/payslips/:id' element={<Printpayslips/>}/>
        <Route path='*' element={<Navigate to='/dashboard' replace />} />
      </Routes>

    </>
  )
}

export default App