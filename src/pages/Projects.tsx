import PageTransition from "../components/PageTransition";
import ProjectCarousel from "../components/ProjectCarousel";
import { projects } from "../data/projects";

export default function Projects() {
  return (
    <PageTransition>
      <ProjectCarousel projects={projects} />
    </PageTransition>
  );
}
