import Image from "next/image";

export default function About() {
  return (
    <div className="text-center">
      <h2 className="text-2xl font-bold mb-4">About Our Company</h2>
      <p className="mb-6">
        Our company is dedicated to delivering quality services and building
        strong client relationships. We value integrity, innovation, and
        excellence in everything we do.
      </p>
      <div className="flex justify-center">
        <Image
          src="/bussiness2.jpeg"
          alt="About Business"
          width={500}
          height={350}
          className="rounded-lg shadow-md"
        />
      </div>
    </div>
  );
}
