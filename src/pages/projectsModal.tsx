"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Github } from "lucide-react";

interface ProjectModalProps {
  project: {
    title: string;
    description: string;
    fullDescription: string;
    images?: string[];
    technologies: string[];
    challenge?: string;
    solution?: string;
    sourceUrl?: string;
  };
  isOpen: boolean;
  onClose: () => void;
  colors: {
    primary: string;
    secondary: string;
    background: string;
    text: string;
  };
}

const ProjectModal = ({
  isOpen = true,
  onClose = () => {},
  project,
  colors,
}: ProjectModalProps) => {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent
        className="bg-white text-gray-800 max-w-4xl w-[90vw] max-h-[90vh] overflow-y-auto rounded-xl shadow-2xl border border-green-100"
        style={{
          backgroundColor: colors.background,
          color: colors.text,
        }}
      >
        <DialogHeader>
          <DialogTitle
            className="text-3xl font-bold text-green-800 tracking-tight"
          >
            {project.title}
          </DialogTitle>
          <DialogDescription className="text-neutral-700 text-base">
            {project.description}
          </DialogDescription>
        </DialogHeader>

        {/* Image Carousel */}
        <div className="mt-4 rounded-lg overflow-hidden">
          <Carousel>
            <CarouselContent>
              {project.images?.map((image, index) => (
                <CarouselItem key={index}>
                  <div className="p-1">
                    <img
                      src={image}
                      alt={`Screenshot ${index + 1}`}
                      className="rounded-lg w-full h-[300px] object-cover shadow-md"
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-3 text-green-800 hover:text-green-600" />
            <CarouselNext className="right-3 text-green-800 hover:text-green-600" />
          </Carousel>
        </div>

        {/* Tabs */}
        <div className="mt-6">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid grid-cols-3 bg-green-100 p-1 rounded-full shadow-sm">
              {["overview", "challenge", "solution"].map((tab) => (
                <TabsTrigger
                  key={tab}
                  value={tab}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-300
                    ${
                      activeTab === tab
                        ? "bg-green-800 text-white"
                        : "text-green-900 hover:bg-green-200"
                    }`}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </TabsTrigger>
              ))}
            </TabsList>

            <TabsContent value="overview" className="mt-4 text-neutral-800">
              <p className="mb-4">{project.fullDescription}</p>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, index) => (
                  <Badge
                    key={index}
                    className="bg-green-100 text-green-900 text-xs font-medium"
                  >
                    {tech}
                  </Badge>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="challenge" className="mt-4 text-neutral-800">
              <p>
                {project.challenge || "Challenge details not available."}
              </p>
            </TabsContent>

            <TabsContent value="solution" className="mt-4 text-neutral-800">
              <p>
                {project.solution || "Solution details not available."}
              </p>
            </TabsContent>
          </Tabs>
        </div>

        {/* Footer */}
        <DialogFooter className="flex flex-col sm:flex-row gap-4 mt-6">
          {project.sourceUrl && (
            <Button
              variant="outline"
              onClick={() => window.open(project.sourceUrl, "_blank")}
              className="w-full sm:w-auto border-green-800 text-green-800 hover:bg-green-100"
            >
              <Github className="mr-2 h-4 w-4" />
              Source Code
            </Button>
          )}
          <Button
            variant="ghost"
            onClick={onClose}
            className="w-full sm:w-auto text-green-800 hover:bg-green-100"
          >
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ProjectModal;
