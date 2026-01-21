import "./styles.css";
import { fileSystemData } from "./data";
import { TreeNode } from "./types";
import { useState } from "react";

// TODO: Implement the FileNode component
const FileNode = ({ node }: { node: TreeNode }) => {
  return (
    <div style={{ marginLeft: "20px" }}>
      <div className="node-row">
        <span className="node-label">{node.name}</span>
      </div>
    </div>
  );
};



export default function App() {
  // Hint: You might need global state here for selection
  return (
    <div className="App">
      <h1>File Explorer</h1>
      <div className="file-explorer-container">
      </div>
    </div>
  );
}
