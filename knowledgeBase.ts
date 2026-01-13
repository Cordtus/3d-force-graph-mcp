/**
 * Embedded knowledge for 3d-force-graph MCP
 * Contains conceptual foundation, API reference, and domain patterns
 */

export const CONCEPTUAL_FOUNDATION = `
# Force-Directed Graph Drawing

Force-directed algorithms position graph nodes by simulating physical forces:

## Core Physics
- **Attractive forces** (springs/Hooke's law): Pull connected nodes together
- **Repulsive forces** (electric charge/Coulomb's law): Push all nodes apart
- **Equilibrium**: Layout stabilizes when forces balance

## Key Algorithms
- **Fruchterman-Reingold**: Fast, good for medium graphs
- **Kamada-Kawai**: Better quality, slower convergence
- **Barnes-Hut**: O(n log n) approximation for large graphs

## Advantages
- Uniform edge lengths
- Reveals graph structure and symmetry
- Interactive and intuitive
- No special graph theory knowledge required

## Limitations
- O(n³) naive complexity (mitigated by Barnes-Hut)
- Can get stuck in local minima
- Quality degrades with very large graphs (>10k nodes without optimization)

## Best Practices
- Use warmupTicks for initial layout before rendering
- Reduce cooldownTime for interactive applications
- Adjust charge strength based on graph density
- Use DAG mode for hierarchical data
`;

export const API_QUICK_REFERENCE = {
  initialization: {
    description: "Create graph instance",
    signature: "new ForceGraph3D(domElement, { controlType?, rendererConfig?, extraRenderers? })",
    controlTypes: ["trackball", "orbit", "fly"],
    defaults: {
      controlType: "trackball",
      rendererConfig: { antialias: true, alpha: true }
    }
  },
  
  dataInput: {
    graphData: "{ nodes: [...], links: [...] }",
    nodeFormat: "{ id, name?, val?, color?, fx?, fy?, fz? }",
    linkFormat: "{ source, target, color?, curvature? }",
    nodeId: "Accessor for unique node identifier (default: 'id')",
    linkSource: "Accessor for link source (default: 'source')",
    linkTarget: "Accessor for link target (default: 'target')"
  },

  nodeStyle: {
    nodeRelSize: { type: "number", default: 4, description: "Node sphere volume ratio" },
    nodeVal: { type: "accessor", default: "val", description: "Node size value" },
    nodeLabel: { type: "accessor", default: "name", description: "Hover label" },
    nodeColor: { type: "accessor", default: "color", description: "Node color" },
    nodeAutoColorBy: { type: "accessor", description: "Auto-group colors by attribute" },
    nodeOpacity: { type: "number", default: 0.75, range: [0, 1] },
    nodeResolution: { type: "number", default: 8, description: "Sphere segments" },
    nodeThreeObject: { type: "accessor", description: "Custom Three.js Object3D" },
    nodeThreeObjectExtend: { type: "boolean", default: false }
  },

  linkStyle: {
    linkLabel: { type: "accessor", default: "name" },
    linkColor: { type: "accessor", default: "color" },
    linkAutoColorBy: { type: "accessor" },
    linkOpacity: { type: "number", default: 0.2, range: [0, 1] },
    linkWidth: { type: "accessor", default: 0, description: "0 = thin line, >0 = cylinder" },
    linkCurvature: { type: "accessor", default: 0, description: "0 = straight, 1 = semicircle" },
    linkDirectionalArrowLength: { type: "accessor", default: 0 },
    linkDirectionalArrowRelPos: { type: "accessor", default: 0.5, range: [0, 1] },
    linkDirectionalParticles: { type: "accessor", default: 0 },
    linkDirectionalParticleSpeed: { type: "accessor", default: 0.01 },
    linkDirectionalParticleWidth: { type: "accessor", default: 0.5 }
  },

  forces: {
    forceEngine: { options: ["d3", "ngraph"], default: "d3" },
    numDimensions: { options: [1, 2, 3], default: 3 },
    dagMode: { options: [null, "td", "bu", "lr", "rl", "zout", "zin", "radialout", "radialin"] },
    d3AlphaDecay: { type: "number", default: 0.0228 },
    d3VelocityDecay: { type: "number", default: 0.4 },
    warmupTicks: { type: "number", default: 0 },
    cooldownTicks: { type: "number", default: Infinity },
    cooldownTime: { type: "number", default: 15000 }
  },

  d3Forces: {
    link: { method: "forceLink", config: ["distance", "strength", "iterations"] },
    charge: { method: "forceManyBody", config: ["strength", "theta", "distanceMin", "distanceMax"] },
    center: { method: "forceCenter", config: ["x", "y", "z", "strength"] },
    collide: { method: "forceCollide", config: ["radius", "strength", "iterations"] },
    x: { method: "forceX", config: ["x", "strength"] },
    y: { method: "forceY", config: ["y", "strength"] },
    z: { method: "forceZ", config: ["z", "strength"] },
    radial: { method: "forceRadial", config: ["radius", "x", "y", "z", "strength"] }
  },

  interaction: {
    onNodeClick: "(node, event) => void",
    onNodeRightClick: "(node, event) => void",
    onNodeHover: "(node, prevNode) => void",
    onNodeDrag: "(node, translate) => void",
    onNodeDragEnd: "(node, translate) => void",
    onLinkClick: "(link, event) => void",
    onLinkHover: "(link, prevLink) => void",
    onBackgroundClick: "(event) => void",
    enablePointerInteraction: { type: "boolean", default: true },
    enableNodeDrag: { type: "boolean", default: true },
    enableNavigationControls: { type: "boolean", default: true }
  },

  camera: {
    cameraPosition: "({ x?, y?, z? }, lookAt?, transitionMs?) => void",
    zoomToFit: "(transitionMs?, padding?, nodeFilter?) => void"
  },

  rendering: {
    pauseAnimation: "() => void",
    resumeAnimation: "() => void",
    refresh: "() => void",
    scene: "() => THREE.Scene",
    camera: "() => THREE.PerspectiveCamera",
    renderer: "() => THREE.WebGLRenderer",
    controls: "() => TrackballControls | OrbitControls | FlyControls",
    postProcessingComposer: "() => EffectComposer"
  }
};

