using System.Collections;
using System.Collections.Generic;
using UnityEngine;
using System;

public abstract class ActionObserver
{
    protected Delegate dObserver;
    protected virtual void AddListener(Delegate listener)
    {
        dObserver = Delegate.Combine(dObserver, listener);
    }
}

