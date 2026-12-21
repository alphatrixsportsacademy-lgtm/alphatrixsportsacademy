
const WhatsAppButton = () => {
  const phoneNumber = "919867534919";

  const message =
    "Hi Alphatrix Sports Academy! I would like to know more about your programs.";

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact Alphatrix on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-16 h-16 rounded-full bg-black border-2 border-lime-400 shadow-lg hover:scale-110 transition-transform duration-300"
    >
      <img
        src="/whatsapp logo.png"
        alt="Alphatrix Sports Academy"
        className="w-12 h-12 object-contain"
      />
    </a>
  );
};

export default WhatsAppButton;
