<sup>Extends [[StatefulComponent]]</sup>

`SelfDestructComponent` is a simple extension of [[StatefulComponent]] to represent a timed lifecycle for an entity. Once the `"active"` state completes, the entity's [[HealthComponent]] will have its `hp` set to `0`, if present, otherwise the entity will be destroyed. This is useful when chained with [[HealthComponent]] and [[DeathComponent]] to give an entity a finite lifespan while maintaining a separate death state.

## Configuration

When used inside the `components` block, the initial state of the component can be configured with the following parameters:

| Key | Type | Description |
|:----|:-----|:------------|
| duration\* | int | The duration, in milliseconds, of the `"active"` state for this component. Defaults to `-1`, which is treated as infinite duration. |
| enterStates\* | (string\|object)[] | An array of states that will be passed through when going from the `"inactive"` state to the `"active"` state. Each state can be defined as either an object with a single key value pair corresponding the state's name and duration, or as a string representing the state name. States defined as a string will have an infinite duration. The array values can be heterogenous. |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[stateName]\* | int | The key represents the name of this state and the value is the duration, in milliseconds. For infinite duration, use a value of `-1` |
| exitStates\* | (string\|object)[] | An array of states that will be passed through when going from the `"active"` state to the `"inactive"` state. Each state can be defined as either an object with a single key value pair corresponding the state's name and duration, or as a string representing the state name. States defined as a string will have an infinite duration. The array values can be heterogenous. |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[stateName]\* | int | The key represents the name of this state and the value is the duration, in milliseconds. For infinite duration, use a value of `-1` |
| initialState\* | string | The state the component will start in. Must be one of `"inactive"`, `"active"`, or any of the custom states provided via `enterStates` or `exitStates`. By default, the component will start in the `"inactive"` state. Setting a different initial state will not cause events to fire for entering that state. |
| isActive\* | boolean | Equivalent to passing `"active"` to `initialState`. Defaults to `false`. |

<sup>\* from [[StatefulComponent]]</sup>  

**Examples:**

```json
"SelfDestructComponent": {
  "duration": 1000,
  "initialState": "countdown",
  "enterStates": [
    {
      "countdown": 500
    }
  ],
  "exitStates": [
    {
      "fade": 1000
    }
  ]
}
```
```json
"SelfDestructComponent": {
  "duration": 700,
  "isActive": true
}
```

## Properties

The following properties are readable by property accessors (eg render state and persistence definitions):

| Key | Type | Description |
|:----|:-----|:------------|
| isActive\* | boolean | Whether or not the current state is `"active"` |
| isInactive\* | boolean | Whether or not the current state is `"inactive"` |
| state\* | string | The name of the current state |
| progress\* | float | The percentage, from `0` to `1`, of how much time has elapsed for the current state relative to its duration (elapsedTime / duration). If the current state has an infinite duration, this value is always `0`. |

<sup>\* from [[StatefulComponent]]</sup>  
