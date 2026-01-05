import { VStack } from "@chakra-ui/react";

const FullScreenSection = ({ children, isDarkBackground, ...props }) => {
  return (
    <VStack
      minHeight="100vh"
      width="100%"
      backgroundColor={props.backgroundColor}
      color={isDarkBackground ? "white" : "black"}
      {...props}
    >
      {children}
    </VStack>
  );
};

export default FullScreenSection;
