import { useState } from "react";

const useSubmit = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [response, setResponse] = useState(null);

  const submit = (values) => {
    setIsLoading(true);
    setTimeout(() => {
      const success = Math.random() > 0.5;
      setResponse({
        type: success ? "success" : "error",
        message: success
          ? "Message sent successfully"
          : "Something went wrong",
      });
      setIsLoading(false);
    }, 1000);
  };

  return { isLoading, response, submit };
};

export default useSubmit;
