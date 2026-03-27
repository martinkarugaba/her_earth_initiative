"use client";

export function VolunteerCta() {
  return (
    <section className="py-24 px-6 md:px-12 lg:px-24 mb-32 max-w-7xl mx-auto">
      <div className="bg-bpf-surface-container-low rounded-[3rem] lg:rounded-[5rem] flex flex-col lg:flex-row overflow-hidden editorial-shadow shadow-2xl relative">
        
        {/* Text Side */}
        <div className="lg:w-1/2 p-12 lg:p-20 flex flex-col justify-center z-10 relative">
          {/* Subtle Background pattern on the form side */}
          <div className="absolute top-0 right-0 w-full h-full bg-linear-to-bl from-white/40 to-transparent pointer-events-none" />
          
          <div className="relative z-10">
            <span className="text-bpf-secondary font-bold tracking-widest text-xs uppercase mb-4 block">
              Join The Network
            </span>
            <h2 className="font-headline text-4xl lg:text-5xl font-extrabold text-bpf-on-surface mb-6 leading-tight">
              Ready to <span className="italic text-bpf-primary">commit</span> to the 60%?
            </h2>
            <p className="font-body text-lg text-bpf-on-surface-variant mb-10 leading-relaxed">
              With over 60% of our programs targeting girls and young women, your skills in 
              education, vocational training, or clinical health can create generations of impact. 
              Send us a message and tell us how you&apos;d like to get involved.
            </p>
            <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="text" 
                placeholder="Your Full Name" 
                className="w-full bg-white px-6 py-4 rounded-full font-body outline-hidden border-2 border-transparent focus:border-bpf-primary transition-colors text-bpf-on-surface"
              />
              <input 
                type="email" 
                placeholder="Your Email Address" 
                className="w-full bg-white px-6 py-4 rounded-full font-body outline-hidden border-2 border-transparent focus:border-bpf-primary transition-colors text-bpf-on-surface"
              />
              <button className="bg-bpf-primary text-white font-bold py-4 rounded-full mt-2 hover:bg-bpf-primary-fixed hover:-translate-y-1 hover:text-bpf-on-primary-fixed transition-all editorial-shadow flex items-center justify-center gap-2">
                Reach Out
                <span className="material-symbols-outlined">send</span>
              </button>
            </form>
          </div>
        </div>

        {/* Image Side */}
        <div className="lg:w-1/2 relative min-h-[400px]">
          <img 
            src="/images/womeninsidetraining.jpeg" 
            alt="Women in training" 
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
