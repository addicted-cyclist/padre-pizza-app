import { expect, test, vi } from "vitest";
import createFetchMock from "vitest-fetch-mock";
import { usePizzaOfTheDay } from "../src/custom-hooks/usePizzaOfTheDay";
import { renderHook, waitFor } from "@testing-library/react";

const fetchMocker = createFetchMock(vi);
fetchMocker.enableMocks();

const testPizzaOfTheDay = {
  id: "pepperoni",
  name: "Pepperoni pizza",
  category: "Basic",
  description: "Peppa, Ronni, Horny, Dunno",
  image: "Salami, Popolami",
  sizes: { S: 12.28, M: 16.28, L: 20.28 },
};

test("check that pofd to bo null on initial load", async () => {
  fetch.mockResponseOnce(JSON.stringify(testPizzaOfTheDay));
  const { result } = renderHook(() => usePizzaOfTheDay());
  expect(result.current).toBeNull();
});

test("check that right API is calling and giving back potd", async () => {
  fetch.mockResponseOnce(JSON.stringify(testPizzaOfTheDay));
  const { result } = renderHook(() => usePizzaOfTheDay());
  // никаких тебе waitFor: domcontentloaded, load и пр
  await waitFor(() => {
    expect(result.current).toEqual(testPizzaOfTheDay);
  });
  expect(fetchMocker).toBeCalledWith("/api/pizza-of-the-day");
});
