import { test, expect } from "vitest";
import { render, screen, act } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import useWindowSize from "./hooks/useWindowSize";
function TestComponent() {
  const { width, height } = useWindowSize();
  return <p>{width} x {height}</p>;
}

function resizeWindow(width, height) {
  Object.defineProperty(window, "innerWidth", {
    writable: true,
    configurable: true,
    value: width,
  });

  Object.defineProperty(window, "innerHeight", {
    writable: true,
    configurable: true,
    value: height,
  });

  act(() => {
    window.dispatchEvent(new Event("resize"));
  });
}

test("normal case: laptop size", () => {
  resizeWindow(1200, 800);
  render(<TestComponent />);
  expect(screen.getByText("1200 x 800")).toBeInTheDocument();
});

test("normal case: updates when resized", () => {
  render(<TestComponent />);
  resizeWindow(900, 600);
  expect(screen.getByText("900 x 600")).toBeInTheDocument();
});

test("normal case: tablet size", () => {
  resizeWindow(768, 1024);
  render(<TestComponent />);
  expect(screen.getByText("768 x 1024")).toBeInTheDocument();
});

test("edge case: very small screen", () => {
  resizeWindow(320, 568);
  render(<TestComponent />);
  expect(screen.getByText("320 x 568")).toBeInTheDocument();
});

test("edge case: zero size", () => {
  resizeWindow(0, 0);
  render(<TestComponent />);
  expect(screen.getByText("0 x 0")).toBeInTheDocument();
});

test("edge case: very large monitor", () => {
  resizeWindow(3840, 2160);
  render(<TestComponent />);
  expect(screen.getByText("3840 x 2160")).toBeInTheDocument();
});
