

export default async function getAllProducts(limit = 9){
      const response = await fetch(process.env.PRODUCT_API_URL+'products?limit='+limit,{
        next:{
            revalidate:3600,
        }
      });
      return await response.json();
}




export async function searchProductByQuery(query){
    const response = await fetch(process.env.PRODUCT_API_URL+'products/search?q='+query);
    return await response.json();
}