#!/usr/bin/env node
/**
 * 3D Force Graph MCP Server
 * 
 * Provides tools for building 3D force-directed graph visualizations
 * using the 3d-force-graph library.
 */

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  ListResourcesRequestSchema,
  ReadResourceRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";

import {
  CONCEPTUAL_FOUNDATION,
  API_QUICK_REFERENCE,
  DOMAIN_PATTERNS,
  CODE_TEMPLATES,
  PERFORMANCE_GUIDELINES,
} from "./knowledge/index.js";

const server = new Server(
  {
    name: "3d-force-graph-mcp",
    version: "1.0.0",
  },
  {
    capabilities: {
      tools: {},
      resources: {},
    },
  }
);

// =============================================================================
// TOOL DEFINITIONS
// =============================================================================

const TOOLS = [
  {
    name: "get_conceptual_foundation",
    description: `Get the theoretical foundation of force-directed graph drawing.
    
USE WHEN:
- User is new to force-directed graphs
- Need to explain how the physics simulation works
- Debugging layout issues (understanding forces helps)
- Choosing between algorithms or engines`,
    inputSchema: {
      type: "object" as const,
      properties: {},
      required: [],
    },
  },
  {
    name: "get_api_reference",
    description: `Get the complete API reference for 3d-force-graph.

USE WHEN:
- Looking up specific method signatures
- Need parameter defaults and types
- Checking available options for a feature
- Understanding accessor function patterns

INPUT:
- category (optional): Filter to specific API category
  Options: "initialization", "dataInput", "nodeStyle", "linkStyle", 
           "forces", "d3Forces", "interaction", "camera", "rendering"`,
    inputSchema: {
      type: "object" as const,
      properties: {
        category: {
          type: "string",
          enum: [
            "initialization",
            "dataInput", 
            "nodeStyle",
            "linkStyle",
            "forces",
            "d3Forces",
            "interaction",
            "camera",
            "rendering",
          ],
          description: "API category to retrieve (omit for full reference)",
        },
      },
      required: [],
    },
  },
  {
    name: "generate_graph_config",
    description: `Generate a complete 3d-force-graph configuration for a specific use case.

USE WHEN:
- Starting a new visualization project
- Need a working baseline configuration
- Want optimized settings for a specific domain

DOMAINS:
- blockchain: Transaction flows, account relationships, IBC transfers
- network: Infrastructure topology, device connectivity
- hierarchy: Organizational charts, dependency trees
- general: Default configuration for any graph

OUTPUT: Complete JavaScript/TypeScript code ready to use.`,
    inputSchema: {
      type: "object" as const,
      properties: {
        domain: {
          type: "string",
          enum: ["blockchain", "network", "hierarchy", "general"],
          description: "Target domain for the visualization",
        },
        features: {
          type: "array",
          items: {
            type: "string",
            enum: [
              "directionalArrows",
              "particles", 
              "curvedLinks",
              "highlighting",
              "customNodes",
              "dag",
              "collision",
            ],
          },
          description: "Additional features to include",
        },
        nodeCount: {
          type: "string",
          enum: ["small", "medium", "large", "veryLarge"],
          description: "Expected graph size for performance optimization",
        },
      },
      required: ["domain"],
    },
  },
  {
    name: "generate_data_transformer",
    description: `Generate code to transform raw data into 3d-force-graph format.

USE WHEN:
- Have data in a different format that needs conversion
- Working with blockchain/network APIs
- Need to normalize node/link structures

INPUT FORMATS:
- adjacencyList: { nodeId: [connectedNodeIds] }
- edgeList: [[source, target], ...]
- cosmosTransactions: Cosmos SDK transaction format
- evmTransactions: EVM transaction receipts
- networkDevices: SNMP/network discovery format

OUTPUT: Transformer function that converts input to { nodes: [], links: [] }`,
    inputSchema: {
      type: "object" as const,
      properties: {
        inputFormat: {
          type: "string",
          enum: [
            "adjacencyList",
            "edgeList", 
            "cosmosTransactions",
            "evmTransactions",
            "networkDevices",
            "custom",
          ],
          description: "Format of the source data",
        },
        customSchema: {
          type: "object",
          description: "If inputFormat is 'custom', describe the schema",
          properties: {
            nodeIdField: { type: "string" },
            linkSourceField: { type: "string" },
            linkTargetField: { type: "string" },
            nodeArrayPath: { type: "string" },
            linkArrayPath: { type: "string" },
          },
        },
        enrichments: {
          type: "array",
          items: {
            type: "string",
            enum: ["nodeType", "linkType", "valueCalculation", "colorMapping", "neighborLists"],
          },
          description: "Additional data enrichments to include",
        },
      },
      required: ["inputFormat"],
    },
  },
  {
    name: "configure_forces",
    description: `Generate optimal force configuration for specific graph characteristics.

USE WHEN:
- Graph layout isn't aesthetically pleasing
- Nodes are too clustered or too spread out
- Need specific layout behavior (clustering, separation)
- Working with unusual graph structures

FACTORS:
- density: How connected is the graph (sparse/medium/dense)
- structure: Graph shape (tree/mesh/clusters/scale-free)
- priority: What to optimize (readability/performance/animation)`,
    inputSchema: {
      type: "object" as const,
      properties: {
        density: {
          type: "string",
          enum: ["sparse", "medium", "dense"],
          description: "Edge density of the graph",
        },
        structure: {
          type: "string", 
          enum: ["tree", "mesh", "clusters", "scaleFree", "bipartite"],
          description: "Structural pattern of the graph",
        },
        priority: {
          type: "string",
          enum: ["readability", "performance", "animation"],
          description: "What to optimize for",
        },
        constraints: {
          type: "object",
          properties: {
            fixedNodes: { type: "boolean", description: "Some nodes have fixed positions" },
            layered: { type: "boolean", description: "Nodes should be in layers" },
            radial: { type: "boolean", description: "Radial layout around center" },
          },
        },
      },
      required: ["density", "structure"],
    },
  },
  {
    name: "get_code_template",
    description: `Get a ready-to-use code template for common visualization patterns.

TEMPLATES:
- basicSetup: Minimal working example
- blockchainTransactions: Crypto transaction visualization
- networkTopology: Infrastructure/device network
- highlightOnHover: Interactive hover highlighting
- dagHierarchy: Directed acyclic graph layout
- customForces: Manual force configuration
- performance: Optimized for large graphs
- realtime: Live data updates`,
    inputSchema: {
      type: "object" as const,
      properties: {
        template: {
          type: "string",
          enum: [
            "basicSetup",
            "blockchainTransactions",
            "networkTopology", 
            "highlightOnHover",
            "dagHierarchy",
            "customForces",
            "performance",
            "realtime",
          ],
          description: "Which template to retrieve",
        },
        typescript: {
          type: "boolean",
          default: false,
          description: "Include TypeScript types",
        },
      },
      required: ["template"],
    },
  },
  {
    name: "diagnose_layout_issue",
    description: `Diagnose and fix common layout problems.

USE WHEN:
- Nodes are overlapping excessively
- Graph is too spread out or too compact
- Layout is unstable/jittering
- Certain nodes are flying off
- Performance is poor

Provide current configuration and symptoms for targeted advice.`,
    inputSchema: {
      type: "object" as const,
      properties: {
        symptom: {
          type: "string",
          enum: [
            "overlapping",
            "tooSpread",
            "tooCompact",
            "unstable",
            "flyingNodes",
            "slowPerformance",
            "notConverging",
            "asymmetric",
          ],
          description: "Primary issue observed",
        },
        nodeCount: {
          type: "number",
          description: "Approximate number of nodes",
        },
        linkCount: {
          type: "number", 
          description: "Approximate number of links",
        },
        currentConfig: {
          type: "object",
          description: "Current force/layout configuration if known",
        },
      },
      required: ["symptom"],
    },
  },
  {
    name: "get_domain_patterns",
    description: `Get domain-specific visualization patterns and best practices.

DOMAINS:
- blockchain: Node types (account, contract, validator), link types (transfer, delegate, IBC)
- network: Device types (router, switch, server), connection types
- general: Universal patterns for color, size, layout

Returns recommended configurations, color schemes, and interaction patterns.`,
    inputSchema: {
      type: "object" as const,
      properties: {
        domain: {
          type: "string",
          enum: ["blockchain", "network", "general"],
          description: "Domain to get patterns for",
        },
        aspect: {
          type: "string",
          enum: ["nodeTypes", "linkTypes", "colorSchemes", "interactions", "all"],
          description: "Specific aspect to focus on",
        },
      },
      required: ["domain"],
    },
  },
  {
    name: "generate_interaction_handlers",
    description: `Generate event handlers for common interaction patterns.

INTERACTIONS:
- nodeSelection: Click to select/deselect nodes
- pathHighlight: Highlight paths between nodes
- contextMenu: Right-click context menus
- tooltip: Rich tooltips on hover
- zoom: Click-to-zoom on node
- filter: Show/hide nodes by criteria
- drag: Custom drag behavior`,
    inputSchema: {
      type: "object" as const,
      properties: {
        interactions: {
          type: "array",
          items: {
            type: "string",
            enum: [
              "nodeSelection",
              "pathHighlight",
              "contextMenu",
              "tooltip",
              "zoom",
              "filter",
              "drag",
              "multiSelect",
            ],
          },
          description: "Which interactions to generate",
        },
        framework: {
          type: "string",
          enum: ["vanilla", "react", "vue"],
          description: "Target framework",
        },
      },
      required: ["interactions"],
    },
  },
  {
    name: "get_performance_recommendations",
    description: `Get performance optimization recommendations based on graph size.

USE WHEN:
- Planning a visualization with many nodes
- Experiencing slow rendering
- Need to balance quality vs performance

Returns specific settings to adjust for the target node count.`,
    inputSchema: {
      type: "object" as const,
      properties: {
        nodeCount: {
          type: "number",
          description: "Expected number of nodes",
        },
        linkCount: {
          type: "number",
          description: "Expected number of links",
        },
        interactive: {
          type: "boolean",
          description: "Whether user interaction is needed",
        },
        animated: {
          type: "boolean",
          description: "Whether continuous animation is needed",
        },
      },
      required: ["nodeCount"],
    },
  },
];

