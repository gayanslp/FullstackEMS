

const Loginleftside = () => {
  return (
    <div className='hidden md:flex w-1/2 bg-indigo-950 relative overflow-hidden border-r border-slate-200'>
        <div className='absolute -top-30 -left-30 w-72 h-72 bg-indigo-500/20 rounded-full blur-3xl'></div>
        <div className='relative z-10 flex flex-col items-start justify-center p-12 lg:p-20 w-full h-full'>
            <h1 className="text-4xl lg:text-5xl font-medium text-white mb-6 leading-tight tracking-tight">Employee <br /> Management System</h1>
            <p className='text-slate-400 text-lg max-w-md leading-relaxed'>
                Streamline your workforce management with our comprehensive Employee Management System. From attendance tracking to payroll processing, our all-in-one solution simplifies HR tasks, enhances productivity, and empowers your team to focus on what matters most - growing your business. Experience the future of employee management today!
            </p>
        </div>
        </div>
  )
}

export default Loginleftside