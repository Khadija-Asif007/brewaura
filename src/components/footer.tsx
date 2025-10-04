import React from 'react'


const Footer = () => {
return (
<footer className="bg-white/90 mt-10 py-8">
<div className="container mx-auto px-4 text-center text-sm text-gray-600">
<p>© {new Date().getFullYear()} BrewAura — Made with ☕ and ❤️</p>
<p className="mt-2">Follow us: Instagram · Facebook · Twitter</p>
</div>
</footer>
)
}


export default Footer