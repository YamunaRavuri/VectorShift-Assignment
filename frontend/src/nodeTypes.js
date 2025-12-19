import InputNode from './nodes/inputNode';
import OutputNode from './nodes/outputNode';
import LLMNode from './nodes/llmNode';
import TextNode from './nodes/textNode';
import TransformNode from './nodes/TransformNode';

export const nodeTypes = {
  input: InputNode,
  output: OutputNode,
  llm: LLMNode,
  text: TextNode,
  transform: TransformNode,
};
