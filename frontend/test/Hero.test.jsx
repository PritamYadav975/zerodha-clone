import { render, screen } from '@testing-library/react';
import { MemoryRouter,useLocation } from 'react-router-dom';
// import userEvent from "@testing-library/user-event";
import { describe, test, expect } from 'vitest';
import Hero from '../src/landing_page/home/Hero';

describe("Hero Component", () => {
    test("renders hero image", () => {
        render(
            <MemoryRouter>
                <Hero />
            </MemoryRouter>
        );

        const heroImage = screen.getByAltText("Hero Image");

        expect(heroImage).toBeInTheDocument();
        expect(heroImage).toHaveAttribute("src", "media/homeHero.png");
    });

// test("navigates to signup page when button is clicked", async () => {
//     const user = userEvent.setup();

//     function TestComponent() {
//         return (
//             <>
//                 <Hero />
//                 <LocationDisplay />
//             </>
//         );
//     }

//     function LocationDisplay() {
//         const location = useLocation();
//         return <p>Current path: {location.pathname}</p>;
//     }

//     render(
//         <MemoryRouter>
//             <TestComponent />
//         </MemoryRouter>
//     );

//     await user.click(
//         screen.getByRole("button", { name: /sign up for free/i })
//     );

//     expect(screen.getByText("Current path: /signup")).toBeInTheDocument();
// });

});