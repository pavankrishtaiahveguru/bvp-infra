import PageHeader from "@/components/layout/PageHeader";
import Button from "@/components/ui/Button";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <PageHeader crumb="Page not found" path="/" lines={["This page", "does not exist."]} intro="The link may be old or mistyped. Try one of the main pages instead.">
      <Button href="/">Back to home</Button>
      <Button href="/projects" variant="link">See our projects</Button>
    </PageHeader>
  );
}
