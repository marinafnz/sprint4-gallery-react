import { describe, expect, it } from "vitest";
import {render} from "@testing-library/react";
import { ImageItem } from "./ImageItem";

describe("ImageItem", () => {
  it("Archivo de prueba listo", () => {
    expect(true).toBe(true);
  });

it("marca la tarjeta si está seleccionada", () => {
  const { container } = render(
    <ImageItem
      image={{ id: "1", src: "/plant7.svg", alt: "Planta" }}
      isFeatured={false}
      isSelected={true}
      onDelete={() => {}}
      onToggleSelect={() => {}}
    />
  );

  expect(container.querySelector(".selected")).toBeTruthy();
});

});
