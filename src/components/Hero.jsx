import { memo } from "react";
import { Link, useLocation } from "react-router-dom";

const Hero = ({ heading, subheading, backgroundImage, children }) => {
    const { pathname } = useLocation();

    const toWordFormat = word =>
        word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();

    const pathParts = pathname.split("/").filter(Boolean);
    const formattedParts = pathParts.map(part =>
        toWordFormat(part.replace(/-/g, " "))
    );

    const breadcrumbs = [
        { label: "Home", to: "/" },
        formattedParts[0] && {
            label: formattedParts[0],
            to: formattedParts[1] ? `/${pathParts[0]}` : null
        },
        formattedParts[1] && {
            label: formattedParts[1],
            to: formattedParts[2]
                ? `/${pathParts.slice(0, 2).join("/")}`
                : null
        },
        formattedParts[2] && {
            label: formattedParts[2],
            to: null,
            active: true
        }
    ].filter(Boolean);

    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: breadcrumbs.map((crumb, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: crumb.label,
            item: crumb.to
                ? `${window.location.origin}${crumb.to}`
                : window.location.href
        }))
    };

    return (
        <header
            className="relative flex items-center justify-center h-screen bg-blue-100"
            style={{
                backgroundImage: `url(${backgroundImage})`,
                backgroundSize: "cover",
                backgroundPosition: "center"
            }}
            role="img"
            aria-label={heading}
        >
            {/* Breadcrumb structured data */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(breadcrumbSchema)
                }}
            />

            <div
                className="absolute inset-0 min-h-screen bg-primary-color"
                style={{ opacity: backgroundImage ? "0.8" : "1" }}
                aria-hidden="true"
            ></div>

            <div className="z-10 flex flex-col items-center max-w-4xl gap-5 text-center text-white">
                <h1 className="text-3xl font-semibold leading-relaxed md:text-5xl lg:text-5xl">
                    {heading}
                </h1>

                {subheading && (
                    <p className="mx-5 text-2xl font-semibold md:mx-0">
                        {subheading}
                    </p>
                )}

                {children}

                <nav
                    className="flex items-center gap-2 text-xs cursor-default md:text-sm"
                    aria-label="Breadcrumb"
                >
                    {breadcrumbs.map((crumb, index) => (
                        <span key={index} className="flex items-center gap-2">
                            {crumb.to ? (
                                <Link
                                    rel="canonical"
                                    to={crumb.to}
                                    className="underline cursor-pointer hover:no-underline"
                                >
                                    {crumb.label}
                                </Link>
                            ) : (
                                <span
                                    className={
                                        crumb.active
                                            ? "text-(--secondary-color)"
                                            : ""
                                    }
                                    aria-current={
                                        crumb.active ? "page" : undefined
                                    }
                                >
                                    {crumb.label}
                                </span>
                            )}

                            {index < breadcrumbs.length - 1 && <span>/</span>}
                        </span>
                    ))}
                </nav>
            </div>
        </header>
    );
};

export default memo(Hero);
