import { Action } from "@/components/UI";
export default function NotFound() {
  return (
    <div className="wrap block-pad">
      <h1>Page not found</h1>
      <p className="my-5">This address doesn’t match a school page.</p>
      <Action to="index">Back to home</Action>
    </div>
  );
}
