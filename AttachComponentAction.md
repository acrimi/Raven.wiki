This action attaches one or more components to the entity and optionally resets it to its default configuration for that entity type. If any of the components are not currently detached from the entity, the action has no effect for that component.

## Configuration

The following parameters can be used to configure the action's behavior:

| Key | Type | Description |
|:----|:-----|:------------|
| components | string[] | Array of all components to be attached. Must be the full name of the component class. |
| component | string | Name of single component to be attached. Ignored if `components` is defined. |
| reset | boolean | Optional flag to indicate if the components should be reset to their initial configuration after being attached. Defaults to `false`. |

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
