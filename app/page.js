export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">

      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-blue-700">
            JobPortal
          </h1>

          <div className="space-x-4">
            <button className="border border-blue-600 text-blue-600 px-5 py-2 rounded-lg">
              Login
            </button>

            <button className="bg-blue-600 text-white px-5 py-2 rounded-lg">
              Register
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="text-center py-12 px-4">
        <h2 className="text-4xl font-bold text-gray-800">
          Find Your Dream Job
        </h2>

        <p className="text-gray-600 mt-3">
          Search from thousands of opportunities
        </p>

        {/* Search */}
        <div className="max-w-4xl mx-auto mt-8 bg-white shadow-lg rounded-xl p-6">
          <div className="grid md:grid-cols-4 gap-4">

            <input
              type="text"
              placeholder="Job title or skills"
              className="border p-3 rounded-lg"
            />

            <input
              type="text"
              placeholder="Location"
              className="border p-3 rounded-lg"
            />

            <select className="border p-3 rounded-lg">
              <option>Experience</option>
              <option>Fresher</option>
              <option>1-3 Years</option>
              <option>3-5 Years</option>
            </select>

            <button className="bg-blue-600 text-white rounded-lg">
              Search Jobs
            </button>

          </div>
        </div>
      </section>

      {/* Registration Form */}
      <section className="max-w-5xl mx-auto bg-white rounded-2xl shadow-xl p-8 mb-10">

        <h2 className="text-3xl font-bold text-center text-blue-700 mb-8">
          Create Your Profile
        </h2>

        <form className="space-y-8 text-black">

          {/* Personal Details */}
          <div>
            <h3 className="text-xl font-semibold mb-4">
              Personal Details
            </h3>

            <div className="grid md:grid-cols-2 gap-4">

              <input
                type="text"
                placeholder="Full Name"
                className="border p-3 rounded-lg"
              />

              <input
                type="email"
                placeholder="Email Address"
                className="border p-3 rounded-lg"
              />

              <input
                type="password"
                placeholder="Password"
                className="border p-3 rounded-lg"
              />

              <input
                type="tel"
                placeholder="Mobile Number"
                className="border p-3 rounded-lg"
              />

            </div>
          </div>

          {/* Work Status */}
          <div>
            <h3 className="text-xl font-semibold mb-4">
              Work Status
            </h3>

            <div className="grid md:grid-cols-2 gap-4">

              <label className="border p-5 rounded-xl cursor-pointer">
                <input type="radio" name="status" className="mr-2" />
                Fresher
              </label>

              <label className="border p-5 rounded-xl cursor-pointer">
                <input type="radio" name="status" className="mr-2" />
                Experienced
              </label>

            </div>
          </div>

          {/* Education */}
          <div>
            <h3 className="text-xl font-semibold mb-4">
              Education Details
            </h3>

            <div className="grid md:grid-cols-2 gap-4">

              <select className="border p-3 rounded-lg">
                <option>Highest Qualification</option>
                <option>BCA</option>
                <option>MCA</option>
                <option>B.Tech</option>
                <option>MBA</option>
              </select>

              <input
                type="text"
                placeholder="College / University"
                className="border p-3 rounded-lg"
              />

              <input
                type="number"
                placeholder="Passing Year"
                className="border p-3 rounded-lg"
              />

              <input
                type="text"
                placeholder="CGPA / Percentage"
                className="border p-3 rounded-lg"
              />

            </div>
          </div>

          {/* Skills */}
          <div>
            <h3 className="text-xl font-semibold mb-4">
              Skills
            </h3>

            <textarea
              rows="4"
              placeholder="HTML, CSS, JavaScript, React..."
              className="border p-3 rounded-lg w-full"
            />
          </div>

          {/* Resume */}
          <div>
            <h3 className="text-xl font-semibold mb-4">
              Upload Resume
            </h3>

            <input
              type="file"
              className="border p-3 rounded-lg w-full"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-4 rounded-xl font-semibold"
          >
            Register Now
          </button>

        </form>
      </section>

    </div>
  );
}