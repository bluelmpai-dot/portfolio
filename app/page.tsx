import { PageTransition } from "@/components/shell/PageTransition";
import { IntroLoader } from "@/components/shell/IntroLoader";
import { WorksIndex } from "@/components/works/WorksIndex";

export default function HomePage() {
  return (
    <PageTransition>
      <IntroLoader />
      <WorksIndex intro />
    </PageTransition>
  );
}
