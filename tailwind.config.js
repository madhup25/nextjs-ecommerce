/** @type {import('tailwindcss').Config} */
module.exports = {
	content: [
		"./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
		"./src/components/**/*.{js,ts,jsx,tsx,mdx}",
		"./src/app/**/*.{js,ts,jsx,tsx,mdx}",
	],
	// eslint-disable-next-line @typescript-eslint/no-require-imports
	plugins: [require("daisyui")],
	daisyui: {
		themes: [
			{
				mytheme: {
					"primary": "#0017ff",
					"secondary": "#00b2fc",
					"accent": "#00dfed",
					"neutral": "#18233c",
					"base-100": "#fffbff",
					"info": "#0060f3",
					"success": "#00aa54",
					"warning": "#fa4900",
					"error": "#ce0031",
				},
			},
		],
	},
};