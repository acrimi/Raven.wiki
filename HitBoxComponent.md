`HitBoxComponent` defines one more hitboxes that will be attached to an entity. Hitboxes deal damage to any entity that has a [[HurtBoxComponent]] with intersecting hurt boxes. The configuration can range from single static hitboxes to complex, orientation-aware, time-based sequences of multiple hitboxes.

## Configuration

When used inside the `components` block, the initial state of the component can be configured with the following parameters:

| Key | Type | Description |
|:----|:-----|:------------|
| knockback | float | An optional force to apply to entities that are hit by any boxes in this component. Defaults to `0`, but the DamageSystem can specify its own default knockback. |
| knockbackTimeFrame | int | The time, in milliseconds, that `knockback` will be applied to hit entities. The `knockback` force isn't applied through the PhysicsSystem, but is integrated immediately by the DamageSystem using this duration. Defaults to `17`. |
| boxes | object[] | An array of hitbox configurations that will be applied by this component. If only one hitbox is defined, this key can be omitted and the hitbox configuration can be defined as the top level object, including the `knockback` and `knockbackTimeFrame` keys. |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;damage | int | The amount of damage this hitbox inflicts on entities it hits |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;hitCode | int[]\|int | One or more hit codes that will be assigned to this hitbox |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;mirrored | boolean | Whether or not the left/right sequences should be mirrored around the entity's horizontal axis when the opposite direction is missing. This can help avoid creating redundant configurations for each direction. |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;sequence | object[] | A sequence of positions and sizes that this hitbox will cycle through while it's attached. If this hitbox has only one state, this key can be omitted and the configuration can be passed directly to the top level hitbox object. This will be the default sequence for any orientations without explicit configurations. |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;x | float | The left position of the hitbox at this step of the sequence, relative to the entity's left position |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;y | float | The bottom position of the hitbox at this step of the sequence, relative to the entity's bottom position |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;width | float | The width of the hitbox at this step of the sequence |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;height | float | The height of the hitbox at this step of the sequence |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;duration | int | The time, in milliseconds, that the hitbox will be in this position before moving to the next in the sequence. |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;left | object[]\|object | A sequence of positions and sizes that this hitbox will cycle through while it's attached and the entity is facing left. If the hitbox has only one state in this direction, the configuration can be passed directly and the array structure can be omitted. See `sequence` for the supported properties. |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;right | object[]\|object | A sequence of positions and sizes that this hitbox will cycle through while it's attached and the entity is facing right. If the hitbox has only one state in this direction, the configuration can be passed directly and the array structure can be omitted. See `sequence` for the supported properties. |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;down | object[]\|object | A sequence of positions and sizes that this hitbox will cycle through while it's attached and the entity is facing down. If the hitbox has only one state in this direction, the configuration can be passed directly and the array structure can be omitted. See `sequence` for the supported properties. |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;up | object[]\|object | A sequence of positions and sizes that this hitbox will cycle through while it's attached and the entity is facing up. If the hitbox has only one state in this direction, the configuration can be passed directly and the array structure can be omitted. See `sequence` for the supported properties. |

**Examples:**

```json
"HitBoxComponent": {
  "knockback": 100000,
  "knockbackTimeFactor": 20,
  "damage": 2,
  "hitCode": 1,
  "x": 0,
  "y": 0,
  "width": 16,
  "height": 16
}
```
```json
"HitBoxComponent": {
  "knockback": 100000,
  "knockbackTimeFactor": 20,
  "sequence": [
    {
      "damage": 2,
      "hitCode": 1,
      "x": 0,
      "y": 0,
      "width": 16,
      "height": 16,
      "duration": 200
    },
    {
      "damage": 1,
      "hitCode": 1,
      "x": -8,
      "y": -8,
      "width": 32,
      "height": 32,
      "duration": 200
    }
  ]
}
```
```json
"HitBoxComponent": {
  "knockback": 100000,
  "knockbackTimeFactor": 20,
  "mirrored": true,
  "left": [
    {
      "damage": 2,
      "hitCode": 1,
      "x": 0,
      "y": 0,
      "width": 16,
      "height": 16,
      "duration": 200
    },
    {
      "damage": 1,
      "hitCode": 1,
      "x": -8,
      "y": -8,
      "width": 32,
      "height": 32,
      "duration": 200
    }
  ],
  "up": {
    "damage": 2,
    "hitCode": 1,
    "x": 0,
    "y": 0,
    "width": 16,
    "height": 16
  },
  "down": {
    "damage": 2,
    "hitCode": 1,
    "x": 0,
    "y": 0,
    "width": 16,
    "height": 16
  }
}
```
```json
"HitBoxComponent": {
  "knockback": 100000,
  "knockbackTimeFactor": 20,
  "boxes": [
    {
      "damage": 2,
      "hitCode": 1,
      "x": 0,
      "y": 0,
      "width": 16,
      "height": 16,
      "duration": 200
    },
    {
      "mirrored": true,
      "sequence": [
        {
          "damage": 2,
          "hitCode": 1,
          "x": 0,
          "y": 0,
          "width": 16,
          "height": 16,
          "duration": 200
        },
        {
          "damage": 1,
          "hitCode": 1,
          "x": -8,
          "y": -8,
          "width": 32,
          "height": 32,
          "duration": 200
        }
      ],
      "left": [
        {
          "damage": 2,
          "hitCode": 1,
          "x": 0,
          "y": 0,
          "width": 16,
          "height": 16,
          "duration": 200
        },
        {
          "damage": 1,
          "hitCode": 1,
          "x": -8,
          "y": -8,
          "width": 32,
          "height": 32,
          "duration": 200
        }
      ],
      "up": {
        "damage": 2,
        "hitCode": 1,
        "x": 0,
        "y": 0,
        "width": 16,
        "height": 16
      }
    }
  ]
}
```
```json
"HitBoxComponent": {
  "knockback": 100000,
  "knockbackTimeFactor": 20,
  "boxes": [
    {
      "damage": 2,
      "hitCode": 1,
      "x": 0,
      "y": 0,
      "width": 16,
      "height": 16,
      "duration": 200
    },
    {
      "damage": 1,
      "hitCode": 1,
      "x": -8,
      "y": -8,
      "width": 32,
      "height": 32,
      "duration": 200
    }
  ]
}
```

## Properties

This component has no exposed properties