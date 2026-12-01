import { useState } from 'react';

/**
 * Task A (see README). Rules: no useEffect, at most two useState calls.
 * - "Search" input (case-insensitive name match), "In stock only" checkbox
 * - <li>name — $price</li> per visible product
 * - <p>No products found</p> when nothing matches
 * - <p>Showing X of Y</p>
 */
export default function FilterableProductList({ products }) {
  return <p>TODO: {products.length} products</p>;
}

void useState; // delete once used
