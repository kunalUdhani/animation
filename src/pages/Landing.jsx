import ThreeCanvasWrapper from '../three/ThreeCanvasWrapper'
import { motion } from 'framer-motion'

export default function Landing() {
  return (
    <div className="w-full h-full relative bg-gradient-to-b from-[#f8fafc] to-[#e6eef8] overflow-hidden">
      {/* Background vignette matching the SaaS aesthetic */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.7)_0%,transparent_60%)] pointer-events-none"></div>
      
      {/* Absolute Header - z-50 to guarantee it always stays strictly above 3D */}
      <motion.div 
        className="absolute top-16 left-0 w-full z-50 flex flex-col items-start justify-center pointer-events-none px-12 lg:px-24"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, ease: 'easeOut' }}
      >
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 drop-shadow-sm">
          Grid<span className="text-[#0ea5e9]">Guard</span>
        </h1>
        <p className="mt-4 text-slate-500 font-medium text-base tracking-wide uppercase">
          Select a system to monitor
        </p>
      </motion.div>
      
      {/* 3D Canvas Layer */}
      <div className="absolute inset-0 z-10 w-full h-full">
        <ThreeCanvasWrapper />
      </div>
    </div>
  )
}
