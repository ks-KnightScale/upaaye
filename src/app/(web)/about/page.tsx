import { Sparkles } from "@/core/components/sparkles";
import { Spotlight } from "@/core/components/spotlight";
import {
  Book,
  HeartHandshake,
  Leaf,
  Sparkles as SparklesIcon,
  TrainTrack,
  Waypoints,
} from "lucide-react";

const AboutPage = () => {
  return (
    <main className="min-h-screen relative overflow-x-hidden">
      {/* <Spotlight
        className="-top-60 left-0 md:left-60 md:-top-80"
        fill="white"
      /> */}
      <div className="isolate py-[124px] sm:py-[160px] px-0 relative">
        <div className="relative  h-80 w-screen overflow-hidden [mask-image:radial-gradient(50%_50%,white,transparent)] before:absolute before:inset-0 before:bg-[radial-gradient(circle_at_bottom_center,#6a2cd9,transparent_90%)] before:opacity-100  after:absolute after:border-2 after:-left-1/2 after:top-1/2 after:aspect-[1/1.8] after:w-[200%] after:rounded-[50%] after:border-b after:border-[#7876c566] after:bg-zinc-900">
          <div className="absolute bottom-0 left-0 right-0 top-0 bg-[linear-gradient(to_right,#ffffff2c_1px,transparent_1px),linear-gradient(to_bottom,#3a3a3a01_1px,transparent_1px)] bg-[size:70px_80px] "></div>
          <Sparkles
            density={400}
            size={1.4}
            direction="top"
            className="absolute inset-x-0 top-0 h-full w-full [mask-image:radial-gradient(50%_50%,white,transparent_85%)]"
          />
        </div>

        {/* <div className="mx-auto -mt-52  w-screen max-w-2xl relative z-10">
          <div className="bg-white backdrop-blur-lg border border-gray-800 p-4  w-28 h-28 mx-auto grid place-content-center rounded-full">
            <div className=" w-12 h-12 translate-x-1 translate-y-1 mx-auto bg-black rounded-lg before:absolute relative before:w-full before:h-full before:bg-black/50 before:rounded-lg before:-top-2 before:-left-2"></div>
          </div>
        </div> */}
        <article className="text-white pt-2 w-2/3 mx-auto block text-center z-10 relative -mt-10">
          <h1 className="text-center text-5xl lg:text-7xl text-white font-medium py-3">
            About Us
          </h1>
        </article>

        <div className="pl-[var(--page-padding-left)] pr-[var(--page-padding-right)] max-w-[calc(var(--page-max-width)+var(--page-padding-left)+var(--page-padding-right))] w-full mx-auto mb-24">
          <div className="flex flex-col relative">
            <div className="relative z-10 mt-[120px] sm:mt-[130px] md:mt-[200px] lg:mt-[250px] before:content-[''] before:absolute before:left-0  before:-top-24 lg:before:-top-44 before:w-full before:h-24 lg:before:h-32 before:bg-gradient-to-b before:from-transparent before:to-[#08090a] animate-children">
              <div className="flex flex-col gap-5 h-[35vh] lg:h-[40vh] mt-10">
                <div className="flex items-center gap-3 w-full">
                  <div className="backdrop-blur-[10px] rounded-full lg:rounded-[30px] w-[50px] lg:h-[80px] h-[50px] lg:w-[80px] relative overflow-hidden  z-[1]">
                    <div className="bg-[rgba(255,255,255,0.05)] rounded-full lg:rounded-[30px] h-full w-full flex items-center justify-center [box-shadow:rgba(255,255,255,0.1)_0px_0px_10px_0px_inset]">
                      <Book className="w-4 h-4 lg:w-5 lg:h-5" />
                    </div>
                  </div>
                  <div
                    className="h-auto w-full z-0 bg-clip-text text-transparent"
                    style={{
                      backgroundImage: `linear-gradient(0deg, rgba(255, 255, 255, 0) 14%, rgb(255, 255, 255) 48%)`,
                    }}
                  >
                    <div className="text-[28px] lg:text-[40px] font-bold">
                      Our Story
                    </div>
                  </div>
                </div>

                <div className=" pl-5 lg:pl-20 text-base lg:text-lg first-letter:text-[32px] max-w-[65ch]">
                  Born in Delhi, we've grown from local roots to serve clients
                  globally. Our mission? Help everyone feel confident about
                  their financial decisions
                </div>
              </div>

              <div className="flex flex-col gap-5 h-[35vh] lg:h-[40vh]">
                <div className="flex items-center gap-3 w-full">
                  <div className="backdrop-blur-[10px] rounded-full lg:rounded-[30px] w-[50px] lg:h-[80px] h-[50px] lg:w-[80px] relative overflow-hidden  z-[1]">
                    <div className="bg-[rgba(255,255,255,0.05)] rounded-full lg:rounded-[30px] h-full w-full flex items-center justify-center [box-shadow:rgba(255,255,255,0.1)_0px_0px_10px_0px_inset]">
                      <Waypoints className="w-4 h-4 lg:w-5 lg:h-5" />
                    </div>
                  </div>
                  <div
                    className="h-auto w-full z-0 bg-clip-text text-transparent"
                    style={{
                      backgroundImage: `linear-gradient(0deg, rgba(255, 255, 255, 0) 14%, rgb(255, 255, 255) 48%)`,
                    }}
                  >
                    <div className="text-[28px] lg:text-[40px] font-bold">
                      What We Do
                    </div>
                  </div>
                </div>

                <div className=" pl-5 lg:pl-20 text-base lg:text-lg first-letter:text-[32px] max-w-[65ch]">
                  We simplify finance. No jargon, no complexity. Just clear
                  guidance to help you reach your goals.
                </div>
              </div>

              <div className="flex flex-col gap-5 h-[35vh] lg:h-[40vh]">
                <div className="flex items-center gap-3 w-full">
                  <div className="backdrop-blur-[10px] rounded-full lg:rounded-[30px] w-[50px] lg:h-[80px] h-[50px] lg:w-[80px] relative overflow-hidden  z-[1]">
                    <div className="bg-[rgba(255,255,255,0.05)] rounded-full lg:rounded-[30px] h-full w-full flex items-center justify-center [box-shadow:rgba(255,255,255,0.1)_0px_0px_10px_0px_inset]">
                      <TrainTrack className="w-4 h-4 lg:w-5 lg:h-5" />
                    </div>
                  </div>
                  <div
                    className="h-auto w-full z-0 bg-clip-text text-transparent"
                    style={{
                      backgroundImage: `linear-gradient(0deg, rgba(255, 255, 255, 0) 14%, rgb(255, 255, 255) 48%)`,
                    }}
                  >
                    <div className="text-[28px] lg:text-[40px] font-bold">
                      Our Approach
                    </div>
                  </div>
                </div>

                <div className=" pl-5 lg:pl-20 max-w-[65ch]">
                  <div className="flex flex-col gap-3">
                    <div className="flex flex-row items-center gap-2">
                      <span>
                        <SparklesIcon className="w-4 h-4" />
                      </span>
                      <span className="font-bold">We listen.</span>
                      <span>Your story matters.</span>
                    </div>
                    <div className="flex flex-row items-center gap-2">
                      <span>
                        <SparklesIcon className="w-4 h-4" />
                      </span>
                      <span className="font-bold">We anaylze.</span>
                      <span>Your situation is unique.</span>
                    </div>
                    <div className="flex flex-row items-center gap-2">
                      <span>
                        <SparklesIcon className="w-4 h-4" />
                      </span>
                      <span className="font-bold">We act.</span>
                      <span>Your success is priority.</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-5 h-[35vh] lg:h-[40vh]">
                <div className="flex items-center gap-3 w-full">
                  <div className="backdrop-blur-[10px] rounded-full lg:rounded-[30px] w-[50px] lg:h-[80px] h-[50px] lg:w-[80px] relative overflow-hidden  z-[1]">
                    <div className="bg-[rgba(255,255,255,0.05)] rounded-full lg:rounded-[30px] h-full w-full flex items-center justify-center [box-shadow:rgba(255,255,255,0.1)_0px_0px_10px_0px_inset]">
                      <Leaf className="w-4 h-4 lg:w-5 lg:h-5" />
                    </div>
                  </div>
                  <div
                    className="h-auto w-full z-0 bg-clip-text text-transparent"
                    style={{
                      backgroundImage: `linear-gradient(0deg, rgba(255, 255, 255, 0) 14%, rgb(255, 255, 255) 48%)`,
                    }}
                  >
                    <div className="text-[28px] lg:text-[40px] font-bold">
                      Why We're Here
                    </div>
                  </div>
                </div>

                <div className=" pl-5 lg:pl-20 text-base lg:text-lg first-letter:text-[32px] max-w-[65ch]">
                  Financial clarity shouldn't be a luxury. We believe everyone
                  deserves to understand and control their financial future.
                </div>
              </div>

              <div className="flex flex-col gap-5 h-[35vh] lg:h-[40vh]">
                <div className="flex items-center gap-3 w-full">
                  <div className="backdrop-blur-[10px] rounded-full lg:rounded-[30px] w-[50px] lg:h-[80px] h-[50px] lg:w-[80px] relative overflow-hidden  z-[1]">
                    <div className="bg-[rgba(255,255,255,0.05)] rounded-full lg:rounded-[30px] h-full w-full flex items-center justify-center [box-shadow:rgba(255,255,255,0.1)_0px_0px_10px_0px_inset]">
                      <HeartHandshake className="w-4 h-4 lg:w-5 lg:h-5" />
                    </div>
                  </div>
                  <div
                    className="h-auto w-full z-0 bg-clip-text text-transparent"
                    style={{
                      backgroundImage: `linear-gradient(0deg, rgba(255, 255, 255, 0) 14%, rgb(255, 255, 255) 48%)`,
                    }}
                  >
                    <div className="text-[28px] lg:text-[40px] font-bold">
                      Our Promise
                    </div>
                  </div>
                </div>

                <div className=" pl-5 lg:pl-20 text-base lg:text-lg first-letter:text-[32px] max-w-[65ch]">
                  We're not here to impress you with fancy terms. We're here to
                  work alongside you, making sure your money serves your life
                  goals.
                </div>

                <div className=""></div>
              </div>

              <div className="grid grid-cols-[30px_1fr_30px] lg:grid-cols-[1fr_2fr_1fr] h-[90px]">
                <div className="border-[0.1px] border-white/20 border-l-0"></div>
                <div className="border-[0.1px] border-white/20 relative">
                  <div className="absolute -top-[2px] -left-[3px] h-[5px] w-[5px] rounded-full bg-white shadow-lg" />
                  <div className="absolute -top-[2px] -right-[3px] h-[5px] w-[5px] rounded-full bg-white shadow-lg" />
                  <div className="absolute -bottom-[2px] -left-[3px] h-[5px] w-[5px] rounded-full bg-white shadow-lg" />
                  <div className="absolute -bottom-[2px] -right-[3px] h-[5px] w-[5px] rounded-full bg-white shadow-lg" />

                  <div className="h-full flex flex-col items-center justify-center text-center py-3 gap-3">
                    <h2 className="text-4xl tracking-normal md:text-7xl max-[640px]:text-[40px] max-[640px]:leading-[44px] text-[56px] leading-[1.1] font-[680]">
                      Let's talk
                    </h2>

                    <div>We're ready to listen. What's your story?</div>
                  </div>
                </div>
                <div className="border-[0.1px] border-white/20 border-r-0"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default AboutPage;
