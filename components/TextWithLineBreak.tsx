import React from 'react';

interface TextWithLineBreakProps {
  text: string;
}

const TextWithLineBreak: React.FunctionComponent<TextWithLineBreakProps> = (
  props
) => {
  const formatedText = props.text.split('\n').map((text, index) => (
    <React.Fragment key={index}>
      {text}
      <br />
    </React.Fragment>
  ));
  return <div>{formatedText}</div>;
};

export default TextWithLineBreak;
