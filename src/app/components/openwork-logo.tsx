import type { JSX } from "solid-js";

type Props = {
  size?: number;
  class?: string;
};

export default function OpenWorkLogo(props: Props): JSX.Element {
  const size = props.size ?? 24;
  return (
    <img
      src="/logo.png"
      alt="ZF-worker Logo"
      width={size}
      height={size}
      class={props.class}
      style={{ "object-fit": "contain" }}
    />
  );
}
