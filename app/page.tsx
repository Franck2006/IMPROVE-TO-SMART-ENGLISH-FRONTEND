import Image from "next/image";

export default function Home() {
  return (
    <div>
      <div>
        {" "}
        <main
          className="min-h-screen bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/background/World Map.svg')",
          }}
        >
          <h1 className="text-5xl font-bold">Welcome to My Website</h1>
        </main>{" "}
      </div>
      <div>
        {" "}
        <main
          className="min-h-screen bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/background/Polygon Luminary (1).svg')",
          }}
        >
          <h1 className="text-5xl font-bold">Welcome to My Website</h1>
        </main>{" "}
      </div>
    </div>
  );
}
