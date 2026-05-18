export default function SymptomSection() {
  const symptoms = [
    "The first sign of a heart attack is almost never chest pain.",
    "You don't actually realize your heart is dying...",
    "Until it stops.",
    "First comes the strange fatigue and shortness of breath...",
    "The heaviness in your legs...",
    "The cold feet... dry cough...",
    "And you think it's just age - but it's actually your heart...",
    "Getting weaker... and weaker... by the day.",
  ];

  return (
    <section className="w-full px-4 py-[50px] bg-white">
      <div className="max-w-3xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-2">
          <div className="flex-1">
            <div className="space-y-6 w-full lg:w-[428px]">
              {symptoms.slice(0, 3).map((symptom, idx) => (
                <p
                  key={idx}
                  className="text-base md:text-xl text-black !leading-[26px]"
                >
                  {symptom}
                </p>
              ))}
              <p className="text-base md:text-xl text-black !leading-[26px] font-bold">
                Every 33 seconds another person is stolen from their loved ones.
              </p>
              {symptoms.slice(3).map((symptom, idx) => (
                <p
                  key={idx}
                  className="text-base md:text-xl text-black !leading-[26px]"
                >
                  {symptom}
                </p>
              ))}

              <div className="lg:hidden">
                <p className="text-base md:text-xl mt-7 text-black !leading-[26px]">
                  My patients rightly fret about their blood pressure &
                  cholesterol numbers...
                </p>

                <p className="text-base md:text-xl mt-6 text-black !leading-[26px]">
                  But they're shocked when I reveal{" "}
                  <span className="text-red-600 font-bold mr-2">
                    the #1 problem
                  </span>
                  behind all those symptoms:
                </p>

                <p className="text-base md:text-xl my-6 text-black !leading-[26px]">
                  A weak heart.
                </p>
              </div>
            </div>
          </div>

          <div className="w-[317px] mx-auto flex-shrink-0">
            <div className="space-y-4">
              <img
                src="/heart-burn.webp"
                alt="Medical imaging"
                loading="lazy"
                className="w-[317px] h-[534px] object-cover rounded-2xl"
              />
              <img
                src="tilted-image.webp"
                alt="Medical imaging"
                loading="lazy"
                className="absolute !-mt-[155px] -ml-2 z-10 w-[254px] h-[171px] object-cover rounded-[25px]"
              />
            </div>
          </div>
        </div>
        <div className="hidden lg:block">
          <p className="text-base md:text-xl mt-7 text-black !leading-[26px]">
            My patients rightly fret about their blood pressure & cholesterol
            numbers...
          </p>

          <p className="text-base md:text-xl mt-6 text-black !leading-[26px]">
            But they're shocked when I reveal{" "}
            <span className="text-red-600 font-bold mr-2">the #1 problem</span>
            behind all those symptoms:
          </p>

          <p className="text-base md:text-xl mt-6 text-black !leading-[26px]">
            A weak heart.
          </p>
        </div>
      </div>
    </section>
  );
}
