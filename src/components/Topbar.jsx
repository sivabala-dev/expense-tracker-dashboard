function Topbar() {
  return (
    <div className="bg-white shadow p-4 flex justify-between items-center">
      
      <h2 className="text-xl font-semibold">Dashboard</h2>

      <div className="flex items-center gap-4">
        <span className="text-gray-600">Hello, User</span>
        <img
          src="https://i.pravatar.cc/40"
          alt="profile"
          className="w-10 h-10 rounded-full"
        />
      </div>

    </div>
  );
}

export default Topbar;