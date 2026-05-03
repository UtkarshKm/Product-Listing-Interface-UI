import { useEffect, useState } from "react";
import Card from "./components/Card";
function Products() {
	const [products, setProducts] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");
	useEffect(() => {
		async function fetchData() {
			const url = "https://api.freeapi.app/api/v1/public/randomproducts";
			const options = {
				method: "GET",
				headers: { accept: "application/json" },
			};

			try {
				setLoading(true);
				setError("");
				const response = await fetch(url, options);
				const data = await response.json();
				console.log(data);
				setProducts(data.data.data);
			} catch (error) {
				console.error(error);
				setError("Could not load products. Please refresh and try again.");
			} finally {
				setLoading(false);
			}
		}
		fetchData();
	}, []);
	return (
		<div className="mx-auto max-w-7xl px-4 py-8 md:px-6">
			<div className="mb-8 rounded-2xl border border-border/60 bg-card/60 p-5 shadow-md backdrop-blur-sm">
				<h1 className="text-3xl font-extrabold tracking-tight text-primary md:text-4xl">
					Product Listing
				</h1>
				<p className="mt-2 text-sm font-medium text-muted-foreground md:text-base">
					Discover curated products loaded on component mount.
				</p>
			</div>

			{loading && (
				<div className="mb-6 rounded-xl border border-border/50 bg-muted/40 px-4 py-3 text-sm font-medium text-foreground">
					Loading products...
				</div>
			)}

			{error && (
				<div className="mb-6 rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive">
					{error}
				</div>
			)}

			<div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
				{products.map((product) => (
					<Card
						key={product.id}
						title={product.title}
						des={product.description}
						price={product.price}
						stock={product.stock}
						brand={product.brand}
						category={product.category}
						discount={product.discountPercentage}
						thumbnail={product.thumbnail}
					/>
				))}
			</div>
		</div>
	);
}

export default Products;
