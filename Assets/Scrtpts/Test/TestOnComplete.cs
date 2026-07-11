using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class TestOnComplete : MonoBehaviour
{
    // Start is called before the first frame update
    void Start()
    {
        //MoveToPoint(transform, new Vector3(5, 0, 0), 10f, () =>
        //{
        //    Debug.Log("Completed");
        //});
        MoveToTargetPoint(transform, new Vector3(5, 0, 0), 1f, () => {
            Debug.Log("aaaa");
        });
        RotateToAngle(transform, Vector3.forward, 50, 1f, () =>
        {
            Debug.Log("bbb");
        });
    }

    // Update is called once per frame
    void Update()
    {
        
    }
    public void MoveToPoint(Transform objectToMove, Vector3 targetPosition, float duration, System.Action onComplete = null)
    {
        StartCoroutine(MoveCoroutine(objectToMove, targetPosition, duration, onComplete));
    }

    private IEnumerator MoveCoroutine(Transform objectToMove, Vector3 targetPosition, float duration, System.Action onComplete)
    {
        Vector3 startPosition = objectToMove.position;
        float elapsedTime = 0;

        while (elapsedTime < duration)
        {
            elapsedTime += Time.deltaTime;
            float t = elapsedTime / duration;
            objectToMove.position = Vector3.Lerp(startPosition, targetPosition, t);
            yield return null;
        }

        objectToMove.position = targetPosition;

        // Gọi OnComplete nếu có
        onComplete?.Invoke();
    }
    private void MoveToTargetPoint(Transform objectToMove, Vector3 targetPosition, float speed, System.Action onComplete)
    {
        StartCoroutine(MoveUntilEnd(objectToMove, targetPosition, speed, onComplete));
    }
    private IEnumerator MoveUntilEnd(Transform objectToMove, Vector3 targetPosition, float speed, System.Action onComplete)
    {
        while (Vector3.Distance(objectToMove.position, targetPosition) > 0.01f)
        {
            objectToMove.position = Vector3.MoveTowards(objectToMove.position, targetPosition, speed * Time.deltaTime);
            yield return null;
        }

        // Đảm bảo vị trí cuối cùng chính xác
        objectToMove.position = targetPosition;

        // Gọi OnComplete nếu có
        onComplete?.Invoke();
    }
    public void RotateToAngle(Transform objectToRotate, Vector3 axis, float targetAngle, float speed, System.Action onComplete = null)
    {
        StartCoroutine(RotateCoroutine(objectToRotate, axis, targetAngle, speed, onComplete));
    }

    private IEnumerator RotateCoroutine(Transform objectToRotate, Vector3 axis, float targetAngle, float speed, System.Action onComplete)
    {
        Quaternion startRotation = objectToRotate.rotation;
        Quaternion targetRotation = Quaternion.AngleAxis(targetAngle, axis) * startRotation;

        while (Quaternion.Angle(objectToRotate.rotation, targetRotation) > 0.1f)
        {
            objectToRotate.rotation = Quaternion.RotateTowards(objectToRotate.rotation, targetRotation, speed * Time.deltaTime);
            yield return null;
        }

        // Đảm bảo góc quay cuối cùng chính xác
        objectToRotate.rotation = targetRotation;

        // Gọi OnComplete nếu có
        onComplete?.Invoke();
    }
}
