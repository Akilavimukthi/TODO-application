export default function Home() {
  return (
    <div className="max-w-2xl mx-auto">

      <h1 className="text-3xl font-bold mb-2">
        My Activities
      </h1>

      <p className="text-gray-500 mb-6">
        Manage your daily activities.
      </p>

      <div className="bg-white p-5 rounded-lg shadow">

        <input
          type="text"
          placeholder="Enter your activity"
          className="border p-3 rounded-lg w-full"
        />

        <button className="bg-blue-600 text-white p-3 rounded-lg mt-3 w-full">
          Add Task
        </button>

      </div>

      <h2 className="text-xl font-bold mt-6 mb-3">
        Activity List
      </h2>

      <div className="bg-white p-4 rounded-lg shadow">

        Learn React

      </div>

    </div>
  );
}