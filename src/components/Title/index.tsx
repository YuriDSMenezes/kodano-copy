export const Title = ({ title, subtitle }: { title: string, subtitle: string }) => {
  return (
    <div className="flex flex-col gap-2">
      <h1 className="text-2xl font-bold">{title}</h1>
      <p className="text-md text-muted-foreground pt-0">{subtitle}</p>
    </div>
  );
};