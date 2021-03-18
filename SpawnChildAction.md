<sup>Extends [[SpawnAction]]</sup>

`SpawnChildAction` is a special extension of [[SpawnAction]] that additionally attaches the spawned entity as a child of the spawning entity via [[TransformComponent]]s.

## Configuration

The following parameters can be used to configure the action's behavior:

| Key | Type | Description |
|:----|:-----|:------------|
| type\* | string | The type of the spawned entity |
| tag\* | string | An optional tag for the spawned entity |
| centered\* | boolean | Causes the spawned entity to have its center aligned with the center of the spawning entity. By default, the entity will be aligned by its lower left corner. Any specified `offset` will be applied from this initial position. Defaults to `false`. |
| offset\* | object | An optional offset to be applied to the spawned entity's position in addition to its starting alignment. The offset can be specified either in terms of absolute coordinate space, or relative to the spawning entity's orientation, but the two cannot be mixed. |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;x\* | float | The offset of the spawned entity along the x axis of absolute coordinate space |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;y\* | float | The offset of the spawned entity along the y axis of absolute coordinate space |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;lateral\* | float | The lateral offset of the spawned entity relative to the spawning entity's orientation. Positive values move to the spawning entity's right, negative values to the left. Ignored if either `x` or `y` are defined. |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;forward\* | float | The forward offset of the spawned entity relative to the spawning entity's orientation. Positive values move towards the front of the spawning entity, negative values towards the back. Ignored if either `x` or `y` are defined. |

<sup>\* from [[SpawnAction]]</sup>  

**Examples:**

```json
"eventName": {
  "action": "SpawnChildAction",
  "type": "barrier",
  "tag": "playerShield",
  "centered": true,
  "offset": {
    "x": 2,
    "y": -1
  }
}
```
```json
"eventName": {
  "action": "SpawnChildAction",
  "type": "barrier",
  "tag": "playerShield",
  "centered": false,
  "offset": {
    "lateral": -1,
    "forward": 6
  }
}
```
