function Navbar() {
  return (
    <div className="flex justify-between bg-blue-400 p-2">
      <div>
        <h1 className="text-3xl font-bold text-white">EduPredict TN</h1>
      </div>
      <div className="text-white mt-1">
        <a className="ml-4">Home</a>
        <a className="ml-4">Colleges</a>
        <a className="ml-4">TNEA Info</a>
        <a className="ml-4">About Us</a>
      </div>
    </div>
  );
}

export default Navbar;
