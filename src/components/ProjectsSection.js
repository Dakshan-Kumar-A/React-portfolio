import { Box, Heading } from "@chakra-ui/react";
import FullScreenSection from "./FullScreenSection";
import Card from "./Card";

const projects = [
  { title: "React Space", description: "AR components", image: "photo1.jpg" },
  { title: "Infinite Scroll", description: "Smooth UI", image: "photo2.jpg" },
  { title: "Gallery", description: "Monetize photos", image: "photo3.jpg" },
  { title: "Events", description: "Find events", image: "photo4.jpg" },
];

const ProjectsSection = () => (
  <FullScreenSection backgroundColor="#14532d" isDarkBackground>
    <Heading id="projects-section">Featured Projects</Heading>
    <Box display="grid" gridTemplateColumns="repeat(2,1fr)" gap={8}>
      {projects.map((p) => (
        <Card
          key={p.title}
          title={p.title}
          description={p.description}
          imageSrc={require(`../images/${p.image}`)}
        />
      ))}
    </Box>
  </FullScreenSection>
);

export default ProjectsSection;
