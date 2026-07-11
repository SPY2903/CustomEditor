using System.Collections;
using System.Collections.Generic;
using UnityEditor;
using UnityEngine;

public class MenuItems : MonoBehaviour
{
    /*
    % – CTRL on Windows / CMD on OSX
    # – Shift
    & – Alt
    LEFT/RIGHT/UP/DOWN – Arrow keys
    F1…F2 – F keys
    HOME, END, PGUP, PGDN
    eg : [MenuItem("Tools/New Option %#a")]
    */
    [MenuItem("Tools/New Option %l")]
    private static void NewMenuOption()
    {
        Debug.Log("Tool Menu Item");
    }
}
