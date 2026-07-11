using System.Collections;
using System.Collections.Generic;
using UnityEngine;
using System;
using ObserverPattern;
public class TestObserver : MonoBehaviour 
{
    private void Start()
    {
        Observer.AddListener(GroupListener.OnClickHandle1, Click);
        Observer.AddListener(GroupListener.OnClickHandle1, Click1);
        Observer.AddListener<int>(GroupListener.OnClickHandle1, Click);
        Observer.AddListener<int, int>(GroupListener.OnClickHandle1, Sum);
        Observer.AddListener<int, int, float>(GroupListener.OnClickHandle1, Sum3);
        Observer.AddListener<int>(GroupListener.OnClickHandle1, GetI);
        Observer.AddListener<int, int, int>(GroupListener.OnClickHandle1, SumFunc);
    }

    private void OnDisable()
    {
        Observer.RemoveListener(GroupListener.OnClickHandle1, Click);
        Observer.RemoveListener(GroupListener.OnClickHandle1, Click1);
        Observer.RemoveListener<int>(GroupListener.OnClickHandle1, Click);
        Observer.RemoveListener<int, int>(GroupListener.OnClickHandle1, Sum);
        Observer.RemoveListener<int, int, float>(GroupListener.OnClickHandle1, Sum3);
        Observer.RemoveListener<int>(GroupListener.OnClickHandle1, GetI);
        Observer.RemoveListener<int, int, int>(GroupListener.OnClickHandle1, SumFunc);
    }


    private void Update()
    {
        if (Input.GetMouseButtonDown(0))
        {
            Observer.Invoke(GroupListener.OnClickHandle1);
            Observer.Invoke<int>(GroupListener.OnClickHandle1, 2);
            Observer.Invoke<int, int>(GroupListener.OnClickHandle1, 2, 3);
            Observer.Invoke<int, int, float>(GroupListener.OnClickHandle1, 2, 3, .25f);
            int a = Observer.InvokeFunc<int>(GroupListener.OnClickHandle1);
            a = Observer.InvokeFunc<int, int, int>(GroupListener.OnClickHandle1, 2, 3);
            Debug.Log(a);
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
    public void Sum(int a, int b)
    {
        Debug.Log("Sum " + a + b);
    }
    public void Sum3(int a,int b, float c)
    {
        Debug.Log("Sum " + a + b + c);
    }
    public void Click1()
    {
        Debug.Log("Click 1");
    }
    public int GetI()
    {
        return 2;
    }
    public int SumFunc(int a, int b)
    {
        return a + b;
    }
}
