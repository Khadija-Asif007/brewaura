import React from 'react'


const Home = () => {
return (
<section>
{/* Hero */}
<div className="grid md:grid-cols-2 gap-8 items-center">
<div>
<h2 className="text-4xl font-bold mb-4">BrewAura — Your cozy coffee corner</h2>
<p className="text-gray-600 mb-6">Handcrafted coffees, warm atmosphere, and a small space where ideas bloom. Come relax, work, or meet a friend.</p>
<div className="flex gap-4">
<a href="/menu" className="px-6 py-3 rounded-lg bg-coffee text-white font-semibold shadow">View Menu</a>
<a href="/contact" className="px-6 py-3 rounded-lg border border-gray-200">Visit Us</a>
</div>
</div>


<div className="rounded-lg overflow-hidden shadow-lg">
<img src="/hero.jpg" alt="coffee" className="w-full h-72 object-cover" />
</div>
</div>


{/* Features */}
<div className="mt-12 grid md:grid-cols-3 gap-6">
<div className="p-6 bg-white rounded-lg shadow">
<h3 className="font-semibold mb-2">Single-origin beans</h3>
<p className="text-sm text-gray-600">We source small-batch beans with clear tasting notes.</p>
</div>
<div className="p-6 bg-white rounded-lg shadow">
<h3 className="font-semibold mb-2">Cozy seating</h3>
<p className="text-sm text-gray-600">Comfortable corners for reading and working.</p>
</div>
<div className="p-6 bg-white rounded-lg shadow">
<h3 className="font-semibold mb-2">Latte art</h3>
<p className="text-sm text-gray-600">Beautiful pours made with care.</p>
</div>
</div>


</section>
)
}


export default Home