export const DOMAIN_PATTERNS = {
  blockchain: {
    description: "Patterns for blockchain transaction and account visualization",
    nodeTypes: {
      account: { color: "#4CAF50", val: 1, description: "Wallet/account address" },
      contract: { color: "#2196F3", val: 2, description: "Smart contract" },
      validator: { color: "#FF9800", val: 3, description: "Validator/staker" },
      exchange: { color: "#E91E63", val: 4, description: "Exchange address" },
      bridge: { color: "#9C27B0", val: 2, description: "Cross-chain bridge" }
    },
    linkTypes: {
      transfer: { color: "#81C784", particles: 2, description: "Token transfer" },
      delegate: { color: "#FFB74D", curvature: 0.2, description: "Delegation" },
      contract_call: { color: "#64B5F6", arrows: true, description: "Contract interaction" },
      ibc: { color: "#CE93D8", curvature: 0.3, particles: 3, description: "IBC transfer" }
    },
    recommendedConfig: {
      nodeRelSize: 6,
      linkDirectionalParticles: "link => link.type === 'transfer' ? 2 : 0",
      linkDirectionalParticleSpeed: 0.005,
      linkCurvature: "link => link.type === 'ibc' ? 0.3 : 0",
      dagMode: null,
      d3Force: {
        charge: { strength: -120 },
        link: { distance: 80 }
      }
    }
  },

  networkTopology: {
    description: "Patterns for network infrastructure visualization",
    nodeTypes: {
      router: { color: "#F44336", val: 3, shape: "cube" },
      switch: { color: "#2196F3", val: 2, shape: "octahedron" },
      server: { color: "#4CAF50", val: 2, shape: "box" },
      endpoint: { color: "#9E9E9E", val: 1, shape: "sphere" },
      firewall: { color: "#FF5722", val: 2, shape: "cone" },
      loadBalancer: { color: "#673AB7", val: 2, shape: "torus" }
    },
    linkTypes: {
      ethernet: { color: "#607D8B", width: 2 },
      fiber: { color: "#00BCD4", width: 3, particles: 1 },
      wireless: { color: "#FFEB3B", curvature: 0.1, dashed: true },
      vpn: { color: "#795548", curvature: 0.2 }
    },
    recommendedConfig: {
      nodeRelSize: 8,
      linkWidth: "link => link.bandwidth ? Math.log(link.bandwidth) : 1",
      linkDirectionalParticles: "link => link.active ? 1 : 0",
      d3Force: {
        charge: { strength: -200, distanceMax: 500 },
        link: { distance: 100 },
        collide: { radius: 20 }
      }
    }
  },

  general: {
    description: "General-purpose visualization patterns",
    sizeScaling: {
      linear: "node => node.value",
      logarithmic: "node => Math.log(node.value + 1) * 5",
      sqrt: "node => Math.sqrt(node.value)",
      categorical: "node => ({ small: 1, medium: 3, large: 6 }[node.size] || 2)"
    },
    colorSchemes: {
      categorical: ["#1f77b4", "#ff7f0e", "#2ca02c", "#d62728", "#9467bd", "#8c564b"],
      sequential: { low: "#f7fbff", high: "#08306b" },
      diverging: { negative: "#d73027", neutral: "#ffffbf", positive: "#1a9850" }
    },
    layoutPatterns: {
      radial: { dagMode: "radialout", description: "Central node with radiating connections" },
      hierarchical: { dagMode: "td", description: "Top-down tree structure" },
      clustered: { description: "Group related nodes", forceConfig: { charge: -50, link: { distance: 30 } } }
    }
  }
};

