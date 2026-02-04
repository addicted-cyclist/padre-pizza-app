import { render, cleanup } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import Pizza from "../src/Pizza";

afterEach(cleanup);

test("check for alt text renders on image", async () => {
  const name = "Peppa roni";
  const src = "https://picsum.photos/228";
  const screen = render(
    <Pizza name={name} description="peppa roni" image={src}></Pizza>,
  );

  const img = screen.getByRole("img");
  expect(img.src).toBe(src);
  expect(img.alt).toBe(name);
});

test("check for image to have default src if none is provided", async () => {
  const screen = render(<Pizza name="peppa roni" description="peppa romi" />);

  const img = screen.getByRole("img");
  expect(img.src).not.toBe("");
});
