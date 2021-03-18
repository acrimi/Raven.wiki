`SpawnComponent` spawns one or more entities at a fixed interval. The spawned entity will be aligned by its bottom left corner to the spawner and inherit the spawner's orientation.

## Configuration

When used inside the `components` block, the initial state of the component can be configured with the following parameters:

| Key | Type | Description |
|:----|:-----|:------------|
| maxSimultaneousSpawnCount | int | The maximum amount of entities that can be spawned at any one time, or `0` to allow infinite simultaneous entities. If the maximum is reached, no more entities will be spawned until one of the existing entities is destroyed, even if `spawnDelay` has passed. Defaults to `0`. |
| maxTotalSpawnCount | int | The maximum amount of entities that can be spawned, or `0` to allow infinite entities. If the maximum is reached, no more entities will be spawned unless the component is manually reset. Defaults to `0`. |
| spawnDelay | int | The delay, in milliseconds, between spawns. The delay also applies before the first entity is spawned. Defaults to `0`. |
| spawnType | string | The type of entity that will be spawned |
| spawnTag | string | An optional tag to add to entities that are spawned |
| spawnInitializationData | object | An optional configuration object that will be applied to each entity that is spawned. Supports all properties allowed in entity templates. Will be merged with any existing templates configured for the entity's type. |

**Example:**

```json
"SpawnComponent": {
  "maxSimultaneousSpawnCount": 1,
  "maxTotalSpawnCount": 10,
  "spawnDelay": 500,
  "spawnType": "minion",
  "spawnTag": "hiveSpawn",
  "initializationData": {
    "components": {
      "HitBoxComponent": {
        "isAttached": "true"
      }
    },
    "events": {
      "destroyed": {
        "action": "EventAction",
        "eventName": "minionKilled"
      }
    }
  }
}
```

## Properties

This component has no exposed properties