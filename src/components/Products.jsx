import React from "react";

const Products = ({ elem, handleRemove }) => {
  return (
    <div
      key={elem.id}
      className="card-container w-sm flex flex-col border border-gray-200 rounded-lg shadow-sm hover:shadow-2xl transition-shadow p-5 bg-white"
    >
      <figure className="image-wrapper h-56 flex justify-center items-center mb-4 overflow-hidden">
        <img
          src={elem.image}
          alt={elem.title}
          className="object-contain max-h-full max-w-full"
        />
      </figure>
      <div className="content-wrapper flex flex-col flex-grow">
        <h2
          className="title text-lg font-semibold mb-2 line-clamp-2"
          title={elem.title}
        >
          {elem.title}
        </h2>
        <p className="description text-sm text-gray-500 mb-4 line-clamp-3">
          {elem.description}
        </p>
        <div className="details-wrapper mt-auto flex justify-between items-center">
          <span className="price text-xl font-bold text-gray-800">
            ${elem.price.toFixed(2)}
          </span>
          <div className="rating-wrapper flex items-center text-sm text-gray-600">
            <span className="text-yellow-500 mr-1">★</span>
            <span>
              {elem.rating.rate} ({elem.rating.count})
            </span>
          </div>
        </div>
        <button
          onClick={() => {
            handleRemove(elem.id);
            console.log(elem.id);
          }}
          className="cursor-pointer mt-4 w-full py-2 bg-red-50 text-red-600 hover:bg-red-100 rounded font-medium transition-colors"
        >
          Remove
        </button>
      </div>
    </div>
  );
};

export default Products;
