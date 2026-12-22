import { useContext, useState } from "react";
import CONTENT from "../../content/cookieContent.json";
import { CookieContextSchema } from "../../context/cookie-context";
import useLocale from "../../hooks/useLocale";
import useTimeout from "../../hooks/useTimout";
import Button from "../ui/button";
import classes from "./cookie.module.scss";

function Cookie() {
	const { acceptCookie, denyCookie } = useContext(CookieContextSchema);

	const [isReady, setIsReady] = useState(false);
	useTimeout(() => setIsReady(true), 600);

	const locale = useLocale();

	return (
		// The title is not a heading: the banner is server-rendered ahead of the
		// page, so an h3 here put it before the h1 in the outline of every page. The
		// region's label is what names the banner instead.
		<section
			className={`${classes.container} ${isReady ? classes.show : ""}`}
			aria-label={CONTENT[locale].title}
		>
			<div className={classes.right}>
				<div>
					<p className={classes.title}>{CONTENT[locale].title}</p>
					<p className={classes.desc}>{CONTENT[locale].body}</p>
				</div>

				<div className={classes.btngroup}>
					<Button onClick={acceptCookie}>
						<span>{CONTENT[locale].accept}</span>
					</Button>
					<Button onClick={denyCookie}>
						<span>{CONTENT[locale].decline}</span>
					</Button>
				</div>
			</div>
		</section>
	);
}

export default Cookie;
