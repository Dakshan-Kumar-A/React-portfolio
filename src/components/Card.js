import { HStack, VStack, Image, Heading, Text } from "@chakra-ui/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";

const Card = ({ title, description, imageSrc }) => (
  <VStack align="start" bg="white" color="black" borderRadius="lg">
    <Image src={imageSrc} />
    <VStack p={4} align="start">
      <Heading size="md">{title}</Heading>
      <Text>{description}</Text>
      <HStack>
        <Text fontWeight="bold">See more</Text>
        <FontAwesomeIcon icon={faArrowRight} />
      </HStack>
    </VStack>
  </VStack>
);

export default Card;
