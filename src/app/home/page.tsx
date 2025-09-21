import Image from "next/image";

export default function Home() {
  return (
    <div className="text-center">
      <h2 className="text-3xl font-bold mb-4">Welcome to Our Business</h2>
      <p className="mb-6">
        We provide professional services and innovative solutions to help your
        business grow.
      </p>
      <div className="flex justify-center">
        <Image
          src="/bussiness1.jpeg"
          alt="Business Office"
          width={600}
          height={400}
          className="rounded-lg shadow-md"
        />
      </div>
    </div>
  );
}
