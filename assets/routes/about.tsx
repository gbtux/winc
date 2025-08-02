import { createFileRoute} from "@tanstack/react-router";
export const Route = createFileRoute("/about")({
    component: AboutPage,
});
export default function AboutPage() {
    return <h1>About Page</h1>;
}
