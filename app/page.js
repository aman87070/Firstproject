"use client";

import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      {/* <h1 className="text-4xl font-bold mb-4">Welcome to My Company</h1>
      <p className="mb-6 text-gray-700">
        We create solutions that make your life easier.
      </p>
      <button
        className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        onClick={() => router.push("/signUp")}
      >
        Login
      </button> */}
      <section className="flex flex-col md:flex-row items-center justify-center flex-grow px-6 py-16 bg-gradient-to-r from-blue-50 to-white">
        <div className="max-w-xl text-center md:text-left">
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight">
            Welcome to <span className="text-blue-600">Future Company</span>
          </h1>
          <p className="mt-6 text-lg text-gray-600">
            We are a forward-thinking company, driven by innovation and
            excellence. Our mission is to create smart, scalable, and
            sustainable solutions that empower people and transform businesses.
            With creativity, integrity, and cutting-edge technology, we aim to
            shape a future where possibilities are limitless and success is
            shared by all.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button
              onClick={() => navigate("/signUp")}
              className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow hover:bg-blue-700 transition transform hover:scale-105"
            >
              Review
            </button>
            <button
              onClick={() => navigate("/about")}
              className="px-8 py-3 bg-white border border-gray-300 text-gray-700 font-semibold rounded-lg shadow hover:bg-gray-100 transition transform hover:scale-105"
            >
              Learn More
            </button>
          </div>
        </div>

        {/* Hero Image */}
        <div className="mt-10 md:mt-0 md:ml-12">
          <img
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c"
            alt="Team working"
            className="rounded-lg shadow-lg w-full max-w-md"
          />
        </div>
      </section>
      {/* Dashboard-like Features Section */}
      <section className="bg-white py-16 px-6 lg:px-20 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="p-6 border rounded-xl shadow-sm hover:shadow-md transition">
          <h3 className="text-xl font-bold text-blue-600 mb-2">🔒 Security</h3>
          <p className="text-gray-600">
            Enterprise-grade protection to safeguard your business with advanced
            security solutions.
          </p>
        </div>
        <div className="p-6 border rounded-xl shadow-sm hover:shadow-md transition">
          <h3 className="text-xl font-bold text-blue-600 mb-2">
            ⚡ Scalability
          </h3>
          <p className="text-gray-600">
            Designed to grow with your business, supporting millions of users
            and transactions.
          </p>
        </div>
        <div className="p-6 border rounded-xl shadow-sm hover:shadow-md transition">
          <h3 className="text-xl font-bold text-blue-600 mb-2">
            🌍 Innovation
          </h3>
          <p className="text-gray-600">
            Future-proof your company with cutting-edge technologies inspired by
            Cisco architecture.
          </p>
        </div>
      </section>
    </div>
  );
}
