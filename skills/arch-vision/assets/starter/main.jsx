import React from 'react';
import { createRoot } from 'react-dom/client';
import { Background, Controls, ReactFlow } from '@xyflow/react';
import '@xyflow/react/style.css';
import './style.css';
import { description, edges, nodes, title } from './diagram.js';

function Boundary({ data }) {
  return <span className="boundary-title">{data.label}</span>;
}

const nodeTypes = { boundary: Boundary };
const fitViewOptions = { padding: '20px', maxZoom: 1.25 };

function Diagram() {
  return (
    <main>
      <header>
        <h1>{title}</h1>
        <p>{description}</p>
      </header>
      <section className="canvas" aria-label={title}>
        <ReactFlow
          defaultNodes={nodes}
          defaultEdges={edges}
          nodeTypes={nodeTypes}
          nodesConnectable={false}
          edgesReconnectable={false}
          deleteKeyCode={null}
          minZoom={0.15}
          fitView
          fitViewOptions={fitViewOptions}
        >
          <Background color="#cdd8d9" gap={20} size={1} />
          <Controls showInteractive={false} fitViewOptions={fitViewOptions} />
        </ReactFlow>
      </section>
    </main>
  );
}

document.title = title;
createRoot(document.getElementById('root')).render(<Diagram />);
