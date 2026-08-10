export interface IProduct {
    id: string;
    title: string;
    price: number;
    image: string;
    category: string;
    description: string;
    rating: IProductRating;
  }
  
 export  interface IProductRating {
    rate: number;
    count: number;
  }