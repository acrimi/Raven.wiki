const fs = require('fs');

const actionDirectory = __dirname + '/action_schemas';
const componentDirectory = __dirname + '/component_schemas';
const actionConfigurationPreface = 'The following parameters can be used to configure the action\'s behavior:';
const componentConfigurationPreface = 'When used inside the `components` block, the initial state of the component can be configured with the following parameters:';
const indentationPrefix = '&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;';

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
  let md = '';

  const parentSchemas = {};
  let hasParentParams = false;
  let hasParentProps = false;
  if (schema.parents) {
    for (const parent of schema.parents) {
      const path = (component ? componentDirectory : actionDirectory) + '/' + (parent.schemaFile || parent.name + '.json');
      const parentSchema = JSON.parse(fs.readFileSync(path));
      parentSchemas[parent.name] = parentSchema;
      hasParentParams = hasParentParams || parentSchema.parameters.length > 0;;
      hasParentProps = hasParentProps || parentSchema.properties && parentSchema.properties.length > 0;
    }

    if (schema.parents.length > 0) {
      md += `<sup>Extends ${schema.parents.map(s => `[[${s.name}]]`).join(', ')}</sup>\n\n`;
    }
  }

  md += schema.description;
  md += '\n\n## Configuration\n\n'

  if (schema.parameters.length == 0 && !hasParentParams) {
    md += 'This component doesn\'t accept any configuration parameters\n';
  } else {
    md +=
`${component ? componentConfigurationPreface : actionConfigurationPreface}

| Key | Type | Description |
|:----|:-----|:------------|
`;

    for (const param of schema.parameters) {
      md += generateTableEntry(param);
    }

    if (hasParentParams) {
      md += generatedInheritedTableItems(schema.parents, parentSchemas, 'parameters', 'parameterOverrides');
    }

    md +=`\n**Example${schema.examples.length > 1 ? 's' : ''}:**\n\n`;

    for (const example of schema.examples) {
      const exampleString = JSON.stringify(example, null, 2);
      md += '```json\n';
      md += `"${component ? schema.name : 'eventName'}": ${exampleString}`;
      md += '\n```\n';
    }
  }

  if (schema.properties || hasParentProps) {
    md += '\n## Properties\n';

    if (schema.properties.length == 0 && !hasParentProps) {
      md += '\nThis component has no exposed properties';
    } else {
      md +=
`
The following properties are readable by property accessors (eg render state and persistence definitions):

| Key | Type | Description |
|:----|:-----|:------------|
`;
  
      for (const prop of schema.properties) {
        md += generateTableEntry(prop);
      }

      if (hasParentProps) {
        md += generatedInheritedTableItems(schema.parents, parentSchemas, 'properties', 'propertyOverrides');
      }
    }
  }

  return md;
}

function generateTableEntry(item, indentation, marker, overrides) {
  indentation = indentation || '';
  marker = marker || '';
  const override = overrides && overrides[item.name] || {};
  if (override.removed) {
    return '';
  }
  let md = `| ${indentation}${item.name}${marker} | ${item.type} | ${override.description || item.description} |\n`;
  if (item.type.includes('object') && item.fields) {
    for (const field of item.fields) {
      md += generateTableEntry(field, indentation + indentationPrefix, marker, override.fields);
    }
  }
  return md;
}

function generatedInheritedTableItems(parents, parentSchemas, entriesKey, overridesKey) {
  let md = '';
  let marker = '\\*';
  let footnotes = '';
  for (const parent of parents) {
    const parentSchema = parentSchemas[parent.name];
    const overrides = parent[overridesKey] || {};
    let hasEntry = false;
    for (const entry of parentSchema[entriesKey]) {
      const rows = generateTableEntry(entry, '', marker, overrides)
      md += rows
      hasEntry = hasEntry || rows.length > 0;
    }

    if (hasEntry) {
      footnotes += `<sup>${marker} from [[${parent.name}]]</sup>  \n`;
    }
    
    marker += '\\*';
  }

  if (footnotes.length) {
    md += '\n' + footnotes;
  }

  return md;
}