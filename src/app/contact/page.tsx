import Image from "next/image";

export default function Contact() {
  return (
    <div className="text-center">
      <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
      <p className="mb-2">Email: info@mybusiness.com</p>
      <p className="mb-2">Phone: +92-300-4455667</p>
      <p className="mb-6">Address: Business Avenue, City, Pakistan</p>
      <div className="flex justify-center">
        <Image
          src="/bussiness3.jpeg"
          alt="Contact Business"
          width={500}
          height={350}
          className="rounded-lg shadow-md"
        />
      </div>
    </div>
  );
}
