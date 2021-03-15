const fs = require('fs');

const actionDirectory = __dirname + '/action_schemas';
const componentDirectory = __dirname + '/component_schemas';
const actionConfigurationPreface = 'The following parameters can be used to configure the action\'s behavior:';
const componentConfigurationPreface = 'When used inside the `components` block, the initial state of the component can be configured with the following parameters:';

generateDocs(componentDirectory, true);
generateDocs(actionDirectory, false);

function generateDocs(directory, component) {
  const schemas = fs.readdirSync(directory);
  for (const schemaFile of schemas) {
    const schema = JSON.parse(fs.readFileSync(`${directory}/${schemaFile}`));
    const markdown = generateMarkdownForSchema(schema, component);
    fs.writeFileSync(`${__dirname}/${schema.name}.md`, markdown);
  }
}

function generateMarkdownForSchema(schema, component) {
  let md = schema.description;
  md += '\n\n## Configuration\n\n'

  if (schema.parameters.length == 0) {
    md += 'This component doesn\'t accept any configuration parameters\n';
  } else {
    md +=
`${component ? componentConfigurationPreface : actionConfigurationPreface}

| Key | Type | Description |
|:----|:-----|:------------|
`;

    for (const param of schema.parameters) {
      md += `| ${param.name} | ${param.type} | ${param.description} |\n`;
    }

    md +=`\n**Example${schema.examples.length > 1 ? 's' : ''}:**\n\n`;

    for (const example of schema.examples) {
      const exampleString = JSON.stringify(example, null, 2);
      md += '```json\n';
      md += component ? `"${schema.name}": ${exampleString}` : exampleString;
      md += '\n```\n';
    }
  }

  if (schema.properties) {
    md += '\n## Properties\n';

    if (schema.properties.length == 0) {
      md += '\nThis component has no exposed properties';
    } else {
      md +=
`
The following properties are readable by property accessors (eg render state and persistence definitions):

| Key | Type | Description |
|:----|:-----|:------------|
`;
  
      for (const prop of schema.properties) {
        md += `| ${prop.name} | ${prop.type} | ${prop.description} |\n`;
      }
    }
  }

  return md;
}