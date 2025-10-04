import React from 'react'


const Navbar = () => {
return (
<nav className="w-full py-4 shadow-sm bg-white/80 backdrop-blur sticky top-0 z-30">
<div className="container mx-auto flex items-center justify-between px-4">
<div className="flex items-center gap-3">
<div className="w-10 h-10 rounded-full bg-gradient-to-r from-yellow-300 to-orange-400 flex items-center justify-center font-bold text-white">BA</div>
<div>
<h1 className="text-lg font-semibold">BrewAura</h1>
<p className="text-sm text-gray-500 -mt-1">Cozy coffee & vibes</p>
</div>
</div>


<ul className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-700">
<li><a href="/" className="hover:text-coffee">Home</a></li>
<li><a href="/about" className="hover:text-coffee">About</a></li>
<li><a href="/menu" className="hover:text-coffee">Menu</a></li>
<li><a href="/contact" className="hover:text-coffee">Contact</a></li>
</ul>


<div className="md:hidden">
<button aria-label="menu">☰</button>
</div>
</div>
</nav>
)
}


export default Navbar