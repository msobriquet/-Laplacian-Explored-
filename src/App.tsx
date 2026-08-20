import { useRef, useState, useMemo, useEffect, useLayoutEffect, MouseEvent } from 'react';
//import { Matrix, matrix, subtract, flatten, column, eigs} from "mathjs";
import { Matrix, EigenvalueDecomposition } from 'ml-matrix';
import './App.css';
import * as d3 from "d3";

//useState is helpful because if that variable changed then React automatically re-renders it. 
//the upper-level function needs to modify the graph state, so it is better if its held higher up in the hierachy and passed down to GraphSVG

//keep the actual state private by writing handlers for useState functions


type Vertex = {
  // label: number, shouldn't need this because graph holds array of them.
  incEdges: Edge[],
  x_coord: number,
  y_coord: number
};

type Edge = {
  start: Vertex,
  end: Vertex
};

type DragEdge = {
  start: Vertex,
  mouseX: number,
  mouseY: number
}

export default function App() {
  const [vertices, setVertices] = useState<Vertex[]>([]);
  const [edges, setEdges] = useState<Edge[]>([]);
  const [hasGraph, setHasGraph] = useState(false);

  function addVertex(vertex: Vertex): void {
    setVertices(prev => [...prev, vertex]);
  }

  function addEdge(edge: Edge): void {
    setEdges(prev => [...prev, edge]);
  }

  function eraseGraph() {
    setVertices([]);
    setEdges([]);
    hasGraphHelper(false);
  }

  function hasGraphHelper(bool: boolean): void {
    setHasGraph(bool);
  }

  //use vertices and edges states to calculate matrix data
  //send it to sidebar for rendering

  //TODO: first need to number the vertices for the user; already can use order inputted as number 

  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className='App'>
      <Sidebar
        vertices={vertices}
      >
      </Sidebar>
      <GraphSVG
        vertices={vertices}
        addVertex={addVertex}
        edges={edges}
        addEdge={addEdge}
        hasGraphHelper={hasGraphHelper}
      >
      </GraphSVG>
      <button 
        id='eraseButton'
        onClick={eraseGraph}
      >
        Erase Graph
      </button>
      {/* {hasGraph && (
        <DegreeMatrix 
          vertices={vertices}
        >
        </DegreeMatrix>
      )} */}
    </div>
  )
}

type MatrixProps = {
  vertices: Vertex[];
}

//TODO: useMemo so it doesn't have to re-calculate every frame
function DegreeMatrix({vertices}: MatrixProps) {
  const matrixValues: number[][] = [];

  for (let row = 0; row < vertices.length; row++) {
    matrixValues[row] = [];
    for (let col = 0; col < vertices.length; col++) {
      console.log(vertices[row].incEdges.length);
      if(row === col) matrixValues[row][col] = vertices[row].incEdges.length;
      else matrixValues[row][col] = 0;
    }
  }

  console.log(matrixValues);

  return (
    <div className='matrix'>
      {matrixValues.map((row: number[], i: number) => (
        <div className='matrix_row' key={i}>
          {row.map((value: number, j: number) => (
            <span className='matrix_value' key={j}>
              {value}
            </span>
          ))}
        </div>
      ))}
    </div>
  )
}

// function adjacencyMatrix({vertices, edges}: GraphProps) {
//   let adjacencyValues: number[] = [];
// }