// =============================================================================
// TOOL IMPLEMENTATIONS
// =============================================================================

async function handleToolCall(name: string, args: Record<string, unknown>): Promise<string> {
  switch (name) {
    case "get_conceptual_foundation":
      return CONCEPTUAL_FOUNDATION;

    case "get_api_reference": {
      const category = args.category as string | undefined;
      if (category && category in API_QUICK_REFERENCE) {
        return JSON.stringify(
          { [category]: API_QUICK_REFERENCE[category as keyof typeof API_QUICK_REFERENCE] },
          null,
          2
        );
      }
      return JSON.stringify(API_QUICK_REFERENCE, null, 2);
    }

    case "generate_graph_config": {
      const domain = args.domain as string;
      const features = (args.features as string[]) || [];
      const nodeCount = (args.nodeCount as string) || "medium";

      return generateGraphConfig(domain, features, nodeCount);
    }

    case "generate_data_transformer": {
      const inputFormat = args.inputFormat as string;
      const customSchema = args.customSchema as Record<string, string> | undefined;
      const enrichments = (args.enrichments as string[]) || [];

      return generateDataTransformer(inputFormat, customSchema, enrichments);
    }

    case "configure_forces": {
      const density = args.density as string;
      const structure = args.structure as string;
      const priority = (args.priority as string) || "readability";
      const constraints = args.constraints as Record<string, boolean> | undefined;

      return generateForceConfig(density, structure, priority, constraints);
    }

    case "get_code_template": {
      const template = args.template as string;
      const typescript = args.typescript as boolean || false;

      return getCodeTemplate(template, typescript);
    }

    case "diagnose_layout_issue": {
      const symptom = args.symptom as string;
      const nodeCount = args.nodeCount as number | undefined;
      const linkCount = args.linkCount as number | undefined;

      return diagnoseIssue(symptom, nodeCount, linkCount);
    }

    case "get_domain_patterns": {
      const domain = args.domain as string;
      const aspect = (args.aspect as string) || "all";

      return getDomainPatterns(domain, aspect);
    }

    case "generate_interaction_handlers": {
      const interactions = args.interactions as string[];
      const framework = (args.framework as string) || "vanilla";

      return generateInteractionHandlers(interactions, framework);
    }

    case "get_performance_recommendations": {
      const nodeCount = args.nodeCount as number;
      const interactive = args.interactive as boolean ?? true;
      const animated = args.animated as boolean ?? true;

      return getPerformanceRecommendations(nodeCount, interactive, animated);
    }

    default:
      throw new Error(`Unknown tool: ${name}`);
  }
}

// =============================================================================
// HELPER FUNCTIONS
// =============================================================================

