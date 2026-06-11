export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">

      <div className="bg-white w-full max-w-5xl p-8 rounded-xl shadow-lg">

        {/* Title */}
        <h1 className="text-3xl font-bold text-center text-blue-700 mb-6">
          Find Your Dream Job
        </h1>

        {/* SEARCH SECTION */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">

          <input
            type="text"
            placeholder="Search Jobs / Skills"
            className="border-2 border-gray-400 p-3 rounded-lg text-black white placeholder-gray-700"
          />

          <input
            type="text"
            placeholder="Location"
            className="border-2 border-black-400 p-3 rounded-lg text-dark black white placeholder-gray-700"
          />

          <select className="border-2 border-gray-400 p-3 rounded-lg text- dark black white">
            <option>Experience</option>
            <option>Fresher</option>
            <option>1-3 Years</option>
            <option>3-5 Years</option>
            <option>5+ Years</option>
          </select>

        </div>

        {/* FORM */}
        <form className="space-y-4">

          <input
            className="w-full border-2 border-gray-400 p-3 rounded-lg text-black bg-white"
            placeholder="Full Name"
          />

          <input
            className="w-full border-2 border-gray-400 p-3 rounded-lg text-black bg-white"
            placeholder="Email"
          />

          <input
            className="w-full border-2 border-gray-400 p-3 rounded-lg text-black bg-white"
            placeholder="Mobile Number"
          />

          <select className="w-full border-2 border-gray-400 p-3 rounded-lg text-black bg-white">
            <option>Fresher</option>
            <option>Experienced</option>
          </select>

          <input
            className="w-full border-2 border-gray-400 p-3 rounded-lg text-black bg-white"
            placeholder="Skills"
          />

          <input
            type="file"
            className="w-full border-2 border-gray-400 p-3 rounded-lg text-black bg-white"
          />

          <button className="w-full bg-blue-700 text-white p-3 rounded-lg font-semibold">
            Register
          </button>

        </form>

      </div>
    </div>
  );
}