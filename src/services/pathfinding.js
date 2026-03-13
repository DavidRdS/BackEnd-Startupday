import Node from "../models/Node.js";
import Edge from "../models/Edge.js";

export async function findPath(startId, endId) {
  const nodes = await Node.find();
const edges = await Edge.find();
  const graph = {};

  nodes.forEach(node => {
    graph[node._id] = [];
  });

  edges.forEach(edge => {
    graph[edge.from].push({ node: edge.to, cost: edge.distance });
    graph[edge.to].push({ node: edge.from, cost: edge.distance });
  });

  const visited = new Set();
  const queue = [[startId]];

  while (queue.length) {
    const path = queue.shift();
    const node = path[path.length - 1];

    if (node == endId) return path;

    if (!visited.has(node)) {
      visited.add(node);
      const neighbors = graph[node];

      for (let neighbor of neighbors) {
        const newPath = [...path, neighbor.node];
        queue.push(newPath);
      }
    }
  }

  return null;
}