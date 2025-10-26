





import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../../redux/productSlice"; 

export default function ProductList() {
  const dispatch = useDispatch();
  const { product, loading, error } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  if (loading)
    return (
      <div className="text-center mt-5">
        <h4>Loading products...</h4>
      </div>
    );

  if (error)
    return (
      <div className="text-center mt-5 text-danger">
        <h4>Error: {error}</h4>
      </div>
    );

  return (
    <div className="container my-5">
      <h2 style={{ marginTop: "150px" }} className="text-center mb-4">
        Product List
      </h2>
      <div className="row">
        {product.map((p) => (
          <div key={p.id} className="col-lg-3 col-md-4 col-sm-6 mb-4">
            <div className="card p-3 shadow-sm h-100">
              <img
                src={p.image}
                alt={p.title}
                className="card-img-top"
                style={{ height: "200px", objectFit: "contain" }}
              />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{p.title}</h5>
                <p className="card-text mb-1">
                  <strong>Price:</strong> ${p.price}
                </p>
                <p className="card-text mb-3">
                  <strong>Rating:</strong> {p.rating?.rate} ⭐ ({p.rating?.count})
                </p>
                <Link
                  to={`/Product/${p.id}`}
                  className="btn btn-primary mt-auto w-100"
                >
                  View Details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


