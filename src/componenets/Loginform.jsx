import { ArrowLeftIcon, EyeOffIcon, Loader2Icon } from "lucide-react"
import Loginleftside from "./Loginleftside"
import { Link } from "react-router-dom"
import { useState } from "react"

const Loginform = ( { role, title, subtitle } ) => {

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault();
  }

  return (
    <div className='min-h-screen flex flex-col md:flex-row'>
        <Loginleftside/>
        //box change
        <div className='w-full md:w-1/2 flex flex-col items-center justify-center p-6 sm:p-12 lg:p-16 relative overflow-y-auto min-h-screen'>
          <div className=" w-full max-w-md  animate-fade-in">
          
          <Link to="/login" className="inline-flex items-center gap-2 text-slate-400 hover:text-slate-700 text-sm mb-10 transition-colors">
            <ArrowLeftIcon size={16}/>
            Back to portal
          </Link>

          <div className="mb-8">
            <h1 className="text-2xl sm:text-3xl font-medium text-zinc-800">{title}</h1>
            <p className="text-slate-500 text-sm sm:text-base">{subtitle}</p>
          </div>
        
        {error && (
          <div className='mb-6 p-4 bg-rose-50 border border-rose-200 text-rose-700 text-sm rounded-xl flex items-start gap-3'>
            <div className='w-1.5 h-1.5 rounded-full bg-rose-500 mt-1.5 shrink-0' />
            {error}
          </div>
        )}

        <form className='space-y-5' onSubmit={handleSubmit}>
          <div>
            <label className='block text-sm font-medium text-slate-700 mb-2'>Email Address</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required 
            placeholder="Enter your email" />
          </div>
          <div>
            <label className='block text-sm font-medium text-slate-700 mb-2'>Password</label>
            <div className='relative'>
              
              <input type={showPassword ? 'text' : 'password'} onChange={(e)=> setPassword(e.target.value)} required className='pr-11' placeholder='*********'/>

              <button type='button' className='absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors' onClick={()=> setShowPassword(!showPassword)}>
                {showPassword ? <EyeOffIcon size={18}/> : <EyeOffIcon size={18}/>}
              </button>

            </div>
          </div>
          <button
            type='submit'
            disabled={loading}
            className='w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded-lg transition-colors disabled:bg-indigo-300 disabled:cursor-not-allowed'
            >
              {loading && <Loader2Icon className='animate-spin mr-2' size={16}/>}
              Sign In
            </button>

        </form>
        </div>
        </div>
        
    </div>
  )
}

export default Loginform