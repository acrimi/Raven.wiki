<sup>Extends [[StatefulComponent]], [[ChildLinkedComponent]]</sup>



## Configuration

When used inside the `components` block, the initial state of the component can be configured with the following parameters:

| Key | Type | Description |
|:----|:-----|:------------|
| mirrored | boolean | Whether or not the left/right paths should be mirrored around the entity's horizontal axis. This can help avoid creating redundant configurations for each direction. |
| duration\* | int | The duration, in milliseconds, of the `"active"` state for this component. Defaults to `-1`, which is treated as infinite duration. |

<sup>\* from [[StatefulComponent]]</sup>  

**Example:**


## Properties

The following properties are readable by property accessors (eg render state and persistence definitions):

| Key | Type | Description |
|:----|:-----|:------------|
| isActive\* | boolean | Whether or not the current state is `"active"` |
| isInactive\* | boolean | Whether or not the current state is `"inactive"` |
| state\* | string | The name of the current state |
| progress\* | float | The percentage, from `0` to `1`, of how much time has elapsed for the current state relative to its duration (elapsedTime / duration). If the current state has an infinite duration, this value is always `0`. |
| childId\*\* | int | The id of the child entity referenced by this component, or -1 if no entity is currently linked |
| hasChild\*\* | boolean | True if an entity is currently referenced by this component, false otherwise |

<sup>\* from [[StatefulComponent]]</sup>  
<sup>\*\* from [[ChildLinkedComponent]]</sup>  
