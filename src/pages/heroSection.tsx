"use client";

import { motion } from "framer-motion";
import { useTypewriter, Cursor } from "react-simple-typewriter";
import { Button } from "@/components/ui/button";
import { SocialIcon } from "react-social-icons";

const HeroSection = () => {
  const [text] = useTypewriter({
    words: ["UI/UX Designer", "Front-End Developer"],
    loop: true,
    delaySpeed: 2000,
    deleteSpeed: 50,
  });


  return (
    <section className="relative min-h-screen flex items-center justify-center text-center overflow-hidden px-4">
      {/* Animated background */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{
          background: "linear-gradient(270deg, #d1fae5, #f0fdf4, #bbf7d0, #6ee7b7)",
          backgroundSize: "800% 800%",
        }}
        animate={{
          backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
        }}
        transition={{
          duration: 30,
          ease: "easeInOut",
          repeat: Infinity,
        }}
      />

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 w-full max-w-3xl flex flex-col items-center justify-center gap-6"
      >
        <p className="text-lg text-emerald-600 font-medium">Hello, I'm</p>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-800 leading-tight">
          Christian Eclipse
        </h1>

        <h2 className="text-2xl sm:text-3xl font-semibold text-emerald-700">
          <span>{text}</span>
          <Cursor cursorStyle="|" cursorColor="#059669" />
        </h2>

        <p className="text-gray-700 text-base sm:text-lg px-4">
          I design and build user-friendly, beautiful, and functional web interfaces using modern tools and clean code.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mt-4">

          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              size="lg"
              variant="outline"
              className="bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-600 hover:border-emerald-700"
              onClick={() =>
                window.open("https://www.canva.com/design/DAGx59wrYTA/AFYDr17_sC0l9J6p8jA74Q/view?utm_content=DAGx59wrYTA&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h9d382aac7e", "_blank")
              }
            >
              View My Resume
            </Button>
          </motion.div>
        </div>

        {/* Social Icons */}
        <motion.div
          className="flex flex-wrap gap-4 justify-center mt-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {[
            "https://github.com/ChantiPHP",
            "www.linkedin.com/in/christian-villaruz-eclipse-472352360",
            "https://www.facebook.com/chrizchannn/",
            "https://tiktok.com/@yourprofile",
            "https://www.instagram.com/_chrstneclps/",
            "chrstneclps@gmail.com",
          ].map((url, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.1 }}
              className="cursor-pointer"
            >
              <SocialIcon
                url={url}
                bgColor="#10B981"
                fgColor="#fff"
                style={{ height: 40, width: 40 }}
              />
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
