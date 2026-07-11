using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class InfinityRotate : MonoBehaviour
{
    [SerializeField] private float _angle;
    // Start is called before the first frame update
    void Start()
    {
        
    }

    // Update is called once per frame
    void Update()
    {
        // Lấy giá trị xoay hiện tại của đối tượng
        Vector3 currentRotation = transform.rotation.eulerAngles;

        // Xoay đối tượng chỉ quanh trục Y
        float newYRotation = currentRotation.y + _angle * Time.deltaTime;

        // Tạo quaternion mới chỉ thay đổi góc Y
        transform.rotation = Quaternion.Euler(currentRotation.x, newYRotation, currentRotation.z);
    }
}