function generateGraphConfig(domain: string, features: string[], nodeCount: string): string {
  const configs: Record<string, string> = {
    blockchain: `
import ForceGraph3D from '3d-force-graph';

// Blockchain Transaction Visualization
const Graph = new ForceGraph3D(document.getElementById('graph-container'))
  .graphData(data)
  // Node styling by type
  .nodeLabel(node => \`\${node.type}: \${node.id.slice(0, 12)}...\`)
  .nodeColor(node => ({
    account: '#4CAF50',
    contract: '#2196F3',
    validator: '#FF9800',
    exchange: '#E91E63',
    bridge: '#9C27B0'
  }[node.type] || '#9E9E9E'))
  .nodeVal(node => Math.log((node.balance || 1) + 1) * 2)
  .nodeRelSize(6)
  
  // Link styling by type
  .linkColor(link => ({
    transfer: '#81C784',
    delegate: '#FFB74D',
    contract_call: '#64B5F6',
    ibc: '#CE93D8'
  }[link.type] || '#BDBDBD'))
  .linkCurvature(link => link.type === 'ibc' ? 0.3 : 0)
  .linkWidth(link => Math.log((link.amount || 1) + 1))
  ${features.includes('particles') ? `
  // Directional particles for transaction flow
  .linkDirectionalParticles(link => link.amount > 1000 ? 3 : 1)
  .linkDirectionalParticleSpeed(0.005)
  .linkDirectionalParticleWidth(2)` : ''}
  ${features.includes('directionalArrows') ? `
  // Arrows for directionality
  .linkDirectionalArrowLength(6)
  .linkDirectionalArrowRelPos(0.8)` : ''}
  
  // Forces optimized for financial networks
  .d3Force('charge', d3.forceManyBody().strength(-120))
  .d3Force('link', d3.forceLink().distance(80))
  .d3Force('center', d3.forceCenter())
  
  // Interactions
  .onNodeClick(node => {
    console.log('Selected:', node);
    // Emit event or update UI with node details
  })
  .onNodeHover(node => {
    document.body.style.cursor = node ? 'pointer' : 'default';
  });
`,

    network: `
import ForceGraph3D from '3d-force-graph';
import * as THREE from 'three';

// Network Topology Visualization
const nodeGeometries = {
  router: new THREE.BoxGeometry(12, 12, 12),
  switch: new THREE.OctahedronGeometry(10),
  server: new THREE.BoxGeometry(8, 16, 8),
  firewall: new THREE.ConeGeometry(8, 16, 4),
  endpoint: new THREE.SphereGeometry(6),
  loadBalancer: new THREE.TorusGeometry(8, 3, 8, 16)
};

const nodeMaterials = {
  active: new THREE.MeshLambertMaterial({ color: 0x4CAF50 }),
  warning: new THREE.MeshLambertMaterial({ color: 0xFF9800 }),
  error: new THREE.MeshLambertMaterial({ color: 0xF44336 }),
  inactive: new THREE.MeshLambertMaterial({ color: 0x9E9E9E })
};

const Graph = new ForceGraph3D(document.getElementById('graph-container'))
  .graphData(data)
  
  // Custom 3D node objects
  .nodeThreeObject(node => {
    const geometry = nodeGeometries[node.type] || nodeGeometries.endpoint;
    const material = nodeMaterials[node.status] || nodeMaterials.inactive;
    return new THREE.Mesh(geometry, material);
  })
  .nodeLabel(node => \`\${node.hostname || node.ip}\\nType: \${node.type}\\nStatus: \${node.status}\`)
  
  // Link styling by connection type
  .linkColor(link => ({
    ethernet: '#607D8B',
    fiber: '#00BCD4',
    wireless: '#FFEB3B',
    vpn: '#795548'
  }[link.type] || '#9E9E9E'))
  .linkWidth(link => Math.log((link.bandwidth || 1) + 1))
  .linkOpacity(0.6)
  ${features.includes('particles') ? `
  // Traffic visualization
  .linkDirectionalParticles(link => link.traffic > 0 ? Math.min(link.traffic / 100, 5) : 0)
  .linkDirectionalParticleSpeed(link => 0.02 / (link.latency || 1))
  .linkDirectionalParticleWidth(3)` : ''}
  
  // Forces for network layout
  .d3Force('charge', d3.forceManyBody().strength(-200).distanceMax(500))
  .d3Force('link', d3.forceLink().distance(100))
  .d3Force('collide', d3.forceCollide().radius(25))
  .d3Force('center', d3.forceCenter());
`,

    hierarchy: `
import ForceGraph3D from '3d-force-graph';

// Hierarchical DAG Visualization
const Graph = new ForceGraph3D(document.getElementById('graph-container'))
  .graphData(data)
  
  // DAG layout
  .dagMode('td')  // top-down hierarchy
  .dagLevelDistance(50)
  
  // Node styling
  .nodeLabel('name')
  .nodeAutoColorBy('depth')
  .nodeVal(node => node.children?.length || 1)
  
  // Link styling
  .linkColor('#BDBDBD')
  ${features.includes('directionalArrows') ? `
  .linkDirectionalArrowLength(6)
  .linkDirectionalArrowRelPos(1)` : ''}
  .linkWidth(1)
  
  // Forces
  .d3Force('charge', d3.forceManyBody().strength(-100))
  .d3Force('link', d3.forceLink().distance(60));
`,

    general: `
import ForceGraph3D from '3d-force-graph';

// General Purpose Graph Visualization
const Graph = new ForceGraph3D(document.getElementById('graph-container'))
  .graphData(data)
  
  // Basic node styling
  .nodeLabel('name')
  .nodeAutoColorBy('group')
  .nodeVal('value')
  .nodeRelSize(4)
  .nodeOpacity(0.85)
  
  // Basic link styling
  .linkColor('#999999')
  .linkOpacity(0.4)
  .linkWidth(1)
  ${features.includes('particles') ? `
  .linkDirectionalParticles(2)
  .linkDirectionalParticleSpeed(0.01)` : ''}
  ${features.includes('directionalArrows') ? `
  .linkDirectionalArrowLength(5)
  .linkDirectionalArrowRelPos(0.5)` : ''}
  
  // Default forces
  .d3Force('charge', d3.forceManyBody().strength(-80))
  .d3Force('link', d3.forceLink().distance(50))
  .d3Force('center', d3.forceCenter());
`
  };

  let config = configs[domain] || configs.general;

  // Add performance optimizations based on node count
  const perfAdditions: Record<string, string> = {
    small: '',
    medium: `
  // Medium graph optimizations
  .nodeResolution(6)
  .linkResolution(4)`,
    large: `
  // Large graph optimizations
  .nodeResolution(4)
  .linkResolution(3)
  .warmupTicks(50)
  .cooldownTime(5000)`,
    veryLarge: `
  // Very large graph optimizations
  .forceEngine('ngraph')
  .nodeResolution(3)
  .linkResolution(2)
  .warmupTicks(100)
  .cooldownTicks(50)
  .enablePointerInteraction(false)
  .linkDirectionalParticles(0)`
  };

  config += perfAdditions[nodeCount] || '';

  // Add highlighting if requested
  if (features.includes('highlighting')) {
    config += `

// Highlighting support
const highlightNodes = new Set();
const highlightLinks = new Set();
let hoverNode = null;

Graph
  .onNodeHover(node => {
    highlightNodes.clear();
    highlightLinks.clear();
    if (node) {
      highlightNodes.add(node);
      node.neighbors?.forEach(n => highlightNodes.add(n));
      node.links?.forEach(l => highlightLinks.add(l));
    }
    hoverNode = node;
    Graph.nodeColor(Graph.nodeColor());
  });
`;
  }

  return config;
}

