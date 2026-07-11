//using UnityEngine;

//public class BezierPathVisualizer : MonoBehaviour
//{
//    public Transform point0; // Điểm bắt đầu
//    public Transform point1; // Điểm điều khiển
//    public Transform point2; // Điểm kết thúc
//    public int resolution = 20; // Độ phân giải của đường cong
//    public float duration = 2f; // Thời gian di chuyển qua đường cong

//    private float t = 0f;

//    void Update()
//    {
//        // Tăng t theo thời gian
//        t += Time.deltaTime / duration;
//        t = Mathf.Clamp01(t); // Giới hạn t trong khoảng [0, 1]

//        // Tính toán vị trí theo phương trình Bezier
//        Vector3 newPosition = CalculateQuadraticBezierPoint(t, point0.position, point1.position, point2.position);
//        transform.position = newPosition;

//        // Reset t nếu muốn lặp lại (tùy chọn)
//        if (t >= 1f)
//        {
//            t = 0f;
//        }
//    }
//    void OnDrawGizmos()
//    {
//        if (point0 == null || point1 == null || point2 == null)
//            return;

//        // Vẽ đường cong Bezier
//        Gizmos.color = Color.yellow; // Màu của đường cong
//        Vector3 previousPoint = point0.position;

//        // Lặp qua các đoạn nhỏ để vẽ đường cong
//        for (int i = 1; i <= resolution; i++)
//        {
//            float t = i / (float)resolution;
//            Vector3 currentPoint = CalculateQuadraticBezierPoint(t, point0.position, point1.position, point2.position);
//            Gizmos.DrawLine(previousPoint, currentPoint);
//            previousPoint = currentPoint;
//        }
//    }

//    // Hàm tính toán điểm trên đường cong Bezier bậc hai
//    private Vector3 CalculateQuadraticBezierPoint(float t, Vector3 p0, Vector3 p1, Vector3 p2)
//    {
//        float u = 1 - t;
//        float tt = t * t;
//        float uu = u * u;
//        //Phương trình đường cong Bezier bậc hai
//        //B(t) = (1−t)^2 * P0 + 2⋅(1−t)⋅t⋅P1 + t^2 * P2,t∈[0,1]
//        Vector3 point = uu * p0; // (1-t)^2 * P0
//        point += 2 * u * t * p1; // 2 * (1-t) * t * P1
//        point += tt * p2;        // t^2 * P2

//        return point;
//    }
//}
//using UnityEngine;

//public class LinearBezierMovement : MonoBehaviour
//{
//    public Transform point0; // Điểm bắt đầu
//    public Transform point1; // Điểm điều khiển
//    public Transform point2; // Điểm kết thúc
//    public float duration = 2f; // Thời gian di chuyển qua toàn bộ đường cong
//    public int resolution = 50; // Số lượng đoạn để chia đường cong (độ mịn)

//    private Vector3[] curvePoints; // Lưu trữ tất cả các điểm trên đường cong
//    private float[] segmentLengths; // Lưu độ dài của từng đoạn
//    private float totalLength; // Tổng chiều dài của đường cong
//    private float elapsedTime; // Thời gian đã trôi qua

//    void Start()
//    {
//        GenerateCurve();
//    }

//    void Update()
//    {
//        // Tăng thời gian trôi qua
//        elapsedTime += Time.deltaTime;

//        // Tính khoảng cách đã đi dựa trên thời gian
//        float distanceTraveled = (elapsedTime / duration) * totalLength;

//        // Di chuyển object theo khoảng cách
//        MoveAlongCurve(distanceTraveled);

//        // Reset khi hoàn thành
//        if (elapsedTime >= duration)
//        {
//            elapsedTime = 0f;
//        }
//    }

//    // Hàm tạo các điểm trên đường cong
//    private void GenerateCurve()
//    {
//        curvePoints = new Vector3[resolution + 1];
//        segmentLengths = new float[resolution];
//        totalLength = 0f;

//        // Tính các điểm trên đường cong
//        for (int i = 0; i <= resolution; i++)
//        {
//            float t = i / (float)resolution;
//            curvePoints[i] = CalculateQuadraticBezierPoint(t, point0.position, point1.position, point2.position);

//            // Tính độ dài đoạn
//            if (i > 0)
//            {
//                segmentLengths[i - 1] = Vector3.Distance(curvePoints[i - 1], curvePoints[i]);
//                totalLength += segmentLengths[i - 1];
//            }
//        }
//    }

//    // Hàm di chuyển object dọc theo đường cong
//    private void MoveAlongCurve(float distanceTraveled)
//    {
//        float accumulatedDistance = 0f;

//        // Tìm đoạn hiện tại
//        for (int i = 0; i < segmentLengths.Length; i++)
//        {
//            if (accumulatedDistance + segmentLengths[i] >= distanceTraveled)
//            {
//                float remainingDistance = distanceTraveled - accumulatedDistance;
//                float t = remainingDistance / segmentLengths[i];

//                // Nội suy giữa hai điểm của đoạn hiện tại
//                transform.position = Vector3.Lerp(curvePoints[i], curvePoints[i + 1], t);
//                return;
//            }

//            accumulatedDistance += segmentLengths[i];
//        }

//        // Đảm bảo object ở vị trí cuối cùng khi hoàn thành
//        transform.position = curvePoints[curvePoints.Length - 1];
//    }

