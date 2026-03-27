import Image from "next/image";

export function ProgramYouth() {
  return (
    <section className="py-32 px-5 sm:px-8 lg:px-24 grid lg:grid-cols-2 gap-20 items-center">
      <div className="order-2 lg:order-1">
        <span className="text-bpf-secondary font-black text-6xl opacity-10 block mb-4 italic">
          03
        </span>
        <h2 className="text-5xl lg:text-6xl font-extrabold text-bpf-primary-container mb-8 leading-tight tracking-tight">
          Youth <br />
          Empowerment
        </h2>
        <p className="text-lg text-bpf-on-surface-variant leading-relaxed mb-8">
          Preparing the next generation of climate leaders through technical training, digital
          literancy, and environmental advocacy. Our 'Green Apprenticeship' programs place youth
          at the heart of technical fieldwork.
        </p>
        <div className="flex flex-wrap gap-3 mb-10">
          <span className="bg-bpf-secondary-container px-6 py-2 rounded-full text-bpf-on-secondary-container font-bold text-sm">
            Digital Skills
          </span>
          <span className="bg-bpf-secondary-container px-6 py-2 rounded-full text-bpf-on-secondary-container font-bold text-sm">
            Conservation Tech
          </span>
          <span className="bg-bpf-secondary-container px-6 py-2 rounded-full text-bpf-on-secondary-container font-bold text-sm">
            Leadership
          </span>
        </div>
      </div>
      <div className="order-1 lg:order-2">
        <div className="rounded-l-[9999px] w-full h-[500px] md:h-[700px] overflow-hidden shadow-2xl md:rotate-3 hover:rotate-0 transition-transform duration-500">
          <img
            className="w-full h-full object-cover"
            alt="Group of diverse young African students learning to use water testing kits outdoors in a sunny riverbed setting"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuB3oNRMcauGHLdQDcKmGxqgsiVTqnYBNX_vGkZhz7Znr4JmorvIL0XFUfA95apfLgs9M-uJ1mV6V4n2yd2SIG1iwEZYWDnT3sEYdkONGyZa6agzVR85GrcHDN50VdmrKZp8glqJidlVC8DgwYn5pI1OwECC_IvjiDrZKFjOE1pPOQ6mU_tYy-aT8LyDZyGPgMzdEfMixWqFKgOFfYBEyj4YWU0edXOS_4l93WVYOftm1AoMk7yqKnyHQYdE9Z1A0SgFcNdyvOTYUSoq"
          />
        </div>
      </div>
    </section>
  );
}