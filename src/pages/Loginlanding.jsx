import { ArrowRightIcon, ShieldIcon, UserIcon } from "lucide-react"
import Loginleftside from "../componenets/Loginleftside"
import { Link } from "react-router-dom"


const LoginLanding = () => {

  const portalOptions = [
    {
      to: "/login/admin",
      title: "Admin Portal",
      description: "Sign in to the management portal",
      icon: ShieldIcon
    },
    {
      to: "/login/employee",
      title: "Employee Portal",
      description: "Sign in to the employee portal",
      icon: UserIcon
    }
  ]


  return (
    <div className="min-h-screen flex flex-col md:flex-row"> 
        <Loginleftside/>
        <div className="w-full md:w-1/2 flex flex-col items-center justify-center p-6 sm:p-12 lg:p-16 relative overflow-y-auto min-h-screen">
            <div className="w-full max-w-md animate-fade-in relative z-10">

                {/*Header*/}
                <div className="text-center mb-10 md:text-left">
                  <h2 className="text-3xl font-medium text-slate-900 tracking-tight mb-3">Welcome back!</h2>
                  <p>Select your portal to continue</p>
                </div>

                {/*portal list*/}
                <div className="space-y-4">
                  {portalOptions.map((portal)=>(
                    <Link key={portal.to} to={portal.to}
                    className="group border border-slate-200 rounded-lg p-4 mb-4 flex items-center gap-4 hover:bg-slate-50 transition-colors">
                    
                    <div className="relative z-10 flex items-center justify-between gap-20 w-full">
                      <h3 className="text-lg text-slate-800 group-hover:text-indigo-600 mb-1 transition-colors">{portal.title}</h3>
                      <ArrowRightIcon className="w-4 h-4 text-slate-400 group-hover:text-slate-600 group-hover:transform-x-1 transition-all duration-300"/>
                    </div>
                      
                    </Link>
                  ))}
                </div>

                {/*footer*/}
                <div>
                  <p className="mt-12 text-center md:text-left text-sm text-slate-400">
                    © {new Date().getFullYear()} GreatStack. All rights reserved.
                  </p>
                </div>
            </div>
        </div>
    </div>
  )
}

export default LoginLanding