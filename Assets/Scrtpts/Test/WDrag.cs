using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class WDrag : MonoBehaviour
{
    [SerializeField] private GameObject root;
    //[SerializeField] private int maxAngle;
    //public float rotationSpeed = 100f;
    public float rotationSpeed = 5f; // Tốc độ quay của camera

    private bool isDragging = false; // Trạng thái giữ chuột trái
    private Vector3 lastMousePosition; // Vị trí chuột lần cuối

    void Update()
    {
        // Kiểm tra nếu chuột trái được nhấn
        if (Input.GetMouseButtonDown(0))
        {
            isDragging = true;
            lastMousePosition = Input.mousePosition; // Lưu vị trí chuột ban đầu
        }

        // Khi chuột trái được thả ra
        if (Input.GetMouseButtonUp(0))
        {
            isDragging = false;
        }

        // Xử lý khi đang giữ chuột trái
        if (isDragging)
        {
            Vector3 deltaMousePosition = Input.mousePosition - lastMousePosition;

            // Tính góc quay
            float rotationX = deltaMousePosition.y * rotationSpeed * Time.deltaTime; // Trục X
            float rotationY = deltaMousePosition.x * rotationSpeed * Time.deltaTime; // Trục Y

            // Lấy góc xoay hiện tại và chỉ thay đổi X và Y
            Vector3 currentRotation = root.transform.eulerAngles;
            currentRotation.x -= rotationX; // Giảm vì xoay ngược trục
            currentRotation.y += rotationY; // Tăng vì xoay theo trục Y
            currentRotation.z = 0; // Khóa trục Z

            // Gán lại góc xoay
            root.transform.eulerAngles = currentRotation;

            // Cập nhật vị trí chuột
            lastMousePosition = Input.mousePosition;
        }
    }
}
