import {render, screen} from "@testing-library/react";
import {describe, expect, it} from "vitest";
import {Gallery} from "./Gallery";

describe('Gallery', () => {
    it('Tiene al menos 5 imágenes', () => {
        render(<Gallery />);
        expect(screen.getAllByRole('img').length).toBeGreaterThan(5);
    });
    
    it('Cada img tiene su alt', () => {
        render(<Gallery  />)
        const images = screen.getAllByRole('img')

        images.forEach((img) => {
            expect(img.hasAttribute("alt")).toBe(true);
        })
    })
});
