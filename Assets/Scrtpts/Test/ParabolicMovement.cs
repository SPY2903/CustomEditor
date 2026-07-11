//using UnityEngine;

//public class ParabolicMovement : MonoBehaviour
//{
//    public float a = -1f;      // Hệ số a
//    public float b = 2f;       // Hệ số b
//    public float speed = 5f;   // Tốc độ di chuyển trên trục x
//    public float startX = -5f; // Vị trí bắt đầu trên trục x
//    public float endX = 5f;    // Vị trí kết thúc trên trục x
//    public int resolution = 50; // Số lượng điểm vẽ trên đường parabol

//    private float timeElapsed;

//    void Update()
//    {
//        // Tăng thời gian
//        timeElapsed += Time.deltaTime * speed;

//        // Tính toán vị trí mới
//        float x = Mathf.Lerp(startX, endX, timeElapsed / (endX - startX));
//        float y = a * Mathf.Pow(x, 2) + b * x;

//        // Cập nhật vị trí của object
//        transform.position = new Vector3(x, y, transform.position.z);

//        // Kiểm tra nếu đã hoàn thành hành trình
//        if (timeElapsed >= (endX - startX))
//        {
//            timeElapsed = 0; // Hoặc dừng lại nếu muốn
//        }
//    }

//    // Vẽ đường parabol bằng Gizmos
//    private void OnDrawGizmos()
//    {
//        Gizmos.color = Color.red;

//        // Tính toán và vẽ đường parabol
//        Vector3 prevPoint = Vector3.zero;

//        for (int i = 0; i <= resolution; i++)
//        {
//            // Tính x tại điểm i
//            float t = (float)i / resolution; // Tỷ lệ từ 0 đến 1
//            float x = Mathf.Lerp(startX, endX, t);
//            float y = a * Mathf.Pow(x, 2) + b * x;

//            // Tọa độ điểm hiện tại
//            Vector3 currentPoint = new Vector3(x, y, transform.position.z);

//            // Vẽ đường thẳng từ điểm trước đó tới điểm hiện tại
//            if (i > 0)
//            {
//                Gizmos.DrawLine(prevPoint, currentPoint);
//            }

//            // Cập nhật điểm trước đó
//            prevPoint = currentPoint;
//        }
//    }
//}
//using UnityEngine;

//public class CustomParabolicMovement : MonoBehaviour
//{
//    public Transform startPoint; // Điểm đầu
//    public Transform endPoint;   // Điểm cuối
//    public float height = 5f;    // Độ cao tối đa của đường cong
//    public float speed = 1f;     // Tốc độ di chuyển

//    private float timeElapsed = 0f;

//    void Update()
//    {
//        // Tăng thời gian theo tốc độ
//        timeElapsed += Time.deltaTime * speed;

//        // Tỷ lệ (t) từ 0 đến 1
//        float t = Mathf.Clamp01(timeElapsed);

//        // Tính vị trí theo trục x và z (lerp giữa startPoint và endPoint)
//        Vector3 currentPosition = Vector3.Lerp(startPoint.position, endPoint.position, t);

//        // Tính chiều cao (y) theo parabol ngược
//        float parabolicHeight = 4 * height * t * (1 - t); // Công thức parabol y = -4ht^2 + 4ht

//        // Cập nhật vị trí object
//        currentPosition.y += parabolicHeight;
//        transform.position = currentPosition;

//        // Reset hoặc dừng khi hoàn tất
//        if (t >= 1f)
//        {
//            timeElapsed = 0f; // Hoặc dừng lại nếu không muốn lặp lại
//        }
//    }

//    // Vẽ đường cong bằng Gizmos trong Scene view
//    private void OnDrawGizmos()
//    {
//        if (startPoint == null || endPoint == null)
//            return;

//        Gizmos.color = Color.green;

//        int resolution = 50; // Số điểm vẽ đường cong
//        for (int i = 0; i < resolution; i++)
//        {
//            float t1 = (float)i / resolution;
//            float t2 = (float)(i + 1) / resolution;

//            // Tính các điểm trên đường cong
//            Vector3 point1 = Vector3.Lerp(startPoint.position, endPoint.position, t1);
//            Vector3 point2 = Vector3.Lerp(startPoint.position, endPoint.position, t2);

//            point1.y += 4 * height * t1 * (1 - t1);
//            point2.y += 4 * height * t2 * (1 - t2);

//            // Vẽ đoạn thẳng giữa hai điểm
//            Gizmos.DrawLine(point1, point2);
//        }
//    }
//}
using UnityEngine;

public class CustomParabolicMovement : MonoBehaviour
{
    public Transform startPoint; // Điểm đầu
    public Transform endPoint;   // Điểm cuối
    public float height = 5f;    // Độ cao tối đa
    public float speed = 1f;     // Tốc độ di chuyển
    public float targetRotateAngle = 90f; // Góc quay khi đạt đỉnh

    private float timeElapsed = 0f;

    void Update()
    {
        // Tăng thời gian theo tốc độ
        timeElapsed += Time.deltaTime * speed;

        // Tỷ lệ (t) từ 0 đến 1
        float t = Mathf.Clamp01(timeElapsed);

        // Tính vị trí theo trục x và z (lerp giữa startPoint và endPoint)
        Vector3 currentPosition = Vector3.Lerp(startPoint.position, endPoint.position, t);

        // Tính chiều cao (y) theo parabol
        float parabolicHeight = 4 * height * t * (1 - t); // Công thức parabol
        currentPosition.y += parabolicHeight;

        // Cập nhật vị trí object
        transform.position = currentPosition;

        // Xử lý xoay object
        HandleRotation(t);
    }

    private void HandleRotation(float t)
    {
        // Tính góc quay
        float rotationAngle;

        if (t <= 0.5f)
        {
            // Quay từ góc ban đầu đến góc targetRotateAngle ở giữa
            rotationAngle = Mathf.Lerp(0, targetRotateAngle, t * 2f); // Nội suy từ 0 đến targetRotateAngle
        }
        else
        {
            // Quay từ góc targetRotateAngle về góc ban đầu (0 độ)
            rotationAngle = Mathf.Lerp(targetRotateAngle, 0, (t - 0.5f) * 2f); // Nội suy từ targetRotateAngle về 0
        }

        // Cập nhật rotation của object theo trục x
        transform.rotation = Quaternion.Euler(transform.rotation.eulerAngles.x, transform.rotation.eulerAngles.y, rotationAngle);
    }

    // Vẽ đường cong trong Scene view
    private void OnDrawGizmos()
    {
        if (startPoint == null || endPoint == null)
            return;

        Gizmos.color = Color.green;

        int resolution = 50; // Số điểm vẽ đường cong
        for (int i = 0; i < resolution; i++)
        {
            float t1 = (float)i / resolution;
            float t2 = (float)(i + 1) / resolution;

            // Tính các điểm trên đường cong
            Vector3 point1 = Vector3.Lerp(startPoint.position, endPoint.position, t1);
            Vector3 point2 = Vector3.Lerp(startPoint.position, endPoint.position, t2);

            point1.y += 4 * height * t1 * (1 - t1);
            point2.y += 4 * height * t2 * (1 - t2);

            // Vẽ đoạn thẳng giữa hai điểm
            Gizmos.DrawLine(point1, point2);
        }
    }
}


