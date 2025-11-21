import React from "react";

const MapOnly = () => {
  return (
    <div className="h-[80vh] relative">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d194637.02189534737!2d11.581580443927596!3d50.13612543489766!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487bdd9a9f2b2253%3A0x9151a1c94c080901!2sSmile%20Marketing%20%26%20Consultancy%20Ltd!5e0!3m2!1sen!2s!4v1754987261321!5m2!1sen!2s"
        className="absolute inset-0 w-full h-full"
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>
    </div>
  );
};

export default MapOnly;
