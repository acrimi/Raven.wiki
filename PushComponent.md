<sup>Extends [[StatefulComponent]]</sup>

`PushComponent` represents a pushing action by an entity. When the entity is moving into a solid object for a sufficient amount of time, the component will activate and attempt to find an entity with a [[PushableComponent]] to target.

## Configuration

When used inside the `components` block, the initial state of the component can be configured with the following parameters:

| Key | Type | Description |
|:----|:-----|:------------|
| pushSpeed | float | The constant speed, in gl units per second, that the target entity will be pushed at while active. Defaults to `0`. |
| pushDelay | float | An optional delay, in seconds, before activating the component after moving into an object. Defaults to `0`. |
| strength | float | The maximum mass that the entity is capable of pushing, or `-1` if the entity should have unlimited strength. Defaults to `-1`. |
| duration\* | float | The duration, in seconds, of the `"active"` state for this component. Defaults to `-1`, which is treated as infinite duration. |
| enterStates\* | (string\|object)[] | An array of states that will be passed through when going from the `"inactive"` state to the `"active"` state. Each state can be defined as either an object with a single key value pair corresponding the state's name and duration, or as a string representing the state name. States defined as a string will have an infinite duration. The array values can be heterogenous. |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[stateName]\* | float | The key represents the name of this state and the value is the duration, in seconds. For infinite duration, use a value of `-1` |
| exitStates\* | (string\|object)[] | An array of states that will be passed through when going from the `"active"` state to the `"inactive"` state. Each state can be defined as either an object with a single key value pair corresponding the state's name and duration, or as a string representing the state name. States defined as a string will have an infinite duration. The array values can be heterogenous. |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[stateName]\* | float | The key represents the name of this state and the value is the duration, in seconds. For infinite duration, use a value of `-1` |
| initialState\* | string | The state the component will start in. Must be one of `"inactive"`, `"active"`, or any of the custom states provided via `enterStates` or `exitStates`. By default, the component will start in the `"inactive"` state. Setting a different initial state will not cause events to fire for entering that state. |
| isActive\* | boolean | Equivalent to passing `"active"` to `initialState`. Defaults to `false`. |

<sup>\* from [[StatefulComponent]]</sup>  

**Examples:**

```json
"PushComponent": {
  "pushSpeed": 30,
  "enterStates": [
    {
      "strain": 0.1
    }
  ],
  "exitStates": [
    {
      "release": 0.2
    }
  ]
}
```
```json
"PushComponent": {
  "pushSpeed": 30,
  "pushDelay": 0.05
}
```
```json
"PushComponent": {
  "pushSpeed": 30,
  "strength": 30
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
