
import type { SVGAttributes } from 'react';

export default function AppLogoIcon(props: SVGAttributes<SVGSVGElement>) {
    return (
        <svg
            {...props}
            viewBox="0 0 48 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-label="LANKESTRA logo"
        >
            <g
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
            >
                <ellipse
                    cx="24"
                    cy="24"
                    rx="17"
                    ry="8"
                    transform="rotate(60 24 24)"
                />
                <ellipse
                    cx="24"
                    cy="24"
                    rx="17"
                    ry="8"
                    transform="rotate(-60 24 24)"
                />
                <ellipse
                    cx="24"
                    cy="24"
                    rx="17"
                    ry="8"
                />
            </g>

            <circle
                cx="24"
                cy="24"
                r="4"
                fill="currentColor"
            />
        </svg>
    );
}
