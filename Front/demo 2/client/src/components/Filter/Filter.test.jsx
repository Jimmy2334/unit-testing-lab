import { describe, test, expect } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import Filter from "./Filter";

describe("Test Filter Component", () => {
  test("Renders Filter component with all select elements", () => {
    const mockSetFilters = () => {};
    const mockFilters = { gender: "any", favoured: "any" };

    render(
      <Filter filters={mockFilters} setFilters={mockSetFilters} />
    );

    // Check if favourite select exists
    expect(screen.getByLabelText(/Favourite/i)).toBeInTheDocument();
    // Check if gender select exists
    expect(screen.getByLabelText(/Gender/i)).toBeInTheDocument();
  });

  test("Favourite filter has correct options", () => {
    const mockSetFilters = () => {};
    const mockFilters = { gender: "any", favoured: "any" };

    render(
      <Filter filters={mockFilters} setFilters={mockSetFilters} />
    );

    const favouriteSelect = screen.getByLabelText(/Favourite/i);
    const options = favouriteSelect.querySelectorAll("option");

    expect(options).toHaveLength(3);
    expect(options[0].value).toBe("any");
    expect(options[1].value).toBe("favoured");
    expect(options[2].value).toBe("not favoured");
  });

  test("Test Favourite filter - select 'Favoured'", () => {
    const mockSetFilters = (value) => {
      expect(value).toEqual({
        gender: "any",
        favoured: "favoured",
      });
    };
    const mockFilters = { gender: "any", favoured: "any" };

    render(
      <Filter filters={mockFilters} setFilters={mockSetFilters} />
    );

    fireEvent.change(screen.getByLabelText(/Favourite/i), {
      target: { value: "favoured" },
    });
  });

  test("Test Favourite filter - select 'Not Favoured'", () => {
    const mockSetFilters = (value) => {
      expect(value).toEqual({
        gender: "any",
        favoured: "not favoured",
      });
    };
    const mockFilters = { gender: "any", favoured: "any" };

    render(
      <Filter filters={mockFilters} setFilters={mockSetFilters} />
    );

    fireEvent.change(screen.getByLabelText(/Favourite/i), {
      target: { value: "not favoured" },
    });
  });

  test("Test Favourite filter - select 'Any' (default)", () => {
    const mockSetFilters = (value) => {
      expect(value).toEqual({
        gender: "any",
        favoured: "any",
      });
    };
    const mockFilters = { gender: "any", favoured: "any" };

    render(
      <Filter filters={mockFilters} setFilters={mockSetFilters} />
    );

    fireEvent.change(screen.getByLabelText(/Favourite/i), {
      target: { value: "any" },
    });
  });

  test("Test Gender filter - select 'Male'", () => {
    const mockSetFilters = (value) => {
      expect(value).toEqual({
        gender: "male",
        favoured: "any",
      });
    };
    const mockFilters = { gender: "any", favoured: "any" };

    render(
      <Filter filters={mockFilters} setFilters={mockSetFilters} />
    );

    fireEvent.change(screen.getByLabelText(/Gender/i), {
      target: { value: "male" },
    });
  });

  test("Test Gender filter - select 'Female'", () => {
    const mockSetFilters = (value) => {
      expect(value).toEqual({
        gender: "female",
        favoured: "any",
      });
    };
    const mockFilters = { gender: "any", favoured: "any" };

    render(
      <Filter filters={mockFilters} setFilters={mockSetFilters} />
    );

    fireEvent.change(screen.getByLabelText(/Gender/i), {
      target: { value: "female" },
    });
  });

  test("Test multiple filters - Favourite and Gender together", () => {
    let callCount = 0;
    const mockSetFilters = (value) => {
      callCount++;
      if (callCount === 1) {
        expect(value).toEqual({
          gender: "any",
          favoured: "favoured",
        });
      } else if (callCount === 2) {
        expect(value).toEqual({
          gender: "male",
          favoured: "favoured",
        });
      }
    };
    const mockFilters = { gender: "any", favoured: "any" };

    render(
      <Filter filters={mockFilters} setFilters={mockSetFilters} />
    );

    // Select favourite first
    fireEvent.change(screen.getByLabelText(/Favourite/i), {
      target: { value: "favoured" },
    });

    // Then select gender
    fireEvent.change(screen.getByLabelText(/Gender/i), {
      target: { value: "male" },
    });

    expect(callCount).toBe(2);
  });
});
