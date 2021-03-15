`HealthComponent` stores the entity's health points. When current `hp` value reaches zero, the entity's [[DeathComponent]] will be activated, if present, otherwise the entity will be destroyed.

## Configuration

When used inside the `components` block, the initial state of the component can be configured with the following parameters:

| Key | Type | Description |
|:----|:-----|:------------|
| maxHp | int | The maximum amount of hp this entity can have. Defaults to `1`. |
| initialHp | int | The entity's initial hp value, bounded by `maxHp`. Defaults to the value of `maxHp`. |

**Example:**

```json
"HealthComponent": {
  "maxHp": 150,
  "initialHp": 100
}
```

## Properties

This component has no exposed properties