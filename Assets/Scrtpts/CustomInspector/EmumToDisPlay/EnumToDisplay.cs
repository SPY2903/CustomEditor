using System.Collections;
using System.Collections.Generic;
using UnityEngine;
#if UNITY_EDITOR
using UnityEditor;
#endif
public class EnumToDisplay : MonoBehaviour
{
    [SerializeField] private Vehicle _vehicle;
    [SerializeField] private TankWeapon _tankWeapon;
    [SerializeField] private HelicopterWeapon _helicopterWeapon;
    [SerializeField] private BoatWeapon _boatWeapon;
    // Start is called before the first frame update
    void Start()
    {
        
    }

    // Update is called once per frame
    void Update()
    {
        
    }
}
public enum Vehicle
{
    Tank,
    Helicopter,
    Boat
}

public enum TankWeapon
{
    Bullet1,
    Bullet2
}
public enum HelicopterWeapon
{
    Bullet1,
    Bullet2
}
public enum BoatWeapon
{
    Bullet1,
    Bullet2
}
#if UNITY_EDITOR
[CustomEditor(typeof(EnumToDisplay))]
public class EnumtorDisplay_CustomInspector : Editor
{
    private SerializedProperty _vehicle;

    private void OnEnable()
    {
        _vehicle = serializedObject.FindProperty("_vehicle");
    }
    public override void OnInspectorGUI()
    {
        serializedObject.Update();
        EditorGUILayout.PropertyField(_vehicle);
        switch (_vehicle.enumValueIndex)
        {
            case (int)Vehicle.Tank:
                DisplayEnum("_tankWeapon");
                break;
            case (int)Vehicle.Helicopter:
                DisplayEnum("_helicopterWeapon");
                break;
            case (int)Vehicle.Boat:
                DisplayEnum("_boatWeapon");
                break;
        }
        serializedObject.ApplyModifiedProperties();
    }
    void DisplayEnum(string name)
    {
        SerializedProperty property = serializedObject.FindProperty(name);
        EditorGUILayout.PropertyField(property);
    }
}
#endif
