const business = {
    id: 1,
    name: "ClayCraft Pottery Studio",
    category: "Pottery & Handmade Crafts",
    rating: 4.8,
    reviews: 524,
    address: "Madhapur, Hyderabad",
    phone: "+91 9876543210",
    website: "https://claycraft.com",
    open: true,

    coverImage:
        "https://images.unsplash.com/photo-1516035069371-29a1b244cc32",

    description:
        "ClayCraft creates handmade ceramic mugs, decorative pots, flower planters and premium handcrafted pottery.",

    gallery: [
        "https://images.unsplash.com/photo-1516035069371-29a1b244cc32",
        "https://images.unsplash.com/photo-1523413651479-597eb2da0ad6",
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85",
        "https://images.unsplash.com/photo-1493666438817-866a91353ca9"
    ],

    products: [
        {
            id:1,
            name:"Ceramic Mug",
            price:"₹299",
            image:"https://images.unsplash.com/photo-1514228742587-6b1558fcf93a"
        },
        {
            id:2,
            name:"Flower Pot",
            price:"₹499",
            image:"https://images.unsplash.com/photo-1493666438817-866a91353ca9"
        },
        {
            id:3,
            name:"Decorative Vase",
            price:"₹899",
            image:"https://images.unsplash.com/photo-1505693416388-ac5ce068fe85"
        }
    ],

    customerReviews:[
        {
            id:1,
            user:"Rahul",
            rating:5,
            comment:"Beautiful handmade products. Highly recommended."
        },
        {
            id:2,
            user:"Sneha",
            rating:4,
            comment:"Quality is amazing. Loved the ceramic mugs."
        }
    ]
};

export default business;