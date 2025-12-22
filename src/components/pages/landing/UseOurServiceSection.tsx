"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import CustomButton from "@/components/custom-ui/CustomButton";
import { Icon } from "@iconify/react";
import { cn } from "@/lib/utils";

interface ServiceStep {
  id: string;
  title: string;
  description: string;
  image: string;
}

const SERVICE_STEPS: ServiceStep[] = [
  {
    id: "1",
    title: "مشاوره رایگان",
    description:
      "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است",
    image: "/images/section/product/product-image-1.png",
  },
  {
    id: "2",
    title: "یافتن مشکلات و ارائه راه‌حل‌ها",
    description:
      "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است",
    image: "/images/section/product/product-image-2.png",
  },
  {
    id: "3",
    title: "نصب و راه‌اندازی",
    description:
      "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است",
    image: "/images/section/product/product-image-3.png",
  },
  {
    id: "4",
    title: "آموزش استفاده",
    description:
      "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است",
    image: "/images/section/product/product-image-1.png",
  },
  {
    id: "5",
    title: "پشتیبانی مادام‌العمر",
    description:
      "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است",
    image: "/images/section/product/product-image-2.png",
  },
];

const BORDER_ANIMATION_DURATION = 5000; // 5 seconds to fill border for each item

export default function UseOurServiceSection() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });
  const [activeStep, setActiveStep] = useState(0);
  const [borderProgress, setBorderProgress] = useState(0);
  const [isExpanded, setIsExpanded] = useState<Record<string, boolean>>({
    "1": true,
  });
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const currentStepRef = useRef(0);
  const isInitializedRef = useRef(false);
  const startTimeRef = useRef<number | null>(null);

  // Handle border animation and step progression (using setInterval instead of RAF)
  useEffect(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    // Start animation function
    const startAnimation = () => {
      startTimeRef.current = Date.now();

      intervalRef.current = setInterval(() => {
        const currentStep = currentStepRef.current;
        const elapsed = Date.now() - startTimeRef.current!;
        const progress = Math.min(
          (elapsed / BORDER_ANIMATION_DURATION) * 100,
          100
        );

        setBorderProgress(progress);

        if (progress >= 100) {
          setBorderProgress(100);

          setTimeout(() => {
            // Close current step
            setIsExpanded((prev) => {
              const newState = { ...prev };
              newState[SERVICE_STEPS[currentStep].id] = false;
              return newState;
            });

            // Move to next step
            const nextStep = (currentStep + 1) % SERVICE_STEPS.length;
            currentStepRef.current = nextStep;
            setActiveStep(nextStep);

            // Open next step with animation
            setTimeout(() => {
              setIsExpanded((prev) => {
                const newState = { ...prev };
                newState[SERVICE_STEPS[nextStep].id] = true;
                return newState;
              });

              // Reset border and restart animation for next step
              setBorderProgress(0);
              startTimeRef.current = Date.now();
            }, 100);
          }, 200);

          // Clear interval and restart
          if (intervalRef.current) {
            clearInterval(intervalRef.current);
          }
          startAnimation();
        }
      }, 16); // ~60fps
    };

    // Initialize only once on mount
    if (!isInitializedRef.current) {
      currentStepRef.current = 0;
      // Defer state updates to avoid synchronous setState in effect
      setTimeout(() => {
        setActiveStep(0);
        setBorderProgress(0);
        setIsExpanded({ "1": true });
        isInitializedRef.current = true;

        // Start animation after initialization
        startAnimation();
      }, 0);
      return;
    }

    // Start animation if already initialized
    startAnimation();

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  const handleStepClick = (stepId: string, index: number) => {
    // Close all steps
    const newExpanded: Record<string, boolean> = {};
    newExpanded[stepId] = !isExpanded[stepId];
    setIsExpanded(newExpanded);
    setActiveStep(index);
    currentStepRef.current = index;
    setBorderProgress(0);
  };

  const currentImage =
    SERVICE_STEPS[activeStep]?.image || SERVICE_STEPS[0].image;

  return (
    <section
      ref={(el) => {
        sectionRef.current = el;
        if (ref) ref(el);
      }}
      className={cn(
        "relative w-full py-16 md:py-20 lg:py-24 scroll-animate",
        isVisible && "animate-fade-slide-scale"
      )}
    >
      <div className="w-full max-w-[1416px] mx-auto px-4 md:px-46 lg:px-42 xl:px-40 2xl:px-0">
        <div className="flex flex-col items-end gap-[60px] w-full">
          <div className="flex flex-col items-end gap-5 w-full">
            <p className="body-3 text-[14px] font-normal leading-6 text-grey-600 text-right w-full">
              مراحل اسفاده از خدمات ما
            </p>

            <h2 className="text-[28px] font-semibold leading-[44px] text-right text-primary-main w-full">
              از مشاوره برای انتخاب بهترین راهکار تا پشتیبانی کامل؛ در تمام مسیر
              تحول سازمانی همراه شما هستیم.
            </h2>

            <p className="body-1 text-[16px] font-normal leading-[30px] text-grey-800 text-right w-full">
              لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
              استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در
              ستون و سطرآنچنان که لازم است
            </p>
          </div>

          <div className="flex flex-col items-center gap-12 w-full pr-4">
            <div className="flex flex-col  xl:flex-row items-center lg:items-start gap-6 w-full">
              <div className="flex flex-col items-start gap-5 w-full lg:w-[679px] relative">
                {SERVICE_STEPS.map((step, index) => {
                  const isActive = activeStep === index;
                  const isStepExpanded = isExpanded[step.id] || false;

                  return (
                    <div
                      key={step.id}
                      className={cn(
                        "flex flex-col items-start gap-3 w-full relative",
                        "transition-all duration-300"
                      )}
                    >
                      {isActive && (
                        <div
                          className="absolute -right-2 top-0 bg-[#EF7C00]"
                          style={{
                            width: "2px",
                            height: `${borderProgress}%`,
                            minHeight: borderProgress > 0 ? "2px" : "0px",
                            // transition: "height 0.5s linear",
                            zIndex: 10,
                          }}
                        />
                      )}

                      <button
                        onClick={() => handleStepClick(step.id, index)}
                        className={cn(
                          "flex flex-col items-start gap-3 w-full text-right",
                          "transition-all duration-300"
                        )}
                      >
                        <h5 className="text-[16px] font-semibold leading-7 text-grey-700 text-right w-full">
                          {step.title}
                        </h5>

                        {isStepExpanded && (
                          <p className="body-1 text-[16px] font-normal leading-[30px] text-grey-700 text-justify w-full animate-in fade-in duration-300">
                            {step.description}
                          </p>
                        )}
                      </button>

                      {index < SERVICE_STEPS.length - 1 && (
                        <div className="w-full h-px bg-[#D2D5DB]" />
                      )}
                    </div>
                  );
                })}
              </div>
              <div className="relative w-full lg:w-[697px] h-[383px] shrink-0 rounded-xl overflow-hidden bg-transparent">
                <Image
                  src={currentImage}
                  alt={SERVICE_STEPS[activeStep]?.title || "Service Step"}
                  fill
                  className="object-contain transition-opacity duration-500 rounded-xl"
                  priority={activeStep === 0}
                  // sizes="(max-width: 1024px) 100vw, 697px"
                />
              </div>
            </div>

            <CustomButton
              variant="secondaryFilled"
              size="lg"
              icon={
                <Icon icon="hugeicons:arrow-left-02" width={24} height={24} />
              }
              iconPosition="right"
              className="w-[283px] h-12 rounded-xl btn-shine"
            >
              مشاوره رایگان با کارشناسان ما
            </CustomButton>
          </div>
        </div>
      </div>
    </section>
  );
}
