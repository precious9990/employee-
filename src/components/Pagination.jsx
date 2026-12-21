// // Pagination.jsx
// // "Showing 1-8 of 16 employees" with Previous / page numbers / Next buttons.
// function Pagination({ currentPage, totalPages, totalItems, pageSize, onPageChange }) {
//   const first = totalItems === 0 ? 0 : (currentPage - 1) * pageSize + 1;
//   const last = Math.min(currentPage * pageSize, totalItems);

//   // Build the list [1, 2, 3 ...]
//   const pageNumbers = [];
//   for (let page = 1; page <= totalPages; page++) {
//     pageNumbers.push(page);
//   }

//   return (
//     <div className="pagination">
//       <p className="pagination-info">
//         Showing <strong>{first}-{last}</strong> of <strong>{totalItems}</strong> employees
//       </p>

//       <div className="pagination-buttons">
//         <button
//           className="btn btn-small"
//           disabled={currentPage === 1}
//           onClick={() => onPageChange(currentPage - 1)}
//         >
//           Previous
//         </button>

//         {pageNumbers.map((page) => (
//           <button
//             key={page}
//             className={page === currentPage ? "btn btn-small page-number current" : "btn btn-small page-number"}
//             onClick={() => onPageChange(page)}
//           >
//             {page}
//           </button>
//         ))}

//         <span className="page-text">Page {currentPage} of {totalPages}</span>

//         <button
//           className="btn btn-small"
//           disabled={currentPage === totalPages}
//           onClick={() => onPageChange(currentPage + 1)}
//         >
//           Next
//         </button>
//       </div>
//     </div>
//   );
// }

// export default Pagination;
