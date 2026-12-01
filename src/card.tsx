import { Slot } from "@radix-ui/react-slot";
import { cn } from "./cn";

// -mx-2 widens the card only while its width is auto; a width class such as
// w-full turns the negative margin into an 8px shift.
//
// With asChild the card is the child element (a router link, a button), which
// receives the classes, so it has to spread unknown props and forward its ref,
// or the card silently loses its look.
export function Card({
  asChild = false,
  className,
  ...props
}: React.HTMLAttributes<HTMLElement> & { asChild?: boolean }) {
  const Box = asChild ? Slot : "div";
  return (
    <Box
      className={cn(
        "-mx-2 overflow-hidden rounded-lg border border-separator-secondary bg-surface-card card-shadow",
        asChild &&
          "block text-left card-interactive outline-none focus-visible:control-focus-ring",
        className,
      )}
      {...props}
    />
  );
}
