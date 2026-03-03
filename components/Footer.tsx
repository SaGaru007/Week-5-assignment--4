export default function Footer() {
	return (
		<footer className="bg-gray-800 text-white py-6 mt-8">
			<div className="max-w-6xl mx-auto px-6 text-center">
				<p className="text-sm">© {new Date().getFullYear()} MyStore. All rights reserved.</p>
			</div>
		</footer>
	);
}
