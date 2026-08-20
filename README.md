# Final Project for MATH280 Graph Theory
This is an interactive visualization of algebraic connectivity and other results in spectral graph theory.

# Notes

so the eigenvectors are already normalized which... is not a bad thing necessarily
and the eigenvalues are to a certain precision

I think we need to work on the canvas and getting user input now. 

ok i dont wanna get distracted but I really want to work on trying to run react stuff just in the normal websites im used to writing in using
import React from 'react';


woah ok this is refering to useLayoutEffect vs useEffect: The signature is identical to useEffect, but it fires synchronously after all DOM mutations.

posibly do the calculations in python since the libraries are better 

use onClick cause we dont need left clicks only right clicks

dont think in terms of loops, think in terms of events
react re-renders whenever you call setState


// function Matrix (mat: Matrix) {
//   const order = mat.size;
//   const arr = flatten(mat);


//   return (
//     <>

//     </>
//   );
// }


// export default function App() {
//   //const [count, setCount] = useState(0)

//   const adj: Matrix = new Matrix([[0, 1, 0], [1, 0, 0], [0, 0, 0]]);
//   const degree: Matrix = new Matrix([[1, 0, 0], [0, 1, 0], [0, 0, 0]]);
//   // const adj: Matrix = new Matrix([[0, 1, 0], [1, 0, 1], [0, 1, 0]]);
//   // const degree: Matrix = new Matrix([[1, 0, 0], [0, 2, 0], [0, 0, 1]]);

//   const lap = Matrix.subtract(degree, adj);

//   const result = new EigenvalueDecomposition(lap);

//   // const eigenvalues = result.values;
//   // const eigenvectors = result.eigenvectors;
//   // console.log(eigenvectors);

//    console.log(result.eigenvectorMatrix);



// type Graph = {
//   vertices: Vertex[],
//   degMatrix?: Matrix,
//   adjMatrix?: Matrix,
//   lapMatrix?: Matrix
// };

npm run dev