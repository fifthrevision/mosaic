import { TagsInput } from "./tags-input";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const EMAIL_SEPARATORS = [",", ";", " "];

export function isValidEmail(email: string) {
  return EMAIL_RE.test(email);
}

function invalidEmailReason(email: string) {
  return isValidEmail(email) ? undefined : "Invalid email address";
}

export function EmailInput({
  value,
  onChange,
  placeholder = "Add email…",
  disabled,
  className,
  id,
}: {
  value: string[];
  onChange: (emails: string[]) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  id?: string;
}) {
  return (
    <TagsInput
      type="email"
      value={value}
      onChange={onChange}
      validate={invalidEmailReason}
      separators={EMAIL_SEPARATORS}
      placeholder={placeholder}
      disabled={disabled}
      className={className}
      id={id}
    />
  );
}