function generateDataTransformer(
  inputFormat: string,
  customSchema?: Record<string, string>,
  enrichments: string[] = []
): string {
  const transformers: Record<string, string> = {
    adjacencyList: `
/**
 * Transform adjacency list to graph data
 * Input: { nodeId: [connectedNodeIds], ... }
 */
function transformAdjacencyList(adjacencyList) {
  const nodes = Object.keys(adjacencyList).map(id => ({ id }));
  const links = [];
  
  for (const [source, targets] of Object.entries(adjacencyList)) {
    for (const target of targets) {
      links.push({ source, target });
    }
  }
  
  return { nodes, links };
}
`,

    edgeList: `
/**
 * Transform edge list to graph data
 * Input: [[source, target], [source, target], ...]
 */
function transformEdgeList(edgeList) {
  const nodeSet = new Set();
  const links = edgeList.map(([source, target]) => {
    nodeSet.add(source);
    nodeSet.add(target);
    return { source, target };
  });
  
  const nodes = Array.from(nodeSet).map(id => ({ id }));
  
  return { nodes, links };
}
`,

    cosmosTransactions: `
/**
 * Transform Cosmos SDK transactions to graph data
 * Input: Array of transaction objects from LCD/RPC
 */
function transformCosmosTransactions(transactions) {
  const nodeMap = new Map();
  const links = [];
  
  for (const tx of transactions) {
    // Extract messages from transaction
    const messages = tx.tx?.body?.messages || tx.messages || [];
    
    for (const msg of messages) {
      const type = msg['@type'] || msg.type;
      
      // Handle different message types
      if (type.includes('MsgSend')) {
        addNode(nodeMap, msg.from_address, 'account');
        addNode(nodeMap, msg.to_address, 'account');
        links.push({
          source: msg.from_address,
          target: msg.to_address,
          type: 'transfer',
          amount: parseAmount(msg.amount),
          txHash: tx.txhash
        });
      }
      else if (type.includes('MsgDelegate')) {
        addNode(nodeMap, msg.delegator_address, 'account');
        addNode(nodeMap, msg.validator_address, 'validator');
        links.push({
          source: msg.delegator_address,
          target: msg.validator_address,
          type: 'delegate',
          amount: parseAmount(msg.amount),
          txHash: tx.txhash
        });
      }
      else if (type.includes('MsgExecuteContract')) {
        addNode(nodeMap, msg.sender, 'account');
        addNode(nodeMap, msg.contract, 'contract');
        links.push({
          source: msg.sender,
          target: msg.contract,
          type: 'contract_call',
          txHash: tx.txhash
        });
      }
      else if (type.includes('MsgTransfer')) {
        // IBC transfer
        addNode(nodeMap, msg.sender, 'account');
        addNode(nodeMap, msg.receiver, 'account');
        links.push({
          source: msg.sender,
          target: msg.receiver,
          type: 'ibc',
          amount: parseAmount(msg.token),
          channel: msg.source_channel,
          txHash: tx.txhash
        });
      }
    }
  }
  
  return {
    nodes: Array.from(nodeMap.values()),
    links
  };
}

function addNode(nodeMap, address, type) {
  if (!nodeMap.has(address)) {
    nodeMap.set(address, {
      id: address,
      type,
      txCount: 0,
      balance: 0
    });
  }
  nodeMap.get(address).txCount++;
}

function parseAmount(amount) {
  if (Array.isArray(amount)) {
    return amount.reduce((sum, a) => sum + parseInt(a.amount || 0), 0);
  }
  return parseInt(amount?.amount || amount || 0);
}
`,

    evmTransactions: `
/**
 * Transform EVM transaction receipts to graph data
 * Input: Array of transaction receipts
 */
function transformEvmTransactions(receipts) {
  const nodeMap = new Map();
  const links = [];
  
  for (const receipt of receipts) {
    const from = receipt.from.toLowerCase();
    const to = receipt.to?.toLowerCase();
    
    // Determine node types
    addNode(nodeMap, from, 'account');
    if (to) {
      const toType = receipt.contractAddress ? 'contract' : 'account';
      addNode(nodeMap, to, toType);
      
      links.push({
        source: from,
        target: to,
        type: receipt.input && receipt.input !== '0x' ? 'contract_call' : 'transfer',
        value: BigInt(receipt.value || 0),
        gasUsed: parseInt(receipt.gasUsed),
        txHash: receipt.transactionHash,
        status: receipt.status === '0x1' || receipt.status === 1
      });
    }
    
    // Handle internal transactions from logs
    for (const log of receipt.logs || []) {
      // ERC20 Transfer event
      if (log.topics[0] === '0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef') {
        const tokenFrom = '0x' + log.topics[1].slice(26);
        const tokenTo = '0x' + log.topics[2].slice(26);
        addNode(nodeMap, tokenFrom, 'account');
        addNode(nodeMap, tokenTo, 'account');
        links.push({
          source: tokenFrom,
          target: tokenTo,
          type: 'token_transfer',
          contract: log.address,
          txHash: receipt.transactionHash
        });
      }
    }
  }
  
  return {
    nodes: Array.from(nodeMap.values()),
    links
  };
}

function addNode(nodeMap, address, type) {
  if (!nodeMap.has(address)) {
    nodeMap.set(address, {
      id: address,
      type,
      txCount: 0
    });
  }
  nodeMap.get(address).txCount++;
}
`,

    networkDevices: `
/**
 * Transform network device discovery data to graph data
 * Input: Array of device objects from SNMP/network discovery
 */
function transformNetworkDevices(devices) {
  const nodeMap = new Map();
  const links = [];
  
  for (const device of devices) {
    // Add the device as a node
    nodeMap.set(device.id || device.ip, {
      id: device.id || device.ip,
      type: device.type || inferDeviceType(device),
      hostname: device.hostname,
      ip: device.ip,
      mac: device.mac,
      status: device.status || 'unknown',
      ...device
    });
    
    // Add connections
    for (const conn of device.connections || []) {
      links.push({
        source: device.id || device.ip,
        target: conn.remoteId || conn.remoteIp,
        type: conn.type || 'ethernet',
        port: conn.localPort,
        remotePort: conn.remotePort,
        bandwidth: conn.bandwidth,
        latency: conn.latency,
        traffic: conn.traffic || 0
      });
    }
  }
  
  return {
    nodes: Array.from(nodeMap.values()),
    links
  };
}

function inferDeviceType(device) {
  const hostname = (device.hostname || '').toLowerCase();
  if (hostname.includes('router') || hostname.includes('rtr')) return 'router';
  if (hostname.includes('switch') || hostname.includes('sw')) return 'switch';
  if (hostname.includes('server') || hostname.includes('srv')) return 'server';
  if (hostname.includes('firewall') || hostname.includes('fw')) return 'firewall';
  if (hostname.includes('lb') || hostname.includes('loadbalancer')) return 'loadBalancer';
  return 'endpoint';
}
`,

    custom: `
/**
 * Custom data transformer
 * Configure the field mappings below based on your schema
 */
function transformCustomData(data, schema = {}) {
  const {
    nodeIdField = '${customSchema?.nodeIdField || 'id'}',
    linkSourceField = '${customSchema?.linkSourceField || 'source'}',
    linkTargetField = '${customSchema?.linkTargetField || 'target'}',
    nodeArrayPath = '${customSchema?.nodeArrayPath || 'nodes'}',
    linkArrayPath = '${customSchema?.linkArrayPath || 'links'}'
  } = schema;
  
  // Extract nodes and links using paths
  const getPath = (obj, path) => path.split('.').reduce((o, k) => o?.[k], obj);
  
  const rawNodes = getPath(data, nodeArrayPath) || [];
  const rawLinks = getPath(data, linkArrayPath) || [];
  
  const nodes = rawNodes.map(n => ({
    id: n[nodeIdField],
    ...n
  }));
  
  const links = rawLinks.map(l => ({
    source: l[linkSourceField],
    target: l[linkTargetField],
    ...l
  }));
  
  return { nodes, links };
}
`
  };

  let code = transformers[inputFormat] || transformers.custom;

  // Add enrichment functions if requested
  if (enrichments.includes('neighborLists')) {
    code += `

/**
 * Add neighbor lists to nodes for efficient traversal
 */
function addNeighborLists(graphData) {
  const { nodes, links } = graphData;
  const nodeById = new Map(nodes.map(n => [n.id, n]));
  
  // Initialize
  nodes.forEach(n => {
    n.neighbors = [];
    n.links = [];
  });
  
  // Populate
  links.forEach(link => {
    const source = typeof link.source === 'object' ? link.source : nodeById.get(link.source);
    const target = typeof link.target === 'object' ? link.target : nodeById.get(link.target);
    
    if (source && target) {
      source.neighbors.push(target);
      target.neighbors.push(source);
      source.links.push(link);
      target.links.push(link);
    }
  });
  
  return graphData;
}
`;
  }

  if (enrichments.includes('valueCalculation')) {
    code += `

/**
 * Calculate node values based on connectivity
 */
function calculateNodeValues(graphData) {
  const { nodes, links } = graphData;
  const linkCounts = new Map();
  
  links.forEach(link => {
    const sourceId = typeof link.source === 'object' ? link.source.id : link.source;
    const targetId = typeof link.target === 'object' ? link.target.id : link.target;
    linkCounts.set(sourceId, (linkCounts.get(sourceId) || 0) + 1);
    linkCounts.set(targetId, (linkCounts.get(targetId) || 0) + 1);
  });
  
  nodes.forEach(node => {
    node.val = linkCounts.get(node.id) || 1;
  });
  
  return graphData;
}
`;
  }

  return code;
}

