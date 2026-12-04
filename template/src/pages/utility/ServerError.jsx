import { ServerCrash } from "lucide-react";
import ErrorPage from "./ErrorPage";

export default function ServerError() {
  return (
    <ErrorPage
      code="500"
      icon={ServerCrash}
      title="Something broke on our side."
      text="The server hit an unexpected condition. Refresh the page or return to the dashboard — your demo data is safe."
    />
  );
}
