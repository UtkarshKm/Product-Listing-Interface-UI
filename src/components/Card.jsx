const Card = ({ title, des, price, stock, brand, category, discount, thumbnail }) => {
	return (
		<article className="group h-full overflow-hidden rounded-2xl border border-border/60 bg-card text-card-foreground shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
			<div className="relative overflow-hidden">
				<img
					src={thumbnail}
					alt={title}
					className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105"
				/>
				<span className="absolute left-3 top-3 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground shadow">
					{discount}% OFF
				</span>
			</div>

			<div className="space-y-3 p-4">
				<div className="space-y-2">
					<h1 className="line-clamp-1 text-lg font-bold leading-tight">{title}</h1>
					<p className="line-clamp-2 text-sm text-muted-foreground">{des}</p>
				</div>

				<div className="flex items-end justify-between">
					<p className="text-2xl font-extrabold text-primary">${price}</p>
					<p className="rounded-full bg-secondary/40 px-2.5 py-1 text-xs font-semibold text-secondary-foreground">
						Stock: {stock}
					</p>
				</div>

				<div className="flex flex-wrap gap-2 pt-1">
					<p className="rounded-md bg-accent/60 px-2.5 py-1 text-xs font-medium text-accent-foreground">
						{brand}
					</p>
					<p className="rounded-md bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground">
						{category}
					</p>
				</div>
			</div>
		</article>
	);
};

export default Card
