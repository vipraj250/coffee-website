export interface CoffeeProduct {
  id: string;
  name: string;
  description: string;
  price: string;
  rating: number;
  image: string;
  features: string[];
}

export interface FeatureHighlight {
  id: string;
  title: string;
  description: string;
  image: string;
  position: 'left' | 'right';
}

export const products: CoffeeProduct[] = [
  {
    id: 'cappuccino',
    name: 'Artisan Cappuccino',
    description: 'Rich espresso topped with velvety steamed milk foam, finished with a dusting of premium cocoa.',
    price: '$5.50',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&q=80&w=800',
    features: ['Double Shot Espresso', 'Steamed Milk Foam', 'Cocoa Dusting']
  },
  {
    id: 'latte',
    name: 'Classic Latte',
    description: 'Smooth espresso combined with steamed milk and a thin layer of microfoam for a creamy texture.',
    price: '$4.75',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1593443320739-97f74952d46e?auto=format&fit=crop&q=80&w=800',
    features: ['Single Origin Bean', 'Microfoam Milk', 'Latte Art']
  },
  {
    id: 'mocha',
    name: 'Dark Chocolate Mocha',
    description: 'A decadent blend of espresso, steamed milk, and rich dark chocolate ganache.',
    price: '$6.00',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?auto=format&fit=crop&q=80&w=800',
    features: ['Belgian Chocolate', 'Whipped Cream', 'Espresso Blend']
  }
];

export const features: FeatureHighlight[] = [
  {
    id: 'sourcing',
    title: 'Ethical Sourcing',
    description: 'We partner directly with farmers to ensure fair wages and sustainable farming practices, selecting only the top 1% of beans.',
    image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&q=80&w=800',
    position: 'left'
  },
  {
    id: 'roasting',
    title: 'Master Roasting',
    description: 'Our master roasters meticulously roast each batch to highlight the unique flavor profile of the bean origin.',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=800',
    position: 'right'
  },
  {
    id: 'brewing',
    title: 'Precision Brewing',
    description: 'Every cup is brewed with scientific precision to extract the perfect balance of flavors and aromas.',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=800',
    position: 'left'
  },
  {
    id: 'ambiance',
    title: 'The Perfect Atmosphere',
    description: 'Designed for comfort and inspiration, our spaces are the perfect backdrop for your daily coffee ritual.',
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=800',
    position: 'right'
  }
];
