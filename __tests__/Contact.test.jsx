import { render } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import createFetchMock from "vitest-fetch-mock";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Route } from "../src/routes/contact.lazy";

const queryClient = new QueryClient();

const fetchMocker = createFetchMock(vi);
fetchMocker.enableMocks();

test("check for can submit contact form", async () => {
  fetchMocker.mockResponse(JSON.stringify({ status: "ok" }));

  // Подключаем экран (эмулятор браузера)
  const screen = render(
    <QueryClientProvider client={queryClient}>
      <Route.options.component />
    </QueryClientProvider>,
  );

  // Получаем элементы на странице (инпуты и кнопки), с которыми будем взаимодействовать
  const nameInput = screen.getByPlaceholderText("Name");
  const emailInput = screen.getByPlaceholderText("Email");
  const msgInput = screen.getByPlaceholderText("Message");
  const submitBtn = screen.getByRole("button");

  const testData = {
    name: "Huizgory",
    email: "huizgory@bolshaya.skorost",
    message: "314 kabinet, Zabolotnii",
  };

  // Заполняем поля тестовыми данными
  nameInput.value = testData.name;
  emailInput.value = testData.email;
  msgInput.value = testData.message;

  submitBtn.click();

  const h3 = await screen.findByRole("heading", { level: 3 });

  // Проверка текста после успешной отправки запроса
  expect(h3.innerText).toContain("submitted");

  // Проверка валидности самого запроса
  const requests = fetchMocker.requests();
  expect(requests.length).toBe(1);
  expect(requests[0].url).toBe("/api/contact");
  expect(fetchMocker).toHaveBeenCalledWith("/api/contact", {
    body: JSON.stringify(testData),
    headers: {
      "Content-Type": "application/json",
    },
    method: "POST",
  });
});
