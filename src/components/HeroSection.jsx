export default function HeroSection() {
  return (
    <section className="w-full px-4 py-8 md:py-12 h-full xl:h-[336px]  bg-[#F0F1F7]">
      <div className="max-w-3xl h-full mx-auto flex items-center justify-center xl:justify-start">
        <div className="flex flex-col max-w-[616px] xl:flex-row items-center gap-8">
          <div className="flex w-full lg:pr-8">
            <h1 className="text-3xl md:text-4xl lg:text-[54px] font-roboto font-bold !leading-[39px] lg:!leading-[59px] tracking-[-1.41px]">
              <span className="text-[#55338A]">Duke University Doctor:</span>
              <br />
              <span>“Do This For 3 Seconds Before You Shower To Stay</span>
              <br className="hidden lg:block" />
              <span className="bg-[#fffa61] text-[#DB250D] ml-2 mr-2 xl:ml-0 px-2 py-1 lg:inline-block">‘Heart Strong’</span>
              <span className="text-black">at Any Age”</span>
            </h1>
          </div>

          <div className="w-full xl:w-[600px] xl:absolute xl:right-0 xl:top-0 flex-shrink-0">
            <img
              src="/hero-banner-lg.webp"
              alt="Healthy older adults exercising"
              loading="eager"
              fetchPriority="high"
              className="hidden xl:flex w-full h-[336px] object-cover"
            />
            <img
              src="/hero-banner.webp"
              alt="Healthy older adults exercising"
              loading="eager"
              fetchPriority="high"
              className="w-full h-full lg:h-[336px] xl:hidden object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
