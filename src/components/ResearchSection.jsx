const researchStats = [
  "And here's what's truly terrifying:",
  "No standard EKG test... blood work panel... or yearly physical...",
  <>
    Can detect the likely culprit <span className="italic mx-1">behind</span>a
    weak heart:
  </>,
  "A nutrient deficiency that's so critical...",
  <>
    <span className="italic mr-1">
      The American College of Cardiology found it
    </span>
    <br />
    can raise the risk of heart failure... and early death.
    <sup>2</sup>
  </>,
  "When I share these alarming stats with my patients, they always ask:",
];

const researchStats2 = [
  "And I tell them: it’s not about exercising like an Olympian…",
  "Or eating like a rabbit…",
  "Today, I’ll show you a simple pre-shower technique to stay “heart strong” at any age.",
];

const rituals = [
  <span className="font-bold">
    Embrace this 3-second ritual, try it for 30 days...
  </span>,
  <span className="font-bold">
    ...and wonder what it was ever like to worry about your heart...
  </span>,
  <span className="font-bold">
    Regardless of your genes, your current diet, or your age.
  </span>,
  <>
    Based on brand new research from Johns Hopkins and
    <span className="italic mx-1">The American College of Cardiology</span>...
    <sup>3,4</sup>
  </>,
  "Everything you've been told about keeping your heart healthy is backwards.",
];

export default function ResearchSection() {
  return (
    <section className="w-full px-4 bg-white">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-[40px] font-bold font-roboto !leading-[47px] text-black tracking-[1px]">
            <span className="italic mr-2">Johns Hopkins University</span>Found
            That
            <br />
            After The Age Of 50 - The Heart Spirals Into
            <br />A State Of{" "}
            <span className="text-[#DB250D] italic">
              Rapid Muscle Wasting...
            </span>
            <sup className="text-xl">1</sup>
          </h2>

          <div className="mt-[35px] inline-block bg-[#FFF962] px-2 py-[11px] rounded-md">
            <p className="text-2xl md:text-[30px] !leading-[47px] font-roboto font-bold text-[#DB250D] lg:text-nowrap">
              Which can leave your heart 78%{" "}
              <span className="italic mx-1">weaker</span> by the time you hit 70
            </p>
          </div>
        </div>

        <div className="flex flex-col-reverse lg:flex-row gap-[25px] items-start">
          <div className="w-[317px] h-[408px] mx-auto flex-shrink-0">
            <img
              src="/ecg-strip.webp"
              alt="Medical examination"
              loading="lazy"
              className="w-full h-auto object-cover rounded-[25px]"
            />
          </div>

          <div className="flex-1">
            <div className="space-y-6">
              {researchStats.map((stat, i) => (
                <p
                  key={i}
                  className="text-xl text-black font-arial !leading-[26px]"
                >
                  {stat}
                </p>
              ))}
            </div>
          </div>
        </div>

        <div>
          <p className="text-xl text-black font-bold mt-[38px] font-arial !leading-[26px]">
            "Dr. Rick - what should I do to keep my heart strong at my age?"
          </p>

          {researchStats2.map((stat, idx) => (
            <p
              key={idx}
              className="text-xl text-black  mt-[38px] font-arial !leading-[26px]"
            >
              {stat}
            </p>
          ))}
        </div>

        <div className="flex flex-col lg:flex-row mt-[38px] gap-6">
          <div className="space-y-6">
            {rituals.map((ritual, idx) => (
              <p
                key={idx}
                className="text-xl text-black font-arial !leading-[26px]"
              >
                {ritual}
              </p>
            ))}
          </div>
          <div className="w-[317px] h-[378px] mx-auto flex-shrink-0">
            <img
              src="/old-couples.webp"
              alt="Happy healthy couple"
              loading="lazy"
              className="w-full h-full object-cover rounded-[25px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
