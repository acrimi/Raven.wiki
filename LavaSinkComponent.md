<sup>Extends [[TerrainDamageComponent]]</sup>

`LavaSinkComponent` is an extension of [[TerrainDamageComponent]] that represents a sinking in lava state for an entity. It is primarily intended to be used with a system configured with the `"lava"` terrain.

## Configuration

When used inside the `components` block, the initial state of the component can be configured with the following parameters:

| Key | Type | Description |
|:----|:-----|:------------|
| terrainThreshold\* | float | The percentage, from `0` to `1`, of the entity's surface area that the relevant terrain must occupy before the component activates. Defaults to `0.9`. |
| damage\* | int | The damage the entity will take once the `terrainThreshold` is met, or `-1` if the entity should be immediately destroyed. Defaults to `-1`. |

<sup>\* from [[TerrainDamageComponent]]</sup>  

**Example:**

```json
"LavaSinkComponent": {
  "terrainThreshold": 0.75,
  "damage": 3
}
```

## Properties

This component has no exposed properties