//    // Hàm tính toán điểm trên đường cong Bezier bậc hai
//    private Vector3 CalculateQuadraticBezierPoint(float t, Vector3 p0, Vector3 p1, Vector3 p2)
//    {
//        float u = 1 - t;
//        float tt = t * t;
//        float uu = u * u;

//        Vector3 point = uu * p0; // (1-t)^2 * P0
//        point += 2 * u * t * p1; // 2 * (1-t) * t * P1
//        point += tt * p2;        // t^2 * P2

//        return point;
//    }
//    void OnDrawGizmos()
//    {
//        if (point0 == null || point1 == null || point2 == null)
//            return;

//        // Vẽ đường cong Bezier
//        Gizmos.color = Color.yellow; // Màu của đường cong
//        Vector3 previousPoint = point0.position;

//        // Lặp qua các đoạn nhỏ để vẽ đường cong
//        for (int i = 1; i <= resolution; i++)
//        {
//            float t = i / (float)resolution;
//            Vector3 currentPoint = CalculateQuadraticBezierPoint(t, point0.position, point1.position, point2.position);
//            Gizmos.DrawLine(previousPoint, currentPoint);
//            previousPoint = currentPoint;
//        }
//    }
//}
using UnityEngine;

public class LinearBezierMovement : MonoBehaviour
{
    public Transform point0; // Điểm bắt đầu
    public Transform point1; // Điểm điều khiển
    public Transform point2; // Điểm kết thúc
    public float speed = 5f; // Vận tốc di chuyển
    public int resolution = 50; // Số lượng đoạn để chia đường cong (độ mịn)

    private Vector3[] curvePoints; // Lưu trữ tất cả các điểm trên đường cong
    private float[] segmentLengths; // Lưu độ dài của từng đoạn
    private float totalLength; // Tổng chiều dài của đường cong
    private float distanceTraveled; // Khoảng cách đã di chuyển

    void Start()
    {
        GenerateCurve();
    }

    void Update()
    {
        // Cập nhật khoảng cách đã di chuyển
        distanceTraveled += speed * Time.deltaTime;

        // Nếu đã di chuyển hết chiều dài đường cong, reset về đầu (hoặc dừng lại)
        if (distanceTraveled > totalLength)
        {
            distanceTraveled = 0f; // Reset để di chuyển lại từ đầu
            // Hoặc: distanceTraveled = totalLength; // Dừng tại điểm cuối
        }

        // Di chuyển object
        MoveAlongCurve(distanceTraveled);
    }

    // Hàm tạo các điểm trên đường cong
    private void GenerateCurve()
    {
        curvePoints = new Vector3[resolution + 1];
        segmentLengths = new float[resolution];
        totalLength = 0f;

        // Tính các điểm trên đường cong
        for (int i = 0; i <= resolution; i++)
        {
            float t = i / (float)resolution;
            curvePoints[i] = CalculateQuadraticBezierPoint(t, point0.position, point1.position, point2.position);

            // Tính độ dài đoạn
            if (i > 0)
            {
                segmentLengths[i - 1] = Vector3.Distance(curvePoints[i - 1], curvePoints[i]);
                totalLength += segmentLengths[i - 1];
            }
        }
    }

    // Hàm di chuyển object dọc theo đường cong
    private void MoveAlongCurve(float distanceTraveled)
    {
        float accumulatedDistance = 0f;

        // Tìm đoạn hiện tại
        for (int i = 0; i < segmentLengths.Length; i++)
        {
            if (accumulatedDistance + segmentLengths[i] >= distanceTraveled)
            {
                float remainingDistance = distanceTraveled - accumulatedDistance;
                float t = remainingDistance / segmentLengths[i];
                Debug.Log(t);
                // Nội suy giữa hai điểm của đoạn hiện tại
                transform.position = Vector3.Lerp(curvePoints[i], curvePoints[i + 1], t);
                return;
            }

            accumulatedDistance += segmentLengths[i];
        }

        // Đảm bảo object ở vị trí cuối cùng khi hoàn thành
        transform.position = curvePoints[curvePoints.Length - 1];
    }

    // Hàm tính toán điểm trên đường cong Bezier bậc hai
    private Vector3 CalculateQuadraticBezierPoint(float t, Vector3 p0, Vector3 p1, Vector3 p2)
    {
        float u = 1 - t;
        float tt = t * t;
        float uu = u * u;

        Vector3 point = uu * p0; // (1-t)^2 * P0
        point += 2 * u * t * p1; // 2 * (1-t) * t * P1
        point += tt * p2;        // t^2 * P2

        return point;
    }
    void OnDrawGizmos()
    {
        if (point0 == null || point1 == null || point2 == null)
            return;

        // Vẽ đường cong Bezier
        Gizmos.color = Color.yellow; // Màu của đường cong
        Vector3 previousPoint = point0.position;

        // Lặp qua các đoạn nhỏ để vẽ đường cong
        for (int i = 1; i <= resolution; i++)
        {
            float t = i / (float)resolution;
            Vector3 currentPoint = CalculateQuadraticBezierPoint(t, point0.position, point1.position, point2.position);
            Gizmos.DrawLine(previousPoint, currentPoint);
            previousPoint = currentPoint;
        }
    }
}