function generateForceConfig(
  density: string,
  structure: string,
  priority: string,
  constraints?: Record<string, boolean>
): string {
  // Base configurations by density
  const densityConfigs: Record<string, Record<string, number>> = {
    sparse: { chargeStrength: -50, linkDistance: 100, centerStrength: 0.05 },
    medium: { chargeStrength: -100, linkDistance: 70, centerStrength: 0.1 },
    dense: { chargeStrength: -200, linkDistance: 40, centerStrength: 0.2 }
  };

  // Adjustments by structure
  const structureAdjustments: Record<string, Record<string, number>> = {
    tree: { chargeStrength: 0.8, linkDistance: 1.2 },
    mesh: { chargeStrength: 1.2, linkDistance: 0.8 },
    clusters: { chargeStrength: 1.5, linkDistance: 0.6, collideRadius: 15 },
    scaleFree: { chargeStrength: 1.3, linkDistance: 1.0, distanceMax: 300 },
    bipartite: { chargeStrength: 0.7, linkDistance: 1.5 }
  };

  // Priority adjustments
  const priorityAdjustments: Record<string, Record<string, unknown>> = {
    readability: { alphaDecay: 0.02, velocityDecay: 0.4 },
    performance: { alphaDecay: 0.05, velocityDecay: 0.6, warmupTicks: 50 },
    animation: { alphaDecay: 0.01, velocityDecay: 0.2, cooldownTime: 30000 }
  };

  const base = densityConfigs[density] || densityConfigs.medium;
  const structAdj = structureAdjustments[structure] || {};
  const prioAdj = priorityAdjustments[priority] || priorityAdjustments.readability;

  const chargeStrength = Math.round(base.chargeStrength * (structAdj.chargeStrength || 1));
  const linkDistance = Math.round(base.linkDistance * (structAdj.linkDistance || 1));

  let config = `
// Force configuration for ${density} ${structure} graph
// Optimized for: ${priority}

Graph
  .d3Force('charge', d3.forceManyBody()
    .strength(${chargeStrength})
    ${structAdj.distanceMax ? `.distanceMax(${structAdj.distanceMax})` : ''}
  )
  .d3Force('link', d3.forceLink()
    .distance(${linkDistance})
    .strength(link => 1 / Math.min(
      link.source.links?.length || 1,
      link.target.links?.length || 1
    ))
  )
  .d3Force('center', d3.forceCenter().strength(${base.centerStrength}))`;

  if (structAdj.collideRadius) {
    config += `
  .d3Force('collide', d3.forceCollide().radius(${structAdj.collideRadius}))`;
  }

  if (constraints?.layered) {
    config += `
  .dagMode('td')
  .dagLevelDistance(60)`;
  }

  if (constraints?.radial) {
    config += `
  .dagMode('radialout')`;
  }

  config += `
  .d3AlphaDecay(${prioAdj.alphaDecay})
  .d3VelocityDecay(${prioAdj.velocityDecay})`;

  if (prioAdj.warmupTicks) {
    config += `
  .warmupTicks(${prioAdj.warmupTicks})`;
  }

  if (prioAdj.cooldownTime) {
    config += `
  .cooldownTime(${prioAdj.cooldownTime})`;
  }

  config += `;

/*
 * Configuration rationale:
 * - Charge strength ${chargeStrength}: ${chargeStrength < -100 ? 'Strong repulsion for dense graphs' : 'Moderate repulsion'}
 * - Link distance ${linkDistance}: ${linkDistance > 80 ? 'More space between connected nodes' : 'Tighter clustering'}
 * - Alpha decay ${prioAdj.alphaDecay}: ${(prioAdj.alphaDecay as number) < 0.03 ? 'Slower settling for better layout' : 'Faster convergence'}
 */`;

  return config;
}

function getCodeTemplate(template: string, typescript: boolean): string {
  const templates: Record<string, string> = {
    ...CODE_TEMPLATES,
    performance: `
import ForceGraph3D from '3d-force-graph';

// Performance-optimized configuration for large graphs
const Graph = new ForceGraph3D(document.getElementById('graph-container'))
  .graphData(data)
  
  // Use ngraph for better large-graph performance
  .forceEngine('ngraph')
  
  // Reduced visual quality for performance
  .nodeResolution(4)
  .linkResolution(2)
  .nodeOpacity(0.9)
  .linkOpacity(0.3)
  
  // Pre-compute layout
  .warmupTicks(100)
  .cooldownTicks(50)
  .cooldownTime(3000)
  
  // Disable expensive features
  .linkDirectionalParticles(0)
  .enablePointerInteraction(false)
  
  // Minimal styling
  .nodeLabel(null)
  .linkLabel(null)
  .nodeColor('#4CAF50')
  .linkColor('#9E9E9E')
  .linkWidth(0);  // Use thin lines instead of cylinders

// Re-enable interaction after layout settles
Graph.onEngineStop(() => {
  Graph.enablePointerInteraction(true);
});
`,
    realtime: `
import ForceGraph3D from '3d-force-graph';

// Real-time data update configuration
const Graph = new ForceGraph3D(document.getElementById('graph-container'))
  .graphData({ nodes: [], links: [] })
  .nodeLabel('id')
  .nodeAutoColorBy('type')
  .linkDirectionalParticles(2)
  .d3AlphaDecay(0.05)  // Faster settling
  .d3VelocityDecay(0.3);

// Incremental update function
function updateGraph(newNodes, newLinks) {
  const { nodes, links } = Graph.graphData();
  
  // Add new nodes (avoid duplicates)
  const existingIds = new Set(nodes.map(n => n.id));
  const nodesToAdd = newNodes.filter(n => !existingIds.has(n.id));
  
  // Add new links
  const linkKey = l => \`\${l.source}-\${l.target}\`;
  const existingLinks = new Set(links.map(linkKey));
  const linksToAdd = newLinks.filter(l => !existingLinks.has(linkKey(l)));
  
  if (nodesToAdd.length || linksToAdd.length) {
    Graph.graphData({
      nodes: [...nodes, ...nodesToAdd],
      links: [...links, ...linksToAdd]
    });
  }
}

// Remove old data (sliding window)
function pruneOldData(maxAge = 60000) {
  const now = Date.now();
  const { nodes, links } = Graph.graphData();
  
  const activeNodes = nodes.filter(n => now - (n.timestamp || 0) < maxAge);
  const activeIds = new Set(activeNodes.map(n => n.id));
  const activeLinks = links.filter(l => 
    activeIds.has(l.source.id || l.source) && 
    activeIds.has(l.target.id || l.target)
  );
  
  Graph.graphData({ nodes: activeNodes, links: activeLinks });
}

// Example: WebSocket integration
// const ws = new WebSocket('wss://your-api/stream');
// ws.onmessage = (event) => {
//   const data = JSON.parse(event.data);
//   updateGraph(data.nodes || [], data.links || []);
// };
`
  };

  let code = templates[template] || templates.basicSetup;

  if (typescript) {
    // Add TypeScript interfaces
    const interfaces = `
interface GraphNode {
  id: string;
  name?: string;
  val?: number;
  color?: string;
  type?: string;
  x?: number;
  y?: number;
  z?: number;
  fx?: number;
  fy?: number;
  fz?: number;
  neighbors?: GraphNode[];
  links?: GraphLink[];
}

interface GraphLink {
  source: string | GraphNode;
  target: string | GraphNode;
  color?: string;
  type?: string;
  curvature?: number;
  amount?: number;
}

interface GraphData {
  nodes: GraphNode[];
  links: GraphLink[];
}

`;
    code = interfaces + code;
  }

  return code;
}

