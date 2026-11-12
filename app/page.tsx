import { IntroLoader } from "@/components/shell/IntroLoader";
import { WorksIndex } from "@/components/works/WorksIndex";

export default function HomePage() {
  return (
    <>
      <IntroLoader />
      <WorksIndex intro />
    </>
  );
}
