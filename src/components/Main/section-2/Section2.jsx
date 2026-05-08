
const cards = [
  {
    title: "On Time Delivery",
    text: "Through True Rich Attended does no end it his mother since real had half every him.",
  },
  {
    title: "Best Quality",
    text: "Through True Rich Attended does no end it his mother since real had half every him.",
  },
  {
    title: "Support Assist",
    text: "Through True Rich Attended does no end it his mother since real had half every him.",
  },
];

export default function Expertise() {
  return (
    <section className="mx-[20px] mt-[72px] bg-[#ECF8F9] px-[20px] py-[72px] max-w-[1530px]  sm:mx-[50px] sm:px-[50px] lg:mt-[96px] lg:py-[96px] xc:mx-[100px] xc:px-[80px]">
      <div className="flex flex-col items-start justify-between gap-[48px] lg:flex-row lg:items-center lg:gap-[80px]">
        <div className="max-w-[620px]">
          <p className="text-[14px] font-medium uppercase tracking-[3px] text-[#232536]">
            Our Expertise
          </p>

          <h2 className="mt-[16px] max-w-[520px] text-[32px] font-semibold leading-[42px] text-[#232536] sm:text-[40px] sm:leading-[50px] lg:text-[48px] lg:leading-[58px]">
            We want to get local identification in every corner of the world in
            this era of global citizenship
          </h2>

          <p className="mt-[24px] max-w-[510px] text-[16px] leading-[28px] text-[#5D5F6D]">
            Through True Rich Attended does no end it his mother since real had
            half every him case in packages enquire we up ecstatic unsatiable
            saw his giving Remain expense you position concluded.
          </p>
        </div>

        <div className="relative w-full max-w-[515px]">
          <span className="absolute left-0 top-[-8px] h-[16px] w-[16px] bg-[#444CFC]" />

          <div className="space-y-[12px] bg-transparent">
            {cards.map((item, index) => (
              <div
                key={index}
                className="flex gap-[16px] bg-white px-[24px] py-[28px] shadow-[0_2px_12px_rgba(35,37,54,0.06)]"
              >
                <div className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full bg-[#FFE6D2] text-[18px]">
                  <img src="/img/icon1.png" alt="" />
                </div>

                <div>
                  <h3 className="text-[16px] font-semibold leading-[28px] text-[#232536]">
                    {item.title}
                  </h3>
                  <p className="mt-[6px] text-[14px] leading-[24px] text-[#5D5F6D]">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-[10px] flex">
            <span className="h-[8px] w-[120px] bg-[#F7941D]" />
            <span className="h-[8px] flex-1 bg-[#444CFC]" />
          </div>
        </div>
      </div>
    </section>
  );
}
