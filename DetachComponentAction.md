<sup>Extends [[ComponentAction]]</sup>

`DetachComponentAction` is an implementation of [[ComponentAction]] that detaches one or more components from an entity and optionally resets them to their default configuration for that entity type. If any of the components are not currently attached to the entity, the action has no effect for that component.

## Configuration

The following parameters can be used to configure the action's behavior:

| Key | Type | Description |
|:----|:-----|:------------|
| reset | boolean | Optional flag to indicate if the components should be reset to their initial configuration before being detached. Defaults to `false`. |
| components\* | string[] | Array of all components to be processed by the action. Must be the full name of the component class. |
| component\* | string | The full name of single component class to be processed by the action. Ignored if `components` is defined. |

<sup>\* from [[ComponentAction]]</sup>  

**Examples:**

```json
"eventName": {
  "action": "DetachComponentAction",
  "components": [
    "PhysicsComponent",
    "CollisionComponent"
  ],
  "reset": true
}
```
```json
"eventName": {
  "action": "DetachComponentAction",
  "component": "PhysicsComponent",
  "reset": false
}
```
