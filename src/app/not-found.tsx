import { ButtonLink } from "@/components/button-link";

export default function NotFound() {
  return (
    <div className="shell section min-h-[60vh]">
      <h1 className="title-lg">This page isn’t here.</h1>
      <p className="mt-5 mb-9">The address may have changed.</p>
      <ButtonLink href="/work" variant="pink-on-light">
        Explore My Work
      </ButtonLink>
    </div>
  );
}
