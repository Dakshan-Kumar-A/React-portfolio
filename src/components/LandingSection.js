import { Avatar, Heading, VStack } from "@chakra-ui/react";
import FullScreenSection from "./FullScreenSection";

const LandingSection = () => (
  <FullScreenSection isDarkBackground backgroundColor="#2A4365">
    <VStack spacing={4}>
      <Avatar src="https://i.pravatar.cc/150?img=7" size="2xl" />
      <Heading>Hello, I am Pete!</Heading>
      <Heading size="md">A frontend developer</Heading>
      <Heading size="md">specialised in React</Heading>
    </VStack>
  </FullScreenSection>
);

export default LandingSection;
