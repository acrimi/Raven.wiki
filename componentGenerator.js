const fs = require('fs');

const schemaDirectory = __dirname + '/component_schemas'
const schemas = fs.readdirSync(schemaDirectory);
for (const schemaFile of schemas) {
  const schema = JSON.parse(fs.readFileSync(`${schemaDirectory}/${schemaFile}`));
  const markdown = generateMarkdownForSchema(schema);
  fs.writeFileSync(`${__dirname}/${schema.name}.md`, markdown);
}

function generateMarkdownForSchema(schema) {
  let md = schema.description;
  md +=
`

## Configuration

When used inside the \`components\` block, the initial state of the component can be configured with the following parameters:

| Key | Type | Description |
|:----|:-----|:------------|
`;

  for (const param of schema.parameters) {
    md += `| ${param.name} | ${param.type} | ${param.description} |\n`;
  }

  md +=
`
**Examples:**

`
  for (const example of schema.examples) {
    md += '```json\n';
    md += `"${schema.name}": ${JSON.stringify(example, null, 2)}`;
    md += '\n```\n';
  }

  md +=
`
## Properties

The following properties are readable by property accessors (eg render state and persistence definitions):

| Key | Type | Description |
|:----|:-----|:------------|
`;

  for (const prop of schema.properties) {
    md += `| ${prop.name} | ${prop.type} | ${prop.description} |\n`;
  }

  return md;
}