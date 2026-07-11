using System.Collections;
using System.Collections.Generic;
using UnityEngine;
using UnityEngine.UI;

public class ViewContoller : MonoBehaviour
{
    #region PROPERTIES
    [SerializeField] private GameObject _root;
    [SerializeField] private int _rotationSpeed = 10;
    [SerializeField] private int _limitAngle = 40;
    [SerializeField] private Image img;
    private Vector3 _lastestMosePos;
    private Vector3 _currentRotation;
    private bool _isDragging = false;

    #endregion
    // Start is called before the first frame update
    void Start()
    {
        _currentRotation = _root.transform.eulerAngles;
    }

    // Update is called once per frame
    void Update()
    {
        if (Input.GetMouseButtonDown(0))
        {
            _lastestMosePos = Input.mousePosition;
            _isDragging = true;
        }
        if (Input.GetMouseButtonUp(0))
        {
            _isDragging = false;
        }
        if (_isDragging)
        {
            Vector3 deltaMousePosition = Input.mousePosition - _lastestMosePos;
            float rotationX = deltaMousePosition.y * _rotationSpeed * Time.deltaTime;
            float rotationY = deltaMousePosition.x * _rotationSpeed * Time.deltaTime;
            _currentRotation.x -= rotationX;
            _currentRotation.y += rotationY;
            _currentRotation.x = Mathf.Clamp(_currentRotation.x, -_limitAngle, _limitAngle);
            _currentRotation.y = Mathf.Clamp(_currentRotation.y, -_limitAngle, _limitAngle);
            _currentRotation.z = 0;
            _root.transform.rotation = Quaternion.Euler(_currentRotation.x,_currentRotation.y,0);
            _lastestMosePos = Input.mousePosition;

            Ray ray = new Ray(Camera.main.transform.position, Camera.main.transform.forward);
            RaycastHit hit;
            if(Physics.Raycast(ray, out hit))
            {
                Debug.Log(hit.collider.name);
            }
        }
    }
}