function diagnoseIssue(symptom: string, nodeCount?: number, linkCount?: number): string {
  const diagnoses: Record<string, string> = {
    overlapping: `
## Diagnosis: Node Overlapping

**Likely causes:**
1. Weak repulsive force (charge)
2. No collision detection
3. Fixed node positions conflict

**Solutions:**

\`\`\`javascript
// 1. Increase charge strength
Graph.d3Force('charge', d3.forceManyBody().strength(-150));

// 2. Add collision detection
Graph.d3Force('collide', d3.forceCollide().radius(node => node.val * 2 + 10));

// 3. Increase link distance
Graph.d3Force('link', d3.forceLink().distance(80));

// 4. If using custom node objects, ensure consistent sizing
Graph.nodeRelSize(6);
\`\`\`
`,

    tooSpread: `
## Diagnosis: Graph Too Spread Out

**Likely causes:**
1. Charge too strong (too negative)
2. Link distance too large
3. No centering force

**Solutions:**

\`\`\`javascript
// 1. Reduce charge strength
Graph.d3Force('charge', d3.forceManyBody().strength(-30));

// 2. Reduce link distance
Graph.d3Force('link', d3.forceLink().distance(30));

// 3. Add/strengthen center force
Graph.d3Force('center', d3.forceCenter().strength(0.1));

// 4. Add position constraints
Graph.d3Force('x', d3.forceX().strength(0.1));
Graph.d3Force('y', d3.forceY().strength(0.1));
Graph.d3Force('z', d3.forceZ().strength(0.1));
\`\`\`
`,

    tooCompact: `
## Diagnosis: Graph Too Compact

**Likely causes:**
1. Charge too weak
2. Strong center force
3. Small link distances

**Solutions:**

\`\`\`javascript
// 1. Increase charge strength
Graph.d3Force('charge', d3.forceManyBody().strength(-200));

// 2. Increase link distance  
Graph.d3Force('link', d3.forceLink().distance(100));

// 3. Reduce center force
Graph.d3Force('center', d3.forceCenter().strength(0.02));

// 4. Remove positional forces if present
Graph.d3Force('x', null);
Graph.d3Force('y', null);
\`\`\`
`,

    unstable: `
## Diagnosis: Unstable/Jittering Layout

**Likely causes:**
1. Forces too strong
2. Alpha decay too slow
3. Velocity decay too low
4. Conflicting forces

**Solutions:**

\`\`\`javascript
// 1. Increase velocity decay (more friction)
Graph.d3VelocityDecay(0.6);

// 2. Increase alpha decay (faster cooling)
Graph.d3AlphaDecay(0.05);

// 3. Reduce force strengths proportionally
Graph.d3Force('charge', d3.forceManyBody().strength(-50));
Graph.d3Force('link', d3.forceLink().strength(0.3));

// 4. Limit force application distance
Graph.d3Force('charge', d3.forceManyBody()
  .strength(-80)
  .distanceMin(10)
  .distanceMax(200));
\`\`\`
`,

    flyingNodes: `
## Diagnosis: Nodes Flying Off Screen

**Likely causes:**
1. Disconnected nodes with strong repulsion
2. No bounds or center force
3. Initial positions too spread

**Solutions:**

\`\`\`javascript
// 1. Add strong position constraints
Graph
  .d3Force('x', d3.forceX().strength(0.2))
  .d3Force('y', d3.forceY().strength(0.2))
  .d3Force('z', d3.forceZ().strength(0.2));

// 2. Limit charge distance
Graph.d3Force('charge', d3.forceManyBody()
  .strength(-80)
  .distanceMax(300));

// 3. Handle disconnected components
// Option A: Stronger center
Graph.d3Force('center', d3.forceCenter().strength(0.15));

// Option B: Radial constraint
Graph.d3Force('radial', d3.forceRadial(200).strength(0.1));

// 4. Cap velocity
Graph.d3VelocityDecay(0.7);
\`\`\`
`,

    slowPerformance: `
## Diagnosis: Slow Performance

${nodeCount ? `**Your graph size:** ~${nodeCount} nodes${linkCount ? `, ~${linkCount} links` : ''}` : ''}
${nodeCount && nodeCount > 1000 ? '\n**This is a large graph - performance optimizations are essential.**' : ''}

**Solutions:**

\`\`\`javascript
// 1. Use ngraph engine (better for large graphs)
Graph.forceEngine('ngraph');

// 2. Reduce visual quality
Graph
  .nodeResolution(4)  // default 8
  .linkResolution(2)  // default 6
  .linkWidth(0);      // use thin lines

// 3. Disable expensive features
Graph
  .linkDirectionalParticles(0)
  .enablePointerInteraction(false);

// 4. Pre-compute layout
Graph
  .warmupTicks(100)
  .cooldownTicks(0);

// 5. For very large graphs (>10k nodes)
Graph.numDimensions(2);  // 2D is faster than 3D

// 6. Limit force calculations
Graph.d3Force('charge', d3.forceManyBody()
  .theta(0.9)  // Less accurate but faster
  .distanceMax(100));  // Limit range
\`\`\`
`,

    notConverging: `
## Diagnosis: Layout Not Converging

**Likely causes:**
1. Alpha min too high
2. Conflicting forces
3. Very large/dense graph

**Solutions:**

\`\`\`javascript
// 1. Lower alpha minimum
Graph.d3AlphaMin(0.001);

// 2. Increase cooldown time
Graph.cooldownTime(30000);

// 3. Adjust alpha decay
Graph.d3AlphaDecay(0.01);  // Slower decay = more iterations

// 4. Balance forces
// Ensure link and charge forces don't fight each other
const linkStrength = 0.5;
const chargeStrength = -100;
const ratio = Math.abs(chargeStrength / 100);

Graph
  .d3Force('link', d3.forceLink()
    .distance(50 * ratio)
    .strength(linkStrength / ratio))
  .d3Force('charge', d3.forceManyBody()
    .strength(chargeStrength));

// 5. For hierarchical data, use DAG mode
Graph.dagMode('td');
\`\`\`
`,

    asymmetric: `
## Diagnosis: Asymmetric Layout

**Likely causes:**
1. Unbalanced center of mass
2. Random initial positions favor one side
3. Disconnected components

**Solutions:**

\`\`\`javascript
// 1. Stronger centering
Graph.d3Force('center', d3.forceCenter().strength(0.2));

// 2. Add radial constraint for symmetry
Graph.d3Force('radial', d3.forceRadial(150).strength(0.05));

// 3. Use warmup with fixed random seed
// This ensures reproducible layouts
Graph.warmupTicks(50);

// 4. For hierarchical data
Graph.dagMode('radialout');

// 5. Manual recentering after layout
Graph.onEngineStop(() => {
  Graph.zoomToFit(1000, 50);
});
\`\`\`
`
  };

  return diagnoses[symptom] || `Unknown symptom: ${symptom}. Please choose from: ${Object.keys(diagnoses).join(', ')}`;
}

function getDomainPatterns(domain: string, aspect: string): string {
  const patterns = DOMAIN_PATTERNS[domain as keyof typeof DOMAIN_PATTERNS];
  
  if (!patterns) {
    return JSON.stringify(DOMAIN_PATTERNS.general, null, 2);
  }

  if (aspect === 'all') {
    return JSON.stringify(patterns, null, 2);
  }

  const aspectData = patterns[aspect as keyof typeof patterns];
  if (aspectData) {
    return JSON.stringify({ [aspect]: aspectData }, null, 2);
  }

  return JSON.stringify(patterns, null, 2);
}

