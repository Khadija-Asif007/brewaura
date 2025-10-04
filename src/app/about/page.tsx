import React from 'react'


const About = () => {
return (
<section>
<h2 className="text-3xl font-bold mb-4">About BrewAura</h2>
<p className="text-gray-700 mb-6">BrewAura started as a small idea: create a neighborhood space with great coffee and calm vibes. We roast small batches and focus on community.</p>


<div className="grid md:grid-cols-2 gap-6">
<img src="/about.jpg" alt="barista" className="w-full h-64 object-cover rounded-lg shadow" />


<div>
<h3 className="font-semibold mb-2">Our Philosophy</h3>
<p className="text-gray-600">Slow coffee, thoughtful service, and a place to breathe.</p>


<ul className="mt-4 space-y-2 text-gray-600">
<li>• Local roasters</li>
<li>• Seasonal menu</li>
<li>• Community events</li>
</ul>
</div>
</div>
</section>
)
}


export default About