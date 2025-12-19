import BaseNode from "./BaseNode";

export default function MathNode() {
  return (
    <BaseNode
      title="Math"
      inputs={["target"]}
      outputs={["source"]}
    >
      Math Operation
    </BaseNode>
  );
}
