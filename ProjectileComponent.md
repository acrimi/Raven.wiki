`ProjectileComponent` spawns one or more entities at a fixed rate. Unlike [[SpawnComponent]], `ProjectileComponent` supports a configurable alignment for each spawned entity relative to the spawning entity and applies an optional velocity in the direction of the spawning entity's orientation.

## Configuration

When used inside the `components` block, the initial state of the component can be configured with the following parameters:

| Key | Type | Description |
|:----|:-----|:------------|
| type | string | The type of entity to spawn |
| defaultVelocity | float | The velocity, in gl units per second, that will be applied to each spawned entity according to the orientation of the spawning entity |
| firingRate | float | The time, in seconds, to wait before spawning an entity. This applies to the time before spawning the first entity. |
| limit | int | The total number of entities that will be spawned, or `0` to allow infinite entities. If the limit is reached, no more entities will be spawned unless the component is manually reset. Defaults to `0`. |
| alignment | string | The case-insensitive name of the alignment that should be used to position the spawned entities relative to the parent entity. See [EntityAlignment](todo) for all values. Defaults to `"center"`. |
| offset | object | An object containing the offset that should be applied to the spawned entities relative to their initial alignment. Individual offsets can be configured for each entity orientation. |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;x | float | The default x offset that will be used for any orientation that doesn't have a custom offset specified |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;y | float | The default y offset that will be used for any orientation that doesn't have a custom offset specified |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;mirrored | boolean | Whether or not the left/right offsets should be mirrored around the entity's horizontal axis when the opposite direction is missing. This can help avoid creating redundant configurations for each direction. |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[orientation] | object | An object containing the offsets that should be applied to spawned entities for the orientation named by this key. The key should correspond to the lowercased name of an EntityOrientation (eg `"right"`, `"up"`, etc). |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;x | float | The x offset that will be applied for this orientation |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;y | float | The y offset that will be applied for this orientation |
| initializationData | object | An optional configuration object that will be applied to each entity that is spawned. Supports all properties allowed in entity templates. Will be merged with any existing templates configured for the entity's type. |

**Example:**

```json
"ProjectileComponent": {
  "type": "bullet",
  "defaultVelocity": "400",
  "limit": 10,
  "firingRate": 1.5,
  "alignment": "edge",
  "offset": {
    "x": -1,
    "y": -2,
    "mirrored": true,
    "up": {
      "x": -1,
      "y": 2
    },
    "right": {
      "x": 2,
      "y": -1
    }
  },
  "initializationData": {
    "components": {
      "HitBoxComponent": {
        "isAttached": "true"
      }
    },
    "events": {
      "destroyed": {
        "action": "EventAction",
        "eventName": "shotFired"
      }
    }
  }
}
```

## Properties

This component has no exposed properties