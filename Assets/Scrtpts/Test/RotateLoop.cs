using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class RotateLoop : MonoBehaviour
{
    public float rotationSpeed = 1f;
    private float currentAngle = 0;
    private Quaternion startRotation;
    private Quaternion endRotation;
    // Start is called before the first frame update
    void Start()
    {
        
    }

    // Update is called once per frame
    void Update()
    {
        currentAngle += rotationSpeed * Time.deltaTime;
        if(currentAngle >= 360f)
        {
            currentAngle = 0;
        }
        startRotation = transform.rotation;
        endRotation = Quaternion.Euler(0, currentAngle, 0);
        transform.rotation = Quaternion.Slerp(startRotation, endRotation, Time.deltaTime * rotationSpeed);
    }
}
