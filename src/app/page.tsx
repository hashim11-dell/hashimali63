export default function HomePage() {
  return (
    <div className="text-center space-y-6">
      <h2 className="text-3xl font-bold text-blue-800">Welcome to Police Department</h2>
      <p className="text-lg text-gray-700">
        We are committed to ensuring public safety and serving our community with integrity.
      </p>
      <img
        src="/poice.jpeg"
        alt="Police Car"
        className="mx-auto rounded-2xl shadow-lg w-2/3"
      />
    </div>
  );
}
