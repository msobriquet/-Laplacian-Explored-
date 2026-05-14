import { useRef, useState, useEffect, useLayoutEffect, MouseEvent } from 'react';
//import { Matrix, matrix, subtract, flatten, column, eigs} from "mathjs";
import { Matrix, EigenvalueDecomposition } from 'ml-matrix';
import './App.css';
import * as d3 from "d3";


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


//   return (
//     <>
//       <div>
//         <p>
//           <br></br>
//           Laplacian: 
//         </p>
//         <p>
//           {lap.toString()}
//         </p>
//         {/* <p>
//           {flatten(column(lap, 1)).toString()}
//         </p>
//         <p>
//           {flatten(column(lap, 2)).toString()}
//         </p> */}

//         <p>
//           <br></br>
//           {result.realEigenvalues.toString()}
//         </p>

//         <p>
//           <br></br>
//           {result.eigenvectorMatrix.toString()}
//         </p>

//         {/* <p>
//           {eigenvectors[2].vector.toString()}
//         </p> */}
//       </div>
//     </>
//   );
// }

// export default function Canvas() {
//   const ref = useRef(null);

//   function handleClick() {

//   }
  
//   useLayoutEffect( () => {
//     const canvas = ref.current;
//     const context = canvas.getContext('2d') //as long as tag exists, canvas will not be null :)
//     let x = MouseEvent.clientX;
//     let y = MouseEvent.clientY;
//   });


//   return ( 
//       <canvas 
//         ref={ref} 
//         onClick={handleClick}> 
//       </canvas>
//   )
// }

type Graph = {
  vertices: Vertex[],
  degMatrix?: Matrix,
  adjMatrix?: Matrix,
  lapMatrix?: Matrix
};

type Vertex = {
  // label: number, shouldn't need this because graph holds array of them.
  incEdges: Edge[],
  x_coord: number,
  y_coord: number
};

type Edge = {
  startv: Vertex,
  endv: Vertex
};


export default function GraphSVG() {
  const ref = useRef<SVGSVGElement>(null);
  const [vertices, setVertices] = useState<Vertex[]>([]);
  const graph: Graph = {vertices};

  function handleClick(e: React.MouseEvent<SVGSVGElement>) {
    const svg = ref.current;
    if (!svg) return;

    const rect = svg.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;


    //vertices.push() returns the new length of the array, not the new array.
    setVertices([...vertices, {incEdges: [], x_coord: x, y_coord: y}]);

    console.log(graph.vertices);
  }

  // function addCircle(x: number, y: number) {
  //   //const svgElement = d3.select(ref.current);
  //   //svgElement.append("circle")

  //   d3.select(ref.current)
  //     .append("circle")
  //     .attr("cx", x)
  //     .attr("cy", y)
  //     .attr("r", 50)
  // }

  // useEffect((x, y) => {
  //   const svgElement = d3.select(ref.current);
  //   svgElement.append("circle")
  //     .attr("cx", 150)
  //     .attr("cy", 70)
  //     .attr("r", 50)
  // }, [])

  return (
    <svg
      ref={ref}
      onClick={handleClick} 
      style={{ border: "1px solid black" }}
      width={500}
      height={292}
    >
      {vertices.map((vertex, index) => (
        <circle
          key={index}
          cx={vertex.x_coord}
          cy={vertex.y_coord}
          r={50}
        />
      ))}
    </svg>
  );
}





export function MyCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  function handleClick(e: React.MouseEvent<HTMLCanvasElement>) {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // position of canvas in the page
    const rect = canvas.getBoundingClientRect();

    // mouse position RELATIVE to canvas
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;

    const ctx = canvas.getContext('2d');

    ctx?.beginPath();
    ctx?.arc(x, y, 5, 0, 2 * Math.PI);
    ctx?.stroke();

    //ctx?.strokeRect(x, y, 2, 2);
  }

  return (
    <canvas
      ref={canvasRef}
      width={500}
      height={292}
      onClick={handleClick}
      style={{ border: "1px solid black" }}
    />
  );
}

