import { ArrowRight, X } from "lucide-react";
import { lazy, Suspense, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FAQ } from "../FAQ";
import Hero from "../Hero";
import BoxReveal from "../magicui/box-reveal";
import PulsatingButton from "../magicui/pulsating-button";
import { MovingCards } from "../MovingCards";
import { Button } from "../ui/button";
import { WorkFlows } from "../WorkFlows";
import { useNavigate } from "react-router-dom";

const WorkShow = lazy(() => import("../WorkShow"));
const ServiceRequirements = lazy(() => import("../ServiceRequirements"));
const WhyChooseUsHome = lazy(() => import("../WhyChooseUsHome"));
const Steps = lazy(() => import("../Steps"));
const ReviewHome = lazy(() => import("../ReviewHome"));
const LetsTalkFooter = lazy(() => import("../LetsTalkFooter"));
const CompaniesServed = lazy(() => import("../CompaniesServed"));
const HighlightHero = lazy(() => import("@/common/HighlightHero"));

const Home = () => {
  const navigate = useNavigate();
  const [caseStudyModal, setCaseStudyModal] = useState(true);
  const handleCaseStudyClick = () => {
    setCaseStudyModal(!caseStudyModal);
  };

  useEffect(() => {
    navigate("/");
  }, []);

  return (
    <div className="relative">
      <div
        className={`hidden sm:block fixed bottom-10 left-5 z-40 bg-[#ffffff92] dark:bg-[#ffffff32] rounded-lg ${
          caseStudyModal ? "p-4 shadow-sm backdrop-blur-sm" : ""
        }  `}
      >
        {caseStudyModal ? (
          <>
            <div
              className="absolute right-5 cursor-pointer hover:scale-110 duration-75 ease-in-out"
              onClick={handleCaseStudyClick}
            >
              <X />
            </div>
            <div className="h-full w-full max-w-[32rem] items-center justify-center overflow-hidden pt-8">
              <BoxReveal boxColor={"blue"} duration={0.5}>
                <p className="text-[1.2rem] font-semibold">
                  Case Studies<span className="text-[#b91c1c]">.</span>
                </p>
              </BoxReveal>

              <BoxReveal boxColor={"blue"} duration={0.5}>
                <h2 className="mt-[.5rem] text-[1rem]">
                  Visit our{" "}
                  <span className="text-blue-700 font-semibold">
                    Case Studies section
                  </span>
                </h2>
              </BoxReveal>

              <BoxReveal boxColor={"blue"} duration={0.5}>
                <div className="mt-[1rem]">
                  <p>
                    100% Trusted and Verified Case Studies. <br />
                  </p>
                </div>
              </BoxReveal>

              <BoxReveal boxColor={"blue"} duration={0.5}>
                <Link to={"/case-study"}>
                  <Button className="mt-[1rem] bg-blue-700 hover:bg-blue-900 dark:text-white">
                    Explore
                  </Button>
                </Link>
              </BoxReveal>
            </div>
          </>
        ) : (
          <PulsatingButton
            pulseColor="#4d4dff"
            className="bg-blue-700 dark:bg-blue-700 "
            onClick={handleCaseStudyClick}
          >
            <span className="flex items-center gap-3 dark:text-white">
              Case study <ArrowRight size={15} />
            </span>
          </PulsatingButton>
        )}
      </div>
      <Hero />
      <Suspense fallback={<p>Loading ...</p>}>
        <CompaniesServed />
      </Suspense>
      <Suspense fallback={<p>Loading ...</p>}>
        <WhyChooseUsHome />
      </Suspense>
      <Suspense fallback={<p>Loading ...</p>}>
        <Steps />
      </Suspense>

      <WorkFlows />

      <Suspense fallback={<p>Loading ...</p>}>
        <ServiceRequirements />
      </Suspense>

      <MovingCards />

      <Suspense fallback={<p>Loading ...</p>}>
        <WorkShow />
      </Suspense>
      <Suspense fallback={<p>Loading ...</p>}>
        <HighlightHero />
      </Suspense>
      <Suspense fallback={<p>Loading ...</p>}>
        <ReviewHome />
      </Suspense>
      <Suspense fallback={<p>Loading ...</p>}>
        <FAQ />
      </Suspense>
      <Suspense fallback={<p>Loading ...</p>}>
        <LetsTalkFooter />
      </Suspense>
    </div>
  );
};

export default Home;
