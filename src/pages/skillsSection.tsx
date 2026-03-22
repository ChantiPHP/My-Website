// ...existing code...
import { motion } from "framer-motion";
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Code, Database, Wrench, GraduationCap, Star } from "lucide-react";

const SkillsSection = () => {
  const technicalSkills = [
    {
      name: "Frontend",
      icon: <Code className="h-5 w-5" />,
      skills: [
        { name: "React", level: 90 },
        { name: "TypeScript", level: 85 },
        { name: "HTML & CSS", level: 95 },
        { name: "Tailwind CSS", level: 90 },
      ],
    },
    {
      name: "Backend",
      icon: <Database className="h-5 w-5" />,
      skills: [
        { name: "PHP", level: 85 },
        { name: "Laravel", level: 80 },
        { name: "MySQL", level: 75 },
        { name: "SQL", level: 70 },
      ],
    },
    {
      name: "Tools",
      icon: <Wrench className="h-5 w-5" />,
      skills: [
        { name: "Git", level: 90 },
        { name: "Vite", level: 85 },
        { name: "Lucide React", level: 80 },
        { name: "shadcn/ui", level: 85 },
        { name: "Framer Motion", level: 80 },
      ],
    },
  ];

  const softSkills = [
    {
      name: "Communication",
      description:
        "Able to explain technical ideas clearly to non-technical team members and clients.",
    },
    {
      name: "Teamwork",
      description:
        "Collaborative in group projects, open to feedback, and fast iterations.",
    },
    {
      name: "Time Management",
      description:
        "Meets deadlines by staying organized and breaking down tasks efficiently.",
    },
    {
      name: "Adaptability",
      description:
        "Quickly learns new tools and adjusts to changing project requirements.",
    },
    {
      name: "Problem-Solving",
      description:
        "Analyzes challenges and implements effective solutions to meet project goals.",
    },
    {
      name: "Creativity",
      description:
        "Thinks outside the box to design innovative and user-friendly solutions.",
    },
  ];

  const education = [
    {
      degree: "College – Bachelor of Science in Information Technology (BSIT)",
      institution: "Access Computer College",
      year: "Graduating 2025",
      description:
        "Pursuing BSIT with focus on software development, networking, and systems. Successfully passed TESDA NC II certification.",
      achievements: [
        "Passed NC II certification (TESDA)",
        "Capstone project: Web-based management system (lead)",
        "Active member of tech/student orgs",
      ],
      logo: <GraduationCap className="h-6 w-6 text-green-800" />,
    },
    {
      degree: "Senior High School – ICT Strand",
      institution: "Electron College",
      year: "Graduated 2023",
      description:
        "Specialized in ICT with a focus on software and web development.",
      logo: null,
    },
    {
      degree: "High School – ICT",
      institution: "Carlos L. Albert High School",
      year: "Graduated 2021",
      description:
        "Gained foundational knowledge in computer systems and programming.",
      logo: null,
    },
  ];

  return (
    <section id="skills" className="py-24 bg-green-50">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-10 h-px bg-green-800" />
            <span className="text-sm font-medium tracking-wider uppercase text-green-800">
              Skills
            </span>
            <div className="w-10 h-px bg-green-800" />
          </div>
          <h2 className="text-4xl font-bold mb-4 text-neutral-800">
            My <span className="text-green-800">Skills</span>
          </h2>
          <p className="text-lg max-w-3xl mx-auto text-neutral-700">
            A showcase of my technical expertise, soft skills, and academic background.
          </p>
        </motion.div>

        <Tabs defaultValue="technical" className="w-full">
          <div className="flex justify-center mb-8">
            <TabsList className="inline-flex p-1 rounded-full bg-green-100 shadow-sm">
              {["technical", "soft", "education"].map((tab) => (
                <TabsTrigger
                  key={tab}
                  value={tab}
                  className="px-5 py-2 rounded-full text-sm font-medium capitalize transition-colors duration-300 ease-in-out text-green-900 hover:bg-green-200
                             data-[state=active]:bg-green-800 data-[state=active]:text-white"
                >
                  {tab === "technical"
                    ? "Technical"
                    : tab === "soft"
                    ? "Soft Skills"
                    : "Education"}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          <TabsContent value="technical" className="space-y-8 transition-all duration-300">
            <motion.div
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ staggerChildren: 0.1 }}
              viewport={{ once: true }}
            >
              {technicalSkills.map((category, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="bg-white shadow-md rounded-lg h-full flex flex-col transition-all duration-300 hover:shadow-lg">
                    <CardContent className="p-6">
                      <div className="flex items-center mb-4">
                        <div className="p-2 rounded-full bg-green-100 text-green-800">
                          {category.icon}
                        </div>
                        <h3 className="text-xl font-semibold ml-3 text-green-900">
                          {category.name}
                        </h3>
                      </div>
                      <div className="space-y-4">
                        {category.skills.map((skill, i) => (
                          <div key={i} className="space-y-2">
                            <div className="flex justify-between items-center">
                              <span className="font-medium text-gray-800">
                                {skill.name}
                              </span>
                              <motion.span
                                className="text-sm text-gray-600"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: i * 0.2 }}
                              >
                                {skill.level}%
                              </motion.span>
                            </div>
                            <motion.div
                              initial={{ width: "0%" }}
                              animate={{ width: `${skill.level}%` }}
                              transition={{ duration: 1 }}
                              className="h-2 rounded-full bg-green-800"
                            />
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </TabsContent>

          <TabsContent value="soft" className="transition-all duration-300">
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ staggerChildren: 0.1 }}
              viewport={{ once: true }}
            >
              {softSkills.map((skill, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="bg-white shadow-md rounded-lg h-full flex flex-col transition-all duration-300 hover:shadow-lg">
                    <CardContent className="p-6">
                      <h3 className="text-xl font-semibold mb-2 text-green-900">
                        {skill.name}
                      </h3>
                      <p className="text-gray-700">{skill.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </TabsContent>

          <TabsContent value="education" className="transition-all duration-300">
            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ staggerChildren: 0.08 }}
              viewport={{ once: true }}
            >
              {education.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: index * 0.06 }}
                >
                  <Card className="bg-white shadow-md rounded-lg transition-all duration-300 hover:shadow-lg h-full">
                    <CardContent className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex items-center gap-3">
                          {item.logo && <span className="text-green-800">{item.logo}</span>}
                          <h3 className="text-lg md:text-xl font-semibold text-green-900">
                            {item.degree}
                          </h3>
                        </div>
                        <Badge className="bg-green-100 text-green-900 text-xs">
                          {item.year}
                        </Badge>
                      </div>

                      <p className="text-gray-700 font-medium mb-3">
                        {item.institution}
                      </p>
                      <Separator className="my-3" />
                      <p className="text-gray-700 mb-4">{item.description}</p>

                      {/* Achievements (for college) */}
                      {item.achievements && item.achievements.length > 0 && (
                        <div className="mt-4">
                          <h4 className="text-green-700 font-semibold mb-2">Achievements</h4>
                          <ul className="space-y-3">
                            {item.achievements.map((ach, aIdx) => (
                              <li key={aIdx} className="flex items-start gap-3">
                                <Star className="h-5 w-5 text-yellow-500 mt-1" />
                                <p className="text-gray-700 text-sm">{ach}</p>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
      );
};

export default SkillsSection;