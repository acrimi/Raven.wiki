<sup>Extends [[ComponentAction]]</sup>

`AttachComponentAction` is an implementation of [[ComponentAction]] that attaches one or more components to the entity and optionally resets them to their default configuration for that entity type. If any of the components are not currently detached from the entity, the action has no effect for that component.

## Configuration

The following parameters can be used to configure the action's behavior:

| Key | Type | Description |
|:----|:-----|:------------|
| reset | boolean | Optional flag to indicate if the components should be reset to their initial configuration after being attached. Defaults to `false`. |
| components\* | string[] | Array of all components to be processed by the action. Must be the full name of the component class. |
| component\* | string | The full name of single component class to be processed by the action. Ignored if `components` is defined. |

<sup>\* from [[ComponentAction]]</sup>  

**Examples:**

```json
"eventName": {
  "action": "AttachComponentAction",
  "components": [
    "PhysicsComponent",
    "CollisionComponent"
  ],
  "reset": true
}
```
```json
"eventName": {
  "action": "AttachComponentAction",
  "component": "PhysicsComponent",
  "reset": false
}
```
