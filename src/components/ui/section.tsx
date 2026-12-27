import clsx from "clsx";

export function Container({ className, ...props }: React.ComponentProps<"div">) {
  return <div {...props} className={clsx("mx-auto w-full max-w-6xl px-5 sm:px-8", className)} />;
}

export function Section({ className, children, ...props }: React.ComponentProps<"section">) {
  return (
    <section {...props} className={clsx("py-16 sm:py-24", className)}>
      <Container>{children}</Container>
    </section>
  );
}

export function SectionHeading({ title, description }: { title: string; description?: string }) {
  return (
    <div className="mb-10 max-w-2xl sm:mb-12">
      <h2 className="text-2xl leading-tight font-semibold tracking-tight sm:text-3xl">{title}</h2>
      {description ? (
        <p className="text-muted-foreground mt-3 text-base leading-7 sm:text-lg">{description}</p>
      ) : null}
    </div>
  );
}

export function PageHeader({ title, description }: { title: string; description: string }) {
  return (
    <div className="border-b">
      <Container className="py-14 sm:py-20">
        <h1 className="max-w-3xl text-3xl leading-tight font-semibold tracking-tight sm:text-5xl sm:leading-[1.1]">
          {title}
        </h1>
        <p className="text-muted-foreground mt-5 max-w-2xl text-base leading-7 sm:text-lg">
          {description}
        </p>
      </Container>
    </div>
  );
}
