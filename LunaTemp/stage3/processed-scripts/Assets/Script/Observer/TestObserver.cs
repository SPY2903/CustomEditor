using System.Collections;
using System.Collections.Generic;
using UnityEngine;
using System;
using ObserverPattern;

//public class TestObserver : MonoBehaviour
//{
//    private event Action a;
//    private void OnEnable()
//    {
//        Observer<int>.AddListener(GroupListener.OnClickHandle1, Click, 2);
//    }

//    private void OnDisable()
//    {
//        Observer<int>.RemoveListener(GroupListener.OnClickHandle1, Click);
//    }

//    // Start is called before the first frame update
//    void Start()
//    {

//    }

//    // Update is called once per frame
//    void Update()
//    {
//        if (Input.GetMouseButtonDown(0))
//        {
//            Observer<int>.Invoke(GroupListener.OnClickHandle1);
//        }
//    }
//    private void Click(int go)
//    {
//        Debug.Log("Click");
//    }
//}
public class TestObserver : MonoBehaviour 
{

    private void Start()
    {
        Observer.AddListener(GroupListener.OnClickHandle1, Click);
        Observer.AddListener(GroupListener.OnClickHandle1, Click1);
        Observer.AddListener<int>(GroupListener.OnClickHandle1, Click);
    }

    private void OnDisable()
    {
        Observer.RemoveListener(GroupListener.OnClickHandle1, Click);
        Observer.RemoveListener(GroupListener.OnClickHandle1, Click1);
        Observer.RemoveListener<int>(GroupListener.OnClickHandle1, Click);
    }


    private void Update()
    {
        if (Input.GetMouseButtonDown(0))
        {
            Observer.Invoke(GroupListener.OnClickHandle1);
            Observer.Invoke<int>(GroupListener.OnClickHandle1, 2);
        }
    }

    public void Click()
    {
        Debug.Log("Click");
    }
    public void Click(int a)
    {
        Debug.Log("Click " + a);
    }
    public void Click1()
    {
        Debug.Log("Click 1");
    }
}
