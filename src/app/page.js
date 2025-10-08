export default function Home() {
  const dramas = [
    {
      id: 1,
      title: "Hidden Love",
      image: "https://image.tmdb.org/t/p/w500/hiddenlove.jpg",
    },
    {
      id: 2,
      title: "Love Between Fairy and Devil",
      image: "https://image.tmdb.org/t/p/w500/fairyanddevil.jpg",
    },
    {
      id: 3,
      title: "Falling Into Your Smile",
      image: "https://image.tmdb.org/t/p/w500/fallingintoyoursmile.jpg",
    },
  ];

  return (
    <main className="bg-black min-h-screen text-white p-8">
      <h1 className="text-4xl font-bold mb-6 text-center">C-Drama Universe</h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {dramas.map((drama) => (
          <div key={drama.id} className="group relative">
            <img
              src={drama.image}
              alt={drama.title}
              className="rounded-2xl w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute bottom-0 bg-black bg-opacity-60 w-full p-2 text-center rounded-b-2xl">
              <h2 className="text-sm font-semibold">{drama.title}</h2>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