function Sidebar({vertices}: MatrixProps) {
  const [textState, setTextState] = useState(0);
  const [first, setFirst] = useState(true); //used to not render back button for first text

  const infoText = [
    <p> 
      <a href='https://elisecolin.medium.com/nabla-the-harp-that-listens-to-space-3f5c8dd085b7'> Have you ever wondered how heat flow or disease spread is modeled?</a> In 
      the 1800s, following Hamilton's hamiltonians, physicists developed 
      a series of differential operators (functions that relate another function to its derivative) that measured diffusion, called gradient, divergence, and curl. 
      The Laplacian is another differential operator made up of a composition of these--- <a href='https://www.youtube.com/watch?v=EW08rD-GFh0'> the divergence of the gradient</a>--- 
      which is especially useful, first introduced in the 1700s by Pierre Simon de Laplace to study celestial mechanics. (Click on the <a href='https://youraislopbores.me'>links</a> for definitions and sources!) </p>,

    <p>
      As you may have noticed, this web app creates vertices when you click on the screen, and edges when you drag your mouse from one vertex to another.
      Whatever combination of these you currently have on screen (even nothing) is one example of a <strong>graph</strong>. <br></br> <br></br> 
      The Laplacian we know and love is traditionally a continuous operator, meaning any value within its input range has an output, including intermediate values. 
      But what if our system is best modeled by a graph, like disease spread between people, or plane traffic between airports?
      In order to understand diffusion in a graph, we need a discrete operator, since we have discrete inputs (there's nothing between vertex 1 and vertex 2, for example). 
    </p>,  

    <p>
      Behold! <strong>  <a href='https://en.wikipedia.org/wiki/Laplacian_matrix'>The Laplacian Matrix!</a> </strong> It's analogous to the Laplacian, and measures a ton of cool
      graph properties, like the number of spanning trees and algebraic connectivity. (I'm assuming you already know what a <a href='https://en.wikipedia.org/wiki/Matrix_(mathematics)'>matrix</a> is. Recall a matrix can represent a transformation.) So how do we construct it? 
    </p>,

    <div>
      <p>
        Good intuition! We will use two basic matrices, shown below for your graph. In both of them, the row and column number represent the vertex with that number. 
        (We are starting at zero because I am a computer scientist and I say so.) 
        What do you think these matrices are describing? Feel free to change your graph to see the change reflected in the matrices. 
      </p>
      <DegreeMatrix
        vertices={vertices}
      >
      </DegreeMatrix>
    </div>
  ]

  const buttonText = [
    "Woah, what then?",
    "Damn. Do we have a discrete operator?",
    "Well, maybe the current state of the graph can predict how it will change?"
    
  ]

  return (
    <div className='sidebar'>
      {infoText[textState]}

      {!first &&
        (<button 
        id='leftButton'
        onClick={() => {
          if(textState === 1) setFirst(true);
          setTextState(textState - 1);}}
      >
        Go back!
      </button>)
      }

      <button 
        id='rightButton'
        onClick={() => {
          if(textState === 0) setFirst(false);
          setTextState(textState + 1);}}
      >{buttonText[textState]}</button>
    </div>
  )
}

//need to use type definition instead of putting the types in the function definition because we are passing data to a component
//react components recieve one argument, an object called props
type GraphProps = {
  vertices: Vertex[];
  addVertex: (vertex: Vertex) => void;
  edges: Edge[];
  addEdge: (edge: Edge) => void;
  hasGraphHelper: (bool: boolean) => void;
}

//the curly braces means "take this property out of the props object im recieving"
function GraphSVG({vertices, addVertex, edges, addEdge, hasGraphHelper}: GraphProps) {
  const ref = useRef<SVGSVGElement>(null);
  
  //const graph: Graph = {vertices}; recreated each render which shouldn't happen

  //null not dragging, object means dragging
  const [dragEdge, setDragEdge] = useState<DragEdge | null>(null);

  function handleClick(e: React.MouseEvent<SVGSVGElement>) {
    const svg = ref.current;
    if (!svg) return; //shouldn't happen

    console.log("in handleClick");

    const rect = svg.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    //TODO: allows you to put vertices too close together
    if(findVertexNear(x, y)) return; //if not undefined then found the vertex

    //stops user from putting vertices cut off edges of screen
    if (x < 50 || y < 50) { //add the right side of screen if i can figure out the css
      return
    }

    //don't want to add a vertex if adding edge THIS DOESN'T WORK FOR SOME REASON
    if(dragEdge) {
      console.log("in if dragEdge statement");
      return
    }

    //vertices.push() returns the new length of the array, not the new array.
    const newVertex = {incEdges: [], x_coord: x, y_coord: y};
    addVertex(newVertex);

    hasGraphHelper(true);
  }

  //when you click on a vertex
  function handleMouseDownOnVertex(v: Vertex, e: React.MouseEvent<SVGCircleElement>) {
    const rect = ref.current!.getBoundingClientRect();

    console.log("in handleMouseDownOnVertex");

    setDragEdge({
      start: v,
      mouseX: e.clientX - rect.left,
      mouseY: e.clientY - rect.top
    });
  }
  
  //returns unless there already exists a drag edge
  function handleMouseMove(e: React.MouseEvent<SVGSVGElement>) {
    if (!dragEdge || !ref.current) return;

    const rect = ref.current!.getBoundingClientRect();

    console.log("in handleMouseMove");

    setDragEdge({
      ...dragEdge, 
      mouseX: e.clientX - rect.left,
      mouseY: e.clientY - rect.top
    });
  }

  function handleMouseUp() {
    if(!dragEdge) return;

    console.log("in handleMouseUp");

    const target = findVertexNear(dragEdge.mouseX, dragEdge.mouseY);

    if (target && target != dragEdge.start) {
      const newEdge = {start: dragEdge.start, end: target};

      //add edge to graph
      addEdge(newEdge);

      //add edge as incident to vertices
      dragEdge.start.incEdges.push(newEdge);
      target.incEdges.push(newEdge);
    }

    setDragEdge(null);
  }

  function findVertexNear(x: number, y: number): Vertex | undefined {
    for (const vertex of vertices) {
      if (Math.abs(vertex.x_coord - x) < 50 && Math.abs(vertex.y_coord - y) < 50) {
        return vertex;
      }
    }
    return;
  }

  return (
    <svg
      ref={ref}
      onClick={handleClick} 
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      width={innerWidth}
      height={innerHeight}
    >
      {vertices.map((vertex: Vertex, index: number) => (
        <g //equivalent of div for svg
        key={index}
        >
          <circle
            onMouseDown={(e) => handleMouseDownOnVertex(vertex, e)}
            cx={vertex.x_coord}
            cy={vertex.y_coord}
            r={50}
          />
          <text
            x={vertex.x_coord}
            y={vertex.y_coord}
            fill="white"
            fontSize="24"
          >
            {index}  
          </text>
        </g> 
      ))}

      {/* {vertices.map((vertex: Vertex, index: number))} */}

      {edges.map((edge: Edge, index: number) => (
        <line
          key={index}
          x1={edge.start.x_coord}
          y1={edge.start.y_coord}
          x2={edge.end.x_coord}
          y2={edge.end.y_coord}
          stroke="black"
          strokeWidth={5}
        />
      ))}

      {dragEdge && (
        <line
          x1={dragEdge.start.x_coord}
          y1={dragEdge.start.y_coord}
          x2={dragEdge.mouseX}
          y2={dragEdge.mouseY}
          stroke="black"
          strokeWidth={5}
        />
      )}    
    </svg>
  );
}


//TODO: refactor numbers so that edges don't block them, and also make them conditional so only appear when ur talking about matrices
