import { useRender } from "@base-ui/react/use-render";
import { cn } from "./cn";

// -mx-2 widens the card only while its width is auto; a width class such as
// w-full turns the negative margin into an 8px shift.
//
// With render the card is the rendered element (a router link, a button),
// which receives the classes, so it has to spread unknown props and forward
// its ref, or the card silently loses its look.
export function Card({
  render,
  className,
  ...props
}: useRender.ComponentProps<"div">) {
  return useRender({
    defaultTagName: "div",
    render,
    props: {
      ...props,
      className: cn(
        "-mx-2 overflow-hidden rounded-lg border border-separator-secondary bg-surface-card card-shadow",
        render !== undefined &&
          "block text-left card-interactive outline-none focus-visible:control-focus-ring",
        className,
      ),
    },
  });
}