function generateInteractionHandlers(interactions: string[], framework: string): string {
  const handlers: Record<string, Record<string, string>> = {
    nodeSelection: {
      vanilla: `
// Node selection (click to select/deselect)
const selectedNodes = new Set();

Graph.onNodeClick((node, event) => {
  if (event.ctrlKey || event.metaKey) {
    // Multi-select with Ctrl/Cmd
    if (selectedNodes.has(node)) {
      selectedNodes.delete(node);
    } else {
      selectedNodes.add(node);
    }
  } else {
    // Single select
    selectedNodes.clear();
    selectedNodes.add(node);
  }
  
  Graph.nodeColor(n => selectedNodes.has(n) ? '#ff6b6b' : '#4ecdc4');
});`,
      react: `
// Node selection hook
const [selectedNodes, setSelectedNodes] = useState<Set<GraphNode>>(new Set());

const handleNodeClick = useCallback((node: GraphNode, event: MouseEvent) => {
  setSelectedNodes(prev => {
    const next = new Set(prev);
    if (event.ctrlKey || event.metaKey) {
      next.has(node) ? next.delete(node) : next.add(node);
    } else {
      next.clear();
      next.add(node);
    }
    return next;
  });
}, []);

// In component
<ForceGraph3D
  onNodeClick={handleNodeClick}
  nodeColor={node => selectedNodes.has(node) ? '#ff6b6b' : '#4ecdc4'}
/>`
    },

    pathHighlight: {
      vanilla: `
// Path highlighting between nodes
let pathNodes = new Set();
let pathLinks = new Set();
let startNode = null;

function findPath(start, end) {
  // BFS to find shortest path
  const queue = [[start]];
  const visited = new Set([start.id]);
  
  while (queue.length) {
    const path = queue.shift();
    const node = path[path.length - 1];
    
    if (node === end) return path;
    
    for (const neighbor of node.neighbors || []) {
      if (!visited.has(neighbor.id)) {
        visited.add(neighbor.id);
        queue.push([...path, neighbor]);
      }
    }
  }
  return null;
}

Graph.onNodeClick((node, event) => {
  if (!startNode) {
    startNode = node;
    pathNodes.add(node);
  } else {
    const path = findPath(startNode, node);
    pathNodes.clear();
    pathLinks.clear();
    
    if (path) {
      path.forEach((n, i) => {
        pathNodes.add(n);
        if (i > 0) {
          const link = n.links?.find(l => 
            l.source === path[i-1] || l.target === path[i-1]
          );
          if (link) pathLinks.add(link);
        }
      });
    }
    startNode = null;
  }
  
  Graph
    .nodeColor(n => pathNodes.has(n) ? '#ff0' : '#4ecdc4')
    .linkColor(l => pathLinks.has(l) ? '#ff0' : '#999')
    .linkWidth(l => pathLinks.has(l) ? 3 : 1);
});`,
      react: `
// Path highlighting hook
const [pathState, setPathState] = useState({ nodes: new Set(), links: new Set(), start: null });

const findPath = useCallback((start, end) => {
  // BFS implementation
  const queue = [[start]];
  const visited = new Set([start.id]);
  
  while (queue.length) {
    const path = queue.shift()!;
    const node = path[path.length - 1];
    if (node === end) return path;
    
    for (const neighbor of node.neighbors || []) {
      if (!visited.has(neighbor.id)) {
        visited.add(neighbor.id);
        queue.push([...path, neighbor]);
      }
    }
  }
  return null;
}, []);

const handleNodeClick = useCallback((node) => {
  setPathState(prev => {
    if (!prev.start) {
      return { nodes: new Set([node]), links: new Set(), start: node };
    }
    
    const path = findPath(prev.start, node);
    const nodes = new Set(path || []);
    const links = new Set();
    
    path?.forEach((n, i) => {
      if (i > 0) {
        const link = n.links?.find(l => l.source === path[i-1] || l.target === path[i-1]);
        if (link) links.add(link);
      }
    });
    
    return { nodes, links, start: null };
  });
}, [findPath]);`
    },

    tooltip: {
      vanilla: `
// Rich tooltips on hover
const tooltip = document.createElement('div');
tooltip.className = 'graph-tooltip';
tooltip.style.cssText = \`
  position: absolute;
  padding: 10px;
  background: rgba(0,0,0,0.8);
  color: white;
  border-radius: 4px;
  pointer-events: none;
  display: none;
  max-width: 300px;
  z-index: 1000;
\`;
document.body.appendChild(tooltip);

Graph.onNodeHover((node, prevNode) => {
  if (node) {
    tooltip.innerHTML = \`
      <strong>\${node.name || node.id}</strong><br/>
      Type: \${node.type || 'unknown'}<br/>
      Connections: \${node.neighbors?.length || 0}<br/>
      \${node.value ? \`Value: \${node.value}\` : ''}
    \`;
    tooltip.style.display = 'block';
  } else {
    tooltip.style.display = 'none';
  }
});

// Update tooltip position on mouse move
document.addEventListener('mousemove', (e) => {
  tooltip.style.left = e.pageX + 15 + 'px';
  tooltip.style.top = e.pageY + 15 + 'px';
});`,
      react: `
// Tooltip component
const [tooltipState, setTooltipState] = useState({ visible: false, node: null, x: 0, y: 0 });

const handleNodeHover = useCallback((node) => {
  setTooltipState(prev => ({
    ...prev,
    visible: !!node,
    node
  }));
}, []);

useEffect(() => {
  const handleMouseMove = (e: MouseEvent) => {
    setTooltipState(prev => ({ ...prev, x: e.pageX + 15, y: e.pageY + 15 }));
  };
  window.addEventListener('mousemove', handleMouseMove);
  return () => window.removeEventListener('mousemove', handleMouseMove);
}, []);

// In render
<>
  <ForceGraph3D onNodeHover={handleNodeHover} />
  {tooltipState.visible && tooltipState.node && (
    <div style={{
      position: 'absolute',
      left: tooltipState.x,
      top: tooltipState.y,
      background: 'rgba(0,0,0,0.8)',
      color: 'white',
      padding: '10px',
      borderRadius: '4px',
      pointerEvents: 'none'
    }}>
      <strong>{tooltipState.node.name || tooltipState.node.id}</strong><br/>
      Type: {tooltipState.node.type || 'unknown'}
    </div>
  )}
</>`
    },

    zoom: {
      vanilla: `
// Click to zoom on node
Graph.onNodeClick((node) => {
  // Zoom to node
  const distance = 100;
  const distRatio = 1 + distance / Math.hypot(node.x, node.y, node.z);
  
  Graph.cameraPosition(
    { x: node.x * distRatio, y: node.y * distRatio, z: node.z * distRatio },
    node,  // lookAt
    1000   // transition duration
  );
});

// Double-click to reset view
Graph.onBackgroundClick(() => {
  Graph.zoomToFit(1000, 100);
});`,
      react: `
// Zoom handlers
const graphRef = useRef();

const handleNodeClick = useCallback((node) => {
  const distance = 100;
  const distRatio = 1 + distance / Math.hypot(node.x, node.y, node.z);
  
  graphRef.current?.cameraPosition(
    { x: node.x * distRatio, y: node.y * distRatio, z: node.z * distRatio },
    node,
    1000
  );
}, []);

const handleBackgroundClick = useCallback(() => {
  graphRef.current?.zoomToFit(1000, 100);
}, []);

<ForceGraph3D
  ref={graphRef}
  onNodeClick={handleNodeClick}
  onBackgroundClick={handleBackgroundClick}
/>`
    },

    multiSelect: {
      vanilla: `
// Multi-select with drag box
let isDragging = false;
let startCoords = null;
const selectedNodes = new Set();

// Create selection box element
const selectionBox = document.createElement('div');
selectionBox.style.cssText = \`
  position: absolute;
  border: 1px dashed #fff;
  background: rgba(255,255,255,0.1);
  display: none;
  pointer-events: none;
\`;
document.body.appendChild(selectionBox);

document.addEventListener('mousedown', (e) => {
  if (e.shiftKey) {
    isDragging = true;
    startCoords = { x: e.clientX, y: e.clientY };
    selectionBox.style.display = 'block';
  }
});

document.addEventListener('mousemove', (e) => {
  if (!isDragging) return;
  
  const x = Math.min(startCoords.x, e.clientX);
  const y = Math.min(startCoords.y, e.clientY);
  const width = Math.abs(e.clientX - startCoords.x);
  const height = Math.abs(e.clientY - startCoords.y);
  
  selectionBox.style.left = x + 'px';
  selectionBox.style.top = y + 'px';
  selectionBox.style.width = width + 'px';
  selectionBox.style.height = height + 'px';
});

document.addEventListener('mouseup', (e) => {
  if (!isDragging) return;
  isDragging = false;
  selectionBox.style.display = 'none';
  
  const box = {
    x1: Math.min(startCoords.x, e.clientX),
    y1: Math.min(startCoords.y, e.clientY),
    x2: Math.max(startCoords.x, e.clientX),
    y2: Math.max(startCoords.y, e.clientY)
  };
  
  // Find nodes in selection box
  const { nodes } = Graph.graphData();
  selectedNodes.clear();
  
  nodes.forEach(node => {
    const screenCoords = Graph.graph2ScreenCoords(node.x, node.y, node.z);
    if (screenCoords.x >= box.x1 && screenCoords.x <= box.x2 &&
        screenCoords.y >= box.y1 && screenCoords.y <= box.y2) {
      selectedNodes.add(node);
    }
  });
  
  Graph.nodeColor(n => selectedNodes.has(n) ? '#ff6b6b' : '#4ecdc4');
});`,
      react: `
// Multi-select with selection box (React)
const [selectedNodes, setSelectedNodes] = useState(new Set());
const [selectionBox, setSelectionBox] = useState(null);
const graphRef = useRef();

const handleMouseDown = useCallback((e) => {
  if (e.shiftKey) {
    setSelectionBox({ startX: e.clientX, startY: e.clientY, endX: e.clientX, endY: e.clientY });
  }
}, []);

const handleMouseMove = useCallback((e) => {
  if (selectionBox) {
    setSelectionBox(prev => ({ ...prev, endX: e.clientX, endY: e.clientY }));
  }
}, [selectionBox]);

const handleMouseUp = useCallback(() => {
  if (!selectionBox || !graphRef.current) return;
  
  const box = {
    x1: Math.min(selectionBox.startX, selectionBox.endX),
    y1: Math.min(selectionBox.startY, selectionBox.endY),
    x2: Math.max(selectionBox.startX, selectionBox.endX),
    y2: Math.max(selectionBox.startY, selectionBox.endY)
  };
  
  const { nodes } = graphRef.current.graphData();
  const selected = new Set();
  
  nodes.forEach(node => {
    const coords = graphRef.current.graph2ScreenCoords(node.x, node.y, node.z);
    if (coords.x >= box.x1 && coords.x <= box.x2 && coords.y >= box.y1 && coords.y <= box.y2) {
      selected.add(node);
    }
  });
  
  setSelectedNodes(selected);
  setSelectionBox(null);
}, [selectionBox]);`
    }
  };

  let result = `// Generated interaction handlers (${framework})\n`;

  for (const interaction of interactions) {
    if (handlers[interaction]?.[framework]) {
      result += `\n// --- ${interaction} ---\n`;
      result += handlers[interaction][framework];
      result += '\n';
    }
  }

  return result;
}

