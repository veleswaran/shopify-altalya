export function Contact() {
  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-4xl font-bold mb-4">Contact</h1>
      <p className="text-gray-600 mb-8">Use this page to tell people about you and your shop.</p>
      <form action="" className="flex flex-col gap-4 max-w-5xl mx-auto">
        <div className="flex flex-col gap-1">
            <label htmlFor="name" className="font-medium">Name</label>
            <input type="text" id="name" name="name" className="border border-gray-300 rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <div className="flex flex-col gap-1">
            <label htmlFor="email" className="font-medium">Email</label>
            <input type="email" id="email" name="email" className="border border-gray-300 rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <div className="flex flex-col gap-1">
            <label htmlFor="message" className="font-medium">Message</label>
            <textarea id="message" name="message" rows="5" className="border border-gray-300 rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"></textarea>
        </div>
        <button type="submit" className="bg-black text-white font-medium py-2 px-4 rounded hover:bg-gray-800 transition">Send</button>
      </form>
    </div>
  );
}