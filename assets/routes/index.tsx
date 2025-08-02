import { createFileRoute} from "@tanstack/react-router";
export const Route = createFileRoute("/")({
    component: HomePage,
});
export default function HomePage() {
    return <h1>Home Page</h1>;
}
