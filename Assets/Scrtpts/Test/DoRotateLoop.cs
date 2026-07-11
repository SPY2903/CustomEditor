using System.Collections;
using System.Collections.Generic;
using UnityEngine;
using DG.Tweening;
public class DoRotateLoop : MonoBehaviour
{
    [SerializeField] private float _angle = 20;
    private bool isRotatingTo20 = false; // Biến để kiểm soát hướng quay

    void Start()
    {
        RotateTo(-_angle); // Bắt đầu bằng việc quay đến -20
    }

    void RotateTo(float targetAngle)
    {
        transform.DORotate(new Vector3(0, 0, targetAngle), 1f)
            .SetEase(Ease.InOutSine)
            .OnComplete(() =>
            {
                if (targetAngle == -_angle)
                {
                    RotateTo(_angle); // Quay đến 20 sau khi đạt -20
                }
                else if (targetAngle == _angle)
                {
                    RotateTo(-_angle); // Quay lại -20 sau khi đạt 20
                }
            });
    }

    // Update is called once per frame
    void Update()
    {
        
    }
}
