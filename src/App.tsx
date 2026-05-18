import React from 'react';
import { useAuth } from './context/AuthContext';
import Login from './components/Login';

function App() {
  const { token, logout } = useAuth();

  return (
    <div className="App p-4">
      {token ? (
        <div>
          <h1 className="text-3xl font-bold mb-6 text-green-700">Finance Tracker Dashboard</h1>
          <p className="text-lg mb-4">Welcome to your Finance Tracker, you are logged in!</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-xl font-semibold mb-2">Total Balance</h2>
              <p className="text-2xl text-green-600">$12,345.67</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-xl font-semibold mb-2">Monthly Income</h2>
              <p className="text-2xl text-blue-600">$3,500.00</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-xl font-semibold mb-2">Monthly Expenses</h2>
              <p className="text-2xl text-red-600">$2,100.00</p>
            </div>
          </div>
          <button
            onClick={logout}
            className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
          >
            Logout
          </button>
        </div>
      ) : (
        <Login />
      )}
    </div>
  );
}

export default App;
