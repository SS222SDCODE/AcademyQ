import React from "react";

const Banner = () => {
  return (
    <section className="bg-black text-white py-16 px-6 md:px-12">
      <div className="max-w-4xl mx-auto text-center">
        {/* Heading */}
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold leading-relaxed mb-10">
          we do whatever it takes to help you <br />
          <span className="text-green-400">understand the concepts.</span>
        </h2>

        {/* YouTube Embed */}
        <div className="relative w-full aspect-video rounded-lg overflow-hidden shadow-lg mb-10">
          <iframe
            className="w-full h-full"
            src="https://www.youtube.com/embed/60SRAWmMXyc"
            title="YouTube video"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>

        {/* Button */}
        <button className="bg-green-400 text-black px-6 py-3 rounded-full font-semibold hover:bg-green-500 transition">
          Explore free learning
        </button>
      </div>
    </section>
  );
};

export default Banner;
