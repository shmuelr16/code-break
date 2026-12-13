; Inno Setup script: per-user installer (no admin rights) with a Start menu shortcut.
; Built by .github/workflows/build.yml:  iscc /DSourceDir=<publish folder> /DOutDir=<folder> windows\installer.iss
#ifndef SourceDir
  #define SourceDir "..\out\CodeBreak"
#endif
#ifndef OutDir
  #define OutDir "..\out"
#endif

[Setup]
AppId={{5E0C2B94-71AD-4F3B-8D26-C9A4E17F3B60}
AppName=Code Break
AppVersion=2.0.0
AppPublisher=shmuelr16
AppPublisherURL=https://github.com/shmuelr16/code-break
DefaultDirName={localappdata}\Programs\Code Break
DisableProgramGroupPage=yes
DisableDirPage=yes
PrivilegesRequired=lowest
OutputDir={#OutDir}
OutputBaseFilename=CodeBreak-Setup
SetupIconFile=CodeBreak\app.ico
UninstallDisplayIcon={app}\CodeBreak.exe
Compression=lzma2
SolidCompression=yes
WizardStyle=modern
ArchitecturesAllowed=x64compatible
ArchitecturesInstallIn64BitMode=x64compatible

[Tasks]
Name: "desktopicon"; Description: "{cm:CreateDesktopIcon}"; GroupDescription: "{cm:AdditionalIcons}"

[Files]
Source: "{#SourceDir}\*"; DestDir: "{app}"; Flags: recursesubdirs ignoreversion

[Icons]
Name: "{autoprograms}\Code Break"; Filename: "{app}\CodeBreak.exe"
Name: "{autodesktop}\Code Break"; Filename: "{app}\CodeBreak.exe"; Tasks: desktopicon

[Run]
Filename: "{app}\CodeBreak.exe"; Description: "{cm:LaunchProgram,Code Break}"; Flags: nowait postinstall skipifsilent
