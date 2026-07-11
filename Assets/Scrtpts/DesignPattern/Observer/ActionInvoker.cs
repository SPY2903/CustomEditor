using System.Collections;
using System.Collections.Generic;
using UnityEngine;
using System;
#if UNITY_EDITOR
using System.Reflection;
public class ActionInvoker
{
    public static void InvokeAction(Delegate action, params object[] parameters)
    {
        MethodInfo methodInfo = action.GetMethodInfo();
        var methodParameters = methodInfo.GetParameters();
        Debug.Log($"Number of parameters in the Action: {methodParameters.Length}");

        if (methodParameters.Length != parameters.Length)
        {
            Debug.LogError("Number of parameters does not match!");
            return;
        }
        object target = action.Target;

        if (target == null)
        {
            methodInfo.Invoke(null, parameters);
        }
        else
        {
            methodInfo.Invoke(target, parameters);
        }
    }
}
#endif