import React from "react";
import Link from "next/link";
import { ArrowRight, Tag } from "lucide-react";

interface ProductCardProps {
  title: string;
  category: string;
  price: string;
  unit: string;
  location: string;
  image?: string;
  href: string;
}

const ProductCard: React.FC<ProductCardProps> = ({
  title,
  category,
  price,
  unit,
  location,
  href
}) => {
  return (
    <div className="group bg-white rounded-[2rem] border border-border p-6 hover:border-accent hover:shadow-2xl transition-all duration-500 flex flex-col">
      <div className="aspect-[4/3] bg-muted rounded-[1.5rem] mb-6 relative overflow-hidden flex items-center justify-center">
        <Tag className="text-secondary group-hover:scale-125 transition-transform duration-500" size={48} />
        <div className="absolute top-4 left-4 bg-primary text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
          Verified
        </div>
      </div>
      
      <div className="flex-grow">
        <div className="text-xs font-bold text-accent uppercase tracking-widest mb-2">{category}</div>
        <h4 className="text-xl font-bold text-primary mb-2 group-hover:text-accent transition-colors">{title}</h4>
        <p className="text-muted-foreground text-sm mb-4 flex items-center gap-1">
          <span className="w-1 h-1 bg-border rounded-full"></span>
          Origin: {location}
        </p>
      </div>
      
      <div className="mt-6 pt-6 border-t border-border flex items-center justify-between">
        <div>
          <div className="text-2xl font-bold text-primary">{price}</div>
          <div className="text-[10px] text-muted-foreground uppercase font-bold">per {unit}</div>
        </div>
        <Link 
          href={href}
          className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300"
        >
          <ArrowRight size={20} />
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;
