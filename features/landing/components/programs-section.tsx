import Image from "next/image";

export function ProgramsSection() {
  return (
    <section id="programs" className="mt-24 md:mt-40 max-w-[1536px] mx-auto px-5 sm:px-8 lg:px-12">
      <div className="mb-16">
        <p className="text-[11px] tracking-[0.2em] uppercase font-bold text-bpf-secondary mb-4">
          What We Do
        </p>
        <h2 className="text-[clamp(2rem,5vw,3.3rem)] font-black text-bpf-primary-container leading-tight">
          Our Core Programs
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-6 h-auto md:h-[800px]">
        <article className="md:col-span-2 rounded-3xl p-8 md:p-10 flex flex-col justify-between group overflow-hidden relative bg-bpf-surface-container-high">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCk7lEgf2snDfo6J2RLd-BFb78Uo1q0riTS90Kzo00DhLJaiE7u22UK8lLcdel_9LBZyd9VF-6y-Xx767y3nXGklg7DHU6DOzqIeI7qV584zjrcbztmb53wjQm52187lpT8C8QXHd4_plxlgDn4aLLx3o-ok4-VXQsWjFdF85PWz6aa-UHfPHWh_umZHjUPIK8pxX7XxTJqo4RZQHdHGORevEp0QU7CX0Qvasxh1TnF7xqgabO94dZclXpJmpXqmMDDsTvJBXU6r1E0"
            alt="Sunlight filtering through a rich green forest canopy"
            className="absolute inset-0 w-full h-full object-cover opacity-10 group-hover:opacity-20 transition-opacity"
          />
          <div className="relative z-10">
            <div className="w-14 h-14 bg-bpf-secondary-container rounded-full flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-bpf-on-secondary-container">thermometer_loss</span>
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-bpf-primary mb-4">
              Climate Change Mitigation &amp; Adaptation
            </h3>
            <p className="text-bpf-on-surface-variant max-w-lg leading-relaxed">
              Implementing indigenous tree planting and sustainable agricultural
              practices to stabilize local climates and secure food systems.
            </p>
          </div>
        </article>

        <article className="rounded-3xl p-8 md:p-10 flex flex-col justify-between text-bpf-on-primary group relative overflow-hidden bg-bpf-primary-container">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCYPC2wupnuuga_4H8JE0WdzI3UkodrpWuiLg2W06G3UY05zS0KcHXq2Qbub3nE7snwi1yLUl75Tz5vCIC587m7cRrGsSMZr7KA_h6xx_LLkvS8HOEhjdSO599gk8j2O-etQvhFT6HWj-vS0FCJhJ6AxVovPPcK_vp6pToQCzrjaq00fLzHssE0DqwzTHCHRxDH1k5X5xfMuVv7jH9tEXHIoLZbu2pPLqWakVMOPMCuwu9GPVv7GsZ_kPkmgeXvAOJa1S4eVS8Saox4"
            alt="Abstract green foliage patterns"
            className="absolute inset-0 w-full h-full object-cover opacity-10"
          />
          <div className="relative z-10">
            <div className="w-14 h-14 bg-bpf-secondary rounded-full flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-white">monitoring</span>
            </div>
            <h3 className="text-2xl font-bold mb-4">Community-Based Monitoring (CBM)</h3>
            <p className="text-bpf-primary-fixed-dim text-sm leading-relaxed">
              Empowering local stewards with mobile technology to track
              reforestation progress in real-time.
            </p>
          </div>
          <div className="relative z-10 flex items-center gap-2 text-bpf-secondary-fixed text-sm font-bold uppercase tracking-[0.16em] mt-6 group-hover:gap-4 transition-all">
            Learn More
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </div>
        </article>

        <article className="bg-bpf-surface-container-low rounded-3xl p-8 md:p-10 flex flex-col justify-between group relative overflow-hidden">
          <div className="relative z-10">
            <div className="w-14 h-14 bg-bpf-tertiary-fixed rounded-full flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-bpf-on-tertiary-fixed">groups</span>
            </div>
            <h3 className="text-2xl font-bold text-bpf-primary mb-4">Empowerment of Youth &amp; Women</h3>
            <p className="text-bpf-on-surface-variant text-sm leading-relaxed">
              Targeting the matriarchs and next generation to lead environmental
              stewardship.
            </p>
          </div>
          <div className="mt-6 flex justify-between items-end relative z-10">
            <div className="flex -space-x-3">
              <div className="w-10 h-10 rounded-full border-2 border-white bg-bpf-primary-container overflow-hidden">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDKVXOZmk-Re3wHOQEgZzedj4f7rj7HnB-PB6YHCgdtSBY_KkCSBjnqGkGUwRmYHq3N0ZV3Q6Qi6kNRIcjkOvSp9_I573FTpLU-tpbgC_LYpGpqYNIHGZLOAZy-dNdCPCPsreL_09U74scfFpKU-bSrQjhkzWsmU8SMqtmLGyWf9zW7okPMYHfblnHsvCX9ppnSojzxO9zxQ5XEttspiYG6x25WhEEthg3rWOoVTuRwpRDo6OoCJ2Mfgu5TVi7gi3stZraf__SDqvAq"
                  alt="Youth smiling"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="w-10 h-10 rounded-full border-2 border-white bg-bpf-secondary overflow-hidden">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCuplxVQTnRPfSWIARyGeasoYGK33o5VcTcMUThYIQblf3tLfEz5atRgESOw_pQk6J2qZt3EW5TlyWv0hQZuMj1YZBNhMowXdYFGsKbHYZTrcOHlmSYfv5xHYSzloNnuFhI3wYHMvx0z_IQXet_wfYLoXD4u6nOhwV--pR7XcfD1vjejU3Z02IxKHAAbLLjsFpJJH51Mw57UW9Vmf_qR-aNOabkjs4DZ7hrxmOszhBPsQ2XffSXFWXfByBElZkrkXxMH_ojuiYe7nGz"
                  alt="Woman leader"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="w-16 h-16 arched-mask overflow-hidden opacity-40 group-hover:opacity-100 transition-opacity">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCuiIhNCyRhnVoraIp175bp8wveqHLWQuijeP1veIIo97ysXZCgzC0LZG5DwWLPa8WufM-r7MpuOnu37CugO8FD-tNxCKhNSECqX_jpLQ1RB3aNvqqex3f2Cv27Xh95ZiOGjEEfJAq7j7bDy51gtErPJ9yPR45PENoK1SGEkTL-9zSKE3jzJd-3L8s9rPnouMs5MlKs262Mwf4KtPjvSQhZejtc7Jp2f8OK-USSUX9hxWJ-lTM8qqfpjkVFIAgdZVj0D11wpDLZJSDe"
                alt="Community meeting"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </article>

        <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
          <article className="bg-bpf-secondary-container rounded-3xl p-8 md:p-10 flex flex-col justify-between relative overflow-hidden group">
            <div className="relative z-10">
              <h3 className="text-2xl font-bold text-bpf-on-secondary-container mb-4">Capacity Building</h3>
              <p className="text-bpf-on-secondary-container/80 text-sm leading-relaxed">
                Training sessions in natural resource protection, sustainable farming,
                and organizational leadership.
              </p>
            </div>
            <div className="flex justify-between items-end relative z-10 mt-8">
              <span className="material-symbols-outlined text-5xl text-bpf-on-secondary-container opacity-30">
                model_training
              </span>
              <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-white/30 translate-y-4 group-hover:translate-y-0 transition-transform">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuB3zcZJ2v5DMdaqPxTaOUVskq-B_W7Yp9k_uOOjmfi0NzHCcoB8jDp3BnB2so7xtqPf4E_RD4wST9GJ7XvdH-Ly7ZZlLXTCIK3eRO9O6jvbgAlsR9zYuNyHVkEHw4bkDcVx5O05e7oPjU2s2jBo6UN5q3wdsQpUBWUcdnkX3xZ6ksMEsrR8qVhYSxsGxRQYJ2zBVa9SHS6g8P26ReMTm4Df-Ay5fp9itSCCKN88wFOlrUootWkk_3QMqqbYxnFOXRosQqNEbIVaAnDB"
                  alt="Training session in field"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </article>

          <article className="bg-bpf-tertiary-container rounded-3xl p-8 md:p-10 flex flex-col justify-between text-bpf-on-tertiary-container relative overflow-hidden group">
            <div className="relative z-10">
              <h3 className="text-2xl font-bold mb-4">Health &amp; Wellness Initiatives</h3>
              <p className="text-bpf-on-tertiary-container/80 text-sm leading-relaxed">
                Integrating reproductive health, WASH services, and nutritional
                education into our environmental framework.
              </p>
            </div>
            <div className="flex justify-between items-end relative z-10 mt-8">
              <span className="material-symbols-outlined text-5xl text-bpf-on-tertiary-container opacity-30">
                health_and_safety
              </span>
              <div className="w-20 h-20 arched-mask overflow-hidden border-2 border-white/20 translate-y-4 group-hover:translate-y-0 transition-transform">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDUdy-y37gNrmA3XUo6CxwzBMmRq3bjW63lLHmrBS4ljdurCGXsQPD7Vexq7v_LFSiZ2um9eOxbQMi9sNQaYXrqUD-2GBqS9Kd1SjR6qW-X7JZaLcmGDaUSd0KI6eKNGUorcYdfQOLJqaqfrWkUEJPNP2dF4waFddpkzfvLBhn15MSurk2VvfZk04TEm_cvf4Pv425UMcm0hDoirLMX99LZQn3QAEQ7P6sdH6A6ke3_Y9LS7wCOZ21WsshJlMf19qocLuibuujUpdnK"
                  alt="Clean water tap in village"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
