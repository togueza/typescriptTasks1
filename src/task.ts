/**
 *
 * TASK:
 *
 * 1) Fix the code
 * 2) Specify a proper type for every parameter or variable
 *
 */

interface ProductDetails {
  id: number;
  price: number;
  isAvailable: boolean;
  items: Item[];
  requestId: number;
}

type Item = number | string | { id: number };

function getProductDetails(requestId?: any): ProductDetails | null {
  if (!requestId) return null;

  let id = 123;
  let price = 12.32;
  let isAvailable = true;

  let items: Item[] = [32, "e5391", { id: 112 }];

  return { id, price, isAvailable, items, requestId };
}

let details = getProductDetails(123);
let details2 = getProductDetails(null);
let details3 = getProductDetails();

let func = getProductDetails;
let details4 = func(100);
