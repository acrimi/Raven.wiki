`SinkComponent` is an extension of [[StatefulComponent]] that represents a sinking state for an entity. It works in conjunction with [[TerrainAwareComponent]] by checking the percentage of the entity's surface area that overlaps with the `"water"` terrain. If this percentage reaches a certain threshold, the component activates, destroying the entity once its active state completes.

## Configuration

When used inside the `components` block, the initial state of the component can be configured with the following parameters:

| Key | Type | Description |
|:----|:-----|:------------|
| terrainThreshold | float | The percentage, from `0` to `1`, of the entity's surface area that the `"water"` terrain must occupy before the component activates. Defaults to `0.9`. |

**Example:**

```json
"SinkComponent": {
  "terrainThreshold": 0.75
}
```

## Properties

This component has no exposed properties