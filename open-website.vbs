Set WshShell = CreateObject("WScript.Shell")

WshShell.Run "cmd /c cd /d D:\AI-Intelligence-Hub\backend && node server.js", 0, False

WScript.Sleep 3000

WshShell.Run "chrome.exe file:///D:/AI-Intelligence-Hub/index.html", 1, False