function getPerformanceRecommendations(
  nodeCount: number,
  interactive: boolean,
  animated: boolean
): string {
  let tier: string;
  let recommendations: string[];

  if (nodeCount <= 500) {
    tier = 'small';
    recommendations = [
      'Default settings work well',
      'Can use full visual quality',
      'Enable all interactive features'
    ];
  } else if (nodeCount <= 2000) {
    tier = 'medium';
    recommendations = [
      'Reduce nodeResolution to 6 (from 8)',
      'Reduce linkResolution to 4 (from 6)',
      'Consider limiting directionalParticles'
    ];
  } else if (nodeCount <= 10000) {
    tier = 'large';
    recommendations = [
      'Use ngraph engine instead of d3',
      'Set warmupTicks: 100 for pre-computed layout',
      'Reduce nodeResolution to 4',
      'Use linkWidth: 0 (thin lines)',
      'Disable directionalParticles',
      'Consider disabling hover interactions'
    ];
  } else {
    tier = 'veryLarge';
    recommendations = [
      'Strongly recommend ngraph engine',
      'Consider 2D mode (numDimensions: 2)',
      'Disable all pointer interactions initially',
      'Use lowest visual quality settings',
      'Implement level-of-detail (show labels only when zoomed)',
      'Consider data aggregation or sampling'
    ];
  }

  const config = `
## Performance Recommendations for ${nodeCount} nodes

**Tier:** ${tier}
**Interactive:** ${interactive}
**Animated:** ${animated}

### Recommended Configuration

\`\`\`javascript
const Graph = new ForceGraph3D(container)
  ${nodeCount > 2000 ? ".forceEngine('ngraph')" : ".forceEngine('d3')"}
  ${nodeCount > 1000 ? `.nodeResolution(${nodeCount > 5000 ? 3 : 4})` : ''}
  ${nodeCount > 1000 ? `.linkResolution(${nodeCount > 5000 ? 2 : 3})` : ''}
  ${nodeCount > 2000 ? '.linkWidth(0)  // Thin lines for performance' : ''}
  ${nodeCount > 5000 ? '.linkDirectionalParticles(0)' : ''}
  ${nodeCount > 3000 ? '.warmupTicks(100)' : ''}
  ${nodeCount > 5000 ? '.cooldownTicks(50)' : ''}
  ${!interactive && nodeCount > 1000 ? '.enablePointerInteraction(false)' : ''}
  ${!animated ? '.cooldownTime(0)  // Static layout' : ''}
  ${nodeCount > 10000 ? ".numDimensions(2)  // 2D for very large graphs" : ''}
\`\`\`

### Key Recommendations

${recommendations.map(r => `- ${r}`).join('\n')}

### Additional Tips

${nodeCount > 5000 ? `
- Consider progressive loading: render core nodes first, then expand
- Implement semantic zooming: show more detail when zoomed in
- Use WebWorker for layout computation
- Consider clustering: show groups as single nodes initially
` : ''}
${!interactive ? `
- Since interaction is disabled, you can use pauseAnimation() after layout settles
- Consider rendering to a static image for embedding
` : ''}
`;

  return config;
}

// =============================================================================
// SERVER SETUP
// =============================================================================

// List tools
server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: TOOLS,
}));

// Handle tool calls
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;
  
  try {
    const result = await handleToolCall(name, args || {});
    return {
      content: [{ type: "text", text: result }],
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return {
      content: [{ type: "text", text: `Error: ${message}` }],
      isError: true,
    };
  }
});

// List resources (documentation)
server.setRequestHandler(ListResourcesRequestSchema, async () => ({
  resources: [
    {
      uri: "3d-force-graph://docs/concepts",
      name: "Force-Directed Graph Concepts",
      description: "Theoretical foundation of force-directed graph drawing",
      mimeType: "text/markdown",
    },
    {
      uri: "3d-force-graph://docs/api",
      name: "API Reference",
      description: "Complete API reference for 3d-force-graph",
      mimeType: "application/json",
    },
    {
      uri: "3d-force-graph://docs/patterns",
      name: "Domain Patterns",
      description: "Best practices for blockchain, network, and general visualizations",
      mimeType: "application/json",
    },
  ],
}));

// Read resources
server.setRequestHandler(ReadResourceRequestSchema, async (request) => {
  const { uri } = request.params;

  switch (uri) {
    case "3d-force-graph://docs/concepts":
      return {
        contents: [{ uri, mimeType: "text/markdown", text: CONCEPTUAL_FOUNDATION }],
      };
    case "3d-force-graph://docs/api":
      return {
        contents: [{ uri, mimeType: "application/json", text: JSON.stringify(API_QUICK_REFERENCE, null, 2) }],
      };
    case "3d-force-graph://docs/patterns":
      return {
        contents: [{ uri, mimeType: "application/json", text: JSON.stringify(DOMAIN_PATTERNS, null, 2) }],
      };
    default:
      throw new Error(`Unknown resource: ${uri}`);
  }
});

// Start server
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("3D Force Graph MCP server running on stdio");
}

main().catch(console.error);
