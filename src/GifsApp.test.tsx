import { describe, expect, test } from "vitest";
import { render } from "@testing-library/react";
import { GifsApp } from "./GifsApp";

describe("GifsApp", () => {
  test("should render componente properly", () => {
    const { container } = render(<GifsApp />);

    expect(container).toMatchSnapshot();
  });
});