export const CODE_TEMPLATES = {
  basicSetup: `
import ForceGraph3D from '3d-force-graph';

const Graph = new ForceGraph3D(document.getElementById('graph-container'))
  .graphData(data)
  .nodeLabel('name')
  .nodeAutoColorBy('group')
  .linkDirectionalParticles(2);
`,

  blockchainTransactions: `
import ForceGraph3D from '3d-force-graph';

const Graph = new ForceGraph3D(document.getElementById('graph-container'))
  .graphData(transactionData)
  .nodeLabel(node => \`\${node.type}: \${node.address.slice(0, 8)}...\`)
  .nodeColor(node => ({
    account: '#4CAF50',
    contract: '#2196F3', 
    validator: '#FF9800'
  }[node.type] || '#9E9E9E'))
  .nodeVal(node => Math.log(node.balance + 1))
  .linkColor(link => link.type === 'ibc' ? '#CE93D8' : '#81C784')
  .linkCurvature(link => link.type === 'ibc' ? 0.3 : 0)
  .linkDirectionalParticles(link => link.amount > 1000 ? 3 : 1)
  .linkDirectionalParticleSpeed(0.005)
  .onNodeClick(node => console.log('Clicked:', node.address));
`,

  networkTopology: `
import ForceGraph3D from '3d-force-graph';
import * as THREE from 'three';

const nodeGeometries = {
  router: new THREE.BoxGeometry(10, 10, 10),
  switch: new THREE.OctahedronGeometry(8),
  server: new THREE.BoxGeometry(8, 12, 8),
  endpoint: new THREE.SphereGeometry(5)
};

const Graph = new ForceGraph3D(document.getElementById('graph-container'))
  .graphData(networkData)
  .nodeThreeObject(node => {
    const geometry = nodeGeometries[node.type] || nodeGeometries.endpoint;
    const material = new THREE.MeshLambertMaterial({ 
      color: node.status === 'active' ? 0x4CAF50 : 0xF44336 
    });
    return new THREE.Mesh(geometry, material);
  })
  .linkWidth(link => Math.log(link.bandwidth || 1))
  .linkDirectionalParticles(link => link.traffic > 0 ? 1 : 0)
  .linkDirectionalParticleSpeed(link => link.latency ? 0.02 / link.latency : 0.01);
`,

  highlightOnHover: `
const highlightNodes = new Set();
const highlightLinks = new Set();
let hoverNode = null;

const Graph = new ForceGraph3D(document.getElementById('graph-container'))
  .graphData(data)
  .nodeColor(node => highlightNodes.has(node) 
    ? (node === hoverNode ? '#ff0000' : '#ffaa00') 
    : '#00ffff')
  .linkWidth(link => highlightLinks.has(link) ? 4 : 1)
  .linkDirectionalParticles(link => highlightLinks.has(link) ? 4 : 0)
  .onNodeHover(node => {
    if ((!node && !highlightNodes.size) || (node && hoverNode === node)) return;
    
    highlightNodes.clear();
    highlightLinks.clear();
    
    if (node) {
      highlightNodes.add(node);
      node.neighbors?.forEach(n => highlightNodes.add(n));
      node.links?.forEach(l => highlightLinks.add(l));
    }
    
    hoverNode = node || null;
    Graph.nodeColor(Graph.nodeColor())
         .linkWidth(Graph.linkWidth())
         .linkDirectionalParticles(Graph.linkDirectionalParticles());
  });
`,

  dagHierarchy: `
const Graph = new ForceGraph3D(document.getElementById('graph-container'))
  .graphData(hierarchyData)
  .dagMode('td')  // top-down
  .dagLevelDistance(50)
  .nodeLabel('name')
  .nodeAutoColorBy('depth')
  .linkDirectionalArrowLength(6)
  .linkDirectionalArrowRelPos(1);
`,

  customForces: `
const Graph = new ForceGraph3D(document.getElementById('graph-container'))
  .graphData(data)
  .d3Force('charge', d3.forceManyBody().strength(-150))
  .d3Force('link', d3.forceLink().distance(100).strength(0.5))
  .d3Force('center', d3.forceCenter())
  .d3Force('collide', d3.forceCollide().radius(15))
  .d3Force('x', d3.forceX().strength(0.05))
  .d3Force('y', d3.forceY().strength(0.05))
  .d3Force('z', d3.forceZ().strength(0.05));
`
};

export const PERFORMANCE_GUIDELINES = {
  nodeCount: {
    small: { max: 500, recommendations: "Default settings work well" },
    medium: { max: 2000, recommendations: "Consider reducing nodeResolution to 6, linkResolution to 4" },
    large: { max: 10000, recommendations: "Use warmupTicks: 100, reduce visual complexity, disable hover interactions" },
    veryLarge: { max: 50000, recommendations: "Use ngraph engine, disable particles, use simple node geometries, consider 2D mode" }
  },
  optimizations: [
    "Set enablePointerInteraction: false for static visualizations",
    "Use warmupTicks to pre-compute layout before first render",
    "Reduce nodeResolution and linkResolution for large graphs",
    "Use linkWidth: 0 for thin lines (better performance than cylinders)",
    "Disable directionalParticles for large graphs",
    "Consider pauseAnimation() after layout stabilizes",
    "Use nodeVisibility/linkVisibility to hide off-screen elements"
  ]
};
