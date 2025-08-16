import Image from "next/image";

interface ProfileProps {
  name: string;
  title: string;
//   description: string;
  imageUrl?: string;
}

export default function Profile({ name, title, imageUrl }: ProfileProps) {
  return (
    <div className="flex flex-col items-center text-center max-w-2xl mx-auto p-8">
      <div className="relative w-32 h-32 mb-6">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={`${name} profile picture`}
            fill
            className="rounded-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-gray-200 rounded-full flex items-center justify-center">
            <span className="text-gray-500 text-2xl font-semibold">
              {name.charAt(0).toUpperCase()}
            </span>
          </div>
        )}
      </div>
      <h1 className="text-3xl font-bold mb-2">{name}</h1>
      <h2 className="text-xl text-gray-600 mb-4">{title}</h2>
      {/* <p className="text-gray-700 leading-relaxed">{description}</p> */}
    </div>
  );
}