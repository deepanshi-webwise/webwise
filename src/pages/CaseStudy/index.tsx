import { Card, CardContent } from "@/components/ui/card";
import { caseStudy } from "@/constants/caseStudy";
import { useTheme } from "@/context/ThemeContext";
import { motion } from "framer-motion";
import { CalendarDaysIcon } from "lucide-react";
import { Link } from "react-router-dom";

const CaseStudy = () => {
  const { theme } = useTheme();
  return (
    <div className="min-h-screen">
      <section className="bg-[url('/blogs-hero-bg.jpeg')] bg-cover dark:bg-[url('/dark-red1.webp')] w-full py-28 md:py-24 lg:py-32 pb-8 sm:px-8">
        <div className="container px-4 md:px-6 ">
          <div className="grid gap-6 grid-cols-1 lg:grid-cols-2 lg:gap-12 items-center">
            <motion.div
              className="space-y-4 text-left"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-[5rem] uppercase">
                Case Studies
              </h2>
              <p className="max-w-[600px] text-muted-foreground text-xl sm:text-[2.5rem] py-8">
                Solutions that Drive Impact
              </p>
              <Link to={"/contact-us"} className="inline-flex h-10 items-center justify-center rounded-md bg-blue-700 px-8 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-blue-700/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 dark:text-gray-200">
                Get in Touch
              </Link>
            </motion.div>
            <motion.img
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              src={`/case/hero.png`}
              width="550"
              height="310"
              alt="Contact Us"
              className="mx-auto overflow-hidden rounded-xl object-cover object-center sm:w-full"
            />
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-24 lg:py-32 max-w-[1300px] mx-auto dark:bg-black ">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
          className="container grid gap-8 px-4 md:px-6 lg:grid-cols-2 lg:gap-12"
        >
          {caseStudy.map((item) => {
            return (
              <Card
                key={item.id}
                className={`border-0 ${theme === 'light' ? "bg-[url('/case-study-bg.jpg')] bg-cover" : "dark:bg-slate-800"} hover:translate-y-[-7px] transition-all duration-150 ease-in-out p-6 bg-no-repeat md:p-8 lg:p-10 text-left rounded-md`}
                style={{
                  boxShadow: ` ${
                    theme === "light"
                      ? "0 5px 10px 5px #8080801f"
                      : "0 5px 20px 1px #ffffff24"
                  }`,
                }}
              >
                <CardContent className="p-0">
                  <div className="space-y-4">
                    <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">
                      {item.tag}
                    </div>
                    <h3 className="text-2xl font-bold">{item.title}</h3>
                    <p className="text-muted-foreground line-clamp-3">
                      {item.intro}
                    </p>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CalendarDaysIcon className="h-4 w-4" />
                      <span>Published {item.publishedDate}</span>
                    </div>
                    <Link
                      to={item.link}
                      className="inline-flex h-9 bg-blue-700 text-white hover:bg-blue-800 dark:bg-blue-700 items-center justify-center rounded-md  px-4 py-2 text-sm font-medium  shadow transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
                    >
                      Read Case Study
                    </Link>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </motion.div>
      </section>
    </div>
  );
};

export default CaseStudy;
