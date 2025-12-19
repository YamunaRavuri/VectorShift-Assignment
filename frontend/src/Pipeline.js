import React, { useState } from 'react';
import InputNode from './nodes/inputNode';
import TextNode from './nodes/textNode';
import OutputNode from './nodes/outputNode';

export default function Pipeline() {
  // Multiple inputs for dynamic substitution
  const [inputs, setInputs] = useState({
    name: 'hello',
    city: 'Vijayawada',
  });

  const [resolvedText, setResolvedText] = useState('');

  const handleInputChange = (key) => ({ value }) => {
    setInputs((prev) => ({ ...prev, [key]: value }));
  };

  const handleTextChange = ({ resolved }) => {
    setResolvedText(resolved);
  };

  return (
    <div style={{ padding: 20 }}>
      {/* Input for name */}
      <InputNode
        data={{ value: inputs.name, onChange: handleInputChange('name') }}
      />

      {/* Input for city */}
      <InputNode
        data={{ value: inputs.city, onChange: handleInputChange('city') }}
      />

      {/* Text template with multiple variables */}
      <TextNode
        data={{
          text: 'Hi {{name}}, welcome to {{city}}!',
          inputs: {
            'var:name': inputs.name,
            'var:city': inputs.city,
          },
          onChange: handleTextChange,
        }}
      />

      {/* Output updates instantly */}
      <OutputNode data={{ inputs: { text: resolvedText } }} />
    </div>
  );
}
