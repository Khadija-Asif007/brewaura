import React from 'react'


const Contact = () => {
return (
<section className="max-w-2xl mx-auto">
<h2 className="text-3xl font-bold mb-4">Contact & Visit</h2>
<p className="text-gray-600 mb-6">Drop a message or come visit us at our cozy location.</p>


<div className="bg-white p-6 rounded-lg shadow">
<form className="grid gap-4">
<input className="border p-3 rounded" placeholder="Your name" />
<input className="border p-3 rounded" placeholder="Email" />
<textarea className="border p-3 rounded" rows={4} placeholder="Message" />
<button className="px-4 py-3 bg-coffee text-white rounded font-semibold">Send Message</button>
</form>


<div className="mt-6 text-sm text-gray-600">
<p>Address: 123 Brew St, CoffeeTown</p>
<p>Hours: Mon-Sun 8am - 8pm</p>
</div>
</div>
</section>
)
}


export default Contact