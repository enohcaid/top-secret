' Lanza estacion.cmd sin ventana (tarea programada "TSFC Estacion").
Set sh = CreateObject("WScript.Shell")
dir = CreateObject("Scripting.FileSystemObject").GetParentFolderName(WScript.ScriptFullName)
sh.Run """" & dir & "\estacion.cmd""", 0, False
