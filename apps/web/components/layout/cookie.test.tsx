import { fireEvent, render, screen } from "@testing-library/react";
import { CookieContextSchema, type CookieState } from "../../context/cookie-context";
import { setRouter } from "../../test/setup";
import Cookie from "./cookie";
import Layout from "./layout";

const context = (overrides: Partial<CookieState> = {}): CookieState => ({
	isAccepted: null,
	isRead: true,
	doNotShow: false,
	readCookie: () => {},
	acceptCookie: () => {},
	denyCookie: () => {},
	toggleCookie: () => {},
	...overrides,
});

test("the banner is a region named by its title, and carries no heading", () => {
	render(<Cookie />);

	expect(screen.getByRole("region", { name: "Cookies" })).toBeInTheDocument();
	expect(screen.getByText("Cookies")).toBeInTheDocument();
	expect(screen.queryByRole("heading")).not.toBeInTheDocument();
});

test("each button answers the question it is labelled with", () => {
	const acceptCookie = vi.fn();
	const denyCookie = vi.fn();
	render(
		<CookieContextSchema value={context({ acceptCookie, denyCookie })}>
			<Cookie />
		</CookieContextSchema>,
	);

	fireEvent.click(screen.getByRole("button", { name: "Accepter" }));
	expect(acceptCookie).toHaveBeenCalledOnce();
	expect(denyCookie).not.toHaveBeenCalled();

	fireEvent.click(screen.getByRole("button", { name: "Refuser" }));
	expect(denyCookie).toHaveBeenCalledOnce();
});

test("the first heading of a page is its own h1, with the banner up", () => {
	// The layout puts the banner, the call button and the header ahead of the
	// page, so a heading in any of them comes before the h1 for a reader that
	// takes the HTML in order.
	for (const locale of ["fr", "en"]) {
		setRouter({ locale, prefetch: async () => {} });
		const { unmount } = render(
			<Layout>
				<h1>Contacter le Cabinet</h1>
			</Layout>,
		);

		expect(screen.getByRole("region", { name: "Cookies" })).toBeInTheDocument();
		const [first] = screen.getAllByRole("heading");
		expect(first, locale).toHaveTextContent("Contacter le Cabinet");
		expect(first?.tagName, locale).toBe("H1");
		unmount();
	}
});
