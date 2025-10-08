import { Card } from "@/components/ui/card";
import { caseStudy } from "@/constants/caseStudy";
import { useTheme } from "@/context/ThemeContext";
import { motion } from "framer-motion";
import { useParams } from "react-router-dom";

const CaseStudyLayout = () => {
  const { caseId } = useParams();
  const {theme} = useTheme()
  const caseData = caseStudy.filter(
    (item) => item.link === `/case/${caseId}`
  )[0];
  console.log(caseData);

  return (
    <div className="min-h-screen">
      <div className="max-w-4xl mx-auto px-4">
        <motion.div className="mb-8">
          <motion.img
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            src={theme === 'light' ? caseData.titleImage : caseData.titleImageDark}
            alt="Project Hero Image"
            width={800}
            height={400}
            className="rounded-lg object-cover w-full "
          />
        </motion.div>

        <section className="w-full mb-28 ">
          <div className="container space-y-12 px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">
                  Technologies
                </div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                  The Tech We Used
                </h2>
                <p className="max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Our projects leverage the latest and greatest technologies to
                  deliver cutting-edge solutions.
                </p>
              </div>
            </div>
            <div className="mx-auto  max-w-5xl gap-6 flex flex-col sm:flex-row justify-center">
              {caseData.tech.map((item, id) => {
                return (
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: id * 0.2 }}
                    viewport={{ once: true }}
                    key={id}
                    className="flex flex-col items-center gap-4 justify-center rounded-lg bg-background p-4 shadow-sm"
                  >
                    <item.logo className="h-10 w-10" />
                    <div className="ml-2 text-xl font-medium">{item.title}</div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        <Card className="p-6">
          <h1 className="text-4xl font-bold mb-4">{caseData.title}</h1>

          <p className="text-xl text-muted-foreground mb-16">
            {caseData.intro}
          </p>

          <h2 className="text-2xl font-semibold mb-4 text-left ">
            Key Features
          </h2>

          <ul className="space-y-4 text-left text-lg pr-4 py-6">
            {caseData.features.map((item, id) => {
              return (
                <motion.li
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: id * 0.2 }}
                  viewport={{ once: true }}
                  className="flex items-start"
                  key={id}
                >
                  <svg
                    className="w-6 h-6 text-primary mr-2 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span>{item}</span>
                </motion.li>
              );
            })}
          </ul>
        </Card>
      </div>
    </div>
  );
};

export default CaseStudyLayout;
